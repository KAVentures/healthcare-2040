// Exact finite-population sampling sensitivity; no individual data.
function experiment(){
const check=(v,m)=>{if(!v)throw Error(m)};
const choose=(n,k)=>{if(k<0||k>n)return 0n;k=Math.min(k,n-k);let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-k+i)/BigInt(i);return z;};
const cache=new Map();
function intervals(N,n,tail=40){
const key=[N,n,tail].join(":");if(cache.has(key))return cache.get(key);
const den=choose(N,n),a=Array.from({length:n+1},()=>[N+1,-1]);
for(let K=0;K<=N;K++){
 const w=Array.from({length:n+1},(_,x)=>choose(K,x)*choose(N-K,n-x));check(w.reduce((s,v)=>s+v,0n)===den,"mass");
 let low=0n,high=den;
 for(let x=0;x<=n;x++){low+=w[x];if(w[x]&&low*BigInt(tail)>den&&high*BigInt(tail)>den){a[x][0]=Math.min(a[x][0],K);a[x][1]=Math.max(a[x][1],K);}high-=w[x];}
}
check(a.every(([l,h])=>l<=h),"empty interval");cache.set(key,a);return a;
}
function robust(N,y,f,u,e,tail=40){
 const n=y+f+u,l=Math.max(0,y-e),h=Math.min(n,y+u+e),a=intervals(N,n,tail).slice(l,h+1);
 return [Math.min(...a.map(v=>v[0])),Math.max(...a.map(v=>v[1]))];
}
const contains=([a,b],k)=>a<=k&&k<=b;
function observations(n,x,m,e){
 const s=new Map();
 for(let mp=0;mp<=Math.min(m,x);mp++)for(let mn=0;mn<=Math.min(m-mp,n-x);mn++){
  const p=x-mp,q=n-x-mn,u=mp+mn;
  for(let fp=0;fp<=Math.min(e,p);fp++)for(let fn=0;fn<=Math.min(e-fp,q);fn++){
   const y=p-fp+fn,f=q-fn+fp;s.set([y,f,u].join(","),[y,f,u]);
  }
 }
 return [...s.values()];
}
const tally={designs:0,truthDesigns:0,truthBudgetContexts:0,sampleCountVisits:0,observationChecks:0,robustCoverageChecks:0,naiveNegativeBelow95:0,naiveCompleteCaseBelow95:0,robustBelow95:0,robustContainsExactChecks:0,logicalBoundChecks:0};
const min={robust:{num:"1",den:"1",p:1},negative:{num:"1",den:"1",p:1},completeCase:{num:"1",den:"1",p:1}};
for(let N=2;N<=16;N++)for(let n=1;n<=N;n++){
 tally.designs++;const den=choose(N,n),exact=intervals(N,n);
 const domains=new Map();
 for(let x=0;x<=n;x++)for(let m=0;m<=2;m++)for(let e=0;e<=2;e++){
  const cases=observations(n,x,m,e).map(([y,f,u])=>{
   const l=Math.max(0,y-e),h=Math.min(n,y+u+e),r=robust(N,y,f,u,e);
   check(l<=x&&x<=h,"latent count");check(r[0]<=exact[x][0]&&r[1]>=exact[x][1],"exact interval containment");tally.robustContainsExactChecks++;
   check(r[0]>=l&&r[1]<=h+N-n,"logical support");tally.logicalBoundChecks++;
   return {y,f,u,r,neg:exact[y],cc:intervals(N,n-u)[y]};
  });domains.set([x,m,e].join(":"),cases);
 }
 for(let K=0;K<=N;K++){
  tally.truthDesigns++;
  for(let m=0;m<=2;m++)for(let e=0;e<=2;e++){
   tally.truthBudgetContexts++;
   let fail=[0n,0n,0n];
   for(let x=0;x<=n;x++){
    const w=choose(K,x)*choose(N-K,n-x);if(!w)continue;tally.sampleCountVisits++;
    const cases=domains.get([x,m,e].join(":"));tally.observationChecks+=cases.length;
    for(let i=0;i<3;i++){const field=["r","neg","cc"][i];if(cases.some(c=>!contains(c[field],K)))fail[i]+=w;}
   }
   for(let i=0;i<3;i++){
    const covered=den-fail[i],k=["robust","negative","completeCase"][i],prev=min[k];
    if(covered*BigInt(prev.den)<BigInt(prev.num)*den)min[k]={num:String(covered),den:String(den),p:Number(covered)/Number(den),N,n,K,m,e};
    if(20n*covered<19n*den)tally[["robustBelow95","naiveNegativeBelow95","naiveCompleteCaseBelow95"][i]]++;
   }
   check(20n*(den-fail[0])>=19n*den,"robust coverage");tally.robustCoverageChecks++;
  }
 }
}
const worked=[{N:100,y:12,f:6,u:2,e:0},{N:100,y:12,f:6,u:2,e:1},{N:100,y:12,f:6,u:2,e:2},{N:100,y:12,f:6,u:2,e:5},{N:20,y:12,f:6,u:2,e:1},{N:100,y:0,f:0,u:20,e:1}].map(s=>{const {N,y,f,u,e}=s,n=y+f+u;return {...s,logical:[Math.max(0,y-e),Math.min(n,y+u+e)+N-n],robust:robust(N,y,f,u,e),naiveNegative:intervals(N,n)[y],naiveCompleteCase:intervals(N,n-u)[y]};});
return {status:"synthetic fixed-size simple random sample, arbitrary observation corruption within stipulated bounds",tally,min,worked};
}
console.log(JSON.stringify(experiment(),null,2));
