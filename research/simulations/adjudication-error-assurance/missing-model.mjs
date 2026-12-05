// Cell order 00,01,0?,10,11,1?,?0,?1,??. No individual data.
function boundsMissing(c,e1,e2){
 if(!Array.isArray(c)||c.length!==9||!c.every(n=>Number.isSafeInteger(n)&&n>=0)||![e1,e2].every(n=>Number.isSafeInteger(n)&&n>=0))throw Error("invalid domain");
 const N=c.reduce((a,b)=>a+b,0);if(N>1000)throw Error("illustrative DP supports at most 1000 records");
 if(!N)return null;
 e1=Math.min(e1,N);e2=Math.min(e2,N);
 let states=new Map([[0,{lo:0,hi:0}]]);
 const width=e2+1;
 for(let cell=0;cell<9;cell++){
  const a=Math.floor(cell/3),b=cell%3,n=c[cell];
  if(!n)continue;
  const next=new Map();
  for(const [key,v] of states){
   const p=Math.floor(key/width),q=key%width;
   for(let t=0;t<=n;t++){
    const u=p+(a===0?t:a===1?n-t:0),w=q+(b===0?t:b===1?n-t:0);
    if(u>e1||w>e2)continue;
    const k=u*width+w,l=v.lo+t,h=v.hi+t,prior=next.get(k);
    if(prior){prior.lo=Math.min(prior.lo,l);prior.hi=Math.max(prior.hi,h);}else next.set(k,{lo:l,hi:h});
   }
  }
  states=next;
 }
 if(!states.size)return null;
 let lower=Infinity,upper=-Infinity;for(const v of states.values()){lower=Math.min(lower,v.lo);upper=Math.max(upper,v.hi);}
 return {N,lower,upper};
}
function experiment(){
 const sum=x=>x.reduce((s,n)=>s+n,0),check=(v,m)=>{if(!v)throw Error(m)};
 const tally={tables:0,capPairs:0,feasible:0,infeasible:0,referenceWorlds:0,completePairChecks:0,reviewerSwapChecks:0,fullyMissingExpansionChecks:0};
 for(let mask=1;mask<512;mask++){
  const c=Array.from({length:9},(_,i)=>(mask>>i)&1),N=sum(c);
  tally.tables++;
  const ref=Array.from({length:N+1},()=>Array.from({length:N+1},()=>({lo:Infinity,hi:-Infinity})));
  for(let latent=0;latent<512;latent++){
   if(latent&~mask)continue;
   let t=0,p=0,q=0;
   for(let i=0;i<9;i++)if(c[i]){
    const y=(latent>>i)&1,a=Math.floor(i/3),b=i%3;t+=y;
    if(a!==2&&a!==y)p++;if(b!==2&&b!==y)q++;
   }
   const z=ref[p][q];z.lo=Math.min(z.lo,t);z.hi=Math.max(z.hi,t);tally.referenceWorlds++;
  }
  for(let p=0;p<=N;p++)for(let q=0;q<=N;q++){
   const z=ref[p][q];for(const u of [p?ref[p-1][q]:null,q?ref[p][q-1]:null])if(u){z.lo=Math.min(z.lo,u.lo);z.hi=Math.max(z.hi,u.hi);}
   const x=boundsMissing(c,p,q);tally.capPairs++;check(!!x===Number.isFinite(z.lo),"definedness");
   if(!x){tally.infeasible++;continue;}
   tally.feasible++;check(x.lower===z.lo&&x.upper===z.hi,"exact");
   const swapped=Array.from({length:9},(_,i)=>c[(i%3)*3+Math.floor(i/3)]),y=boundsMissing(swapped,q,p);check(y.lower===x.lower&&y.upper===x.upper,"swap");tally.reviewerSwapChecks++;
   if(!c[2]&&!c[5]&&!c[6]&&!c[7]&&!c[8]){
    const c4=[c[0],c[1],c[3],c[4]],D=c4[1]+c4[2];check(D<=p+q,"complete feasibility");
    let lo=Infinity,hi=-Infinity;
    for(let r=Math.max(0,D-q);r<=Math.min(D,p);r++){
     const rem=Math.min(p-r,q-D+r),xl=Math.max(0,r-c4[1]),xh=Math.min(c4[2],r);
     lo=Math.min(lo,c4[2]+r-2*xh+c4[3]-Math.min(c4[3],rem));
     hi=Math.max(hi,c4[2]+r-2*xl+c4[3]+Math.min(c4[0],rem));
    }
    check(lo===x.lower&&hi===x.upper,"complete formula");tally.completePairChecks++;
   }
   if((mask%17===0)&&p===2&&q===2){
    const c2=c.slice();c2[8]+=2;const y=boundsMissing(c2,p,q);
    check(y.lower===x.lower&&y.upper===x.upper+2,"fully missing expansion");tally.fullyMissingExpansionChecks++;
   }
  }
 }
 const examples=[
 {c:[20,0,0,0,80,0,0,0,0],caps:[10,10]},
 {c:[20,0,0,0,80,0,0,0,20],caps:[10,10]},
 {c:[20,3,7,5,50,5,4,3,3],caps:[8,10]},
 {c:[20,3,7,5,50,5,4,3,3],caps:[0,0]}
 ].map(x=>({...x,result:boundsMissing(x.c,...x.caps)}));
 return {status:"synthetic incomplete paired review with bounded errors among recorded ratings",tally,examples};
}
console.log(JSON.stringify(experiment(),null,2));
