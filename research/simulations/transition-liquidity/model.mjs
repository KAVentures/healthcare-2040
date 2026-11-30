function check(x,m){if(!x)throw Error(m)}

function int(x){return Number.isSafeInteger(x)&&Math.abs(x)<=1000000000}

function nonneg(x){return int(x)&&x>=0}

function validate(c){
 check(c&&Array.isArray(c.initial)&&c.initial.length===2&&c.initial.every(nonneg),"initial balances");
 check(Array.isArray(c.periods)&&c.periods.length>0&&c.periods.length<=100,"periods");
 for(const r of c.periods){
  check(Array.isArray(r.net)&&r.net.length===2&&r.net.every(int),"net cash");
  check(Array.isArray(r.floor)&&r.floor.length===2&&r.floor.every(nonneg),"floors");
  check(nonneg(r.toA)&&nonneg(r.toB),"transfer bounds");
 }
}

function solve(c){
 validate(c);
 let a=c.initial[0],b=c.initial[1],lo=0,hi=0;
 const trace=[];
 for(let i=0;i<c.periods.length;i++){
  const r=c.periods[i];a+=r.net[0];b+=r.net[1];
  const required=r.floor[0]-a,allowed=b-r.floor[1],reachableLo=lo-r.toB,reachableHi=hi+r.toA;
  const nextLo=Math.max(required,reachableLo),nextHi=Math.min(allowed,reachableHi);
  trace.push({period:i,pretransfer_A:a,pretransfer_B:b,consolidated:a+b,required_min:required,required_max:allowed,reachable_min:reachableLo,reachable_max:reachableHi,feasible_min:nextLo,feasible_max:nextHi});
  if(nextLo>nextHi)return {feasible:false,first_failure:i,reason:required>allowed?"consolidated_shortfall":required>reachableHi?"A_transfer_limit":"B_transfer_limit",trace,witness:null};
  lo=nextLo;hi=nextHi;
 }
 let s=Math.max(lo,Math.min(hi,0)),witness=[];
 for(let i=c.periods.length-1;i>=0;i--){
  const r=c.periods[i],z=trace[i],prevLo=i?trace[i-1].feasible_min:0,prevHi=i?trace[i-1].feasible_max:0;
  const l=Math.max(prevLo,s-r.toA),h=Math.min(prevHi,s+r.toB);
  check(l<=h,"backtrack nonempty");
  const prev=Math.max(l,Math.min(h,s)),transfer=s-prev;
  check(transfer<=r.toA&&transfer>=-r.toB,"transfer witness");
  const balanceA=z.pretransfer_A+s,balanceB=z.pretransfer_B-s;
  check(balanceA>=r.floor[0]&&balanceB>=r.floor[1],"reserve witness");
  check(balanceA+balanceB===z.consolidated,"consolidation witness");
  witness.push({period:i,transfer_B_to_A:transfer,cumulative_transfer:s,balance_A:balanceA,balance_B:balanceB});s=prev;
 }
 check(s===0,"initial transfer");
 return {feasible:true,first_failure:null,reason:null,trace,witness:witness.reverse()};
}

function grant(c,actor){
 check(actor===0||actor===1,"grant actor");
 const feasible=x=>solve({...c,initial:c.initial.map((v,i)=>v+(i===actor?x:0))}).feasible;
 if(feasible(0))return 0;
 // An account's own maximum cumulative deficit is an adequate bound for that
 // account only if the other account can also be supported under the caps.
 let cumulative=c.initial[actor],bound=0,other=c.initial[1-actor],otherDeficit=0;
 for(const r of c.periods){cumulative+=r.net[actor];other+=r.net[1-actor];bound=Math.max(bound,r.floor[actor]-cumulative);otherDeficit=Math.max(otherDeficit,r.floor[1-actor]-other)}
 const upper=Math.max(0,bound)+Math.max(0,otherDeficit)+c.periods.reduce((n,r)=>n+r.toA+r.toB,0);
 check(upper<=1000000000-c.initial[actor],"grant bound outside input domain");
 if(!feasible(upper))return null;
 let l=0,h=upper;while(l<h){const mid=Math.floor((l+h)/2);if(feasible(mid))h=mid;else l=mid+1}
 check(feasible(l)&&(l===0||!feasible(l-1)),"minimal integer grant");
 return l;
}

function scenario(s){
 const periods=[];
 for(let t=0;t<=10;t++){
  const live=t>=s.delay+1;
  const integration=t===0?s.integration:0;
  const operating=t>0?s.operating:0;
  const realized=live?s.benefit:0;
  const receiving=live?s.receiving:0;
  const external=t===0?s.external:0;
  periods.push({net:[external-integration-operating,realized-receiving],floor:[s.reserve,s.reserve],toA:s.cap,toB:s.reverse});
 }
 return {initial:[s.initialA,s.initialB],periods};
}

function summarize(s){
 const c=scenario(s),r=solve(c);
 const sum=c.periods.reduce((n,z)=>n+z.net[0]+z.net[1],0);
 const totalOpening=c.initial.reduce((a,b)=>a+b,0);
 return {...s,incremental_net_cash:sum,terminal_consolidated:totalOpening+sum,feasible:r.feasible,first_failure:r.first_failure,reason:r.reason,min_initial_grant_A:grant(c,0),min_initial_grant_B:grant(c,1),terminal_A:r.feasible?r.witness.at(-1).balance_A:null,terminal_B:r.feasible?r.witness.at(-1).balance_B:null,total_net_transfer:r.feasible?r.witness.at(-1).cumulative_transfer:null};
}

function grid(){
 const rows=[];
 for(const integration of [40,80,120,160])for(const operating of [5,15,25])for(const benefit of [10,30,50,70])for(const receiving of [0,10,20])for(const delay of [0,2,4])for(const cap of [0,10,30,60]){
  rows.push(summarize({integration,operating,benefit,receiving,delay,cap,reverse:0,external:0,initialA:60,initialB:80,reserve:10}));
 }
 return rows;
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>r[k]===null?"":String(r[k])).join(",")).join("\n")+"\n"}

function exhaustive(c){
 let a=c.initial[0],b=c.initial[1],states=new Set([0]);
 for(const r of c.periods){
  a+=r.net[0];b+=r.net[1];const next=new Set();
  for(const s of states)for(let d=-r.toB;d<=r.toA;d++){const z=s+d;if(a+z>=r.floor[0]&&b-z>=r.floor[1])next.add(z)}
  states=next;if(!states.size)return false;
 }
 return states.size>0;
}

function verify(){
 let n=0;const ck=(x,m)=>{check(x,m);n++};
 for(const a of [0,1,3])for(const b of [0,1,3])for(const x of [-2,0,2])for(const y of [-2,0,2])for(const z of [-2,0,2])for(const w of [-2,0,2])for(const cap of [0,1,2])for(const reverse of [0,1]){
  const c={initial:[a,b],periods:[{net:[x,y],floor:[0,0],toA:cap,toB:reverse},{net:[z,w],floor:[1,0],toA:cap,toB:reverse}]};
  const r=solve(c);ck(r.feasible===exhaustive(c),"enumerated witness equivalence");
  if(r.feasible){let ba=a,bb=b;for(let i=0;i<2;i++){const t=r.witness[i],p=c.periods[i];ba+=p.net[0]+t.transfer_B_to_A;bb+=p.net[1]-t.transfer_B_to_A;ck(ba===t.balance_A&&bb===t.balance_B,"independent witness reconciliation")}}
 }
 const c={initial:[0,0],periods:[{net:[-2,0],floor:[0,0],toA:0,toB:0},{net:[4,0],floor:[0,0],toA:0,toB:0}]};
 ck(!solve(c).feasible,"later receipts cannot fund earlier gap");ck(grant(c,0)===2,"minimal grant");ck(grant(c,1)===null,"wrong account cannot help");
 const d={initial:[0,4],periods:[{net:[-2,0],floor:[0,0],toA:2,toB:0}]};ck(solve(d).feasible,"transfer");ck(solve(d).witness[0].transfer_B_to_A===2,"witness transfer");
 let bad=false;try{solve({...c,initial:[-1,0]})}catch(e){bad=true}ck(bad,"negative initial");
 return n;
}
export {solve,grant,scenario,summarize,grid,csv,verify};
