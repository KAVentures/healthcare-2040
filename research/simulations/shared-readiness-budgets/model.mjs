// Shared preparation cost across contingent portfolios; synthetic research only.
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

function candidateSets(P,e,m,p){
 const unique=new Map(),options=P.grouped[e];
 if(!options.length)return [];
 for(let u=0;u<32;u++){
  if((e&u)!==e)continue;
  const charge=fee(u&~e,p);if(cost(e)+m+charge>P.budget)continue;
  const qs=options.filter(q=>(q.f&u)===q.f&&q.c+m+charge<=P.budget);
  if(!qs.length)continue;
  const bits=qs.reduce((s,q)=>(s|(1<<q.f))>>>0,0);
  const old=unique.get(bits);
  if(!old||charge<old.charge)unique.set(bits,{bits,qs,u,charge});
 }
 const all=[...unique.values()];
 const maximal=all.filter(a=>!all.some(b=>a.bits!==b.bits&&((a.bits&b.bits)>>>0)===a.bits));
 P.stats.resourceSets+=all.length;P.stats.dominatedSets+=all.length-maximal.length;
 return maximal;
}

function branchSet(P,e,m,p){
 const qs=P.grouped[e].filter(q=>q.c+m+fee(q.f&~e,p)<=P.budget);
 return {bits:qs.reduce((s,q)=>(s|(1<<q.f))>>>0,0),qs};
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

function optimize(P,C,sets,relaxed){
 const out=caps.map(()=>({r:Infinity,e:-1,parts:[]}));
 let relaxedR=Infinity;
 for(let e=0;e<32;e++){
  if(!sets[e].length)continue;
  for(const a of sets[e]){
   const F=frontier(P,e,C[e],a);
   for(let k=0;k<4;k++)if(F[k].r<out[k].r)out[k]={...F[k],e,prepared:a.u};
  }
  if(relaxed[e].qs.length)relaxedR=Math.min(relaxedR,frontier(P,e,C[e],relaxed[e])[3].r);
 }
 need(out.every(x=>Number.isFinite(x.r))&&Number.isFinite(relaxedR),"baseline feasible");
 return {out,relaxedR};
}

function assess(P,C,m,p,policy,K){
 const entries=C[policy.e],seen=new Set(),actions=new Set(),branches=[];let worst=0,edges=0,u=policy.e,maxCost=0;
 for(const [subset,f] of policy.parts){
  const q=P.grouped[policy.e].find(x=>x.f===f);need(q&&(q.f&policy.e)===policy.e,"action");
  actions.add(f);u|=f;maxCost=Math.max(maxCost,q.c);
  for(let j=0;j<entries.length;j++)if((subset>>j)&1){
   need(!seen.has(j),"overlap");seen.add(j);branches.push([entries[j][0],f]);
   for(let s=0;s<32;s++)if((entries[j][1]>>>s)&1){need(q.ok[s],"gate");worst=Math.max(worst,q.reg[s]);edges++;}
  }
 }
 const charge=fee(u&~policy.e,p);
 need(seen.size===entries.length&&actions.size<=K&&worst===policy.r&&(u&policy.prepared)===u&&maxCost+m+charge<=P.budget,"policy validation");
 return {edges,distinct:actions.size,branches,u,charge,totalCost:maxCost+m+charge};
}

function abstractExact(a,actions,e,budget,m,p){
 const P={grouped:[actions],budget,stats:{resourceSets:0,dominatedSets:0,partitionSteps:0}},sets=candidateSets(P,e,m,p),n=a[0].length,out=caps.map(()=>Infinity);
 for(const set of sets){
  const M=Array(1<<n);M[0]={r:0,f:-1};
  for(let s=1;s<M.length;s++){
   let best={r:Infinity,f:-1};
   for(const q of set.qs){let r=0;const j=actions.indexOf(q);for(let i=0;i<n;i++)if((s>>i)&1)r=Math.max(r,a[j][i]);if(r<best.r)best={r,f:q.f};}
   M[s]=best;
  }
  const F=partition(M,P.stats);for(let k=0;k<4;k++)out[k]=Math.min(out[k],F[k].r);
 }
 return out;
}

function abstractBrute(a,actions,budget,m,p){
 const n=a[0].length,out=caps.map(()=>Infinity);let policies=0;
 function visit(i,used,u,maxCost,w){
  if(i===n){policies++;if(maxCost+m+fee(u,p)>budget)return;for(let k=0;k<4;k++)if(used.size<=caps[k])out[k]=Math.min(out[k],w);return;}
  for(let j=0;j<a.length;j++){const v=new Set(used);v.add(j);visit(i+1,v,u|actions[j].f,Math.max(maxCost,actions[j].c),Math.max(w,a[j][i]));}
 }
 visit(0,new Set(),0,0,0);return {out,policies};
}

function reference(){
 let state=17,checks=0,policies=0;const next=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n};
 for(let trial=0;trial<1024;trial++){
  const n=1+trial%5,m=1+(trial>>2)%5,maskSet=new Set([0]);while(maskSet.size<m)maskSet.add(next(32));
  const actions=[...maskSet].map(f=>({f,c:cost(f)})),a=actions.map(()=>Array.from({length:n},()=>{const v=next(13);return v===12?Infinity:v}));
  const budget=next(15),measurement=next(3),p=profiles[trial%4],x=abstractExact(a,actions,0,budget,measurement,p),y=abstractBrute(a,actions,budget,measurement,p);
  for(let i=0;i<4;i++){need(x[i]===y.out[i],"brute resource");checks++;}policies+=y.policies;
 }
 return {matrices:1024,checks,policies};
}

function run(rows,d,emit=()=>{}){
 const sets=[];
 for(const kind of ["stock","completion","imbalance","joint"])for(let threshold=0;threshold<3;threshold++)for(const noise of ["exact","flip","missing","blind"])sets.push({kind,threshold,noise,C:cells(rows,d,kind,threshold,noise)});
 const counts={matched:0,profileEvaluations:0,capEvaluations:0,directEdges:0,capChecks:0,feeChecks:0,relaxationChecks:0,blindChecks:0,freeInformation:0,freeTwoRetains:0,penaltyConfigurations:0,informationConfigurations:0,twoRetains:0,threeRetains:0,relaxationGap:0,maxReadinessPenalty:0,maxRelaxationGap:0,positiveReadinessWitness:0,earlyChanges:0,cellScans:0,partitionSteps:0,uniqueFrontiers:0,resourceSets:0,dominatedSets:0};
 const by=profiles.map(()=>({n:0,penalty:0,information:0,twoRetains:0,threeRetains:0,relaxationGap:0,positiveReadiness:0,maxPenalty:0,maxRelaxation:0})),examples={};
 for(const budget of [3,5,7,9])for(const tol of [0,2])for(const t of [0,5])for(const b of [1,3])for(const prefix of [false,true]){
  const P=setup(rows,d,budget,tol,t,b,prefix);
  for(const m of [0,1,2]){
   const banks=profiles.map(p=>({common:Array.from({length:32},(_,e)=>candidateSets(P,e,m,p)),relaxed:Array.from({length:32},(_,e)=>branchSet(P,e,m,p))}));
   const blind=Array(4).fill(null);
   for(const {kind,threshold,noise,C} of sets){
    counts.matched++;let zero=null,previous=null,early0=null;
    for(let i=0;i<profiles.length;i++){
     const {out:R,relaxedR}=optimize(P,C,banks[i].common,banks[i].relaxed),r=R.map(x=>x.r),a=R.map((x,k)=>assess(P,C,m,profiles[i],x,caps[k]));
     need(r[0]>=r[1]&&r[1]>=r[2]&&r[2]>=r[3],"caps");counts.capChecks+=3;
     if(previous){for(let k=0;k<4;k++)need(r[k]>=previous[k],"fee monotone");counts.feeChecks+=4;}
     if(!zero){zero=r;early0=R[3].e;counts.freeInformation+=Number(r[0]>r[3]);counts.freeTwoRetains+=Number(r[1]===r[3]);}
     if(blind[i]===null)blind[i]=r[0];need(r[0]===blind[i],"one portfolio blind");counts.blindChecks++;
     if(noise==="blind"){need(r.every(x=>x===blind[i]),"blind no info");counts.blindChecks++;}
     need(relaxedR<=r[3]&&relaxedR>=zero[3],"relaxation sandwich");counts.relaxationChecks+=2;
     if(i===0)need(relaxedR===r[3],"zero equality");
     counts.profileEvaluations++;counts.capEvaluations+=4;counts.directEdges+=a.reduce((s,x)=>s+x.edges,0);
     const penalty=r[3]-zero[3],gap=r[3]-relaxedR,info=r[0]-r[3],positive=a[3].charge>0;
     counts.penaltyConfigurations+=Number(penalty>0);counts.informationConfigurations+=Number(info>0);counts.twoRetains+=Number(r[1]===r[3]);counts.threeRetains+=Number(r[2]===r[3]);counts.relaxationGap+=Number(gap>0);counts.positiveReadinessWitness+=Number(positive);counts.earlyChanges+=Number(R[3].e!==early0);
     counts.maxReadinessPenalty=Math.max(counts.maxReadinessPenalty,penalty);counts.maxRelaxationGap=Math.max(counts.maxRelaxationGap,gap);
     const z=by[i];z.n++;z.penalty+=Number(penalty>0);z.information+=Number(info>0);z.twoRetains+=Number(r[1]===r[3]);z.threeRetains+=Number(r[2]===r[3]);z.relaxationGap+=Number(gap>0);z.positiveReadiness+=Number(positive);z.maxPenalty=Math.max(z.maxPenalty,penalty);z.maxRelaxation=Math.max(z.maxRelaxation,gap);
     const rec={d,budget,tol,t,b,prefix,m,kind,threshold,noise,profile:i,regrets:r,zero:zero[3],relaxedR,penalty,gap,early:R.map(x=>x.e),witness:a};
     if(!examples.penalty||penalty>examples.penalty.penalty)examples.penalty=rec;
     if(!examples.relaxation||gap>examples.relaxation.gap)examples.relaxation=rec;
     if(!examples.information||info>examples.information.regrets[0]-examples.information.regrets[3])examples.information=rec;
     emit([d,budget,tol,t,b,Number(prefix),m,kind,threshold,noise,i,...r,zero[3],relaxedR,...R.map(x=>x.e),...a.map(x=>x.u),...a.map(x=>x.charge),...a.map(x=>x.totalCost),...a.map(x=>x.branches.map(z=>z.join(":")).join("|"))].join(","));
     previous=r;
    }
   }
  }
  for(const [k,v] of Object.entries(P.stats))counts[k]+=v;
 }
 return {counts,by,examples};
}
const ref=reference(),byDelay={},totals={},byProfile=profiles.map(()=>({}));
for(const d of [1,3,7,14]){
 const rows=[],r=run(parse(readFileSync(new URL("../staged-hospital-investment/pathway-delay-"+d+".csv",import.meta.url),"utf8"),d),d,line=>{if(process.argv.includes("--csv"))rows.push(line)});
 byDelay[d]=r;
 for(const [k,v] of Object.entries(r.counts))totals[k]=k.startsWith("max")?Math.max(totals[k]||0,v):(totals[k]||0)+v;
 r.by.forEach((v,i)=>{for(const [k,n] of Object.entries(v))byProfile[i][k]=k.startsWith("max")?Math.max(byProfile[i][k]||0,n):(byProfile[i][k]||0)+n;});
 if(process.argv.includes("--csv"))writeFileSync(new URL("./readiness-delay-"+d+".csv",import.meta.url),"delay,budget,tolerance,terminal_weight,boarding_weight,prefix_gate,measurement_cost,indicator,threshold,noise,readiness_profile,regret_k1,regret_k2,regret_k3,regret_k5,zero_fee_regret,branch_only_regret,early_k1,early_k2,early_k3,early_k5,union_k1,union_k2,union_k3,union_k5,fee_k1,fee_k2,fee_k3,fee_k5,worst_cost_k1,worst_cost_k2,worst_cost_k3,worst_cost_k5,branches_k1,branches_k2,branches_k3,branches_k5\n"+rows.join("\n")+"\n");
}
need(totals.matched===36864&&totals.capEvaluations===589824&&totals.freeInformation===124&&totals.freeTwoRetains===36864,"grid/regression");
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify({ref,totals,byProfile,byDelay},null,2)+"\n");
console.log(JSON.stringify({ref,totals,byProfile},null,2));
