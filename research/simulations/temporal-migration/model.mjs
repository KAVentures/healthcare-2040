// Run node model.mjs to reproduce the summary.
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)};
const N=4,ALL=15,ms=Array.from({length:16},(_,i)=>i),bits=m=>[0,1,2,3].filter(i=>m&(1<<i)),pc=ms.map(m=>bits(m).length),T=3;
const exclusive=[[0,0,0],...[0,1,2].flatMap(t=>[1,2].map(f=>Array.from({length:3},(_,i)=>i===t?f:0)))],rect=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)rect.push([a,b,c]);
const modes=["nominal","blind","delay","observe","clairvoyant","rectObserve","overlapObserve"];
function fixture(seed,rev){
 let rng=(seed+1)>>>0;function rnd(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return (rng>>>8)%n;}
 const graph=reverse=>{const r=[0,0,0,0];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(rnd(4)===0){const a=reverse?j:i,b=reverse?i:j;r[b]|=1<<a;}return r;};
 const old=graph(false),nw=graph(rev),d=Array.from({length:4},()=>[1+rnd(3),1+rnd(3)]),v=Array.from({length:4},()=>[1+rnd(3),1+rnd(3)]);
 const sum=(m,a)=>[0,1].map(k=>bits(m).reduce((s,i)=>s+a[i][k],0));return {old,nw,d,v,D:ms.map(m=>sum(m,d)),V:ms.map(m=>sum(m,v))};
}
const closed=(x,req)=>bits(x).every(i=>(x&req[i])===req[i]);
function config(p,x,lock,forbid,slack,shock,arity){
 const ov=ms.map(m=>closed(m,p.old)&&(m&lock)===lock&&!(m&forbid));
 const target=ms.map(m=>ov[m]&&closed(m,p.nw));
 const caps=Array.from({length:T},(_,t)=>[0,1].map(k=>p.D[x][k]+slack+(t===1&&k===0?1:0)));
 const floors=Array.from({length:T},(_,t)=>p.V[x].map(v=>Math.max(0,v-slack)));
 function allowed(t,f,a,b,overlap){
  if(!ov[b]||pc[a^b]>arity)return false;
  const cap=caps[t].map((c,k)=>c-(f===k+1?shock:0));
  const demand=p.D[overlap?(a|b):b],coverage=p.V[b];
  return demand.every((d,k)=>d<=cap[k])&&coverage.every((d,k)=>d>=floors[t][k]);
 }
 const masks=[false,true].map(overlap=>Array.from({length:T},(_,t)=>Array.from({length:3},(_,f)=>ms.map(a=>ms.reduce((m,b)=>m|(allowed(t,f,a,b,overlap)?1<<b:0),0)))));
 return {p,x,lock,forbid,slack,shock,arity,ov,target,caps,floors,allowed,masks};
}
function partition(ids,sc,t,info){
 const g=new Map();
 for(const id of ids){const k=info==="blind"?"":info==="clairvoyant"?sc[id].join(""):sc[id].slice(0,info==="delay"?t:t+1).join("");if(!g.has(k))g.set(k,[]);g.get(k).push(id);}
 return [...g.values()];
}
function solve(c,mode){
 const sc=mode==="nominal"?[exclusive[0]]:mode==="rectObserve"?rect:exclusive;
 const info=mode==="blind"?"blind":mode==="delay"?"delay":mode==="clairvoyant"?"clairvoyant":"observe",overlap=mode==="overlapObserve"?1:0;
 const memo=new Map();let calls=0,candidateVisits=0;
 function cell(t,a,ids){
  const k=[t,a,...ids].join(",");if(memo.has(k))return memo.get(k);
  calls++;
  if(t===T){const v=c.target[a]?{end:a}:null;memo.set(k,v);return v;}
  let mask=65535;for(const id of ids)mask&=c.masks[overlap][t][sc[id][t]][a];
  for(const b of ms)if(mask&(1<<b)){
    candidateVisits++;
    const groups=partition(ids,sc,t+1,info),children=[];let ok=true;
    for(const g of groups){const q=cell(t+1,b,g);if(!q){ok=false;break;}children.push({ids:g,policy:q});}
    if(ok){const z={b,children};memo.set(k,z);return z;}
  }
  memo.set(k,null);return null;
 }
 const roots=[];for(const g of partition(sc.map((_,i)=>i),sc,0,info)){const p=cell(0,c.x,g);if(!p)return {ok:false,calls,candidateVisits};roots.push({ids:g,policy:p});}
 return {ok:true,roots,calls,candidateVisits};
}
function audit(c,mode,q){
 if(!q.ok)return 0;
 const sc=mode==="nominal"?[exclusive[0]]:mode==="rectObserve"?rect:exclusive;let visits=0;
 for(let id=0;id<sc.length;id++){
  let a=c.x,node=q.roots.find(r=>r.ids.includes(id)).policy;
  for(let t=0;t<T;t++){check(c.allowed(t,sc[id][t],a,node.b,mode==="overlapObserve"),"path edge");a=node.b;node=node.children.find(r=>r.ids.includes(id)).policy;visits++;}
  check(c.target[a]&&a===node.end,"terminal");
 }
 return visits;
}
function frozen(c,q){if(!q.ok)return false;let node=q.roots[0].policy;const path=[c.x];for(let t=0;t<T;t++){path.push(node.b);node=node.children[0].policy;}return exclusive.every(seq=>seq.every((f,t)=>c.allowed(t,f,path[t],path[t+1],false)));}
function direct(c,mode){
 const sc=mode==="rectObserve"?rect:exclusive,info=mode==="blind"?"blind":mode==="delay"?"delay":"observe";
 // Direct recursion over all possible current masks and observation histories, recomputing
 // resource inequalities from fixture arrays instead of using compiled bitsets.
 function rec(t,a,ids){
  if(t===3)return c.target[a];
  const groups=partition(ids,sc,t,info);
  return groups.every(g=>ms.some(b=>g.every(id=>{
   const f=sc[id][t],p=c.p;return closed(b,p.old)&&(b&c.lock)===c.lock&&!(b&c.forbid)&&bits(a^b).length<=c.arity&&[0,1].every(k=>p.D[b][k]<=c.caps[t][k]-(f===k+1?c.shock:0)&&p.V[b][k]>=c.floors[t][k]);
  })&&rec(t+1,b,g)));
 }
 return rec(0,c.x,sc.map((_,i)=>i));
}
const tally={fixtures:0,initials:0,contexts:0,policySearches:0,dpCells:0,candidateVisits:0,orderingChecks:0,witnessReplays:0,witnessSteps:0,referenceCases:0,nominalFeasible:0,blindFeasible:0,delayFeasible:0,observeFeasible:0,clairvoyantFeasible:0,rectFeasible:0,overlapFeasible:0,nominalFrozenFails:0,delayGain:0,observeGain:0,clairvoyantGap:0,rectLoss:0,overlapLoss:0};
const strata={},examples={};
for(let seed=0;seed<256;seed++)for(const rev of [false,true]){
 const p=fixture(seed,rev);tally.fixtures++;
 for(const x of ms.filter(x=>closed(x,p.old)&&!closed(x,p.nw))){
 tally.initials++;
 for(const lock of [0,x&((seed*7+3)%16)])for(const forbid of [0,(ALL^x)&((seed*11+9)%16)])for(const slack of [1,2,3])for(const shock of [1,2])for(const arity of [1,2]){
  const c=config(p,x,lock,forbid,slack,shock,arity),q=modes.map(m=>solve(c,m)),[nom,b,d,o,cl,r,ov]=q.map(v=>v.ok);
  check((!b||d)&&(!d||o)&&(!o||cl)&&(!cl||nom)&&(!r||o)&&(!ov||o),"policy support ordering");tally.orderingChecks+=6;
  tally.contexts++;tally.policySearches+=7;
  for(let i=0;i<7;i++){const a=q[i];tally.dpCells+=a.calls;tally.candidateVisits+=a.candidateVisits;if(a.ok){tally.witnessReplays++;tally.witnessSteps+=audit(c,modes[i],a);}}
  const ff=nom&&!frozen(c,q[0]);tally.nominalFrozenFails+=Number(ff);
  for(const [k,v] of Object.entries({nominalFeasible:nom,blindFeasible:b,delayFeasible:d,observeFeasible:o,clairvoyantFeasible:cl,rectFeasible:r,overlapFeasible:ov,delayGain:d&&!b,observeGain:o&&!d,clairvoyantGap:cl&&!o,rectLoss:o&&!r,overlapLoss:o&&!ov}))tally[k]+=Number(v);
  if(seed===0&&lock===0&&forbid===0&&slack===2&&shock===1&&arity===1){for(const [m,i] of [["blind",1],["delay",2],["observe",3],["rectObserve",5]]){check(direct(c,m)===q[i].ok,"direct");tally.referenceCases++;}}
  const key=[Number(rev),slack,shock,arity].join(":"),z=strata[key]??={contexts:0,blind:0,delay:0,observe:0,clairvoyant:0,rect:0,overlap:0};z.contexts++;z.blind+=Number(b);z.delay+=Number(d);z.observe+=Number(o);z.clairvoyant+=Number(cl);z.rect+=Number(r);z.overlap+=Number(ov);
  for(const [k,v] of Object.entries({delayGain:d&&!b,observeGain:o&&!d,clairvoyantGap:cl&&!o,rectLoss:o&&!r,overlapLoss:o&&!ov,nominalFrozenFails:ff}))if(v&&!examples[k])examples[k]={seed,rev,x,lock,forbid,slack,shock,arity,old:p.old,new:p.nw,demands:p.d,coverage:p.v,caps:c.caps,floors:c.floors,outcomes:q.map(a=>a.ok),witnesses:q.map(a=>a.ok?a.roots:null)};
 }
 }
}
return {status:"synthetic finite-horizon nonanticipative migration, no clinical outcomes",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
