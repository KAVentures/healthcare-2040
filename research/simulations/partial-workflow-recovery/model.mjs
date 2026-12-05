// Run node model.mjs to reproduce the JSON summary.
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)};
const modes=[{name:"dispatch",evidence:"sent",gate:false,read:false},{name:"receipt",evidence:"ack",gate:false,read:false},{name:"receiptGate",evidence:"ack",gate:true,read:false},{name:"statusGate",evidence:"ack",gate:true,read:true},{name:"dispatchGate",evidence:"sent",gate:true,read:false}];
const layouts={chain:[0,1,2],fork:[0,1,1],join:[0,0,3]};
const init=()=>({actual:0,ack:0,sent:0,closed:0,cancel:0,afterCancel:0,broken:0,tries:[0,0,0],phase:[0,0,0],reads:[0,0,0]});
const signature=s=>[s.actual,s.ack,s.sent,s.closed,s.cancel,s.afterCancel,s.broken,...s.tries,...s.phase,...s.reads].join(",");
const clone=s=>({...s,tries:s.tries.slice(),phase:s.phase.slice(),reads:s.reads.slice()});
function transitions(s,mode,p,b){
 const out=[];const emit=(label,fn)=>{const t=clone(s);fn(t);out.push({label,t});};
 const evidence=mode.evidence==="sent"?s.sent:s.ack;
 if(b.cancel&&!s.cancel&&!s.closed)emit("withdraw forward authorization",t=>{t.cancel=1});
 if(!s.closed&&!s.cancel&&evidence===7)emit("close aggregate record",t=>{t.closed=1});
 for(let i=0;i<3;i++){
 const bit=1<<i,req=p[i],label=`step ${i}`;
 if(!s.closed&&!s.cancel&&!s.phase[i]&&!(s.ack&bit)&&s.tries[i]<b.attempts&&(evidence&req)===req)emit(label+" send",t=>{t.sent|=bit;t.tries[i]++;t.phase[i]=1;});
 if(s.phase[i]===1){
 if(b.drop)emit(label+" lose request",t=>{t.phase[i]=0;});
 emit(label+" deliver",t=>{
 if(t.actual&bit){t.phase[i]=2;return;} // stable, atomic per-step dedup; no additional effect.
 const valid=!t.cancel&&(t.actual&req)===req;
 if(mode.gate&&!valid){t.phase[i]=3;return;}
 if(t.cancel)t.afterCancel|=bit;if((t.actual&req)!==req)t.broken|=bit;
 t.actual|=bit;t.phase[i]=2;
 });
 }
 if(s.phase[i]>=2){
 emit(label+" receive response",t=>{if(t.phase[i]===2)t.ack|=bit;t.phase[i]=0;});
 if(b.loss)emit(label+" lose response",t=>{t.phase[i]=0;});
 }
 if(mode.read&&!s.closed&&!s.phase[i]&&!(s.ack&bit)&&s.reads[i]<b.reads&&(s.sent&bit))emit(label+" query authoritative status",t=>{t.reads[i]++;if(t.actual&bit)t.ack|=bit;});
 }
 return out;
}
const predicates={falseClosure:s=>s.closed&&s.actual!==7,afterCancel:s=>s.afterCancel!==0,brokenPrerequisite:s=>s.broken!==0,partial:s=>s.actual!==0&&s.actual!==7,unacknowledged:s=>s.actual!==s.ack,fullButOpen:s=>s.actual===7&&!s.closed};
function explore(mode,layout,b){
 const p=layouts[layout],a=[init()],seen=new Map([[signature(a[0]),0]]),parents=[null],depth=[0],counts={},first={};let edges=0,assertions=0;
 const terminal={total:0,partial:0,fullOpen:0,closed:0,cancelled:0,noEffect:0};
 for(let i=0;i<a.length;i++){
 const s=a[i];check((s.ack&s.actual)===s.ack,"receipt is evidence");check((s.actual&s.sent)===s.actual,"effect needs dispatch");assertions+=2;
 for(const [name,pred] of Object.entries(predicates))if(pred(s)){counts[name]=(counts[name]||0)+1;if(first[name]===undefined)first[name]=i;}
 const next=transitions(s,mode,p,b);edges+=next.length;
 if(!next.length){terminal.total++;terminal.partial+=Number(predicates.partial(s));terminal.fullOpen+=Number(predicates.fullButOpen(s));terminal.closed+=s.closed;terminal.cancelled+=s.cancel;terminal.noEffect+=Number(!s.actual);}
 for(const {label,t} of next){
 check((s.actual&t.actual)===s.actual&&(s.ack&t.ack)===s.ack&&s.closed<=t.closed&&s.cancel<=t.cancel,"monotone state");assertions++;
 const k=signature(t);if(seen.has(k))continue;seen.set(k,a.length);a.push(t);parents.push({i,label});depth.push(depth[i]+1);
 }
 }
 const witnesses={};for(const [name,i] of Object.entries(first)){let at=i,path=[];while(parents[at]){path.push(parents[at].label);at=parents[at].i;}path.reverse();let s=init();for(const label of path){const e=transitions(s,mode,p,b).find(x=>x.label===label);check(e,"witness");s=e.t;assertions++;}check(signature(s)===signature(a[i])&&predicates[name](s),"endpoint");assertions++;witnesses[name]={path,state:s};}
 if(mode.gate){check(!counts.afterCancel&&!counts.brokenPrerequisite,"effect-boundary gate");assertions+=2;}
 if(mode.evidence==="ack"){check(!counts.falseClosure,"receipt-based closure");assertions++;}
 if(mode.evidence==="ack"){check(!counts.brokenPrerequisite,"receipt precedes dependency");assertions++;}
 // Independently enumerate small transition trees, without visited-state pruning.
 let reference=null;
 if(b.attempts===1&&!b.loss&&!b.cancel&&!b.drop&&mode.name!=="statusGate"){
 let visits=0;const keys=new Set();function walk(s){visits++;keys.add(signature(s));for(const e of transitions(s,mode,p,b))walk(e.t);}walk(init());check(keys.size===a.length&&a.every(s=>keys.has(signature(s))),"trace enumeration agreement");assertions++;reference={visits,states:keys.size};
 }
 return {mode:mode.name,layout,b,states:a.length,edges,assertions,maxDepth:Math.max(...depth),counts,terminal,witnesses,reference};
}
const systems=[];
for(const m of modes)for(const l of Object.keys(layouts))for(const attempts of [1,2])for(const loss of [false,true])for(const cancel of [false,true])for(const drop of [false,true])systems.push(explore(m,l,{attempts,loss,cancel,drop,reads:1}));
const full=systems.filter(s=>s.layout==="chain"&&s.b.attempts===2&&s.b.loss&&s.b.cancel&&s.b.drop);
check(full.find(s=>s.mode==="dispatch").counts.brokenPrerequisite>0,"dispatch dependency counterexample");
check(full.find(s=>s.mode==="dispatchGate").counts.falseClosure>0,"fenced dispatch false closure");
check(full.find(s=>s.mode==="receiptGate").counts.fullButOpen>0,"lost closure counterexample");
const totals=systems.reduce((a,s)=>({systems:a.systems+1,states:a.states+s.states,edges:a.edges+s.edges,assertions:a.assertions+s.assertions,referenceSystems:a.referenceSystems+Number(!!s.reference),referenceVisits:a.referenceVisits+(s.reference?.visits||0)}),{systems:0,states:0,edges:0,assertions:0,referenceSystems:0,referenceVisits:0});
return {status:"bounded synthetic three-effect workflow; no patient data",totals,full,systems:systems.map(({witnesses,...r})=>r)};
}
console.log(JSON.stringify(experiment(),null,2));
