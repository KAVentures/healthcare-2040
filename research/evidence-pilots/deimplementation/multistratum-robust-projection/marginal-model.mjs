// Research-only: exact marginal projections using prefix/suffix max-product profiles.
import {writeFileSync} from "node:fs";
function binomial(n,k){
 if(k<0||k>n)return 0n;
 k=Math.min(k,n-k);let r=1n;
 for(let i=1;i<=k;i++)r=r*BigInt(n-k+i)/BigInt(i);
 return r;
}

function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return a;}

function fraction(p,q){const g=gcd(p,q);return [p/g,q/g];}

function multiply(a,b){const x=gcd(a[0],b[1]),y=gcd(b[0],a[1]);return [(a[0]/x)*(b[0]/y),(a[1]/y)*(b[1]/x)];}

function greater(a,b){return a[0]*b[1]>b[0]*a[1];}

function ratio(N,n,x,k,mix){
 const z=BigInt(n+1)*binomial(n,x),p=binomial(N-n,k-x)*z,q=binomial(N,k);
 return mix==="uniform"?fraction(p,q):fraction(2n*p,q*(1n+(x===0?z:0n)));
}

function threshold(groups,a,mode){return BigInt(a)*(mode==="all-prefix"?groups.reduce((p,g)=>p*BigInt(g.N+1),1n):1n);}

function options(g,mix,cap){
 const best=new Map();
 for(let z=Math.max(0,g.x-g.r);z<=Math.min(g.n,g.x+g.r);z++){
  const e=Math.abs(z-g.x);if(e>cap)continue;
  for(let k=z;k<=g.N-g.n+z;k++){
   const p=ratio(g.N,g.n,z,k,mix),key=k+":"+e,old=best.get(key);
   if(!old||greater(p,old.p))best.set(key,{k,e,z,p});
  }
 }
 return [...best.values()];
}

function projectReference(groups,cap,weights,a,mode,mix){
 const den=threshold(groups,a,mode);
 let states=new Map([["0:0",{s:0,e:0,p:[1n,1n]}]]),transitions=0;
 for(let i=0;i<groups.length;i++){
  const next=new Map(),local=options(groups[i],mix,cap);
  for(const old of states.values())for(const o of local){
   if(old.e+o.e>cap)continue;
   transitions++;
   const e=old.e+o.e,s=old.s+weights[i]*o.k,p=multiply(old.p,o.p),key=s+":"+e,prior=next.get(key);
   if(!prior||greater(p,prior.p))next.set(key,{s,e,p});
  }
  states=next;
 }
 let upper=-1;
 for(const x of states.values())if(den*x.p[0]>x.p[1])upper=Math.max(upper,x.s);
 if(upper<0)throw Error("empty region");
 return {upper,transitions};
}

function maxProfile(opts,cap){
 const profile=Array(cap+1).fill(null);
 for(const o of opts)if(!profile[o.e]||greater(o.p,profile[o.e]))profile[o.e]=o.p;
 return profile;
}

function convolution(left,right,cap){
 const out=Array(cap+1).fill(null);let comparisons=0;
 for(let i=0;i<=cap;i++)if(left[i])for(let j=0;i+j<=cap;j++)if(right[j]){
  comparisons++;
  const p=multiply(left[i],right[j]);
  if(!out[i+j]||greater(p,out[i+j]))out[i+j]=p;
 }
 return {out,comparisons};
}

function budgetPrefix(profile){
 let best=null;return profile.map(p=>{if(p&&(!best||greater(p,best)))best=p;return best;});
}

function fastMarginals(groups,cap,a,mode,mix){
 if(!groups.length||!Number.isSafeInteger(cap)||cap<0||!Number.isSafeInteger(a)||a<2||!["predictable","all-prefix"].includes(mode)||!["uniform","low"].includes(mix))throw Error("invalid design");
 for(const g of groups)if(![g.N,g.n,g.x,g.r].every(Number.isSafeInteger)||g.N<0||g.n<0||g.n>g.N||g.x<0||g.x>g.n||g.r<0||g.r>g.n)throw Error("invalid group");
 cap=Math.min(cap,groups.reduce((s,g)=>s+g.r,0));
 const H=groups.length,den=threshold(groups,a,mode),local=groups.map(g=>options(g,mix,cap));
 const ps=local.map(o=>maxProfile(o,cap)),unit=Array(cap+1).fill(null);unit[0]=[1n,1n];
 const before=[unit],after=Array(H+1);after[H]=unit;let comparisons=0,candidateChecks=0;
 for(let i=0;i<H;i++){const c=convolution(before[i],ps[i],cap);before.push(c.out);comparisons+=c.comparisons;}
 for(let i=H-1;i>=0;i--){const c=convolution(ps[i],after[i+1],cap);after[i]=c.out;comparisons+=c.comparisons;}
 const marginal=[],retained=[];
 for(let i=0;i<H;i++){
  const c=convolution(before[i],after[i+1],cap);comparisons+=c.comparisons;
  const best=budgetPrefix(c.out),ks=new Set();
  for(const o of local[i]){
   const q=best[cap-o.e];if(!q)continue;
   candidateChecks++;
   // Check without constructing the full product.
   if(den*o.p[0]*q[0]>o.p[1]*q[1])ks.add(o.k);
  }
  if(!ks.size)throw Error("empty marginal");
  const values=[...ks].sort((a,b)=>a-b);retained.push(values);marginal.push(values[values.length-1]);
 }
 return {marginal,retained,comparisons,candidateChecks};
}

function directMarginals(groups,cap,a,mode,mix){
 const den=threshold(groups,a,mode),sets=groups.map(()=>new Set());let leaves=0;
 function visit(i,e,p,q,ks){
  if(i===groups.length){leaves++;if(den*p>q)ks.forEach((k,j)=>sets[j].add(k));return;}
  const g=groups[i];
  for(let z=Math.max(0,g.x-g.r);z<=Math.min(g.n,g.x+g.r);z++){
   const f=Math.abs(z-g.x);if(e+f>cap)continue;
   for(let k=z;k<=g.N-g.n+z;k++){
    const Z=BigInt(g.n+1)*binomial(g.n,z),P=binomial(g.N-g.n,k-z)*Z,Q=binomial(g.N,k);
    visit(i+1,e+f,p*P*(mix==="low"?2n:1n),q*Q*(mix==="low"&&z===0?1n+Z:1n),[...ks,k]);
   }
  }
 }
 visit(0,0,1n,1n,[]);
 return {retained:sets.map(s=>[...s].sort((a,b)=>a-b)),leaves};
}

function rng(seed){
 let x=seed>>>0;
 return n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return Math.floor(x/4294967296*n);};
}

function generate(seed,H,maxN,pattern){
 const r=rng(seed);
 return Array.from({length:H},(_,i)=>{
  const N=3+r(maxN-2),n=pattern==="zero"?Math.floor(N*3/4):pattern==="near"?Math.max(0,N-1-r(2)):r(N+1);
  const x=pattern==="zero"?0:pattern==="near"?Math.min(n,r(3)):r(n+1);
  return {N,n,x,r:Math.min(n,r(4))};
 });
}

function verify(){
 const total={oracleCases:0,oracleLeaves:0,marginalSets:0,referenceChecks:0,optimizedComparisons:0,referenceTransitions:0};
 for(let seed=1;seed<=240;seed++){
  const H=2+seed%3,groups=generate(seed,H,5,["zero","near","mixed"][seed%3]);
  for(const mix of ["uniform","low"])for(const mode of ["predictable","all-prefix"])for(const cap of [0,1,3]){
   const p=fastMarginals(groups,cap,20,mode,mix),q=directMarginals(groups,cap,20,mode,mix);
   if(JSON.stringify(p.retained)!==JSON.stringify(q.retained))throw Error("direct oracle mismatch");
   total.oracleCases++;total.oracleLeaves+=q.leaves;total.marginalSets+=H;total.optimizedComparisons+=p.comparisons+p.candidateChecks;
   for(let i=0;i<H;i++){
    const r=projectReference(groups,cap,groups.map((_,j)=>i===j?1:0),20,mode,mix);
    if(r.upper!==p.marginal[i])throw Error("reference DP mismatch");
    total.referenceChecks++;total.referenceTransitions+=r.transitions;
   }
  }
 }
 return total;
}

function targeted(){
 let designs=0,strict=0,shared=0,objectiveComparisons=0,transitions=0,strictMarginals=0;
 const cases=[];
 for(const H of [2,3,4,6])for(const N of [12,20,32])for(const fraction of [.25,.5,.75])for(const cap of [0,1,2])for(const mix of ["uniform","low"]){
  const groups=Array.from({length:H},(_,i)=>({N:N+i,n:Math.floor((N+i)*fraction),x:0,r:Math.min(1,Math.floor((N+i)*fraction))}));
  const w=groups.map(()=>1),relax=groups.reduce((s,g)=>s+g.r,0);
  const a=projectReference(groups,cap,w,20,"predictable",mix),b=projectReference(groups,cap,w,20,"all-prefix",mix),c=projectReference(groups,relax,w,20,"predictable",mix);
  const d=fastMarginals(groups,cap,20,"predictable",mix),e=fastMarginals(groups,cap,20,"all-prefix",mix);
  if(a.upper>b.upper||a.upper>c.upper||d.marginal.some((v,i)=>v>e.marginal[i]))throw Error("outer region mismatch");
  designs++;objectiveComparisons+=2;transitions+=a.transitions+b.transitions+c.transitions;
  if(a.upper<b.upper){strict++;if(cases.length<12)cases.push({H,N,fraction,cap,mix,predictable:a.upper,allPrefix:b.upper,relaxed:c.upper,groupPredictable:d.marginal,groupAllPrefix:e.marginal});}
  if(a.upper<c.upper)shared++;
  strictMarginals+=d.marginal.filter((v,i)=>v<e.marginal[i]).length;
 }
 return {designs,strict,shared,objectiveComparisons,transitions,strictMarginals,cases};
}

function scaling(){
 let designs=0,groupsCompared=0,optimizedComparisons=0,referenceTransitions=0,largeCandidateChecks=0,strictOuter=0;
 const byH=[];
 for(const H of [4,8,12,16,24,32]){
  let checks=0,fast=0,slow=0;
  for(let seed=1;seed<=12;seed++)for(const mix of ["uniform","low"]){
   const groups=generate(seed+H*100,H,20,["zero","near","mixed"][seed%3]),cap=3;
   const p=fastMarginals(groups,cap,20,"predictable",mix),q=fastMarginals(groups,cap,20,"all-prefix",mix);
   if(p.marginal.some((v,i)=>v>q.marginal[i]))throw Error("outer mismatch");
   strictOuter+=p.marginal.filter((v,i)=>v<q.marginal[i]).length;
   designs++;fast+=p.comparisons+p.candidateChecks;
   optimizedComparisons+=p.comparisons+p.candidateChecks+q.comparisons+q.candidateChecks;
   largeCandidateChecks+=p.candidateChecks+q.candidateChecks;
   // Compare all groups at H<=16; at H>=24 validate a prespecified subset of 4 groups.
   const indices=H<=16?groups.map((_,i)=>i):[0,Math.floor(H/3),Math.floor(2*H/3),H-1];
   for(const i of indices){
    const ref=projectReference(groups,cap,groups.map((_,j)=>j===i?1:0),20,"predictable",mix);
    if(ref.upper!==p.marginal[i])throw Error("large reference mismatch");
    groupsCompared++;checks++;slow+=ref.transitions;referenceTransitions+=ref.transitions;
   }
  }
  byH.push({H,checkedMarginals:checks,optimizedPredictableComparisons:fast,referenceTransitions:slow,referenceCoverage:H<=16?"all":"four prespecified per design"});
 }
 return {designs,groupsCompared,optimizedComparisons,referenceTransitions,largeCandidateChecks,strictOuter,byH};
}
const summary={verification:verify(),targeted:targeted(),scaling:scaling()};
writeFileSync(new URL("./marginal-summary.json",import.meta.url),JSON.stringify(summary,null,2)+"\n");
console.log(JSON.stringify(summary,null,2));
