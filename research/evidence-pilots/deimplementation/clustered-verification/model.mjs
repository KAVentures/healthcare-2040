function int(x,name,min=0){
  if(!Number.isSafeInteger(x)||x<min)throw new RangeError(name);
}

function probability(x,name,open=false){
  if(!Number.isFinite(x)||x<0||x>1||(open&&!(x>0&&x<1)))throw new RangeError(name);
}

function validate(c){
  if(!c||typeof c.id!=="string"||!c.id)throw Error("cluster id");
  int(c.n,"eligible",1);
  int(c.o,"observed");
  int(c.h,"events");
  int(c.fp,"false positive budget");
  int(c.fn,"false negative budget");
  if(c.h>c.o||c.o>c.n||c.fp>c.h||c.fn>c.o-c.h)throw Error("invalid counts");
}

function arm(clusters,weighting,alpha=.025){
  probability(alpha,"alpha",true);
  if(!Array.isArray(clusters)||!clusters.length)throw Error("clusters required");
  if(!["participant","cluster"].includes(weighting))throw Error("weighting");
  const ids=new Set();
  let n=0,o=0,h=0;
  for(const c of clusters){
    validate(c);
    if(ids.has(c.id))throw Error("duplicate cluster");
    ids.add(c.id);
    n+=c.n;o+=c.o;h+=c.h;
  }
  int(n,"total eligible",1);
  let lower=0,upper=0,observed=0,squares=0,maxWeight=0;
  for(const c of clusters){
    const w=weighting==="participant"?c.n/n:1/clusters.length;
    lower+=w*(c.h-c.fp)/c.n;
    upper+=w*(c.h+c.fn+c.n-c.o)/c.n;
    observed+=w*c.h/c.n;
    squares+=w*w;
    maxWeight=Math.max(maxWeight,w);
  }
  const radius=Math.sqrt(.5*squares*Math.log(1/alpha));
  return {n,o,h,k:clusters.length,weighting,logicalLower:Math.max(0,lower),logicalUpper:Math.min(1,upper),observedPerEligible:observed,
    radius,effectiveWeightCount:1/squares,maxWeight,confidenceLower:Math.max(0,lower-radius),confidenceUpper:Math.min(1,upper+radius)};
}

function compare(a,b,weighting,alpha=.05){
  probability(alpha,"alpha",true);
  if(!Array.isArray(a)||!Array.isArray(b))throw Error("arms");
  const ids=new Set(a.map(x=>x.id));
  if(b.some(x=>ids.has(x.id)))throw Error("cluster assigned twice");
  const A=arm(a,weighting,alpha/2),B=arm(b,weighting,alpha/2);
  return {A,B,logicalLower:A.logicalLower-B.logicalUpper,logicalUpper:A.logicalUpper-B.logicalLower,
    confidenceLower:A.confidenceLower-B.confidenceUpper,confidenceUpper:A.confidenceUpper-B.confidenceLower};
}

function pairedArm(pairs,weighting,alpha=.05){
  probability(alpha,"alpha",true);
  if(!Array.isArray(pairs)||!pairs.length)throw Error("pairs");
  if(!["participant-pair","pair"].includes(weighting))throw Error("weighting");
  const ids=new Set();let total=0;
  for(const p of pairs){
    if(!p||!p.a||!p.b)throw Error("pair");
    validate(p.a);validate(p.b);
    if(p.a.id===p.b.id||ids.has(p.a.id)||ids.has(p.b.id))throw Error("duplicate");
    ids.add(p.a.id);ids.add(p.b.id);total+=p.a.n+p.b.n;
  }
  let lower=0,upper=0,squares=0;
  for(const p of pairs){
    const w=weighting==="pair"?1/pairs.length:(p.a.n+p.b.n)/total;
    lower+=w*((p.a.h-p.a.fp)/p.a.n-(p.b.h+p.b.fn+p.b.n-p.b.o)/p.b.n);
    upper+=w*((p.a.h+p.a.fn+p.a.n-p.a.o)/p.a.n-(p.b.h-p.b.fp)/p.b.n);
    squares+=w*w;
  }
  // Each pair contrast lies in [-1,1], so its weighted range is 2w.
  const radius=Math.sqrt(2*squares*Math.log(1/alpha));
  return {pairs:pairs.length,weighting,logicalLower:lower,logicalUpper:upper,radius,
    confidenceLower:Math.max(-1,lower-radius),confidenceUpper:Math.min(1,upper+radius)};
}

function zeroAuditUpper(N,n,alpha=.025){
  int(N,"population",1);int(n,"sample");
  probability(alpha,"alpha",true);
  if(n>N)throw Error("sample exceeds population");
  if(n===0)return N;
  if(n===N)return 0;
  // No errors in simple random sample without replacement:
  // P0(D)= product_j (N-D-j)/(N-j). Invert discrete tail conservatively.
  function logP(D){
    if(D>N-n)return -Infinity;
    let v=0;
    for(let j=0;j<n;j++)v+=Math.log1p(-D/(N-j));
    return v;
  }
  let lo=0,hi=N;
  const target=Math.log(alpha);
  while(lo<hi){
    const mid=Math.ceil((lo+hi)/2);
    if(logP(mid)>=target)lo=mid;
    else hi=mid-1;
  }
  return lo;
}

function auditBudget(c,samplePositive,sampleNegative,alpha=.05){
  validate(c);probability(alpha,"alpha",true);
  // Only for error-free simple random verification from the two recorded outcome strata.
  const fp=c.h?zeroAuditUpper(c.h,samplePositive,alpha/2):0;
  const fn=c.o-c.h?zeroAuditUpper(c.o-c.h,sampleNegative,alpha/2):0;
  if(!c.h&&samplePositive!==0||c.o===c.h&&sampleNegative!==0)throw Error("empty stratum");
  return {...c,fp,fn};
}

function scenario(k,pattern,baseN,rate,missing,noise,gradient,prefix){
  const out=[];
  for(let i=0;i<k;i++){
    const big=pattern==="equal"?1:pattern==="alternating"?(i%2?4:1):pattern==="dominant"?(i===0?12:1):(1+i%5);
    const n=baseN*big;
    const relative=pattern==="equal"?(i%2?1:-1):big===1?-1:1;
    const risk=Math.max(0,Math.min(1,rate+relative*gradient));
    const o=n-Math.floor(n*missing);
    const h=Math.min(o,Math.floor(o*risk));
    const fp=Math.min(h,Math.floor(o*noise));
    const fn=Math.min(o-h,Math.floor(o*noise));
    out.push({id:`${prefix}${i}`,n,o,h,fp,fn});
  }
  return out;
}

function settingsGrid(){
  const rows=[];
  const cache=new Map();
  function get(k,pattern,baseN,rate,missing,noise,gradient,weighting){
    const key=[k,pattern,baseN,rate,missing,noise,gradient,weighting].join("|");
    if(!cache.has(key))cache.set(key,arm(scenario(k,pattern,baseN,rate,missing,noise,gradient,"x"),weighting,.025));
    return cache.get(key);
  }
  for(const k of [10,25,50,100,250,500])
  for(const pattern of ["equal","alternating","dominant","staircase"])
  for(const baseN of [20,100])
  for(const rate of [.01,.05,.15])
  for(const delta of [-.02,0,.02])
  for(const missingA of [0,.01,.05,.15])
  for(const missingB of [0,.05,.15])
  for(const noise of [0,.01])
  for(const gradient of [0,.05])
  for(const weighting of ["participant","cluster"]){
    const a=get(k,pattern,baseN,Math.max(0,rate+delta),missingA,noise,gradient,weighting);
    const b=get(k,pattern,baseN,rate,missingB,noise,-gradient,weighting);
    const logical=a.logicalUpper-b.logicalLower;
    const upper=a.confidenceUpper-b.confidenceLower;
    if(upper+1e-10<logical)throw Error("bound ordering");
    for(const margin of [.01,.025,.05]){
      rows.push({k,pattern,baseN,rate,delta,missingA,missingB,noise,gradient,weighting,margin,logical,upper,
        observed:a.observedPerEligible-b.observedPerEligible,pass:upper<=margin,logicalPass:logical<=margin});
    }
  }
  return rows;
}

function auditGrid(){
  const out=[];
  for(const N of [10,20,50,100,250,500,1000,2500])
  for(const fraction of [0,.01,.05,.1,.2,.4,.6,.8,1])
  for(const alpha of [.05,.025,.01,.005]){
    const n=Math.floor(N*fraction);
    const upper=zeroAuditUpper(N,n,alpha);
    out.push({N,n,fraction,alpha,upper,upperFraction:upper/N});
  }
  return out;
}

function coverageAudit(){
  // Exhaust small Bernoulli cluster populations, and compare the true
  // weighted expectation to one-sided Hoeffding intervals.
  let checks=0,maxFailure=0;
  for(const k of [2,3,4,5,6])
  for(const profile of ["equal","unequal"])
  for(const p of [.05,.2,.5,.8,.95])
  for(const alpha of [.05,.1,.2]){
    const sizes=Array.from({length:k},(_,i)=>profile==="equal"?1:i+1);
    const n=sizes.reduce((a,b)=>a+b,0);
    for(const weighting of ["participant","cluster"]){
      let failUpper=0,failLower=0,total=0;
      for(let bits=0;bits<2**k;bits++){
        let probabilityMass=1;
        const cs=sizes.map((size,i)=>{
          const event=(bits>>i)&1;
          probabilityMass*=event?p:1-p;
          return {id:String(i),n:size,o:size,h:event*size,fp:0,fn:0};
        });
        const a=arm(cs,weighting,alpha);
        if(a.confidenceUpper<p-1e-12)failUpper+=probabilityMass;
        if(a.confidenceLower>p+1e-12)failLower+=probabilityMass;
        total+=probabilityMass;
      }
      if(Math.abs(total-1)>1e-9||failUpper>alpha+1e-10||failLower>alpha+1e-10)throw Error("coverage");
      maxFailure=Math.max(maxFailure,failUpper,failLower);checks++;
    }
  }
  // Exhaust hypergeometric zero-error cases for small populations.
  for(let N=1;N<=30;N++)
  for(let n=0;n<=N;n++)
  for(const a of [.05,.1,.25]){
    const upper=zeroAuditUpper(N,n,a);
    for(let D=0;D<=N;D++){
      let p0=1;
      for(let j=0;j<n;j++)p0*=Math.max(0,N-D-j)/(N-j);
      if(D>upper&&p0>a+1e-12)throw Error("audit coverage");
      checks++;
    }
  }
  const a=[{id:"a",n:10,o:8,h:2,fp:1,fn:2}];
  const b=[{id:"b",n:20,o:20,h:1,fp:0,fn:0}];
  const x=compare(a,b,"participant");
  if(Math.abs(x.logicalUpper-.55)>1e-12||Math.abs(x.logicalLower-.05)>1e-12)throw Error("bound");
  checks++;
  const pair=pairedArm([{a:a[0],b:b[0]}],"pair");
  if(Math.abs(pair.logicalUpper-x.logicalUpper)>1e-12)throw Error("pair");
  checks++;
  return {checks,maxFailure};
}

function summarize(rows,audits){
  const byWeight=["participant","cluster"].map(weighting=>{
    const a=rows.filter(x=>x.weighting===weighting);
    return {weighting,rows:a.length,logicalPass:a.filter(x=>x.logicalPass).length,confidencePass:a.filter(x=>x.pass).length};
  });
  const byPattern=["equal","alternating","dominant","staircase"].map(pattern=>{
    const a=rows.filter(x=>x.pattern===pattern);
    return {pattern,rows:a.length,logicalPass:a.filter(x=>x.logicalPass).length,confidencePass:a.filter(x=>x.pass).length};
  });
  let differing=0,signReversal=0,paired=0;
  for(let i=0;i<rows.length;i+=6){
    for(let j=0;j<3;j++){
      const a=rows[i+j],b=rows[i+3+j];
      if(a.weighting!=="participant"||b.weighting!=="cluster"||a.margin!==b.margin)throw Error("pair ordering");
      paired++;
      if(a.pass!==b.pass)differing++;
      if(a.observed*b.observed<0)signReversal++;
    }
  }
  return {rows:rows.length,pairedWeightComparisons:paired,differingDecisions:differing,strictObservedSignReversals:signReversal,
    logicalPass:rows.filter(x=>x.logicalPass).length,confidencePass:rows.filter(x=>x.pass).length,byWeight,byPattern,
    auditSettings:audits.length,auditWithZeroUpper:audits.filter(x=>x.upper===0).length};
}

export {validate,arm,compare,pairedArm,zeroAuditUpper,auditBudget,scenario,settingsGrid,auditGrid,coverageAudit,summarize};
