// Synthetic multi-budget marginal investment. No patient allocation.
function experiment(){
 const ck=(v,m)=>{if(!v)throw Error(m)};
 // all values fictional; existing donor service must retain a hard floor.
 // Two periods; two budget holders; distinct role resource. No borrowing.
 // package choices: 0 retain, 1 improve A, 2 improve B, 3 both.
 const options=[
 {id:"A",cash:[[3,1],[0,2]],staff:[2,1],gain:[4,1]},
 {id:"B",cash:[[1,2],[2,1]],staff:[1,2],gain:[1,4]}
 ];
 const releases=[
 {id:"none",cash:[[0,0],[0,0]],staff:[0,0],loss:[0,0],donor:0},
 {id:"efficiency",cash:[[0,1],[0,0]],staff:[1,1],loss:[0,0],donor:0},
 {id:"reduction",cash:[[2,1],[0,1]],staff:[2,1],loss:[2,1],donor:2}
 ];
 const sum=x=>x.reduce((s,n)=>s+n,0);
 function evaluate(mask,r,d,mode){
  const chosen=options.filter((_,i)=>mask&(1<<i));
  const cash=Array.from({length:2},(_,h)=>Array.from({length:2},(_,t)=>sum(chosen.map(x=>x.cash[h][t]))));
  const staff=[0,1].map(t=>sum(chosen.map(x=>x.staff[t])));
  const gain=[0,1].map(j=>sum(chosen.map(x=>x.gain[j]))-r.loss[j]);
  const avail=d.cash.map((v,h)=>v.map((n,t)=>n+r.cash[h][t]));
  const cap=d.staff.map((v,t)=>v+r.staff[t]);
  if(r.donor>d.donorSlack)return null;
  let ok;
  if(mode==="exact")ok=cash.every((v,h)=>v.every((n,t)=>n<=avail[h][t]))&&staff.every((n,t)=>n<=cap[t]);
  if(mode==="poolCash")ok=sum(cash.flat())<=sum(avail.flat())&&staff.every((n,t)=>n<=cap[t]);
  if(mode==="poolAll")ok=sum(cash.flat())<=sum(avail.flat())&&sum(staff)<=sum(cap);
  return ok?{mask,release:r.id,gain,cash,staff}:null;
 }
 function solve(d,mode){return releases.flatMap(r=>[0,1,2,3].map(mask=>evaluate(mask,r,d,mode)).filter(Boolean));}
 const dominates=(a,b)=>a.gain.every((n,i)=>n>=b.gain[i])&&a.gain.some((n,i)=>n>b.gain[i]);
 const front=xs=>xs.filter(a=>!xs.some(b=>dominates(b,a)));
 const key=x=>x.mask+":"+x.release;
 const tally={contexts:0,policyChecks:0,exactFeasible:0,pooledCashFalseFeasible:0,pooledAllFalseFeasible:0,contextsCashFalse:0,contextsAllFalse:0,frontierChecks:0,nontrivialTradeoffContexts:0,pooledFrontierUnsupported:0,donorFloorRejects:0,referenceChecks:0};
 const examples={};
 for(const a of [0,2,4])for(const b of [0,2,4])for(const c of [0,2,4])for(const e of [0,2,4])for(const p of [0,2,4])for(const q of [0,2,4])for(const slack of [0,2]){
  const d={cash:[[a,b],[c,e]],staff:[p,q],donorSlack:slack};tally.contexts++;
  const x=solve(d,"exact"),y=solve(d,"poolCash"),z=solve(d,"poolAll");tally.policyChecks+=36;tally.exactFeasible+=x.length;
  const keys=new Set(x.map(key)),ys=new Set(y.map(key)),zs=new Set(z.map(key));
  ck(x.every(v=>ys.has(key(v)))&&y.every(v=>zs.has(key(v))),"relaxation");
  const yf=y.filter(v=>!keys.has(key(v))),zf=z.filter(v=>!keys.has(key(v)));
  tally.pooledCashFalseFeasible+=yf.length;tally.pooledAllFalseFeasible+=zf.length;
  if(yf.length){tally.contextsCashFalse++;examples.cash??={d,policy:yf[0]};}
  if(zf.length){tally.contextsAllFalse++;examples.all??={d,policy:zf[0]};}
  // independent direct cost inequalities
  for(const r of releases)for(let mask=0;mask<4;mask++){
   const A=mask&1?1:0,B=mask&2?1:0;
   const good=r.donor<=slack&&3*A+B<=a+r.cash[0][0]&&A+2*B<=b+r.cash[0][1]&&2*B<=c+r.cash[1][0]&&2*A+B<=e+r.cash[1][1]&&2*A+B<=p+r.staff[0]&&A+2*B<=q+r.staff[1];
   ck(good===keys.has(mask+":"+r.id),"reference");tally.referenceChecks++;
   if(r.donor>slack)tally.donorFloorRejects++;
  }
  const f=front(x),g=front(z);for(const v of x){ck(f.includes(v)||f.some(w=>dominates(w,v)),"finite dominance");tally.frontierChecks++;}
  const distinct=new Set(f.map(v=>v.gain.join(",")));if(distinct.size>1){tally.nontrivialTradeoffContexts++;examples.tradeoff??={d,frontier:f};}
  if(g.some(v=>!keys.has(key(v))))tally.pooledFrontierUnsupported++;
 }
 return {status:"synthetic institutional budget and donor-service resource accounting, not clinical or economic estimates",options,releases,tally,examples};
}
console.log(JSON.stringify(experiment(),null,2));
