// Research-only. Deterministic exact arithmetic; no patient data.
// Run node model.mjs to reproduce summary and detailed experiment records.
import {writeFileSync} from "node:fs";
function binomial(n,k){
 if(k<0||k>n)return 0n;
 k=Math.min(k,n-k);let r=1n;
 for(let i=1;i<=k;i++)r=r*BigInt(n-k+i)/BigInt(i);
 return r;
}

function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return a;}

function fraction(p,q){if(q<=0n||p<0n)throw Error("bad fraction");const g=gcd(p,q);return [p/g,q/g];}

function multiply(a,b){const x=gcd(a[0],b[1]),y=gcd(b[0],a[1]);return [(a[0]/x)*(b[0]/y),(a[1]/y)*(b[1]/x)];}

function greater(a,b){return a[0]*b[1]>b[0]*a[1];}

function ratio(N,n,x,k,mix){
 const z=BigInt(n+1)*binomial(n,x),p=binomial(N-n,k-x)*z,q=binomial(N,k);
 return mix==="uniform"?fraction(p,q):fraction(2n*p,q*(1n+(x===0?z:0n)));
}

function validate(groups,cap,weights,a,mode,mix){
 if(!Array.isArray(groups)||!groups.length||groups.length!==weights.length)throw Error("groups and weights required");
 if(!Number.isSafeInteger(cap)||cap<0||!Number.isSafeInteger(a)||a<2)throw Error("bad budget or risk");
 if(!["predictable","all-prefix"].includes(mode)||!["uniform","low"].includes(mix))throw Error("bad method");
 for(const [i,g] of groups.entries()){
  if(![g.N,g.n,g.x,g.r,weights[i]].every(Number.isSafeInteger)||g.N<0||g.n<0||g.n>g.N||g.x<0||g.x>g.n||g.r<0||g.r>g.n||weights[i]<0)throw Error("invalid group");
 }
 const max=groups.reduce((s,g,i)=>s+g.N*weights[i],0);
 if(!Number.isSafeInteger(max))throw Error("score overflow");
 return Math.min(cap,groups.reduce((s,g)=>s+g.r,0));
}

function threshold(groups,a,mode){
 return BigInt(a)*(mode==="all-prefix"?groups.reduce((p,g)=>p*BigInt(g.N+1),1n):1n);
}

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

function project(groups,cap,weights,a,mode,mix){
 cap=validate(groups,cap,weights,a,mode,mix);
 const den=threshold(groups,a,mode);
 let states=new Map([["0:0",{s:0,e:0,p:[1n,1n],path:[]}]]);
 let transitions=0,peak=1;
 for(let i=0;i<groups.length;i++){
  const next=new Map(),local=options(groups[i],mix,cap);
  for(const old of states.values())for(const o of local){
   if(old.e+o.e>cap)continue;
   transitions++;
   const e=old.e+o.e,s=old.s+weights[i]*o.k,p=multiply(old.p,o.p),key=s+":"+e,prior=next.get(key);
   if(!prior||greater(p,prior.p))next.set(key,{s,e,p,path:[...old.path,{k:o.k,z:o.z,e:o.e}]});
  }
  states=next;peak=Math.max(peak,states.size);
 }
 let best=null,retainedScores=new Set();
 for(const x of states.values()){
  if(den*x.p[0]<=x.p[1])continue;
  retainedScores.add(x.s);
  if(!best||x.s>best.s||(x.s===best.s&&x.e<best.e))best=x;
 }
 if(!best)throw Error("empty confidence projection");
 return {upper:best.s,witness:best.path,witnessRatio:best.p.map(String),transitions,peak,retainedScores:[...retainedScores].sort((a,b)=>a-b)};
}

function brute(groups,cap,weights,a,mode,mix){
 cap=validate(groups,cap,weights,a,mode,mix);
 const den=threshold(groups,a,mode),scores=new Set();let leaves=0;
 function visit(i,e,s,p,q){
  if(i===groups.length){leaves++;if(den*p>q)scores.add(s);return;}
  const g=groups[i];
  for(let z=Math.max(0,g.x-g.r);z<=Math.min(g.n,g.x+g.r);z++){
   const f=Math.abs(z-g.x);if(e+f>cap)continue;
   for(let k=z;k<=g.N-g.n+z;k++){
    const Z=BigInt(g.n+1)*binomial(g.n,z),P=binomial(g.N-g.n,k-z)*Z,Q=binomial(g.N,k);
    visit(i+1,e+f,s+weights[i]*k,p*P*(mix==="low"?2n:1n),q*Q*(mix==="low"&&z===0?1n+Z:1n));
   }
  }
 }
 visit(0,0,0,1n,1n);
 return {scores:[...scores].sort((a,b)=>a-b),leaves};
}

function verifyWitness(groups,cap,weights,a,mode,mix,result){
 let score=0,error=0,p=[1n,1n];
 for(let i=0;i<groups.length;i++){
  const g=groups[i],w=result.witness[i];
  if(w.z<0||w.z>g.n||Math.abs(w.z-g.x)!==w.e||w.e>g.r||w.k<w.z||w.k>g.N-g.n+w.z)throw Error("invalid witness");
  error+=w.e;score+=weights[i]*w.k;p=multiply(p,ratio(g.N,g.n,w.z,w.k,mix));
 }
 if(score!==result.upper||error>cap||threshold(groups,a,mode)*p[0]<=p[1]||p.map(String).join()!==result.witnessRatio.join())throw Error("bad witness");
}

function rand(seed){
 let x=seed>>>0;
 return n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x%n;};
}

function generate(seed,H,maxN){
 const r=rand(seed);
 return Array.from({length:H},()=>{
  const N=1+r(maxN),n=r(N+1),x=r(n+1),radius=Math.min(n,r(3));
  return {N,n,x,r:radius};
 });
}

function verify(){
 const counts={oracleCases:0,oracleLeaves:0,scoreComparisons:0,witnesses:0,transitions:0,monotonicityChecks:0,invalidInputChecks:0};
 for(let seed=1;seed<=180;seed++){
  const H=2+seed%3,groups=generate(seed,H,4),weights=groups.map((_,i)=>1+(seed+i)%3);
  for(const mix of ["uniform","low"])for(const mode of ["predictable","all-prefix"])for(const a of [5,20]){
   let previous=-1;
   for(const cap of [0,1,3]){
    const p=project(groups,cap,weights,a,mode,mix),q=brute(groups,cap,weights,a,mode,mix);
    if(p.retainedScores.join()!==q.scores.join())throw Error("projection mismatch");
    if(p.upper<previous)throw Error("budget monotonicity");
    if(previous>=0)counts.monotonicityChecks++;previous=p.upper;
    verifyWitness(groups,cap,weights,a,mode,mix,p);
    counts.oracleCases++;counts.oracleLeaves+=q.leaves;counts.scoreComparisons+=q.scores.length;counts.witnesses++;counts.transitions+=p.transitions;
   }
  }
 }
 const bad=[
  [[],0,[],20,"predictable","uniform"],
  [[{N:2,n:3,x:0,r:0}],0,[1],20,"predictable","uniform"],
  [[{N:2,n:1,x:0,r:2}],0,[1],20,"predictable","uniform"],
  [[{N:2,n:1,x:0,r:0}],-1,[1],20,"predictable","uniform"],
  [[{N:2,n:1,x:0,r:0}],0,[1],1,"predictable","uniform"],
  [[{N:2,n:1,x:0,r:0}],0,[-1],20,"predictable","uniform"],
  [[{N:2,n:1,x:0,r:0}],0,[1],20,"bad","uniform"]
 ];
 for(const args of bad){let rejected=false;try{project(...args);}catch{rejected=true;}if(!rejected)throw Error("invalid input accepted");counts.invalidInputChecks++;}
 return counts;
}

function vectors(sizes,emit,prefix=[]){
 if(prefix.length===sizes.length){emit(prefix);return;}
 for(let i=0;i<=sizes[prefix.length];i++)vectors(sizes,emit,[...prefix,i]);
}

function sequences(N,K){
 const out=[];
 function f(n,k,x){if(k<0||k>n)return;if(!n){out.push(x);return;}f(n-1,k,[...x,0]);f(n-1,k-1,[...x,1]);}
 f(N,K,[]);return out;
}

function sequenceProducts(lists,emit,prefix=[]){
 if(prefix.length===lists.length){emit(prefix);return;}
 for(const item of lists[prefix.length])sequenceProducts(lists,emit,[...prefix,item]);
}

function excluded(Ns,Ks,ns,xs,a,mode,mix){
 const groups=Ns.map((N,i)=>({N,n:ns[i],x:xs[i],r:0}));
 let p=[1n,1n];
 for(let i=0;i<Ns.length;i++)p=multiply(p,ratio(Ns[i],ns[i],xs[i],Ks[i],mix));
 return threshold(groups,a,mode)*p[0]<=p[1];
}

function verifyRisk(){
 let settings=0,allPrefixChecks=0,predictableChecks=0,sequenceTuples=0,gridStates=0,pathStates=0;
 for(const Ns of [[2,2,2],[2,3,2],[3,3,2],[2,2,2,2]])vectors(Ns,Ks=>{
  for(const mix of ["uniform","low"])for(const a of [2,5,20]){
   let den=0,badAll=0,bad=[0,0,0];
   sequenceProducts(Ns.map((N,i)=>sequences(N,Ks[i])),seq=>{
    den++;sequenceTuples++;
    const prefix=seq.map(s=>[0,...s.map((_,i)=>s.slice(0,i+1).reduce((a,b)=>a+b,0))]);
    let hit=false;
    vectors(Ns,ns=>{gridStates++;if(excluded(Ns,Ks,ns,ns.map((n,i)=>prefix[i][n]),a,"all-prefix",mix))hit=true;});
    if(hit)badAll++;
    for(let policy=0;policy<3;policy++){
     const n=Ns.map(()=>0),x=Ns.map(()=>0);let found=false;
     while(true){
      pathStates++;if(excluded(Ns,Ks,n,x,a,"predictable",mix))found=true;
      const available=Ns.map((_,i)=>i).filter(i=>n[i]<Ns[i]);if(!available.length)break;
      available.sort((i,j)=>policy===0?n[i]*Ns[j]-n[j]*Ns[i]||i-j:policy===1?x[j]-x[i]||i-j:x[i]-x[j]||j-i);
      const i=available[0];x[i]+=seq[i][n[i]++];
     }
     if(found)bad[policy]++;
    }
   });
   if(badAll*a>den||bad.some(b=>b*a>den))throw Error("sequential risk failure");
   settings++;allPrefixChecks++;predictableChecks+=bad.length;
  }
 });
 return {settings,allPrefixChecks,predictableChecks,sequenceTuples,gridStates,pathStates};
}

function experiment(){
 const rows=[],totals={designs:0,projections:0,transitions:0,weightedTransitions:0,peakStates:0,witnesses:0,allPrefixWider:0,sharedTighter:0,nonrectangular:0,weightedNonrectangular:0};
 // Each scenario compares exactly the same observed roster and uncertainty with a relaxed error budget.
 for(const H of [3,4,6,8,10,12])for(let seed=1;seed<=10;seed++){
  const groups=generate(seed+H*100,H,8),weights=groups.map((_,i)=>1+(i+seed)%4);
  const individual=groups.map((_,i)=>groups.map((_,j)=>i===j?1:0));
  const box=groups.reduce((s,g)=>s+g.r,0),cap=Math.min(2,box);
  for(const mix of ["uniform","low"])for(const a of [20,100]){
   const objective=[groups.map(()=>1),weights,...individual];
   const variants=[];
   for(const [mode,budget] of [["predictable",cap],["predictable",box],["all-prefix",cap]]){
    const p=objective.map(w=>project(groups,budget,w,a,mode,mix));
    for(let i=0;i<p.length;i++){
     verifyWitness(groups,budget,objective[i],a,mode,mix,p[i]);totals.witnesses++;
     totals.transitions+=p[i].transitions;totals.peakStates=Math.max(totals.peakStates,p[i].peak);
     if(i===1)totals.weightedTransitions+=p[i].transitions;
    }
    totals.projections+=p.length;
    const marginal=p.slice(2).map(x=>x.upper),sum=marginal.reduce((s,x)=>s+x,0),weightedSum=marginal.reduce((s,x,i)=>s+x*weights[i],0);
    if(p[0].upper>sum||p[1].upper>weightedSum)throw Error("projection inequality");
    if(p[0].upper<sum)totals.nonrectangular++;
    if(p[1].upper<weightedSum)totals.weightedNonrectangular++;
    variants.push({mode,budget,total:p[0].upper,weighted:p[1].upper,marginal,transitions:p.reduce((s,x)=>s+x.transitions,0),peak:Math.max(...p.map(x=>x.peak))});
   }
   for(const key of ["total","weighted"]){
    if(variants[0][key]>variants[1][key]||variants[0][key]>variants[2][key])throw Error("outer-set monotonicity");
    if(variants[0][key]<variants[1][key])totals.sharedTighter++;
    if(variants[0][key]<variants[2][key])totals.allPrefixWider++;
   }
   for(let i=0;i<H;i++)if(variants[0].marginal[i]>variants[1].marginal[i]||variants[0].marginal[i]>variants[2].marginal[i])throw Error("marginal outer-set monotonicity");
   totals.designs++;
   rows.push({H,seed,groups,weights,mix,a,variants});
  }
 }
 return {totals,rows};
}
const v=verify(),risk=verifyRisk(),e=experiment();
const summary={verification:v,sequential:risk,experiment:e.totals};
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify(summary,null,2)+"\n");
writeFileSync(new URL("./experiment.json",import.meta.url),JSON.stringify(e.rows,null,2)+"\n");
console.log(JSON.stringify(summary,null,2));
export {project,brute,verifyWitness};
