function integer(x,min=0){if(!Number.isSafeInteger(x)||x<min)throw Error("integer");}

function validate(s,sc){
  if(!Array.isArray(s)||!s.length||!Array.isArray(sc)||!sc.length)throw Error("empty inputs");
  const ids=new Set();
  for(const a of s){
    if(!a.id||ids.has(a.id))throw Error("id");ids.add(a.id);
    integer(a.N,1);integer(a.min,1);
    if(a.min>a.N||!(a.p>=0&&a.p<=1)||!Array.isArray(a.cost)||a.cost.length!==3)throw Error("stratum");
    a.cost.forEach(x=>integer(x,1));
  }
  for(const x of sc){
    for(const k of ["gross","ordinary","recovery"])if(!Array.isArray(x[k])||x[k].length!==3)throw Error("capacity");
    [...x.gross,...x.ordinary,...x.recovery].forEach(v=>integer(v));
    if(!Array.isArray(x.mult)||x.mult.length!==3||x.mult.some(v=>!Number.isFinite(v)||v<1))throw Error("cost multiplier");
  }
}

function capacity(x){return x.gross.map((v,j)=>v-x.ordinary[j]-x.recovery[j]);}

function needs(s,n,x){
  return [0,1,2].map(j=>s.reduce((sum,a,i)=>sum+n[i]*Math.ceil(a.cost[j]*x.mult[j]),0));
}

function evaluate(s,n,x){
  const c=capacity(x),u=needs(s,n,x);
  return {capacity:c,used:u,shortfall:c.map((v,j)=>Math.max(0,u[j]-v)),feasible:c.every((v,j)=>u[j]<=v),baselineShortfall:c.some(v=>v<0)};
}

function coeff(s,risks){
  const N=s.reduce((a,x)=>a+x.N,0);
  return s.map((x,i)=>x.N===1?0:(x.N/N)**2*x.N/(x.N-1)*risks[i]*(1-risks[i]));
}

function variance(s,n,a){return s.reduce((v,x,i)=>v+a[i]*(1/n[i]-1/x.N),0);}

function solve(s,sc,mode){
  validate(s,sc);
  if(!["nominal","robust","pooled"].includes(mode))throw Error("mode");
  const a=coeff(s,s.map(x=>x.p)),plans=mode==="robust"?sc:[sc[0]];
  const min=s.map(x=>x.min);
  const ok=n=>plans.every(x=>{
    const v=evaluate(s,n,x);
    return mode==="pooled"?v.capacity.reduce((a,b)=>a+b,0)>=v.used.reduce((a,b)=>a+b,0):v.feasible;
  });
  if(!ok(min))return {status:"infeasible",mode,visited:0};
  let best=null,objective=Infinity,visited=0;
  function walk(i,n){
    if(i===s.length){
      visited++;
      if(!ok(n))return;
      const v=variance(s,n,a);
      if(v<objective-1e-14){objective=v;best=n.slice();}
      return;
    }
    for(let k=s[i].min;k<=s[i].N;k++)walk(i+1,[...n,k]);
  }
  walk(0,[]);
  return {status:"feasible",mode,n:best,objective,visited};
}

function scenario(profile,reserve,shock,level){
  const gross=[[34,38,28],[45,32,36],[40,50,24],[60,45,38]][profile];
  const ordinary=[[10,12,8],[16,18,10],[20,22,12]][reserve];
  const recovery=[3,4,3];
  const loss=shock===0?[0,0,0]:shock===1?[level,0,0]:shock===2?[0,level,0]:shock===3?[0,0,level]:[level,level,level];
  const mult=shock===5?[1.5,1.5,1.5]:shock===6?[1,1,2]:[1,1,1];
  return {gross:gross.map((v,j)=>Math.max(0,v-loss[j])),ordinary,recovery,mult};
}

function roster(p,floor,prior){
  const N=[[5,12,5],[6,16,6],[8,12,8],[4,20,6],[8,16,4],[6,10,10],[3,18,9],[10,10,10]][p];
  const costs=[[2,1,1],[1,2,1],[2,1,3]];
  const q=prior===0?[.8,.05,.2]:[.5,.2,.4];
  return N.map((v,i)=>({id:["positive","negative","access"][i],N:v,min:Math.min(v,i===2?floor:1),p:q[i],cost:costs[i]}));
}

function run(){
  const stats={contexts:0,policyEvaluations:0,matchedStressSettings:0,byMode:{},robustTrainingViolations:0,pooledNominalViolations:0};
  const examples=[];
  for(const mode of ["pooled","nominal","robust"])stats.byMode[mode]={plans:0,infeasible:0,evaluations:0,resourceViolations:0,baselineShortfalls:0,meanVariance:0,conditionalMeanVariance:0,feasibleEvaluations:0,shortfallUnits:0};
  // Fixed external stress set: four risk vectors of five levels each, seven
  // capacity/cost shock patterns, five severities. No fitted probability law.
  const riskGrid=[[0,.25,.5,.75,1],[0,.05,.15,.4,.8],[0,.1,.3,.6,1]];
  for(let p=0;p<8;p++)for(let pr=0;pr<4;pr++)for(let reserve=0;reserve<3;reserve++)for(const floor of [1,2,3])for(let prior=0;prior<2;prior++){
    const s=roster(p,floor,prior),nom=scenario(pr,reserve,0,0);
    const training=[nom,scenario(pr,reserve,1,3),scenario(pr,reserve,3,3),scenario(pr,reserve,6,0)];
    const modes=["pooled","nominal","robust"];
    const plans=modes.map(m=>solve(s,training,m));
    stats.contexts++;
    if(plans[2].status==="feasible"&&training.some(x=>!evaluate(s,plans[2].n,x).feasible))throw Error("robust feasibility");
    if(plans[0].status==="feasible"&&!evaluate(s,plans[0].n,nom).feasible)stats.pooledNominalViolations++;
    for(let j=0;j<3;j++){const q=stats.byMode[modes[j]];q.plans++;if(plans[j].status==="infeasible")q.infeasible++;}
    const stresses=[];
    for(let shock=0;shock<7;shock++)for(const level of [0,2,4,6,8])stresses.push(scenario(pr,reserve,shock,level));
    const evaluations=plans.map(plan=>plan.status==="feasible"?stresses.map(x=>evaluate(s,plan.n,x)):null);
    const coeffs=[];
    for(const a of riskGrid[0])for(const b of riskGrid[1])for(const c of riskGrid[2]){
      const risks=[a,b,c].map((v,i)=>Math.round(v*s[i].N)/s[i].N);
      coeffs.push(coeff(s,risks));
    }
    for(let z=0;z<stresses.length;z++){
      for(const a of coeffs){
        stats.matchedStressSettings++;
        for(let j=0;j<3;j++){
          const q=stats.byMode[modes[j]],plan=plans[j];stats.policyEvaluations++;
          if(plan.status!=="feasible")continue;
          q.evaluations++;
          const e=evaluations[j][z],v=variance(s,plan.n,a);
          q.meanVariance+=v;
          if(e.baselineShortfall)q.baselineShortfalls++;
          if(!e.feasible){q.resourceViolations++;q.shortfallUnits+=e.shortfall.reduce((x,y)=>x+y,0);}
          else{q.feasibleEvaluations++;q.conditionalMeanVariance+=v;}
        }
      }
    }
    if(p===0&&pr===0)for(let j=0;j<3;j++)examples.push({p,pr,reserve,floor,prior,mode:modes[j],status:plans[j].status,n:plans[j].n??null,objective:plans[j].objective??null});
  }
  for(const q of Object.values(stats.byMode)){
    q.meanVariance=q.evaluations?q.meanVariance/q.evaluations:null;
    q.conditionalMeanVariance=q.feasibleEvaluations?q.conditionalMeanVariance/q.feasibleEvaluations:null;
  }
  return {stats,examples};
}

function audit(){
  let checks=0;
  for(let p=0;p<8;p++)for(let c=0;c<4;c++)for(let reserve=0;reserve<3;reserve++){
    const s=roster(p,2,0),x=scenario(c,reserve,0,0),y=scenario(c,reserve,3,5);
    const n=solve(s,[x,y],"nominal"),b=solve(s,[x,y],"robust"),po=solve(s,[x,y],"pooled");
    if(b.status==="feasible"&&(n.status!=="feasible"||b.objective+1e-12<n.objective))throw Error("nested feasible sets");
    if(n.status==="feasible"&&(po.status!=="feasible"||n.objective+1e-12<po.objective))throw Error("pooled relaxation");
    if(b.status==="feasible"&&[x,y].some(z=>!evaluate(s,b.n,z).feasible))throw Error("robust");
    checks+=3;
  }
  const s=[{id:"a",N:2,min:1,p:.5,cost:[1,1,1]}],x={gross:[1,1,1],ordinary:[2,0,0],recovery:[0,0,0],mult:[1,1,1]};
  if(solve(s,[x],"robust").status!=="infeasible")throw Error("baseline");checks++;
  return checks;
}

export {validate,capacity,needs,evaluate,coeff,variance,solve,scenario,roster,run,audit};
