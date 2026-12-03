function integer(x,name,min=0){
  if(!Number.isSafeInteger(x)||x<min)throw new RangeError(name);
}

function probability(x,name){
  if(!Number.isFinite(x)||x<0||x>1)throw new RangeError(name);
}

function validate(strata,budget){
  if(!Array.isArray(strata)||!strata.length)throw Error("strata");
  integer(budget,"budget");
  const ids=new Set();
  for(const s of strata){
    if(!s||typeof s.id!=="string"||!s.id||ids.has(s.id))throw Error("id");
    ids.add(s.id);
    integer(s.N,"population",1);
    integer(s.cost,"cost",1);
    integer(s.min,"minimum",1);
    integer(s.max,"maximum",1);
    if(s.min>s.max||s.max>s.N)throw Error("inconsistent bounds");
    for(const k of ["p","lo","hi"])probability(s[k],k);
    if(s.lo>s.p||s.p>s.hi)throw Error("prior outside interval");
  }
  return strata.reduce((n,s)=>n+s.N,0);
}

function totalCost(strata,counts){
  return strata.reduce((n,s,i)=>n+s.cost*counts[i],0);
}

function factor(s,N,mode){
  if(s.N===1)return 0;
  let p=s.p;
  if(mode==="robust")p=Math.max(s.lo,Math.min(.5,s.hi));
  else if(mode!=="prior")throw Error("mode");
  return (s.N/N)**2*s.N/(s.N-1)*p*(1-p);
}

function designVariance(strata,counts,coefficients){
  if(counts.length!==strata.length||coefficients.length!==strata.length)throw Error("dimension");
  let value=0;
  for(let i=0;i<strata.length;i++){
    const s=strata[i],n=counts[i],a=coefficients[i];
    integer(n,"n",1);
    if(n<s.min||n>s.max||!Number.isFinite(a)||a<0)throw Error("variance input");
    value+=a*(1/n-1/s.N);
  }
  return Math.max(0,value);
}

function realizedCoefficients(strata,risks){
  const N=strata.reduce((n,s)=>n+s.N,0);
  if(risks.length!==strata.length)throw Error("dimension");
  return strata.map((s,i)=>{
    probability(risks[i],"risk");
    const p=Math.round(risks[i]*s.N)/s.N;
    return s.N===1?0:(s.N/N)**2*s.N/(s.N-1)*p*(1-p);
  });
}

function verifyPlan(strata,budget,counts){
  validate(strata,budget);
  if(!Array.isArray(counts)||counts.length!==strata.length)throw Error("counts");
  for(let i=0;i<counts.length;i++){
    integer(counts[i],"allocation",1);
    if(counts[i]<strata[i].min||counts[i]>strata[i].max)throw Error("box violation");
  }
  const spent=totalCost(strata,counts);
  if(spent>budget)throw Error("budget violation");
  return {counts:[...counts],spent,unspent:budget-spent};
}

function optimize(strata,budget,mode){
  const N=validate(strata,budget);
  const minimum=totalCost(strata,strata.map(s=>s.min));
  if(minimum>budget)return {status:"infeasible",minimum,budget};
  // Spend beyond the entire allowed census cannot improve the objective.
  const cap=Math.min(budget,totalCost(strata,strata.map(s=>s.max)));
  const coefficients=strata.map(s=>factor(s,N,mode));
  let prev=new Float64Array(cap+1).fill(Infinity);
  prev[0]=0;
  const back=[];
  for(let i=0;i<strata.length;i++){
    const s=strata[i],a=coefficients[i];
    const next=new Float64Array(cap+1).fill(Infinity);
    const chosen=new Int32Array(cap+1).fill(-1);
    for(let b=0;b<=cap;b++){
      if(!Number.isFinite(prev[b]))continue;
      for(let n=s.min;n<=s.max&&b+n*s.cost<=cap;n++){
        const c=b+n*s.cost;
        const value=prev[b]+a*(1/n-1/s.N);
        if(value<next[c]-1e-14){
          next[c]=value;chosen[c]=n;
        }
      }
    }
    prev=next;back.push(chosen);
  }
  let best=-1,value=Infinity;
  for(let b=0;b<=cap;b++){
    if(prev[b]<value-1e-14){value=prev[b];best=b;}
  }
  if(best<0)throw Error("feasible plan not found");
  const counts=Array(strata.length);
  let cost=best;
  for(let i=strata.length-1;i>=0;i--){
    const n=back[i][cost];
    if(n<0)throw Error("backtracking");
    counts[i]=n;cost-=n*strata[i].cost;
  }
  if(cost!==0)throw Error("backtracking balance");
  const plan=verifyPlan(strata,budget,counts);
  return {status:"feasible",...plan,objective:designVariance(strata,counts,coefficients),mode};
}

function heuristic(strata,budget,mode){
  validate(strata,budget);
  if(!["equal","proportional","negative-priority"].includes(mode))throw Error("heuristic mode");
  const n=strata.map(s=>s.min);
  let spent=totalCost(strata,n);
  if(spent>budget)return {status:"infeasible",minimum:spent,budget};
  const weights=strata.map(s=>mode==="equal"?1:mode==="proportional"?s.N:s.group==="negative"?4:s.group==="unknown"?2:1);
  while(true){
    let best=-1,score=-Infinity;
    for(let i=0;i<strata.length;i++){
      const s=strata[i];
      if(n[i]>=s.max||spent+s.cost>budget)continue;
      const v=weights[i]/((n[i]+1)*s.cost);
      if(v>score){best=i;score=v;}
    }
    if(best<0)break;
    n[best]++;spent+=strata[best].cost;
  }
  return {status:"feasible",...verifyPlan(strata,budget,n),mode};
}

function plans(strata,budget){
  return [
    ...["equal","proportional","negative-priority"].map(m=>heuristic(strata,budget,m)),
    optimize(strata,budget,"prior"),
    optimize(strata,budget,"robust")
  ];
}

function exhaustive(strata,budget,mode){
  const N=validate(strata,budget);
  const co=strata.map(s=>factor(s,N,mode));
  let best=Infinity,visits=0;
  const n=[];
  function go(i,spent,value){
    if(i===strata.length){visits++;best=Math.min(best,value);return;}
    const s=strata[i];
    for(let x=s.min;x<=s.max&&spent+x*s.cost<=budget;x++){
      n[i]=x;go(i+1,spent+x*s.cost,value+co[i]*(1/x-1/s.N));
    }
  }
  go(0,0,0);
  return {best,visits};
}

function conditionalUnresolved(strata,counts,unresolvedFractions){
  if(unresolvedFractions.length!==strata.length)throw Error("unresolved dimensions");
  // Deterministic stress accounting only. No replacement or imputing normality.
  const N=strata.reduce((a,s)=>a+s.N,0);
  const u=counts.map((n,i)=>{
    probability(unresolvedFractions[i],"unresolved");
    return Math.floor(n*unresolvedFractions[i]);
  });
  const selected=counts.reduce((a,x)=>a+x,0);
  const unresolved=u.reduce((a,x)=>a+x,0);
  return {selected,unresolved,determinate:selected-unresolved,logicalWidth:1-(selected-unresolved)/N};
}

function roster(profile,costProfile,floorMode,priorMode){
  const sizes=[
    [6,36,8,10],[4,56,8,12],[12,36,12,12],[4,72,8,16],
    [16,48,16,20],[8,60,24,8],[6,42,6,36],[20,30,20,30]
  ][profile];
  const costs=[[1,1,1,1],[2,1,3,4],[3,2,1,4]][costProfile];
  const groups=["positive","negative","unknown","access-priority"];
  const priors=priorMode===0?[.8,.03,.15,.12]:[.5,.12,.3,.25];
  const intervals=priorMode===0?[[.4,.95],[.005,.12],[.02,.4],[.01,.35]]:[[.1,.95],[0,.4],[0,.7],[0,.8]];
  return sizes.map((N,i)=>({
    id:groups[i],group:groups[i],N,cost:costs[i],
    min:Math.min(N,floorMode===0?1:floorMode===1?2:i===3?Math.ceil(N*.35):2),
    max:N,p:priors[i],lo:intervals[i][0],hi:intervals[i][1]
  }));
}

function audit(){
  let comparisons=0,enumerated=0,coverage=0;
  for(const N of [2,3,5])
  for(const cost of [1,2,3])
  for(const floor of [1,2])
  for(const mode of ["prior","robust"]){
    const strata=[
      {id:"p",group:"positive",N,cost,min:Math.min(floor,N),max:N,p:.8,lo:.3,hi:.9},
      {id:"n",group:"negative",N:N+1,cost:1,min:1,max:N+1,p:.1,lo:0,hi:.6},
      {id:"u",group:"unknown",N:3,cost:2,min:1,max:3,p:.2,lo:.1,hi:.4}
    ];
    const max=totalCost(strata,strata.map(s=>s.max));
    for(let B=0;B<=max;B++){
      const dp=optimize(strata,B,mode),brute=exhaustive(strata,B,mode);
      if(Number.isFinite(brute.best)!==(dp.status==="feasible"))throw Error("feasibility");
      if(dp.status==="feasible"){
        if(Math.abs(dp.objective-brute.best)>1e-12)throw Error("optimizer not exact");
        verifyPlan(strata,B,dp.counts);
      }
      comparisons++;enumerated+=brute.visits;
    }
  }
  // Exact design variance check by enumerating every sample in small binary rosters.
  for(let N=1;N<=9;N++)
  for(let D=0;D<=N;D++)
  for(let n=1;n<=N;n++){
    let sum=0,square=0,sets=0;
    for(let mask=0;mask<2**N;mask++){
      let m=0,x=0;
      for(let j=0;j<N;j++)if(mask&(1<<j)){m++;if(j<D)x++;}
      if(m!==n)continue;
      const p=x/n;
      sum+=p;square+=p*p;sets++;
    }
    const p=D/N,mean=sum/sets,variance=square/sets-mean*mean;
    const expected=N===1?0:N/(N-1)*p*(1-p)*(1/n-1/N);
    if(Math.abs(mean-p)>1e-12||Math.abs(variance-expected)>1e-12)throw Error("finite variance");
    coverage++;
  }
  return {optimizerComparisons:comparisons,enumeratedFeasiblePlans:enumerated,finitePopulationVarianceChecks:coverage};
}

function run(){
  const stats={contexts:0,heldoutScenarios:0,policyEvaluations:0,byPolicy:{},byFloor:{},stressRows:0,unresolvedAccountingChecks:0,
    priorRobustOrderingChecks:0,zeroVarianceScenarios:0};
  const sample=[],designs=[];
  const names=["equal","proportional","negative-priority","prior","robust"];
  for(const m of names)stats.byPolicy[m]={evaluations:0,bestTies:0,totalVariance:0,totalRegret:0,maxRegret:0,totalSpent:0,plans:0};
  // Fixed external stress grid, not selected using optimization outcomes.
  const stress=[
    [0,.25,.5,.75,1],
    [0,.01,.05,.2,.6],
    [0,.05,.2,.5,.9],
    [0,.03,.15,.4,.8]
  ];
  for(let profile=0;profile<8;profile++)
  for(let cost=0;cost<3;cost++)
  for(const fraction of [0,.1,.2,.35,.5,.75])
  for(let floor=0;floor<3;floor++)
  for(let prior=0;prior<2;prior++){
    const s=roster(profile,cost,floor,prior),N=s.reduce((a,x)=>a+x.N,0);
    const minimum=totalCost(s,s.map(x=>x.min)),maximum=totalCost(s,s.map(x=>x.max));
    const B=minimum+Math.floor(fraction*(maximum-minimum));
    const p=plans(s,B);
    if(p.some(x=>x.status!=="feasible"))throw Error("grid feasibility");
    const priorCo=s.map(x=>factor(x,N,"prior")),robustCo=s.map(x=>factor(x,N,"robust"));
    const v=p.map(x=>designVariance(s,x.counts,priorCo)),w=p.map(x=>designVariance(s,x.counts,robustCo));
    if(v[3]>Math.min(...v)+1e-12||w[4]>Math.min(...w)+1e-12)throw Error("exact optimizer ordering");
    stats.priorRobustOrderingChecks+=2;
    stats.contexts++;
    if(!stats.byFloor[floor])stats.byFloor[floor]={contexts:0,minPriorityFraction:1};
    stats.byFloor[floor].contexts++;
    const multipliers=p.map(x=>x.counts.map((n,i)=>1/n-1/s[i].N));
    for(let j=0;j<p.length;j++){
      const a=stats.byPolicy[names[j]];
      a.plans++;a.totalSpent+=p[j].spent;
      stats.byFloor[floor].minPriorityFraction=Math.min(stats.byFloor[floor].minPriorityFraction,p[j].counts[3]/s[3].N);
      for(const unresolved of [[0,0,0,0],[.05,.05,.2,.3],[.1,.2,.4,.5]]){
        const q=conditionalUnresolved(s,p[j].counts,unresolved);
        if(q.determinate+q.unresolved!==q.selected||q.logicalWidth<0||q.logicalWidth>1)throw Error("unresolved balance");
        stats.stressRows++;stats.unresolvedAccountingChecks++;
      }
      if(profile===0||profile===7)designs.push({profile,cost,fraction,floor,prior,policy:names[j],budget:B,spent:p[j].spent,nPositive:p[j].counts[0],nNegative:p[j].counts[1],nUnknown:p[j].counts[2],nAccess:p[j].counts[3],priorVariance:v[j],robustVariance:w[j]});
    }
    const co=stress.map((a,i)=>a.map(r=>{
      const x=s[i],p=Math.round(r*x.N)/x.N;
      return x.N===1?0:(x.N/N)**2*x.N/(x.N-1)*p*(1-p);
    }));
    for(let i0=0;i0<5;i0++)
    for(let i1=0;i1<5;i1++)
    for(let i2=0;i2<5;i2++)
    for(let i3=0;i3<5;i3++){
      const a=co[0][i0],b=co[1][i1],c=co[2][i2],d=co[3][i3];
      const values=multipliers.map(q=>Math.max(0,a*q[0]+b*q[1]+c*q[2]+d*q[3]));
      const best=Math.min(...values);
      if(best===0)stats.zeroVarianceScenarios++;
      stats.heldoutScenarios++;
      for(let j=0;j<values.length;j++){
        const value=values[j],regret=Math.max(0,value-best),q=stats.byPolicy[names[j]];
        q.evaluations++;stats.policyEvaluations++;
        q.totalVariance+=value;q.totalRegret+=regret;q.maxRegret=Math.max(q.maxRegret,regret);
        if(regret<=1e-14)q.bestTies++;
        if(profile===7&&cost===2&&floor===2&&prior===1&&fraction===.35&&i0===2&&i1===2){
          sample.push({profile,cost,fraction,floor,prior,policy:names[j],riskPositive:stress[0][i0],riskNegative:stress[1][i1],riskUnknown:stress[2][i2],riskAccess:stress[3][i3],variance:value,regret});
        }
      }
    }
  }
  for(const q of Object.values(stats.byPolicy)){
    q.meanVariance=q.totalVariance/q.evaluations;
    q.meanRegret=q.totalRegret/q.evaluations;
    q.meanSpent=q.totalSpent/q.plans;
  }
  return {stats,designs,sample};
}

export {validate,totalCost,factor,designVariance,realizedCoefficients,verifyPlan,optimize,heuristic,plans,exhaustive,conditionalUnresolved,roster,audit,run};
