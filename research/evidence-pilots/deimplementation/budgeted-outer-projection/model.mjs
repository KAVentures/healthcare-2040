// Synthetic research prototype. No patient data.
// Run node model.mjs to generate compact summary and deterministic comparison CSV.
import {writeFileSync} from "node:fs";
function choose(n,k){
 if(k<0||k>n)return 0n;
 k=Math.min(k,n-k);let c=1n;
 for(let i=1;i<=k;i++)c=c*BigInt(n-k+i)/BigInt(i);
 return c;
}

function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return a;}

function fraction(p,q){if(p<=0n||q<=0n)throw Error("nonpositive ratio");const d=gcd(p,q);return [p/d,q/d];}

function mul(a,b){const x=gcd(a[0],b[1]),y=gcd(b[0],a[1]);return [a[0]/x*(b[0]/y),a[1]/y*(b[1]/x)];}

function gt(a,b){return a[0]*b[1]>b[0]*a[1];}

function retained(p,den){return den*p[0]>p[1];}

function ratio(g,z,k,mix){
 const Z=BigInt(g.n+1)*choose(g.n,z),P=Z*choose(g.N-g.n,k-z),Q=choose(g.N,k);
 return mix==="uniform"?fraction(P,Q):fraction(2n*P,Q*(1n+(z===0?Z:0n)));
}

function prepare(groups,weights,B,a,mode,mix){
 if(!Array.isArray(groups)||!groups.length||!Array.isArray(weights)||weights.length!==groups.length)throw Error("bad groups");
 if(!Number.isSafeInteger(B)||B<0||!Number.isSafeInteger(a)||a<2||!["predictable","all-prefix"].includes(mode)||!["uniform","low"].includes(mix))throw Error("bad design");
 let max=0,localCap=0;
 for(let i=0;i<groups.length;i++){
  const g=groups[i],w=weights[i];
  if(![g.N,g.n,g.x,g.r,w].every(Number.isSafeInteger)||g.N<0||g.n<0||g.n>g.N||g.x<0||g.x>g.n||g.r<0||g.r>g.n||w<0||g.N>=Number.MAX_SAFE_INTEGER)throw Error("invalid group");
  max+=g.N*w;localCap+=g.r;
  if(!Number.isSafeInteger(max)||!Number.isSafeInteger(localCap))throw Error("overflow");
 }
 const cap=Math.min(B,localCap),den=BigInt(a)*(mode==="all-prefix"?groups.reduce((p,g)=>p*BigInt(g.N+1),1n):1n);
 const options=groups.map((g,i)=>{
  const best=new Map();
  for(let z=Math.max(0,g.x-g.r);z<=Math.min(g.n,g.x+g.r);z++){
   const e=Math.abs(z-g.x);if(e>cap)continue;
   for(let k=z;k<=g.N-g.n+z;k++){
    const p=ratio(g,z,k,mix),s=k*weights[i],key=s+":"+e,old=best.get(key);
    if(!old||gt(p,old.p))best.set(key,{k,z,e,s,p});
   }
  }
  return [...best.values()].sort((a,b)=>b.s-a.s||a.e-b.e||a.k-b.k||a.z-b.z);
 });
 return {groups,weights,cap,den,options,max,mix,mode,a};
}

function witness(D,path){
 let s=0,e=0,p=[1n,1n];
 if(path.length!==D.groups.length)throw Error("wrong witness length");
 for(let i=0;i<path.length;i++){
  const g=D.groups[i],o=path[i];
  if(![o.k,o.z,o.e].every(Number.isSafeInteger)||o.z<0||o.z>g.n||Math.abs(o.z-g.x)!==o.e||o.e>g.r||o.k<o.z||o.k>g.N-g.n+o.z)throw Error("bad witness");
  s+=o.k*D.weights[i];e+=o.e;p=mul(p,ratio(g,o.z,o.k,D.mix));
 }
 if(e>D.cap||!retained(p,D.den))throw Error("witness not retained");
 return {s,e,p:p.map(String)};
}

function coarse(D,q){
 if(!Number.isSafeInteger(q)||q<1)throw Error("invalid quantum");
 let states=new Map([["0:0",{b:0,e:0,s:0,p:[1n,1n],path:[]}]]),transitions=0,peak=1;
 for(const opts of D.options){
  const next=new Map();
  for(const old of states.values())for(const o of opts){
   const e=old.e+o.e;if(e>D.cap)continue;
   transitions++;
   const b=old.b+Math.floor(o.s/q),s=old.s+o.s,p=mul(old.p,o.p),key=b+":"+e,prior=next.get(key);
   if(!prior||gt(p,prior.p)||(!gt(prior.p,p)&&s>prior.s))next.set(key,{b,e,s,p,path:[...old.path,o]});
  }
  states=next;peak=Math.max(peak,states.size);
 }
 let best=null,bucket=-1;
 for(const s of states.values())if(retained(s.p,D.den)){
  bucket=Math.max(bucket,s.b);
  if(!best||s.s>best.s)best=s;
 }
 if(!best)throw Error("empty retained set");
 // Use BigInt for the rounding upper expression even if q is very large.
 const bound=BigInt(q)*BigInt(bucket)+BigInt(D.groups.length)*BigInt(q-1);
 const upper=Number(bound>BigInt(D.max)?BigInt(D.max):bound);
 return {lower:best.s,upper,exact:upper===best.s,path:best.path,transitions,peak,bucket,q};
}

function suffix(D){
 const H=D.options.length,C=D.cap,likelihood=Array(H+1),score=Array(H+1);
 likelihood[H]=Array.from({length:C+1},()=>({p:[1n,1n],path:[],s:0}));
 score[H]=Array(C+1).fill(0);
 let comparisons=0;
 for(let i=H-1;i>=0;i--){
  likelihood[i]=Array(C+1).fill(null);score[i]=Array(C+1).fill(-1);
  for(let b=0;b<=C;b++)for(const o of D.options[i]){
   if(o.e>b)continue;
   const t=likelihood[i+1][b-o.e];if(!t)continue;
   comparisons++;
   const p=mul(o.p,t.p),s=o.s+t.s,old=likelihood[i][b];
   if(!old||gt(p,old.p)||(!gt(old.p,p)&&s>old.s))likelihood[i][b]={p,path:[o,...t.path],s};
   score[i][b]=Math.max(score[i][b],o.s+score[i+1][b-o.e]);
  }
 }
 return {likelihood,score,comparisons};
}

function heapPush(heap,node){
 heap.push(node);let i=heap.length-1;
 while(i>0){const p=(i-1)>>1;if(heap[p].ub>=heap[i].ub)break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p;}
}

function heapPop(heap){
 const top=heap[0],last=heap.pop();if(!heap.length)return top;
 heap[0]=last;let i=0;
 for(;;){let j=2*i+1;if(j>=heap.length)break;if(j+1<heap.length&&heap[j+1].ub>heap[j].ub)j++;if(heap[i].ub>=heap[j].ub)break;[heap[i],heap[j]]=[heap[j],heap[i]];i=j;}
 return top;
}

function search(D,limits){
 if(!Array.isArray(limits)||!limits.length||limits.some((v,i)=>!Number.isSafeInteger(v)||v<0||(i&&v<limits[i-1])))throw Error("invalid expansion limits");
 const S=suffix(D),H=D.groups.length,heap=[];
 let incumbent=S.likelihood[0][D.cap],lower=incumbent.s,path=incumbent.path,expanded=0,visited=0,likelihoodPruned=0,objectivePruned=0,peak=0;
 if(!retained(incumbent.p,D.den))throw Error("empty confidence projection");
 function add(node){
  const remaining=D.cap-node.e,t=S.likelihood[node.i][remaining];
  visited++;
  if(!t||!retained(mul(node.p,t.p),D.den)){likelihoodPruned++;return;}
  if(node.s+t.s>lower){lower=node.s+t.s;path=[...node.path,...t.path];}
  const ub=node.s+S.score[node.i][remaining];
  if(ub<=lower){objectivePruned++;return;}
  if(node.i===H)throw Error("unaccounted leaf");
  heapPush(heap,{...node,ub});peak=Math.max(peak,heap.length);
 }
 add({i:0,e:0,s:0,p:[1n,1n],path:[]});
 const snapshots=[];
 for(const limit of limits){
  while(expanded<limit&&heap.length&&heap[0].ub>lower){
   const node=heapPop(heap);expanded++;
   // Complete all children before returning a checkpoint.
   for(const o of D.options[node.i]){
    if(node.e+o.e>D.cap)continue;
    add({i:node.i+1,e:node.e+o.e,s:node.s+o.s,p:mul(node.p,o.p),path:[...node.path,o]});
   }
  }
  const upper=Math.max(lower,heap[0]?.ub??lower);
  snapshots.push({limit,lower,upper,exact:upper===lower,path:[...path],expanded,visited,likelihoodPruned,objectivePruned,peak,frontier:heap.length,suffixComparisons:S.comparisons});
 }
 return snapshots;
}

function brute(D){
 let max=-1,leaves=0;
 function visit(i,e,s,p,q){
  if(i===D.groups.length){leaves++;if(D.den*p>q)max=Math.max(max,s);return;}
  const g=D.groups[i];
  for(let z=Math.max(0,g.x-g.r);z<=Math.min(g.n,g.x+g.r);z++){
   const r=Math.abs(z-g.x);if(e+r>D.cap)continue;
   for(let k=z;k<=g.N-g.n+z;k++){
    const Z=BigInt(g.n+1)*choose(g.n,z),P=Z*choose(g.N-g.n,k-z),Q=choose(g.N,k);
    visit(i+1,e+r,s+D.weights[i]*k,p*P*(D.mix==="low"?2n:1n),q*Q*(D.mix==="low"&&z===0?1n+Z:1n));
   }
  }
 }
 visit(0,0,0,1n,1n);return {max,leaves};
}

function rng(seed){let x=seed>>>0;return n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return Math.floor(x/4294967296*n);};}

function generate(seed,H,maxN,pattern){
 const r=rng(seed);
 return Array.from({length:H},()=>{
  const N=1+r(maxN),n=pattern===0?Math.floor(N*3/4):pattern===1?Math.floor(N/2):r(N+1);
  const x=pattern===0?0:pattern===1?Math.min(n,r(3)):r(n+1);
  return {N,n,x,r:Math.min(n,r(3))};
 });
}

function verify(){
 const counts={designs:0,oracleLeaves:0,exactChecks:0,roundingChecks:0,searchChecks:0,witnesses:0,monotoneChecks:0,invalidChecks:0};
 for(let seed=1;seed<=180;seed++){
  const H=2+seed%3,groups=generate(seed,H,5,seed%3),weights=groups.map((_,i)=>(seed+i)%5);
  for(const mix of ["uniform","low"])for(const mode of ["predictable","all-prefix"])for(const cap of [0,1,3]){
   const D=prepare(groups,weights,cap,20,mode,mix),o=brute(D),exact=coarse(D,1);
   counts.designs++;counts.oracleLeaves+=o.leaves;
   if(exact.lower!==o.max||exact.upper!==o.max)throw Error("exact mismatch");counts.exactChecks++;
   for(const q of [2,3,7,100]){
    const p=coarse(D,q);
    if(p.lower>o.max||p.upper<o.max||p.upper-p.lower>H*(q-1)||witness(D,p.path).s!==p.lower)throw Error("rounding certificate failure");
    counts.roundingChecks++;counts.witnesses++;
   }
   const ss=search(D,[0,1,3,10,40,100000]);let low=-1,up=D.max;
   for(const p of ss){
    if(p.lower>o.max||p.upper<o.max||p.lower<low||p.upper>up||witness(D,p.path).s!==p.lower)throw Error("search certificate failure");
    if(low>=0)counts.monotoneChecks++;
    low=p.lower;up=p.upper;counts.searchChecks++;counts.witnesses++;
   }
   if(!ss.at(-1).exact||ss.at(-1).upper!==o.max)throw Error("search did not complete");
  }
 }
 const bad=[()=>prepare([],[],0,20,"predictable","low"),()=>prepare([{N:2,n:3,x:0,r:0}],[1],0,20,"predictable","low"),()=>prepare([{N:2,n:1,x:0,r:0}],[-1],0,20,"predictable","low"),()=>prepare([{N:2,n:1,x:0,r:0}],[1],0,1,"predictable","low"),()=>coarse(prepare([{N:2,n:1,x:0,r:0}],[1],0,20,"predictable","low"),0),()=>search(prepare([{N:2,n:1,x:0,r:0}],[1],0,20,"predictable","low"),[2,1])];
 for(const f of bad){let rejected=false;try{f();}catch{rejected=true;}if(!rejected)throw Error("invalid accepted");counts.invalidChecks++;}
 return counts;
}

function experiment(){
 const rows=[],summary={designs:0,roundingRows:0,searchRows:0,roundingTransitions:0,exactTransitions:0,searchVisited:0,searchExact:0,roundingExact:0,upperGateSafeChecks:0,witnessGateChecks:0,zeroExpansionExact:0,maxRoundGap:0,maxSearchGap:0,searchMonotone:0};
 for(const H of [3,6,9,12,16])for(let seed=1;seed<=12;seed++)for(const mix of ["uniform","low"])for(const mode of ["predictable","all-prefix"])for(const cap of [0,2]){
  const groups=generate(seed+H*100,H,15,seed%3),weights=groups.map((_,i)=>1+(i+seed)%7);
  const D=prepare(groups,weights,cap,20,mode,mix),exact=coarse(D,1);
  summary.designs++;summary.exactTransitions+=exact.transitions;
  for(const q of [2,4,8,16]){
   const p=coarse(D,q);
   if(p.lower>exact.upper||p.upper<exact.upper||p.upper-p.lower>H*(q-1)||witness(D,p.path).s!==p.lower)throw Error("scale rounding failure");
   summary.roundingRows++;summary.roundingTransitions+=p.transitions;if(p.exact)summary.roundingExact++;
   summary.maxRoundGap=Math.max(summary.maxRoundGap,p.upper-p.lower);
   for(const gate of [Math.max(0,exact.upper-1),exact.upper,exact.upper+1]){
    if(p.upper<=gate&&exact.upper>gate)throw Error("false upper gate");
    if(p.lower>gate&&exact.upper<=gate)throw Error("false witness gate");
    summary.upperGateSafeChecks++;summary.witnessGateChecks++;
   }
   rows.push([H,seed,mix,mode,cap,D.cap,"round",q,exact.upper,p.lower,p.upper,p.exact?1:0,p.transitions,p.peak,0,0,0].join(","));
  }
  const snapshots=search(D,[0,1,4,16,64,256]);let lo=-1,hi=D.max;
  for(const p of snapshots){
   if(p.lower>exact.upper||p.upper<exact.upper||p.lower<lo||p.upper>hi||witness(D,p.path).s!==p.lower)throw Error("scale search failure");
   if(lo>=0)summary.searchMonotone++;lo=p.lower;hi=p.upper;
   summary.searchRows++;if(p.exact)summary.searchExact++;
   if(!p.limit&&p.exact)summary.zeroExpansionExact++;
   summary.maxSearchGap=Math.max(summary.maxSearchGap,p.upper-p.lower);
   for(const gate of [Math.max(0,exact.upper-1),exact.upper,exact.upper+1]){
    if(p.upper<=gate&&exact.upper>gate)throw Error("false upper gate");
    if(p.lower>gate&&exact.upper<=gate)throw Error("false witness gate");
    summary.upperGateSafeChecks++;summary.witnessGateChecks++;
   }
   rows.push([H,seed,mix,mode,cap,D.cap,"search",p.limit,exact.upper,p.lower,p.upper,p.exact?1:0,p.visited,p.peak,p.expanded,p.frontier,p.suffixComparisons].join(","));
  }
  summary.searchVisited+=snapshots.at(-1).visited;
 }
 return {summary,rows};
}
const v=verify(),e=experiment();
const summary={verification:v,experiment:e.summary};
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify(summary,null,2)+"\n");
writeFileSync(new URL("./comparisons.csv",import.meta.url),"groups,seed,mixture,coverage,requested_cap,effective_cap,method,parameter,exact_max,lower,upper,exact,transitions_or_visited,peak_states_or_frontier,expanded,frontier,suffix_comparisons\n"+e.rows.join("\n")+"\n");
console.log(JSON.stringify(summary,null,2));
