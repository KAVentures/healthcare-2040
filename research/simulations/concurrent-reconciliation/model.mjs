// Run node model.mjs to reproduce the JSON summary.
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)};
const configs=[
 {name:"snapshot",claim:false,gate:false,key:"none"},
 {name:"optimisticDispatch",claim:false,gate:false,key:"none",optimistic:true},
 {name:"leaseOnly",claim:true,gate:false,key:"none"},
 {name:"ledgerOnly",claim:true,gate:false,key:"ledger"},
 {name:"fenceOnly",claim:true,gate:true,key:"none"},
 {name:"fenceEpochKey",claim:true,gate:true,key:"epoch"},
 {name:"stableKeyOnly",claim:true,gate:false,key:"stable"},
 {name:"fenceStableKey",claim:true,gate:true,key:"stable"},
 {name:"fenceExpiringKey",claim:true,gate:true,key:"stable",forget:true}
];
const init=()=>({epoch:0,owner:-1,cancel:0,closed:0,effects:0,stale:0,unowned:0,keys:0,forgot:0,token:[0,0],tries:[0,0],slot:[0,0],reply:[0,0]});
const signature=s=>[s.epoch,s.owner,s.cancel,s.closed,s.effects,s.stale,s.unowned,s.keys,s.forgot,...s.token,...s.tries,...s.slot,...s.reply].join(",");
const copy=s=>({...s,token:s.token.slice(),tries:s.tries.slice(),slot:s.slot.slice(),reply:s.reply.slice()});
function transitions(s,c,bounds){
 const out=[];
 function emit(event,mutate){const t=copy(s);mutate(t);out.push({event,t});}
 if(!s.cancel&&bounds.cancel)emit("cancel authorization",t=>{t.cancel=1;});
 if(c.claim&&s.owner>=0&&bounds.expire)emit("expire lease",t=>{t.owner=-1;});
 if(c.forget&&s.keys&&!s.forgot)emit("forget dedup receipt",t=>{t.keys=0;t.forgot=1;});
 for(let i=0;i<2;i++){
  const n="actor "+i;
  if(!s.cancel&&!s.closed&&!s.token[i]){
   if(c.claim){if(s.owner<0&&s.epoch<bounds.epochs)emit(n+" claim",t=>{t.epoch++;t.owner=i;t.token[i]=t.epoch;});}
   else emit(n+" observe incomplete",t=>{t.token[i]=1;});
  }
  if(s.token[i]&&!s.closed&&!s.slot[i]&&!s.reply[i]&&s.tries[i]<bounds.attempts)emit(n+" dispatch",t=>{t.tries[i]++;t.slot[i]=t.token[i];if(c.optimistic)t.closed=1;});
  if(s.slot[i]){
   if(bounds.drop)emit(n+" drop before effect",t=>{t.slot[i]=0;});
   emit(n+" deliver at effect boundary",t=>{
    const token=t.slot[i];t.slot[i]=0;
    const valid=!t.cancel&&(!c.claim||(t.owner===i&&token===t.epoch));
    if(c.gate&&!valid){t.reply[i]=2;return;}
    const bit=c.key==="stable"?1:c.key==="epoch"?1<<(token-1):0;
    if((bit&&(t.keys&bit))||(c.key==="ledger"&&t.closed)){t.reply[i]=1;return;}
    t.effects++;if(t.cancel)t.stale=1;if(c.claim&&(t.owner!==i||token!==t.epoch))t.unowned=1;
    t.keys|=bit;t.reply[i]=1;
   });
  }
  if(s.reply[i]){
   emit(n+" receive "+(s.reply[i]===1?"success":"rejection"),t=>{if(t.reply[i]===1)t.closed=1;t.reply[i]=0;});
   if(bounds.loss)emit(n+" lose reply",t=>{t.reply[i]=0;});
  }
 }
 return out;
}
const predicates={duplicate:s=>s.effects>1,stale:s=>!!s.stale,unowned:s=>!!s.unowned,falseClose:s=>!!s.closed&&!s.effects,unconfirmed:s=>!!s.effects&&!s.closed};
function explore(c,bounds){
 const start=init(),states=[start],parents=[-1],events=[""],depth=[0],seen=new Map([[signature(start),0]]);
 const first={},counts={},terminal={total:0,unresolved:0,unconfirmed:0,completed:0,cancelled:0},maxDepth={n:0};let edges=0,assertions=0;
 for(let idx=0;idx<states.length;idx++){
  const s=states[idx];maxDepth.n=Math.max(maxDepth.n,depth[idx]);
  check(s.effects<=s.tries.reduce((a,b)=>a+b,0),"effect bound");check(s.owner===-1||s.token[s.owner]===s.epoch,"lease owner");check(!s.stale||s.effects>0,"stale needs effect");assertions+=3;
  for(const [name,p] of Object.entries(predicates))if(p(s)){counts[name]=(counts[name]||0)+1;if(first[name]===undefined)first[name]=idx;}
  const next=transitions(s,c,bounds);edges+=next.length;
  if(!next.length){terminal.total++;terminal.unresolved+=Number(!s.closed&&!s.cancel);terminal.unconfirmed+=Number(!!s.effects&&!s.closed);terminal.completed+=Number(!!s.closed&&!!s.effects);terminal.cancelled+=Number(!!s.cancel);}
  for(const {event,t} of next){
   check(t.effects>=s.effects&&t.epoch>=s.epoch&&t.cancel>=s.cancel&&t.closed>=s.closed,"monotone state");assertions++;
   const k=signature(t);if(seen.has(k))continue;seen.set(k,states.length);states.push(t);parents.push(idx);events.push(event);depth.push(depth[idx]+1);
  }
 }
 const witnesses={};
 for(const [name,idx] of Object.entries(first)){let at=idx,trace=[];while(parents[at]>=0){trace.push(events[at]);at=parents[at];}
 trace.reverse();let s=init();for(const ev of trace){const edge=transitions(s,c,bounds).find(z=>z.event===ev);check(edge,"witness replay");s=edge.t;assertions++;}check(signature(s)===signature(states[idx])&&predicates[name](s),"witness endpoint");assertions++;witnesses[name]={trace,state:s};}
 if(c.gate){check(!counts.stale&&!counts.unowned,"fence invariant");assertions+=2;}
 if(c.key==="stable"&&!c.forget){check(!counts.duplicate,"stable key invariant");assertions++;}
 if(!c.optimistic){check(!counts.falseClose,"success receipt invariant");assertions++;}
 return {config:c.name,bounds,states:states.length,edges,maxDepth:maxDepth.n,counts,terminal,witnesses,assertions};
}
const results=[];
for(const c of configs)for(const attempts of [1,2])for(const epochs of [1,2])for(const loss of [false,true])for(const cancel of [false,true]){
 const bounds={attempts,epochs,loss,cancel,expire:true,drop:true};results.push(explore(c,bounds));
}
const totals=results.reduce((a,r)=>({systems:a.systems+1,states:a.states+r.states,edges:a.edges+r.edges,assertions:a.assertions+r.assertions}),{systems:0,states:0,edges:0,assertions:0});
const full=results.filter(x=>x.bounds.attempts===2&&x.bounds.epochs===2&&x.bounds.loss&&x.bounds.cancel);
for(const [name,p] of [["snapshot","duplicate"],["optimisticDispatch","falseClose"],["leaseOnly","unowned"],["fenceOnly","duplicate"],["fenceEpochKey","duplicate"],["stableKeyOnly","stale"],["fenceExpiringKey","duplicate"]])check(full.find(r=>r.config===name).counts[p]>0,`expected counterexample ${name}/${p}`);
return {status:"exhaustive finite state graph; abstract digital effect, not clinical execution",totals,full,systems:results.map(({witnesses,...r})=>r)};
}
console.log(JSON.stringify(experiment(),null,2));
