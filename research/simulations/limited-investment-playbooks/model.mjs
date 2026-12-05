// Limited recourse menus for synthetic hospital investment; no clinical data.
import {readFileSync,writeFileSync} from "node:fs";
function need(v,m){if(!v)throw Error(m)}

function cost(mask){return [2,2,3,3,2].reduce((s,c,i)=>s+((mask>>i)&1)*c,0)}

function parse(csv,d){
 const lines=csv.trim().split("\n"),header="scenario,early_mask,final_mask,delay,cost,arrivals_a,arrivals_b,completed_a,completed_b,stock_a,stock_b,assessment_a,assessment_b,boarding_a,boarding_b,ready_a,ready_b,terminal_a,terminal_b,prefix_completed_a,prefix_completed_b,prefix_stock_a,prefix_stock_b,max_occupancy,assessment_count,transfers";
 need(lines.shift()===header,"schema");const rows=Array.from({length:32},()=>new Map()),prefix=Array.from({length:32},()=>new Map());let checks=0;
 for(const line of lines){
  const v=line.split(",").map(Number);need(v.length===26&&v.every(x=>Number.isSafeInteger(x)&&x>=0),"row");
  const [s,e,f,delay,c,aa,ab,ca,cb,sa,sb,xa,xb,ba,bb,ra,rb,ta,tb,pa,pb,qa,qb]=v;
  need(s<32&&e<32&&f<32&&(e&f)===e&&delay===d&&c===cost(f),"schedule");need(aa===ca+ta&&ab===cb+tb,"conservation");need(pa<=ca&&pb<=cb&&qa<=sa&&qb<=sb,"prefix bounds");
  const key=e*32+f;need(!rows[s].has(key),"duplicate");rows[s].set(key,{s,e,f,c,ca,cb,sa,sb,ba,bb,ta,tb,pa,pb,qa,qb});
  const p=[pa,pb,qa,qb].join(":");if(prefix[s].has(e))need(prefix[s].get(e)===p,"future leakage");else prefix[s].set(e,p);
  checks++;
 }
 for(let s=0;s<32;s++)need(rows[s].size===243&&prefix[s].size===32,"missing rows");
 return {rows,checks};
}

function cells(rows,d,kind,t,noise){
 const n=kind==="joint"?4:2,out=[];
 for(let e=0;e<32;e++){
  const map=new Map();
  for(let s=0;s<32;s++){
   const r=rows[s].get(e*32+e),a=Number(r.qa+r.qb>=[20,30,40][t]*d),b=Number(r.pa+r.pb>=[16,20,24][t]*d),c=Number(Math.abs(r.qa-r.qb)>=[2,4,6][t]*d);
   const y=kind==="stock"?a:kind==="completion"?b:kind==="imbalance"?c:2*a+b;
   const ys=[y];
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
 return {grouped,oracle,budget,cache:new Map(),evaluations:0,partitions:0,frontiers:new Map()};
}

function bestCell(P,e,mask,m){
 const key=e+":"+mask+":"+m;if(P.cache.has(key))return P.cache.get(key);
 let best={r:Infinity,f:-1};
 for(const q of P.grouped[e]){
  if(q.c+m>P.budget)continue;P.evaluations++;let r=0,ok=true;
  for(let s=0;s<32;s++)if((mask>>>s)&1){if(!q.ok[s]){ok=false;break;}r=Math.max(r,q.reg[s]);}
  if(ok&&(r<best.r||(r===best.r&&q.f<best.f)))best={r,f:q.f};
 }
 P.cache.set(key,best);return best;
}

function partition(matrix,stats){
 // matrix[nonempty label subset] holds the best one-playbook regret and action.
 const full=matrix.length-1, n=Math.log2(matrix.length),memo=new Map();
 function solve(mask,k){
  if(!mask)return {r:0,parts:[]};
  if(!k)return {r:Infinity,parts:[]};
  if(k===1)return {r:matrix[mask].r,parts:[[mask,matrix[mask].f]]};
  const key=mask+":"+k;if(memo.has(key))return memo.get(key);
  let best={r:Infinity,parts:[]};const first=mask&-mask;
  for(let sub=mask;sub;sub=(sub-1)&mask){
   if(!(sub&first))continue;stats.partitions++;
   const a=matrix[sub];if(!Number.isFinite(a.r))continue;
   const b=solve(mask^sub,k-1),r=Math.max(a.r,b.r);
   if(r<best.r)best={r,parts:[[sub,a.f],...b.parts]};
  }
  memo.set(key,best);return best;
 }
 return [1,2,3,5].map(k=>solve(full,Math.min(k,n)));
}

function earlyFrontier(P,e,entries,m){
 const signature=e+":"+m+":"+entries.map(x=>x[1]).join(":");
 if(P.frontiers.has(signature))return P.frontiers.get(signature);
 const matrix=Array(1<<entries.length);matrix[0]={r:0,f:-1};const unions=Array(matrix.length).fill(0);
 for(let mask=1;mask<matrix.length;mask++){
  const bit=mask&-mask,i=31-Math.clz32(bit);unions[mask]=(unions[mask^bit]|entries[i][1])>>>0;
  matrix[mask]=bestCell(P,e,unions[mask],m);
 }
 const frontier=partition(matrix,P),free=Math.max(...entries.map((_,i)=>matrix[1<<i].r));
 need(frontier[3].r===free,"unrestricted cell optimum");need(frontier[0].r===bestCell(P,e,4294967295,m).r,"single action equals blind");
 P.frontiers.set(signature,frontier);return frontier;
}

function optimize(P,C,m){
 const out=Array.from({length:4},()=>({r:Infinity,e:-1,parts:[]}));
 for(let e=0;e<32;e++){
  if(cost(e)+m>P.budget)continue;
  const F=earlyFrontier(P,e,C[e],m);
  for(let k=0;k<4;k++)if(F[k].r<out[k].r)out[k]={...F[k],e};
 }
 need(out.every(x=>Number.isFinite(x.r)),"no feasible policy");return out;
}

function assess(P,C,m,policy,K){
 const entries=C[policy.e],seen=new Set(),actions=new Set(),branches=[];let worst=0,edges=0;
 for(const [subset,f] of policy.parts){
  const q=P.grouped[policy.e].find(x=>x.f===f);need(q&&q.c+m<=P.budget,"budget");
  actions.add(f);
  for(let j=0;j<entries.length;j++)if((subset>>j)&1){
   need(!seen.has(j),"overlap");seen.add(j);branches.push([entries[j][0],f]);
   for(let s=0;s<32;s++)if((entries[j][1]>>>s)&1){need(q.ok[s],"gate");worst=Math.max(worst,q.reg[s]);edges++;}
  }
 }
 need(seen.size===entries.length&&actions.size<=K&&worst===policy.r,"policy validation");
 return {edges,distinct:actions.size,branches};
}

function directMatrix(a){
 const n=a[0].length,M=Array(1<<n);M[0]={r:0,f:-1};
 for(let s=1;s<M.length;s++){
  let best={r:Infinity,f:-1};
  for(let j=0;j<a.length;j++){
   let r=0;for(let i=0;i<n;i++)if((s>>i)&1)r=Math.max(r,a[j][i]);
   if(r<best.r)best={r,f:j};
  }
  M[s]=best;
 }
 return M;
}

function bruteMatrix(a){
 const n=a[0].length,out=Array(4).fill(Infinity),caps=[1,2,3,5];let policies=0;
 function visit(i,used,w){
  if(i===n){policies++;for(let k=0;k<4;k++)if(used.size<=caps[k])out[k]=Math.min(out[k],w);return;}
  for(let j=0;j<a.length;j++){const v=new Set(used);v.add(j);visit(i+1,v,Math.max(w,a[j][i]));}
 }
 visit(0,new Set(),0);return {out,policies};
}

function reference(){
 let state=17,checks=0,policies=0,partitions=0;
 const next=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n};
 for(let trial=0;trial<512;trial++){
  const n=1+trial%5,m=1+(trial>>2)%5,a=Array.from({length:m},()=>Array.from({length:n},()=>{const v=next(13);return v===12?Infinity:v}));
  const stats={partitions:0},x=partition(directMatrix(a),stats),y=bruteMatrix(a);
  for(let i=0;i<4;i++){need(x[i].r===y.out[i],"brute partition");checks++;}
  partitions+=stats.partitions;policies+=y.policies;
 }
 return {matrices:512,checks,policies,partitions};
}

function run(rows,d,emit=()=>{}){
 const sets=[];
 for(const kind of ["stock","completion","imbalance","joint"])for(let threshold=0;threshold<3;threshold++)for(const noise of ["exact","flip","missing","blind"])sets.push({kind,threshold,noise,C:cells(rows,d,kind,threshold,noise)});
 const counts={matched:0,capEvaluations:0,directEdges:0,monotonicityChecks:0,blindChecks:0,unrestrictedInformation:0,twoRetains:0,threeRetains:0,twoImprovesOne:0,threeImprovesTwo:0,fiveImprovesThree:0,infoRetainedTwo:0,infoRetainedThree:0,maxTwoPenalty:0,maxThreePenalty:0,candidateEvaluations:0,partitionSteps:0,distinctOne:0,distinctTwo:0,distinctThree:0,distinctFive:0};
 const by={},examples={};const caps=[1,2,3,5];
 for(const budget of [3,5,7,9])for(const tol of [0,2])for(const t of [0,5])for(const b of [1,3])for(const prefix of [false,true]){
  const P=setup(rows,d,budget,tol,t,b,prefix);
  for(const m of [0,1,2]){
   let blind=null;
   for(const {kind,threshold,noise,C} of sets){
    const R=optimize(P,C,m),r=R.map(x=>x.r),a=R.map((x,i)=>assess(P,C,m,x,caps[i]));
    need(r[0]>=r[1]&&r[1]>=r[2]&&r[2]>=r[3],"nested caps");counts.monotonicityChecks+=3;
    if(blind===null)blind=r[0];need(r[0]===blind,"blind independent of signal");counts.blindChecks++;
    if(noise==="blind"){need(r.every(x=>x===blind),"blind no info");counts.blindChecks++;}
    counts.matched++;counts.capEvaluations+=4;counts.directEdges+=a.reduce((s,x)=>s+x.edges,0);
    counts.distinctOne+=a[0].distinct;counts.distinctTwo+=a[1].distinct;counts.distinctThree+=a[2].distinct;counts.distinctFive+=a[3].distinct;
    const gain=r[0]-r[3],two=r[1]-r[3],three=r[2]-r[3];
    counts.unrestrictedInformation+=Number(gain>0);counts.twoRetains+=Number(two===0);counts.threeRetains+=Number(three===0);
    counts.twoImprovesOne+=Number(r[1]<r[0]);counts.threeImprovesTwo+=Number(r[2]<r[1]);counts.fiveImprovesThree+=Number(r[3]<r[2]);
    counts.infoRetainedTwo+=Number(gain>0&&two===0);counts.infoRetainedThree+=Number(gain>0&&three===0);
    counts.maxTwoPenalty=Math.max(counts.maxTwoPenalty,two);counts.maxThreePenalty=Math.max(counts.maxThreePenalty,three);
    const key=kind+":"+noise,v=by[key]??{n:0,positive:0,twoRetains:0,threeRetains:0,twoPenalty:0,threePenalty:0};
    v.n++;v.positive+=Number(gain>0);v.twoRetains+=Number(two===0);v.threeRetains+=Number(three===0);v.twoPenalty=Math.max(v.twoPenalty,two);v.threePenalty=Math.max(v.threePenalty,three);by[key]=v;
    const rec={d,budget,tol,t,b,prefix,m,kind,threshold,noise,regrets:r,early:R.map(x=>x.e),menus:a.map(x=>x.branches),distinct:a.map(x=>x.distinct)};
    if(!examples.bestInformation||gain>examples.bestInformation.regrets[0]-examples.bestInformation.regrets[3])examples.bestInformation=rec;
    if(!examples.maxTwoPenalty||two>examples.maxTwoPenalty.regrets[1]-examples.maxTwoPenalty.regrets[3])examples.maxTwoPenalty=rec;
    if(!examples.maxThreePenalty||three>examples.maxThreePenalty.regrets[2]-examples.maxThreePenalty.regrets[3])examples.maxThreePenalty=rec;
    emit([d,budget,tol,t,b,Number(prefix),m,kind,threshold,noise,...r,...R.map(x=>x.e),...a.map(x=>x.distinct),...a.map(x=>x.branches.map(z=>z.join(":")).join("|"))].join(","));
   }
  }
  counts.candidateEvaluations+=P.evaluations;counts.partitionSteps+=P.partitions;
 }
 return {counts,by,examples};
}
const ref=reference(),byDelay={},totals={};
for(const d of [1,3,7,14]){
 const x=parse(readFileSync(new URL("../staged-hospital-investment/pathway-delay-"+d+".csv",import.meta.url),"utf8"),d);
 const records=[],r=run(x.rows,d,line=>{if(process.argv.includes("--csv"))records.push(line)});
 r.counts.sourceRows=x.checks;byDelay[d]=r;
 for(const [k,v] of Object.entries(r.counts))totals[k]=k.startsWith("max")?Math.max(totals[k]||0,v):(totals[k]||0)+v;
 if(process.argv.includes("--csv"))writeFileSync(new URL("./menus-delay-"+d+".csv",import.meta.url),"delay,budget,tolerance,terminal_weight,boarding_weight,prefix_gate,measurement_cost,indicator,threshold,noise,regret_k1,regret_k2,regret_k3,regret_k5,early_k1,early_k2,early_k3,early_k5,distinct_k1,distinct_k2,distinct_k3,distinct_k5,branches_k1,branches_k2,branches_k3,branches_k5\n"+records.join("\n")+"\n");
}
need(totals.matched===36864&&totals.capEvaluations===147456&&totals.unrestrictedInformation===124,"regression");
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify({ref,totals,byDelay},null,2)+"\n");
console.log(JSON.stringify({ref,totals},null,2));
