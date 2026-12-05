// Cell order 00,01,10,11. No individual data.
function bounds(c,e1,e2){
 if(!Array.isArray(c)||c.length!==4||!c.every(n=>Number.isSafeInteger(n)&&n>=0)||![e1,e2].every(n=>Number.isSafeInteger(n)&&n>=0)||c.reduce((a,b)=>a+b,0)>1000000)throw Error("invalid domain");
 const [a,b,d,f]=c,N=a+b+d+f,D=b+d;
 if(!N)return null;
 let lower=null,upper=null;
 const lo=Math.max(0,D-e2),hi=Math.min(D,e1);
 for(let r=lo;r<=hi;r++){
  const remaining=Math.min(e1-r,e2-(D-r));
  const xlo=Math.max(0,r-b),xhi=Math.min(d,r); // x = negatives among 10; other reviewer-1 errors are positives among 01
  const wlo=[0,r-xhi,d-xhi,f-Math.min(f,remaining)];
  const whi=[Math.min(a,remaining),r-xlo,d-xlo,f];
  for(const [w,isUpper] of [[wlo,false],[whi,true]]){
   const t=w.reduce((s,n)=>s+n,0),v={success:t,truthPos:w};
   if(isUpper){if(!upper||t>upper.success)upper=v;}else if(!lower||t<lower.success)lower=v;
  }
 }
 return lower?{N,lower,upper}:null;
}
function experiment(){
 const sum=a=>a.reduce((s,n)=>s+n,0),check=(v,m)=>{if(!v)throw Error(m)};
 const errors=(c,w)=>[w[0]+w[1]+c[2]-w[2]+c[3]-w[3],w[0]+c[1]-w[1]+w[2]+c[3]-w[3]];
 const tally={tables:0,capPairs:0,feasible:0,infeasible:0,referenceWorlds:0,witnesses:0,symmetry:0,monotone:0,perfectAgreementAmbiguous:0,disagreementForcesInfeasibility:0,pointIdentified:0};
 for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let d=0;d<5;d++)for(let f=0;f<5;f++){
  const c=[a,b,d,f],N=sum(c);if(!N)continue;tally.tables++;
  const ref=Array.from({length:N+1},()=>Array.from({length:N+1},()=>({lo:Infinity,hi:-Infinity})));
  for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)for(let k=0;k<=d;k++)for(let l=0;l<=f;l++){
   const w=[i,j,k,l],[p,q]=errors(c,w),t=sum(w);tally.referenceWorlds++;
   ref[p][q].lo=Math.min(ref[p][q].lo,t);ref[p][q].hi=Math.max(ref[p][q].hi,t);
  }
  for(let p=0;p<=N;p++)for(let q=0;q<=N;q++){
   const z=ref[p][q];
   for(const v of [p?ref[p-1][q]:null,q?ref[p][q-1]:null])if(v){z.lo=Math.min(z.lo,v.lo);z.hi=Math.max(z.hi,v.hi);}
   const x=bounds(c,p,q);tally.capPairs++;
   check(!!x===Number.isFinite(z.lo),"feasibility");
   if(!x){tally.infeasible++;if(b+d>p+q)tally.disagreementForcesInfeasibility++;continue;}
   tally.feasible++;check(x.lower.success===z.lo&&x.upper.success===z.hi,"exact endpoints");
   if(x.lower.success===x.upper.success)tally.pointIdentified++;
   if(!b&&!d&&x.lower.success<x.upper.success)tally.perfectAgreementAmbiguous++;
   for(const w of [x.lower,x.upper]){
    const [u,v]=errors(c,w.truthPos);check(u<=p&&v<=q&&w.truthPos.every((n,i)=>n>=0&&n<=c[i])&&sum(w.truthPos)===w.success,"witness");tally.witnesses++;
   }
   const y=bounds([a,d,b,f],q,p);check(y.lower.success===x.lower.success&&y.upper.success===x.upper.success,"reviewer swap");tally.symmetry++;
   if(p<N){const y=bounds(c,p+1,q);check(y.lower.success<=x.lower.success&&y.upper.success>=x.upper.success,"nesting");tally.monotone++;}
   if(q<N){const y=bounds(c,p,q+1);check(y.lower.success<=x.lower.success&&y.upper.success>=x.upper.success,"nesting");tally.monotone++;}
  }
 }
 const scenarios=[
  {name:"identical positive ratings but common errors remain possible",c:[20,0,0,80],e1:10,e2:10},
  {name:"different reviewer budgets and disagreement",c:[18,7,5,70],e1:8,e2:10},
  {name:"incompatible cap assumptions",c:[18,7,5,70],e1:4,e2:5},
  {name:"agreement with no external error constraint",c:[20,0,0,80],e1:100,e2:100}];
 return {status:"synthetic aggregate latent-outcome sensitivity; no actual reviewer accuracy or clinical outcomes",tally,scenarios:scenarios.map(x=>({...x,result:bounds(x.c,x.e1,x.e2)}))};
}
console.log(JSON.stringify(experiment(),null,2));
