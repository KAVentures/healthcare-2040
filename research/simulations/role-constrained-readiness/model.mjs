// Role-specific preparation and activation ledgers; fictional hospital data only.
import {readFileSync,writeFileSync} from "node:fs";
const profiles=[[0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[3,3,3,3,3]],caps=[1,2,3,5];
function need(v,m){if(!v)throw Error(m)}

function cost(mask){return [2,2,3,3,2].reduce((s,c,i)=>s+((mask>>i)&1)*c,0)}

function fee(mask,p){let v=0;for(let i=0;i<5;i++)if((mask>>i)&1)v+=p[i];return v}

function parse(csv,d){
 const lines=csv.trim().split("\n"),header="scenario,early_mask,final_mask,delay,cost,arrivals_a,arrivals_b,completed_a,completed_b,stock_a,stock_b,assessment_a,assessment_b,boarding_a,boarding_b,ready_a,ready_b,terminal_a,terminal_b,prefix_completed_a,prefix_completed_b,prefix_stock_a,prefix_stock_b,max_occupancy,assessment_count,transfers";
 need(lines.shift()===header,"schema");const rows=Array.from({length:32},()=>new Map()),prefix=Array.from({length:32},()=>new Map());
 for(const line of lines){
  const v=line.split(",").map(Number);need(v.length===26&&v.every(x=>Number.isSafeInteger(x)&&x>=0),"row");
  const [s,e,f,delay,c,aa,ab,ca,cb,sa,sb,xa,xb,ba,bb,ra,rb,ta,tb,pa,pb,qa,qb]=v;
  need(s<32&&e<32&&f<32&&(e&f)===e&&delay===d&&c===cost(f),"schedule");need(aa===ca+ta&&ab===cb+tb,"conservation");need(pa<=ca&&pb<=cb&&qa<=sa&&qb<=sb,"prefix bounds");
  const key=e*32+f;need(!rows[s].has(key),"duplicate");rows[s].set(key,{s,e,f,c,ca,cb,sa,sb,ba,bb,ta,tb,pa,pb,qa,qb});
  const p=[pa,pb,qa,qb].join(":");if(prefix[s].has(e))need(prefix[s].get(e)===p,"future leakage");else prefix[s].set(e,p);
 }
 for(let s=0;s<32;s++)need(rows[s].size===243&&prefix[s].size===32,"missing rows");
 return rows;
}

function cells(rows,d,kind,t,noise){
 const n=kind==="joint"?4:2,out=[];
 for(let e=0;e<32;e++){
  const map=new Map();
  for(let s=0;s<32;s++){
   const r=rows[s].get(e*32+e),a=Number(r.qa+r.qb>=[20,30,40][t]*d),b=Number(r.pa+r.pb>=[16,20,24][t]*d),c=Number(Math.abs(r.qa-r.qb)>=[2,4,6][t]*d);
   const y=kind==="stock"?a:kind==="completion"?b:kind==="imbalance"?c:2*a+b,ys=[y];
   if(noise==="blind"){for(let j=0;j<=n;j++)ys.push(j);}
   else if(noise!=="exact"){
    if(s&1)ys.push(kind==="joint"?y^2:y^1);
    if(kind==="joint"&&(s&16))ys.push(y^1);
    if(noise==="missing"&&(s&17))ys.push(n);
   }
   for(const z of ys)map.set(z,((map.get(z)||0)|(1<<s))>>>0);
  }
  out.push([...map.entries()].sort((a,b)=>a[0]-b[0]));
 }
 return out;
}

function setup(rows,d,budget,tol,t,b,prefix){
 const grouped=Array.from({length:32},()=>[]),oracle=Array(32).fill(Infinity);
 for(let e=0;e<32;e++)for(let f=0;f<32;f++)if((e&f)===e&&cost(f)<=budget){
  const loss=[],ok=[];
  for(let s=0;s<32;s++){
   const r=rows[s].get(e*32+f),base=rows[s].get(0);
   const v=r.sa+r.sb+t*(r.ta+r.tb)+(b-1)*(r.ba+r.bb);
   const g=r.ca>=base.ca-tol&&r.cb>=base.cb-tol&&r.sa<=base.sa+28*tol&&r.sb<=base.sb+28*tol&&(!prefix||(r.pa>=base.pa-tol&&r.pb>=base.pb-tol&&r.qa<=base.qa+d*tol&&r.qb<=base.qb+d*tol));
   loss.push(v);ok.push(g);if(g)oracle[s]=Math.min(oracle[s],v);
  }
  grouped[e].push({f,c:cost(f),loss,ok});
 }
 need(oracle.every(Number.isFinite),"oracle");
 for(const a of grouped)for(const q of a)q.reg=q.loss.map((v,s)=>v-oracle[s]);
 return {grouped,oracle,budget,cellCache:new Map(),frontCache:new Map(),stats:{cellScans:0,partitionSteps:0,uniqueFrontiers:0,resourceSets:0,dominatedSets:0}};
}

function partition(matrix,stats){
 const full=matrix.length-1,n=Math.log2(matrix.length),memo=new Map();
 function solve(mask,k){
  if(!mask)return {r:0,parts:[]};
  if(!k)return {r:Infinity,parts:[]};
  if(k===1)return {r:matrix[mask].r,parts:[[mask,matrix[mask].f]]};
  const key=mask+":"+k;if(memo.has(key))return memo.get(key);
  let best={r:Infinity,parts:[]};const first=mask&-mask;
  for(let sub=mask;sub;sub=(sub-1)&mask){
   if(!(sub&first))continue;stats.partitionSteps++;
   const a=matrix[sub];if(!Number.isFinite(a.r))continue;
   const b=solve(mask^sub,k-1),r=Math.max(a.r,b.r);
   if(r<best.r)best={r,parts:[[sub,a.f],...b.parts]};
  }
  memo.set(key,best);return best;
 }
 return caps.map(k=>solve(full,Math.min(k,n)));
}

function optionReg(P,e,q,mask){
 const key=e+":"+q.f+":"+mask;if(P.cellCache.has(key))return P.cellCache.get(key);
 let r=0;for(let s=0;s<32;s++)if((mask>>>s)&1){P.stats.cellScans++;if(!q.ok[s]){r=Infinity;break;}r=Math.max(r,q.reg[s]);}
 P.cellCache.set(key,r);return r;
}

function frontier(P,e,entries,set){
 const key=e+":"+set.bits+":"+entries.map(x=>x[1]).join(":");
 if(P.frontCache.has(key))return P.frontCache.get(key);
 const N=1<<entries.length,matrix=Array(N),unions=Array(N).fill(0);matrix[0]={r:0,f:-1};
 for(let mask=1;mask<N;mask++){
  const bit=mask&-mask,i=31-Math.clz32(bit);unions[mask]=(unions[mask^bit]|entries[i][1])>>>0;
  let best={r:Infinity,f:-1};
  for(const q of set.qs){const r=optionReg(P,e,q,unions[mask]);if(r<best.r)best={r,f:q.f};}
  matrix[mask]=best;
 }
 const F=partition(matrix,P.stats);
 need(F[3].r===Math.max(...entries.map((_,i)=>matrix[1<<i].r)),"unrestricted cell optimum");
 P.stats.uniqueFrontiers++;P.frontCache.set(key,F);return F;
}


const limits=[
 {early:[99,99],late:[99,99]},
 {early:[10,9],late:[12,10]},
 {early:[6,5],late:[8,6]},
 {early:[3,3],late:[5,4]}
];
const earlyLoads=[[3,2,1,1,2],[3,1,1,2,1]];
const preparationLoads=[[2,1,1,2,1],[2,1,1,1,1]];
const activationLoads=[[2,2,3,2,2],[2,1,1,2,1]];
function loads(e,u,f,m){
 return {early:earlyLoads.map(p=>fee(e,p)+m),late:preparationLoads.map((p,i)=>fee(u&~e,p)+fee(f&~e,activationLoads[i]))};
}
function allowed(x,L,pooled){
 return ["early","late"].every(k=>pooled?x[k][0]+x[k][1]<=L[k][0]+L[k][1]:x[k].every((v,i)=>v<=L[k][i]));
}
function banksFor(P,e,m,p,L,pooled){
 const unique=new Map();
 for(let u=0;u<32;u++){
  if((e&u)!==e)continue;
  const charge=fee(u&~e,p);
  const qs=P.grouped[e].filter(q=>(q.f&u)===q.f&&q.c+m+charge<=P.budget&&allowed(loads(e,u,q.f,m),L,pooled));
  if(!qs.length)continue;
  const bits=qs.reduce((s,q)=>(s|(1<<q.f))>>>0,0);
  if(!unique.has(bits))unique.set(bits,{bits,qs,u});
 }
 const all=[...unique.values()];
 return all.filter(a=>!all.some(b=>a.bits!==b.bits&&((a.bits&b.bits)>>>0)===a.bits));
}
function choose(P,C,banks){
 const out=caps.map(()=>({r:Infinity,e:-1,parts:[]}));
 for(let e=0;e<32;e++)for(const a of banks[e]){
  const F=frontier(P,e,C[e],a);
  for(let k=0;k<4;k++)if(F[k].r<out[k].r)out[k]={...F[k],e,prepared:a.u};
 }
 return out;
}
function audit(P,C,m,p,L,policy,K,pooled){
 need(Number.isFinite(policy.r),"infeasible hospital policy");
 const entries=C[policy.e],seen=new Set(),actions=new Set(),branches=[];
 let worst=0,edges=0,u=policy.e,maxCost=0;
 for(const [subset,f] of policy.parts){
  const q=P.grouped[policy.e].find(x=>x.f===f);need(q&&(q.f&policy.e)===policy.e,"action");
  actions.add(f);u|=f;maxCost=Math.max(maxCost,q.c);
  for(let j=0;j<entries.length;j++)if((subset>>j)&1){
   need(!seen.has(j),"overlap");seen.add(j);branches.push([entries[j][0],f]);
   for(let s=0;s<32;s++)if((entries[j][1]>>>s)&1){need(q.ok[s],"gate");worst=Math.max(worst,q.reg[s]);edges++;}
  }
 }
 const charge=fee(u&~policy.e,p),vectors=[...actions].map(f=>loads(policy.e,u,f,m));
 need(seen.size===entries.length&&actions.size<=K&&worst===policy.r&&(u&policy.prepared)===u&&maxCost+m+charge<=P.budget&&vectors.every(x=>allowed(x,L,pooled)),"policy validation");
 return {edges,distinct:actions.size,branches,u,charge,totalCost:maxCost+m+charge,early:policy.e,strict:vectors.every(x=>allowed(x,L,false)),vectors};
}
function reference(){
 let state=583,checks=0,policies=0,strictGaps=0,nonzeroEarly=0;
 const next=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>8)%n;};
 for(let trial=0;trial<2048;trial++){
  const e=next(32),n=1+next(5),max=1+next(5),options=[e];
  const possible=Array.from({length:32},(_,i)=>i).filter(f=>(f&e)===e&&f!==e);
  while(options.length<max&&possible.length)options.push(possible.splice(next(possible.length),1)[0]);
  const actions=options.map(f=>({f,c:cost(f)})),a=actions.map(()=>Array.from({length:n},()=>{const v=next(13);return v===12?Infinity:v;}));
  const budget=next(15),m=next(3),p=profiles[next(4)],L=limits[next(4)];
  if(e)nonzeroEarly++;
  const P={grouped:Array.from({length:32},()=>[]),budget,stats:{partitionSteps:0}};P.grouped[e]=actions;
  for(const pooled of [false,true]){
   const exact=caps.map(()=>Infinity),brute=caps.map(()=>Infinity);
   for(const set of banksFor(P,e,m,p,L,pooled)){
    const M=Array(1<<n);M[0]={r:0,f:-1};
    for(let s=1;s<M.length;s++){
     let best={r:Infinity,f:-1};
     for(const q of set.qs){let r=0;const j=actions.indexOf(q);for(let i=0;i<n;i++)if((s>>i)&1)r=Math.max(r,a[j][i]);if(r<best.r)best={r,f:q.f};}
     M[s]=best;
    }
    const F=partition(M,P.stats);for(let k=0;k<4;k++)exact[k]=Math.min(exact[k],F[k].r);
   }
   function visit(i,used,u,maxCost,w){
    if(i===n){policies++;if(maxCost+m+fee(u&~e,p)>budget)return;
     // Independent direct accounting with explicit loops, not the solver's load function.
     for(const j of used){
      const f=actions[j].f,early=[m,m],late=[0,0];
      for(let bit=0;bit<5;bit++)for(let role=0;role<2;role++){
       if((e>>bit)&1)early[role]+=earlyLoads[role][bit];
       else {if((u>>bit)&1)late[role]+=preparationLoads[role][bit];if((f>>bit)&1)late[role]+=activationLoads[role][bit];}
      }
      if(pooled?(early[0]+early[1]>L.early[0]+L.early[1]||late[0]+late[1]>L.late[0]+L.late[1]):early.some((x,r)=>x>L.early[r])||late.some((x,r)=>x>L.late[r]))return;
     }
     for(let k=0;k<4;k++)if(used.size<=caps[k])brute[k]=Math.min(brute[k],w);return;
    }
    for(let j=0;j<a.length;j++){const v=new Set(used);v.add(j);visit(i+1,v,u|actions[j].f,Math.max(maxCost,actions[j].c),Math.max(w,a[j][i]));}
   }
   visit(0,new Set(),e,0,0);
   for(let k=0;k<4;k++){need(exact[k]===brute[k],"reference");checks++;}
   if(!pooled)strictGaps+=Number(!Number.isFinite(exact[3]));
  }
 }
 return {matrices:2048,nonzeroEarly,checks,policies,strictInfeasible:strictGaps};
}
function run(rows,d){
 const sets=[];
 for(const kind of ["stock","completion","imbalance","joint"])for(let threshold=0;threshold<3;threshold++)for(const noise of ["exact","flip","missing","blind"])sets.push({kind,threshold,noise,C:cells(rows,d,kind,threshold,noise)});
 const counts={matched:0,feeSettings:0,roleSettings:0,decisions:0,pooledDecisions:0,edges:0,capChecks:0,resourceChecks:0,feeChecks:0,relaxationChecks:0,blindChecks:0,financialInformation:0,financialTwoRetains:0,resourcePenalty:0,pooledGap:0,pooledInvalidWitness:0,information:0,twoRetains:0,maxPenalty:0,maxGap:0,partitionSteps:0,uniqueFrontiers:0,cellScans:0},by=limits.map(()=>({n:0,penalty:0,gap:0,invalid:0,info:0,twoRetains:0,maxPenalty:0,maxGap:0})),examples={};
 for(const budget of [3,5,7,9])for(const tol of [0,2])for(const t of [0,5])for(const b of [1,3])for(const prefix of [false,true]){
  const P=setup(rows,d,budget,tol,t,b,prefix);
  for(const m of [0,1,2]){
   const banks=profiles.map(p=>limits.map(L=>({strict:Array.from({length:32},(_,e)=>banksFor(P,e,m,p,L,false)),pooled:Array.from({length:32},(_,e)=>banksFor(P,e,m,p,L,true))})));
   const blind=profiles.map(()=>limits.map(()=>null));
   for(const {kind,threshold,noise,C} of sets){
    counts.matched++;let lastFee=null;
    for(let i=0;i<profiles.length;i++){
     counts.feeSettings++;let financial=null,prev=null;const currentFee=[];
     for(let j=0;j<limits.length;j++){
      const p=profiles[i],L=limits[j],R=choose(P,C,banks[i][j].strict),r=R.map(x=>x.r);
      const Q=choose(P,C,banks[i][j].pooled),q=Q.map(x=>x.r);
      need(r.every(Number.isFinite)&&q.every(Number.isFinite),"baseline");
      const a=R.map((x,k)=>audit(P,C,m,p,L,x,caps[k],false));
      const pa=audit(P,C,m,p,L,Q[3],5,true);
      counts.roleSettings++;counts.decisions+=4;counts.pooledDecisions+=4;counts.edges+=a.reduce((s,x)=>s+x.edges,pa.edges);
      for(let k=1;k<4;k++){need(r[k]<=r[k-1]&&q[k]<=q[k-1],"cap");counts.capChecks+=2;}
      if(!financial){financial=r;need(r.every((v,k)=>v===q[k]),"unbounded equal");counts.financialInformation+=Number(r[0]>r[3]);counts.financialTwoRetains+=Number(r[1]===r[3]);}
      if(prev)for(let k=0;k<4;k++){need(r[k]>=prev[k],"capacity monotonicity");counts.resourceChecks++;}
      if(lastFee)for(let k=0;k<4;k++){need(r[k]>=lastFee[j][k],"fee monotonicity");counts.feeChecks++;}
      for(let k=0;k<4;k++){need(q[k]<=r[k]&&q[k]>=financial[k],"pool bounds");counts.relaxationChecks+=2;}
      if(blind[i][j]===null)blind[i][j]=r[0];need(r[0]===blind[i][j],"single action");counts.blindChecks++;
      if(noise==="blind"){need(r.every(x=>x===r[0]),"blind");counts.blindChecks++;}
      const penalty=r[3]-financial[3],gap=r[3]-q[3],info=r[0]-r[3],invalid=Number(!pa.strict);
      if(gap>0)need(invalid,"strictly better pooled must violate role constraint");
      counts.resourcePenalty+=Number(penalty>0);counts.pooledGap+=Number(gap>0);counts.pooledInvalidWitness+=invalid;counts.information+=Number(info>0);counts.twoRetains+=Number(r[1]===r[3]);counts.maxPenalty=Math.max(counts.maxPenalty,penalty);counts.maxGap=Math.max(counts.maxGap,gap);
      const z=by[j];z.n++;z.penalty+=Number(penalty>0);z.gap+=Number(gap>0);z.invalid+=invalid;z.info+=Number(info>0);z.twoRetains+=Number(r[1]===r[3]);z.maxPenalty=Math.max(z.maxPenalty,penalty);z.maxGap=Math.max(z.maxGap,gap);
      const rec={d,budget,tol,t,b,prefix,m,kind,threshold,noise,fee:i,roleLimit:j,regrets:r,pooled:q,financial,penalty,gap,strict:a[3],pooledWitness:pa};
      if(!examples.penalty||penalty>examples.penalty.penalty)examples.penalty=rec;
      if(!examples.gap||gap>examples.gap.gap)examples.gap=rec;
      prev=r;currentFee.push(r);
     }
     lastFee=currentFee;
    }
   }
  }
  for(const k of ["partitionSteps","uniqueFrontiers","cellScans"])counts[k]+=P.stats[k];
 }
 return {counts,by,examples};
}

const d=Number(process.argv[2]);
if(process.argv[2]==="reference")console.log(JSON.stringify(reference(),null,2));
else {
 need([1,3,7,14].includes(d),"delay argument");
 const rows=parse(readFileSync(new URL("../staged-hospital-investment/pathway-delay-"+d+".csv",import.meta.url),"utf8"),d);
 const result=run(rows,d);
 writeFileSync(new URL("./summary-delay-"+d+".json",import.meta.url),JSON.stringify(result,null,2)+"\n");
 console.log(JSON.stringify(result.counts,null,2));
}
