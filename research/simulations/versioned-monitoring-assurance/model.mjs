// Finite population registered-look confidence sets; synthetic only.
function experiment(){
const ck=(x,m)=>{if(!x)throw Error(m)};
const choose=(n,k)=>{if(k<0||k>n)return 0n;k=Math.min(k,n-k);let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-k+i)/BigInt(i);return z;};
const support=(N,K,n)=>[Math.max(0,n-N+K),Math.min(n,K)];
const looksOf=N=>[...new Set([Math.max(1,Math.floor(N/4)),Math.floor(N/2),Math.floor(3*N/4),N-1])].sort((a,b)=>a-b);
function lower(N,K,looks,denom,mode){
 const total=choose(N,K),m=looks.length,H=looks.at(-1),out=[];
 let a=[1n],spent=0n;
 for(let n=1;n<=H;n++){
  const [lo,hi]=support(N,K,n),next=Array(n+1).fill(0n);
  for(let x=lo;x<=hi;x++)next[x]=(a[x]??0n)+(x?(a[x-1]??0n):0n);
  a=next;const i=looks.indexOf(n);if(i<0)continue;
  const denominator=BigInt(2*denom*(mode==="nominal"?1:m));
  const allowance=total*BigInt(mode==="exact"?i+1:1);
  let b=lo-1,additional=0n;
  for(let x=lo;x<=hi;x++){
   const w=(mode==="exact"?a[x]:choose(n,x))*choose(N-n,K-x);
   if(((mode==="exact"?spent:0n)+additional+w)*denominator>allowance)break;
   additional+=w;b=x;
  }
  if(mode==="exact"){spent+=additional;for(let x=lo;x<=b;x++)a[x]=0n;}
  out.push(b);
 }
 return out;
}
function design(N,looks,denom,mode){
 const all=Array.from({length:N+1},(_,K)=>lower(N,K,looks,denom,mode));
 return looks.map((n,i)=>Array.from({length:N+1},(_,K)=>{
  const [l,h]=support(N,K,n);
  return [Math.max(l,all[K][i]+1),Math.min(h,n-all[N-K][i]-1)];
 }));
}
function worlds(n,x,m,e){
 const a=new Map();
 for(let mp=0;mp<=Math.min(m,x);mp++)for(let mn=0;mn<=Math.min(m-mp,n-x);mn++){
  const p=x-mp,q=n-x-mn,u=mp+mn;
  for(let fp=0;fp<=Math.min(e,p);fp++)for(let fn=0;fn<=Math.min(e-fp,q);fn++){
   const y=p-fp+fn;a.set(y+":"+u,{y,u});
  }
 }
 return [...a.values()];
}
const accept=(a,l,h)=>Math.max(a[0],l)<=Math.min(a[1],h);
function assess(N,K,looks,bounds,budget){
 let a=[1n],bad=0n;const H=looks.at(-1),total=choose(N,K);
 for(let n=1;n<=H;n++){
  const [lo,hi]=support(N,K,n),z=Array(n+1).fill(0n);
  for(let x=lo;x<=hi;x++)z[x]=(a[x]??0n)+(x?(a[x-1]??0n):0n);
  a=z;const i=looks.indexOf(n);if(i<0)continue;
  for(let x=lo;x<=hi;x++){
   if(!a[x])continue;
   const reject=!budget?!accept(bounds[i][K],x,x):worlds(n,x,budget.m,budget.e).some(({y,u})=>{
    const l=Math.max(0,y-budget.e),h=Math.min(n,y+u+budget.e);
    ck(l<=x&&x<=h,"latent compatibility");
    return !accept(bounds[i][K],l,h);
   });
   if(reject){bad+=a[x]*choose(N-n,K-x);a[x]=0n;}
  }
 }
 const remaining=a.reduce((s,v,x)=>s+v*choose(N-H,K-x),0n);
 ck(remaining+bad===total,"path conservation");
 return {bad,total};
}
function direct(N,K,looks,bounds){
 let paths=0n,bad=0n;
 function walk(n,x,crossed){
  if(n===N){if(x===K){paths++;bad+=BigInt(crossed);}return;}
  for(const z of [0,1]){const xx=x+z;if(xx>K||xx+N-n-1<K)continue;const i=looks.indexOf(n+1);walk(n+1,xx,crossed||(i>=0&&!accept(bounds[i][K],xx,xx)));}
 }
 walk(0,0,false);return {bad,total:paths};
}
const tally={designs:0,truthDesigns:0,calibratedChecks:0,nominalExceeds:0,bonfExceeds:0,exactExceeds:0,robustChecks:0,robustExceeds:0,strictRobustReduction:0,directComparisons:0,exactWiderAcceptance:0,exactNarrowerAcceptance:0,exactEqualAcceptance:0};
let worst={nominal:{p:0},bonf:{p:0},exact:{p:0}},example=null;
for(let N=4;N<=24;N++)for(const denom of [20,40,120]){
 const looks=looksOf(N);tally.designs++;
 const ds=Object.fromEntries(["nominal","bonf","exact"].map(m=>[m,design(N,looks,denom,m)]));
 for(let K=0;K<=N;K++){
  tally.truthDesigns++;
  const truth={};
  for(const m of Object.keys(ds)){
   const r=truth[m]=assess(N,K,looks,ds[m]);tally.calibratedChecks++;
   if(r.bad*BigInt(denom)>r.total)tally[m+"Exceeds"]++;
   if(m!=="nominal")ck(r.bad*BigInt(denom)<=r.total,"calibration");
   const p=Number(r.bad)/Number(r.total);if(p>worst[m].p)worst[m]={p,N,K,denom,looks,bad:String(r.bad),total:String(r.total)};
   if(m==="nominal"&&r.bad*BigInt(denom)>r.total&&!example)example={N,K,denom,looks,bad:String(r.bad),total:String(r.total)};
   if(N<=9){const q=direct(N,K,looks,ds[m]);ck(q.bad===r.bad&&q.total===r.total,"direct paths");tally.directComparisons++;}
  }
  for(const m of ["bonf","exact"])for(const budget of [{m:0,e:0},{m:1,e:0},{m:1,e:1},{m:2,e:2}]){
   const r=assess(N,K,looks,ds[m],budget),t=truth[m];ck(r.bad<=t.bad&&r.total===t.total,"robust containment");
   if(!budget.e)ck(r.bad===t.bad,"truthful complete observation allowed");
   tally.robustChecks++;tally.strictRobustReduction+=Number(r.bad<t.bad);
   if(r.bad*BigInt(denom)>r.total)tally.robustExceeds++;
  }
  for(let i=0;i<looks.length;i++){
   const size=m=>Math.max(0,ds[m][i][K][1]-ds[m][i][K][0]+1);
   const delta=size("exact")-size("bonf");tally[delta>0?"exactWiderAcceptance":delta<0?"exactNarrowerAcceptance":"exactEqualAcceptance"]++;
  }
 }
}
function transcript(N,looks,denom,mode,reviews){
 const d=design(N,looks,denom,mode);let retained=Array.from({length:N+1},(_,K)=>K);
 return reviews.map(({y,u,e},i)=>{const n=looks[i],l=Math.max(0,y-e),h=Math.min(n,y+u+e);const current=Array.from({length:N+1},(_,K)=>K).filter(K=>accept(d[i][K],l,h));retained=retained.filter(K=>current.includes(K));return {n,y,u,e,compatible:[l,h],current,retained:[...retained]};});
}
const worked={N:24,denom:40,looks:[6,12,18,24],reviews:[{y:0,u:1,e:0},{y:1,u:1,e:1},{y:2,u:1,e:1},{y:3,u:0,e:1}]};
return {status:"synthetic simultaneous finite-cohort confidence sets over registered looks; no clinical outcomes",tally,worst,example,worked:{...worked,exact:transcript(worked.N,worked.looks,worked.denom,"exact",worked.reviews),bonf:transcript(worked.N,worked.looks,worked.denom,"bonf",worked.reviews)}};
}
console.log(JSON.stringify(experiment(),null,2));
