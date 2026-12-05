// Abstract full-history verifier; transition validity is delegated to the adapter.
import {writeFileSync} from "node:fs";
function need(v,m){if(!v)throw Error(m)}

function ascii(v,max){return typeof v==="string"&&v.length>0&&v.length<=max&&!/[^\x20-\x7e]/.test(v)}

function fields(v,keys){
 need(v!==null&&typeof v==="object"&&!Array.isArray(v),"object");
 const actual=Object.keys(v).sort(),expected=keys.slice().sort();
 need(actual.length===expected.length&&actual.every((k,i)=>k===expected[i]),"fields");
}

function encode(v,depth=0){
 need(depth<=16,"depth");
 if(typeof v==="number"){need(Number.isSafeInteger(v)&&!Object.is(v,-0)&&v>=0,"integer");return String(v);}
 if(typeof v==="boolean")return v?"true":"false";
 if(typeof v==="string"){need(ascii(v,2000000),"ASCII string");return JSON.stringify(v);}
 if(Array.isArray(v))return "["+v.map(x=>encode(x,depth+1)).join(",")+"]";
 need(v!==null&&typeof v==="object","object value");
 return "{"+Object.keys(v).sort().map(k=>{need(ascii(k,128),"key");return JSON.stringify(k)+":"+encode(v[k],depth+1)}).join(",")+"}";
}

function rejected(fn){try{fn();return false}catch{return true}}

function verifyEdges(){
 let asciiChecks=0,fieldChecks=0;
 for(let code=0;code<=255;code++){
  const c=String.fromCharCode(code),expected=code>=32&&code<=126;
  for(const s of [c,"a"+c,c+"a","a"+c+"b"]){need(ascii(s,128)===expected,"ASCII boundary");asciiChecks++}
 }
 for(const s of ["\n","\r","\t","\u2028","\u2029","\ud800","\udfff","😀","é"]){
  need(rejected(()=>encode({key:"x"+s})),"control/nonASCII accepted");asciiChecks++;
 }
 for(const expected of [["a","b"],["a","b","c"],["a","ab","b"],["a|b","c"]]){
  const o=Object.fromEntries(expected.map(k=>[k,1]));fields(o,expected);fieldChecks++;
  for(const k of expected){const b={...o};delete b[k];need(rejected(()=>fields(b,expected)),"missing accepted");fieldChecks++}
  need(rejected(()=>fields({...o,extra:1},expected)),"extra accepted");fieldChecks++;
 }
 need(rejected(()=>fields({"a|b":1},["a","b"])),"delimiter collision");fieldChecks++;
 return {asciiChecks,fieldChecks};
}

function eventBytes(e){
 need(e&&typeof e==="object","event");
 if(e.kind==="publish"){
  fields(e,["kind","wire"]);need(ascii(e.wire,2000000),"request wire");
 }else if(e.kind==="fence")fields(e,["kind"]);
 else throw Error("event kind");
 return encode(e);
}

function snapshot(s){
 return encode({design:s.design,epoch:s.epoch,seq:s.seq,head:s.head,receipts:[...s.receipts.entries()].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(([id,r])=>({id,request:r.request,proof:r.proof}))});
}

function verifyJournal(adapter,genesis,events,claimed,anchor,limits={events:1000,chars:4000000}){
 need(Array.isArray(events)&&events.length<=limits.events,"event limit");
 let used=0;const bytes=events.map(e=>{const b=eventBytes(e);used+=b.length;need(used<=limits.chars,"journal byte limit");return b});
 if(anchor){
  need(Array.isArray(anchor.events)&&anchor.events.length<=bytes.length,"anchor rollback");
  for(let i=0;i<anchor.events.length;i++)need(anchor.events[i]===bytes[i],"anchor fork");
 }
 let state=adapter.init(genesis);
 if(anchor&&anchor.events.length===0)need(snapshot(state)===anchor.state,"genesis anchor");
 for(let i=0;i<events.length;i++){
  const e=events[i];
  if(e.kind==="fence")state=adapter.fence(state);
  else{
   const r=adapter.submit(state,e.wire);
   need(r.status==="committed","journal event not a new commit");state=r.state;
  }
  need(state.seq===i+1,"sequence continuity");
  if(anchor&&i+1===anchor.events.length)need(snapshot(state)===anchor.state,"anchor snapshot");
 }
 need(snapshot(state)===snapshot(claimed),"materialized state mismatch");
 return {state,anchor:{events:bytes,state:snapshot(state)},events:events.length,chars:used};
}

function toy(max){
 function proof(c){
  fields(c,["revision","lower","upper"]);
  need([c.revision,c.lower,c.upper].every(v=>Number.isSafeInteger(v)&&v>=0)&&c.lower<=max&&max<=c.upper,"toy interval");
 }
 return {
  init(g){proof(g);need(g.revision===0,"genesis");return {design:"toy-"+max,epoch:1,seq:0,head:encode(g),receipts:new Map()}},
  fence(s){return {...s,epoch:s.epoch+1,seq:s.seq+1}},
  submit(s,wire){
   const r=JSON.parse(wire);need(encode(r)===wire,"canonical");
   fields(r,["id","epoch","revision","proof"]);need(ascii(r.id,128),"id");proof(r.proof);
   const p=JSON.parse(s.head),prior=s.receipts.get(r.id);
   if(prior){need(prior.request===wire,"conflict");return {state:s,status:"historical-commit"}}
   if(r.epoch!==s.epoch||r.revision!==p.revision)return {state:s,status:"stale"};
   need(r.proof.revision===p.revision+1&&r.proof.lower>=p.lower&&r.proof.upper<=p.upper,"successor");
   const body=encode(r.proof),receipts=new Map(s.receipts);receipts.set(r.id,{request:wire,proof:body});
   return {state:{...s,seq:s.seq+1,head:body,receipts},status:"committed"};
  }
 };
}

function build(max,pattern){
 const adapter=toy(max),g={revision:0,lower:0,upper:max+6},events=[],states=[adapter.init(g)];
 for(let i=0;i<6;i++){
  const s=states.at(-1),p=JSON.parse(s.head);
  let e;
  if((pattern>>i)&1)e={kind:"fence"};
  else e={kind:"publish",wire:encode({id:"op-"+i,epoch:s.epoch,revision:p.revision,proof:{revision:p.revision+1,lower:Math.min(max,p.lower+1),upper:Math.max(max,p.upper-1)}})};
  events.push(e);states.push(e.kind==="fence"?adapter.fence(s):adapter.submit(s,e.wire).state);
 }
 return {adapter,g,events,states};
}

function runHistory(){
 const counts={histories:0,anchoredPrefixes:0,eventsReplayed:0,rollbackRejected:0,claimedMutationRejected:0,receiptMutationRejected:0,forkRejected:0,limitRejected:0,duplicateRejected:0};
 for(let max=1;max<=12;max++)for(let pattern=0;pattern<64;pattern++){
  const {adapter,g,events,states}=build(max,pattern),end=states.at(-1);
  counts.histories++;
  const full=verifyJournal(adapter,g,events,end,null);counts.eventsReplayed+=full.events;
  for(let n=0;n<=events.length;n++){
   const a=verifyJournal(adapter,g,events.slice(0,n),states[n],null).anchor;
   const r=verifyJournal(adapter,g,events,end,a);
   need(snapshot(r.state)===snapshot(end),"replay");counts.anchoredPrefixes++;counts.eventsReplayed+=n+r.events;
   if(n<events.length){
    need(rejected(()=>verifyJournal(adapter,g,events.slice(0,n),states[n],full.anchor)),"rollback");counts.rollbackRejected++;
   }
  }
  for(const wrong of [{...end,seq:end.seq+1},{...end,epoch:end.epoch+1},{...end,head:states[0].head},{...end,design:"wrong"}]){
   // All-fence histories retain genesis head; that mutation would be a no-op.
   if(snapshot(wrong)===snapshot(end))continue;
   need(rejected(()=>verifyJournal(adapter,g,events,wrong,null)),"claimed mutation");counts.claimedMutationRejected++;
  }
  if(end.receipts.size){
   const r=new Map(end.receipts),id=r.keys().next().value;r.delete(id);
   need(rejected(()=>verifyJournal(adapter,g,events,{...end,receipts:r},null)),"receipt omission");counts.receiptMutationRejected++;
   const p=events.find(e=>e.kind==="publish");
   need(rejected(()=>verifyJournal(adapter,g,[...events,p],end,null)),"duplicate journal event");counts.duplicateRejected++;
  }
  const alternate=build(max,pattern^1);
  const a=verifyJournal(adapter,g,events.slice(0,1),states[1],null).anchor;
  need(rejected(()=>verifyJournal(adapter,g,alternate.events,alternate.states.at(-1),a)),"anchored fork");counts.forkRejected++;
  for(const limits of [{events:5,chars:4000000},{events:1000,chars:1}]){
   need(rejected(()=>verifyJournal(adapter,g,events,end,null,limits)),"journal limit");counts.limitRejected++;
  }
 }
 return counts;
}
const result={edges:verifyEdges(),history:runHistory()};
writeFileSync(new URL("./history-summary.json",import.meta.url),JSON.stringify(result,null,2)+"\n");
console.log(JSON.stringify(result,null,2));
