const lf=[0];

function count(x,name,min=0){
  if(!Number.isSafeInteger(x)||x<min)throw new RangeError(name);
}

function risk(x,name,open=false){
  if(!Number.isFinite(x)||x<0||x>1||(open&&!(x>0&&x<1)))throw new RangeError(name);
}

function logChoose(n,k){
  if(k<0||k>n)return -Infinity;
  for(let i=lf.length;i<=n;i++)lf.push(lf[i-1]+Math.log(i));
  return lf[n]-lf[k]-lf[n-k];
}

function hyperTail(N,D,n,x){
  count(N,"population");count(D,"events");count(n,"sample");count(x,"observed");
  if(D>N||n>N||x>n)throw Error("inconsistent hypergeometric input");
  const lo=Math.max(0,n-(N-D)),hi=Math.min(n,D);
  if(x<lo)return 0;
  if(x>=hi)return 1;
  let max=-Infinity,scaled=0;
  const denom=logChoose(N,n);
  for(let j=lo;j<=x;j++){
    const p=logChoose(D,j)+logChoose(N-D,n-j)-denom;
    if(p>max){scaled=scaled*Math.exp(max-p)+1;max=p;}
    else scaled+=Math.exp(p-max);
  }
  return Math.min(1,Math.exp(max+Math.log(scaled)));
}

function upper(N,n,x,alpha=.025){
  count(N,"population");count(n,"sample");count(x,"confirmed");
  risk(alpha,"alpha",true);
  if(n>N||x>n)throw Error("invalid sample");
  if(!n)return N;
  if(n===N)return x;
  let lo=x,hi=N-n+x;
  // Retain equality; tolerance errs toward a wider bound.
  while(lo<hi){
    const mid=Math.ceil((lo+hi)/2);
    if(hyperTail(N,mid,n,x)>=alpha-1e-12)lo=mid;
    else hi=mid-1;
  }
  return lo;
}

function lower(N,n,x,alpha=.025){
  count(x,"confirmed");
  if(x>n)throw Error("events exceed sample");
  return N-upper(N,n,n-x,alpha);
}

function auditInterval(N,n,yes,unresolved,alpha=.025){
  count(N,"population");count(n,"selected");count(yes,"confirmed event");count(unresolved,"unresolved");
  risk(alpha,"alpha",true);
  if(n>N||yes+unresolved>n)throw Error("invalid audit");
  return {N,n,yes,unresolved,confirmedNo:n-yes-unresolved,
    logicalLower:yes,logicalUpper:N-(n-yes-unresolved),
    lower:lower(N,n,yes,alpha),upper:upper(N,n,yes+unresolved,alpha)};
}

function allocate(sizes,budget,mode){
  if(!Array.isArray(sizes)||sizes.length!==3)throw Error("three strata");
  sizes.forEach(x=>count(x,"stratum size"));count(budget,"budget");
  const N=sizes.reduce((a,b)=>a+b,0);
  if(budget>N)throw Error("budget exceeds roster");
  if(!["proportional","equal","negative-priority"].includes(mode))throw Error("mode");
  const weights=mode==="proportional"?sizes:mode==="equal"?[1,1,1]:[1,4,2];
  const n=[0,0,0];
  // Fixed weighted fair allocation; no audit results used.
  for(let j=0;j<budget;j++){
    let best=-1,score=-Infinity;
    for(let i=0;i<3;i++){
      if(n[i]>=sizes[i])continue;
      const s=weights[i]/(n[i]+1);
      if(s>score){best=i;score=s;}
    }
    if(best<0)throw Error("allocation conservation");
    n[best]++;
  }
  return n;
}

function stratumBounds(strata,alpha=.05){
  risk(alpha,"family alpha",true);
  if(!Array.isArray(strata)||strata.length!==3)throw Error("three strata");
  const nonempty=strata.filter(x=>x.N>0).length;
  if(!nonempty)throw Error("empty roster");
  const a=alpha/nonempty;
  const parts=strata.map(x=>auditInterval(x.N,x.n,x.yes,x.unresolved,a));
  const N=parts.reduce((s,x)=>s+x.N,0);
  const sum=key=>parts.reduce((s,x)=>s+x[key],0);
  // Upper and lower are separately one-sided family statements.
  return {N,parts,logicalLower:sum("logicalLower")/N,logicalUpper:sum("logicalUpper")/N,
    lower:sum("lower")/N,upper:sum("upper")/N,selected:sum("n"),unresolved:sum("unresolved")};
}

function riskDifference(a,b,alpha=.05){
  risk(alpha,"alpha",true);
  const A=stratumBounds(a,alpha/2),B=stratumBounds(b,alpha/2);
  return {A,B,logicalLower:A.logicalLower-B.logicalUpper,logicalUpper:A.logicalUpper-B.logicalLower,
    lower:A.lower-B.upper,upper:A.upper-B.lower};
}

function components(nodes,edges){
  if(!Array.isArray(nodes)||!Array.isArray(edges)||!nodes.length)throw Error("graph");
  const parent=new Map();
  for(const n of nodes){
    if(typeof n.id!=="string"||!n.id||parent.has(n.id))throw Error("node id");
    parent.set(n.id,n.id);
  }
  function find(x){
    if(!parent.has(x))throw Error("unknown node");
    let r=x;
    while(parent.get(r)!==r)r=parent.get(r);
    while(parent.get(x)!==x){const next=parent.get(x);parent.set(x,r);x=next;}
    return r;
  }
  for(const e of edges){
    if(!Array.isArray(e)||e.length!==2)throw Error("edge");
    const a=find(e[0]),b=find(e[1]);
    if(a!==b)parent.set(a,b);
  }
  const groups=new Map();
  for(const n of nodes){
    const id=find(n.id);
    if(!groups.has(id))groups.set(id,[]);
    groups.get(id).push(n.id);
  }
  return [...groups.values()];
}

function dependencyBound(nodes,edges,weighting,alpha=.05){
  risk(alpha,"alpha",true);
  if(!["participant","site"].includes(weighting))throw Error("weighting");
  const groups=components(nodes,edges);
  let aN=0,bN=0,aK=0,bK=0;
  for(const n of nodes){
    count(n.N,"eligible",1);
    risk(n.lo,"lower");risk(n.hi,"upper");
    if(n.lo>n.hi||!["A","B"].includes(n.arm))throw Error("node bounds");
    if(n.arm==="A"){aN+=n.N;aK++;}
    else{bN+=n.N;bK++;}
  }
  if(!aK||!bK)throw Error("both arms required");
  let lo=0,hi=0;
  const weights=new Map();
  for(const n of nodes){
    const w=weighting==="site"?1/(n.arm==="A"?aK:bK):n.N/(n.arm==="A"?aN:bN);
    weights.set(n.id,w);
    if(n.arm==="A"){lo+=w*n.lo;hi+=w*n.hi;}
    else{lo-=w*n.hi;hi-=w*n.lo;}
  }
  // Opposite signs cannot be cancelled in a bound on a component's range.
  const ranges=groups.map(g=>g.reduce((s,id)=>s+weights.get(id),0));
  const square=ranges.reduce((s,x)=>s+x*x,0);
  const radius=Math.sqrt(.5*square*Math.log(1/alpha));
  return {components:groups.length,largestComponent:Math.max(...groups.map(g=>g.length)),logicalLower:lo,logicalUpper:hi,
    radius,lower:Math.max(-1,lo-radius),upper:Math.min(1,hi+radius),square};
}

function makeTopology(nodes,kind){
  const A=nodes.filter(n=>n.arm==="A"),B=nodes.filter(n=>n.arm==="B");
  const edges=[];
  const join=list=>{for(let i=1;i<list.length;i++)edges.push([list[0].id,list[i].id]);};
  if(kind==="none")return edges;
  if(kind==="paired")for(let i=0;i<A.length;i++)edges.push([A[i].id,B[i].id]);
  else if(kind==="regional"){
    for(const arm of [A,B])for(let i=0;i<arm.length;i+=5)join(arm.slice(i,i+5));
  }else if(kind==="regional-cross"){
    for(let i=0;i<A.length;i+=5)join([...A.slice(i,i+5),...B.slice(i,i+5)]);
  }else if(kind==="vendor")for(const arm of [A,B])join(arm);
  else if(kind==="global")join(nodes);
  else throw Error("topology");
  return edges;
}

function auditScenario(N,prevalence,missing,budgetFraction,mode){
  const M=Math.floor(N*missing),P=Math.floor((N-M)*prevalence),Q=N-M-P;
  const sizes=[P,Q,M];
  return {sizes,n:allocate(sizes,Math.floor(N*budgetFraction),mode)};
}

function verificationGrid(){
  const stats={rows:0,upperNarrower:0,informative:0,upperBelowFictional05:0,logicalOnly:0,unresolvedSelections:0,
    byMode:Object.fromEntries(["proportional","equal","negative-priority"].map(x=>[x,{rows:0,narrower:0,informative:0,meanUpper:0}])),
    byUnresolved:{}};
  const cache=new Map(),sample=[];
  for(const N of [40,60,100,150,250,400,600,1000])
  for(const prevalence of [.02,.05,.15,.3])
  for(const missing of [0,.02,.1,.25])
  for(const budget of [.05,.1,.2,.4,.6,.8])
  for(const mode of ["proportional","equal","negative-priority"]){
    const {sizes,n}=auditScenario(N,prevalence,missing,budget,mode);
    const nonempty=sizes.filter(x=>x>0).length;
    for(const fp of [0,.1,.3])
    for(const fn of [0,.01,.05,.15])
    for(const unknownRisk of [0,.1,.4])
    for(const unresolved of [0,.05,.2])
    for(const alpha of [.05,.01]){
      const rates=[1-fp,fn,unknownRisk];
      let totalUpper=0,totalLogical=0,totalLower=0,totalU=0;
      for(let j=0;j<3;j++){
        const u=Math.floor(n[j]*unresolved);
        const y=Math.floor((n[j]-u)*rates[j]);
        const key=[sizes[j],n[j],y,u,alpha/nonempty].join("|");
        if(!cache.has(key))cache.set(key,auditInterval(sizes[j],n[j],y,u,alpha/nonempty));
        const a=cache.get(key);
        totalUpper+=a.upper;totalLower+=a.lower;totalLogical+=a.logicalUpper;totalU+=u;
      }
      if(totalUpper>totalLogical||totalLower>totalUpper)throw Error("verification ordering");
      stats.rows++;
      if(totalUpper<totalLogical)stats.upperNarrower++;
      if(totalUpper<N)stats.informative++;
      if(totalUpper/N<=.05)stats.upperBelowFictional05++;
      if(totalUpper<N&&totalLogical===N)stats.logicalOnly++;
      if(totalU)stats.unresolvedSelections++;
      const m=stats.byMode[mode];
      m.rows++;m.meanUpper+=totalUpper/N;
      if(totalUpper<totalLogical)m.narrower++;
      if(totalUpper<N)m.informative++;
      const key=String(unresolved);
      if(!stats.byUnresolved[key])stats.byUnresolved[key]={rows:0,meanUpper:0};
      stats.byUnresolved[key].rows++;
      stats.byUnresolved[key].meanUpper+=totalUpper/N;
      if(N===250&&prevalence===.05&&missing===.1&&fp===.1&&fn===.05&&unknownRisk===.1)sample.push({N,prevalence,missing,budget,mode,fp,fn,unknownRisk,unresolved,alpha,selected:n.reduce((a,b)=>a+b,0),lower:totalLower/N,upper:totalUpper/N,logicalUpper:totalLogical/N});
    }
  }
  for(const m of Object.values(stats.byMode))m.meanUpper/=m.rows;
  for(const m of Object.values(stats.byUnresolved))m.meanUpper/=m.rows;
  return {stats,sample,distinctTailInputs:cache.size};
}

function dependencyGrid(){
  const stats={rows:0,naivePass:0,dependencyPass:0,naiveOnly:0,byTopology:{}},sample=[];
  for(const k of [10,25,50,100,250,500])
  for(const sizePattern of ["equal","alternating","dominant","staircase"])
  for(const rate of [.01,.05,.15])
  for(const delta of [-.04,0,.04])
  for(const missing of [0,.01,.05]){
    const nodes=[];
    for(const arm of ["A","B"])for(let i=0;i<k;i++){
      const N=20*(sizePattern==="equal"?1:sizePattern==="alternating"?(i%2?4:1):sizePattern==="dominant"?(i===0?12:1):1+i%5);
      const p=Math.max(0,Math.min(1,rate+(arm==="A"?delta:0)));
      const o=N-Math.floor(N*missing),h=Math.floor(o*p);
      nodes.push({id:arm+i,arm,N,lo:h/N,hi:(h+N-o)/N});
    }
    for(const weighting of ["participant","site"])
    for(const alpha of [.05,.025,.01]){
      const naive=dependencyBound(nodes,[],weighting,alpha);
      for(const topology of ["none","paired","regional","regional-cross","vendor","global"]){
        const d=topology==="none"?naive:dependencyBound(nodes,makeTopology(nodes,topology),weighting,alpha);
        if(d.radius+1e-10<naive.radius)throw Error("range ordering");
        if(!stats.byTopology[topology])stats.byTopology[topology]={rows:0,pass:0,naiveOnly:0};
        const t=stats.byTopology[topology];
        for(const margin of [.01,.025,.05]){
          stats.rows++;t.rows++;
          const np=naive.upper<=margin,dp=d.upper<=margin;
          if(np)stats.naivePass++;
          if(dp){stats.dependencyPass++;t.pass++;}
          if(np&&!dp){stats.naiveOnly++;t.naiveOnly++;}
          if(k===100&&sizePattern==="dominant"&&rate===.05&&delta===-.04)sample.push({k,sizePattern,rate,delta,missing,weighting,alpha,topology,margin,components:d.components,largest:d.largestComponent,naive:naive.upper,upper:d.upper});
        }
      }
    }
  }
  return {stats,sample};
}

function numericAudit(){
  let checks=0,maxFailure=0;
  for(let N=1;N<=24;N++)
  for(let n=0;n<=N;n++)
  for(const alpha of [.01,.025,.05,.1]){
    const ups=Array.from({length:n+1},(_,x)=>upper(N,n,x,alpha));
    const lows=Array.from({length:n+1},(_,x)=>lower(N,n,x,alpha));
    for(let D=0;D<=N;D++){
      let failU=0,failL=0,last=0;
      for(let x=0;x<=n;x++){
        const c=hyperTail(N,D,n,x),p=Math.max(0,c-last);last=c;
        if(D>ups[x])failU+=p;
        if(D<lows[x])failL+=p;
        if(x>0&&(ups[x]<ups[x-1]||lows[x]<lows[x-1]))throw Error("monotonicity");
        checks++;
      }
      if(failU>alpha+1e-9||failL>alpha+1e-9||Math.abs(last-1)>1e-9)throw Error("coverage");
      maxFailure=Math.max(maxFailure,failU,failL);checks++;
    }
  }
  for(const mode of ["proportional","equal","negative-priority"])
  for(let n=0;n<=30;n++){
    const a=allocate([3,10,17],n,mode);
    if(a.reduce((s,x)=>s+x,0)!==n||a.some((x,i)=>x>[3,10,17][i]))throw Error("allocation");
    checks++;
  }
  const full=auditInterval(20,20,3,2);
  if(full.lower!==3||full.upper!==5)throw Error("census unresolved");
  checks++;
  const nodes=[{id:"a",arm:"A",N:10,lo:0,hi:.1},{id:"b",arm:"B",N:20,lo:.1,hi:.2}];
  const d=dependencyBound(nodes,[["a","b"]],"participant");
  if(d.components!==1||Math.abs(d.square-4)>1e-10)throw Error("sign cancellation");
  checks++;
  return {checks,maxFailure};
}

export {hyperTail,upper,lower,auditInterval,allocate,stratumBounds,riskDifference,components,dependencyBound,makeTopology,auditScenario,verificationGrid,dependencyGrid,numericAudit};
