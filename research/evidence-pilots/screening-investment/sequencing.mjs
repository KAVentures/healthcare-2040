import {need,nat,sum} from "./arithmetic.mjs";
// Fictional service queue and funding commitments. No clinical priority,
// actual staffing, screening rule, patient decision or calibrated forecast.
export const resources=["reader","reviewer","receiver","adjudicator"];
export const projectIds=["ordinary","integration","candidate","receiving"];
export const catalogue={
 ordinary:{capital:4,recurrent:1,lead:1,requires:[]},
 integration:{capital:3,recurrent:1,lead:1,requires:[]},
 candidate:{capital:5,recurrent:2,lead:1,requires:["integration"]},
 receiving:{capital:5,recurrent:2,lead:1,requires:[]}
};
export function validateContext(c){
 need(c?.synthetic===true&&typeof c.id==="string"&&c.id.length>0,"fictional context required");
 need(nat(c.periods)&&c.periods>=2&&c.periods<=24&&nat(c.arrivals)&&c.arrivals<=30,"invalid periods/demand");
 for(const k of resources)need(nat(c.capacity[k])&&nat(c.ordinaryDemand[k])&&c.capacity[k]<=100,"invalid capacity");
 need(Array.isArray(c.budget)&&c.budget.length===c.periods&&c.budget.every(nat),"invalid funding");
 need(typeof c.candidateGate==="boolean"&&typeof c.integrationGate==="boolean","declared gate required");
 for(const k of ["receivingEvery","outageEvery","candidateDelay","receivingDelay","recordLag","ordinaryReaderWork","candidateReaderWork","candidateReviewWork","receivingWork","receivingIncrement"])need(nat(c[k])&&c[k]<=100,"invalid "+k);
 need(c.ordinaryReaderWork>=2&&c.candidateReaderWork>=1&&c.candidateReviewWork>=1&&c.receivingWork>=1,"invalid workload");
 return c;
}
export function validateSchedule(c,s){
 validateContext(c);
 need(Array.isArray(s)&&s.length<=projectIds.length,"invalid schedule");
 const starts=new Map();
 for(const x of s){
  need(projectIds.includes(x.project)&&!starts.has(x.project)&&nat(x.period)&&x.period<c.periods,"invalid project start");
  starts.set(x.project,x.period);
 }
 return starts;
}
export function lead(c,id){
 return catalogue[id].lead+(id==="candidate"?c.candidateDelay:id==="receiving"?c.receivingDelay:0);
}
export function fundingPlan(c,s){
 const starts=validateSchedule(c,s),errors=[],periods=[];
 for(const [id,t] of starts){
  const p=catalogue[id];
  if(id==="candidate"&&!c.candidateGate)errors.push({project:id,reason:"candidate-gate-blocked"});
  if(id==="integration"&&!c.integrationGate)errors.push({project:id,reason:"integration-gate-blocked"});
  for(const prerequisite of p.requires){
   const prior=starts.get(prerequisite);
   if(prior===undefined||prior+lead(c,prerequisite)>t)errors.push({project:id,reason:"prerequisite-not-ready",prerequisite});
  }
 }
 for(let t=0;t<c.periods;t++){
  const launched=projectIds.filter(id=>starts.get(id)===t);
  const committed=projectIds.filter(id=>starts.has(id)&&starts.get(id)<=t);
  // Recurring support is committed from purchase, including installation
  // periods; costs are invented units, no refunds and no borrowing.
  const active=committed.filter(id=>starts.get(id)+lead(c,id)<=t);
  const capital=sum(launched.map(id=>catalogue[id].capital));
  const recurrent=sum(committed.map(id=>catalogue[id].recurrent));
  const total=capital+recurrent;
  if(total>c.budget[t])errors.push({period:t,reason:"period-budget-exceeded",total,budget:c.budget[t]});
  periods.push({period:t,launched,committed,active,capital,recurrent,total,budget:c.budget[t],slack:c.budget[t]-total});
 }
 return {feasible:errors.length===0,errors,periods,total:sum(periods.map(x=>x.total)),clinicalAuthorization:false};
}
function newCase(c,id,t){
 return {id,opened:t,requiresReceiving:c.receivingEvery>0&&id%c.receivingEvery===0,stage:"reader",path:null,reader:null,reviewer:null,receiver:null,adjudication:null,recorded:null,trace:[]};
}
export function run(c,s){
 const finance=fundingPlan(c,s);
 if(!finance.feasible)return {synthetic:true,context:c.id,schedule:s,feasible:false,finance,clinicalAuthorization:false};
 const cases=[],periods=[];
 let id=0;
 for(let t=0;t<c.periods;t++){
  for(let i=0;i<c.arrivals;i++)cases.push(newCase(c,++id,t));
  const f=finance.periods[t],active=new Set(f.active);
  const capacity={...c.capacity};
  if(active.has("receiving"))capacity.receiver+=c.receivingIncrement;
  const ordinary={},unmet={},used={},remaining={...capacity};
  for(const k of resources){
   ordinary[k]=Math.min(capacity[k],c.ordinaryDemand[k]);
   unmet[k]=c.ordinaryDemand[k]-ordinary[k];used[k]=0;remaining[k]-=ordinary[k];
  }
  const outage=active.has("candidate")&&c.outageEvery>0&&(t+1)%c.outageEvery===0;
  let candidateReads=0,ordinaryReads=0;
  const spend=(k,n)=>{if(remaining[k]<n)return false;remaining[k]-=n;used[k]+=n;return true};
  const move=(x,stage)=>{x.stage=stage;x.trace.push({period:t,stage})};
  // This is an invented FIFO scan. An older item blocked on one resource
  // does not prevent independent work at another resource. It is not a
  // clinical scheduling or prioritization rule.
  for(const x of cases){
   if(x.stage==="verified")continue;
   if(x.stage==="reader"){
    const candidate=active.has("candidate")&&!outage;
    const cost=candidate?c.candidateReaderWork:Math.max(1,c.ordinaryReaderWork-Number(active.has("ordinary")));
    if(!spend("reader",cost))continue;
    x.reader=t;x.path=candidate?"candidate":"ordinary";
    if(candidate){candidateReads++;move(x,"reviewer")}
    else{ordinaryReads++;move(x,x.requiresReceiving?"receiver":"adjudicator")}
    continue;
   }
   if(x.stage==="reviewer"){
    if(!spend("reviewer",c.candidateReviewWork))continue;
    x.reviewer=t;move(x,x.requiresReceiving?"receiver":"adjudicator");continue;
   }
   if(x.stage==="receiver"){
    if(!spend("receiver",c.receivingWork))continue;
    x.receiver=t;move(x,"adjudicator");continue;
   }
   if(x.stage==="adjudicator"){
    if(!spend("adjudicator",1))continue;
    x.adjudication=t;x.recorded=t+c.recordLag;move(x,"verified");continue;
   }
   throw Error("unknown stage");
  }
  for(const k of resources)need(ordinary[k]+used[k]+remaining[k]===capacity[k],"resource conservation");
  const stages=Object.fromEntries(["reader","reviewer","receiver","adjudicator","verified"].map(k=>[k,cases.filter(x=>x.stage===k).length]));
  need(sum(Object.values(stages))===cases.length,"case conservation");
  periods.push({period:t,capacity,ordinary,unmet,used,remaining,stages,cohort:cases.length,active:f.active,outage,candidateReads,ordinaryReads,funding:f});
 }
 return {synthetic:true,context:c.id,config:c,schedule:s,feasible:true,finance,cases,periods,clinicalAuthorization:false};
}
export function report(runResult,cutoff,horizon){
 need(runResult.feasible===true&&nat(cutoff)&&cutoff<runResult.config.periods&&nat(horizon),"invalid cutoff/horizon");
 const cases=runResult.cases.filter(x=>x.opened<=cutoff);
 const mature=cases.filter(x=>x.opened+horizon<=cutoff);
 let read=0,receivingRequired=0,receivingDone=0,verified=0,observed=0,late=0;
 for(const x of mature){
  const due=x.opened+horizon,done=k=>x[k]!==null&&x[k]<=due;
  read+=Number(done("reader"));receivingRequired+=Number(x.requiresReceiving);receivingDone+=Number(x.requiresReceiving&&done("receiver"));
  verified+=Number(done("adjudication"));
  observed+=Number(done("adjudication")&&x.recorded<=cutoff);
  late+=Number(done("adjudication")&&x.recorded>cutoff);
 }
 const ps=runResult.periods.filter(p=>p.period<=cutoff);
 const knownUnfinished=mature.length-verified;
 const resourceTotals=Object.fromEntries(resources.map(k=>[k,{used:sum(ps.map(p=>p.used[k])),unmetOrdinary:sum(ps.map(p=>p.unmet[k])),remaining:sum(ps.map(p=>p.remaining[k]))}]));
 return {synthetic:true,context:runResult.context,cutoff,horizon,eligible:cases.length,mature:mature.length,pending:cases.length-mature.length,read,receivingRequired,receivingDone,verified,recordedVerified:observed,late,knownUnfinished,
  observedFraction:mature.length?observed/mature.length:null,
  // This is a closed toy model with known latent completion, not a
  // missingness estimator for real data.
  verifiedFraction:mature.length?verified/mature.length:null,
  backlogArea:sum(ps.map(p=>p.cohort-p.stages.verified)),
  receivingBacklogArea:sum(ps.map(p=>p.stages.receiver)),
  financialCost:sum(ps.map(p=>p.funding.total)),
  capitalCost:sum(ps.map(p=>p.funding.capital)),recurrentCost:sum(ps.map(p=>p.funding.recurrent)),
  candidateReads:sum(ps.map(p=>p.candidateReads)),ordinaryReads:sum(ps.map(p=>p.ordinaryReads)),
  resourceTotals,clinicalAuthorization:false};
}
export function fixedPlans(){
 return [
  {id:"baseline",schedule:[]},
  {id:"ordinary-first",schedule:[{project:"ordinary",period:0}]},
  {id:"receiving-first",schedule:[{project:"receiving",period:0}]},
  {id:"candidate-first",schedule:[{project:"integration",period:0},{project:"candidate",period:1}]},
  {id:"ordinary-then-receiving",schedule:[{project:"ordinary",period:0},{project:"receiving",period:2}]},
  {id:"receiving-then-candidate",schedule:[{project:"receiving",period:0},{project:"integration",period:1},{project:"candidate",period:2}]},
  {id:"candidate-then-receiving",schedule:[{project:"integration",period:0},{project:"candidate",period:1},{project:"receiving",period:2}]},
  {id:"combined-staged",schedule:[{project:"ordinary",period:0},{project:"integration",period:1},{project:"receiving",period:2},{project:"candidate",period:3}]}
 ];
}
export function baseContext(){
 return {synthetic:true,id:"fictional-base",periods:12,arrivals:5,capacity:{reader:16,reviewer:6,receiver:6,adjudicator:8},ordinaryDemand:{reader:2,reviewer:1,receiver:2,adjudicator:1},budget:Array(12).fill(10),candidateGate:true,integrationGate:true,receivingEvery:2,outageEvery:0,candidateDelay:0,receivingDelay:0,recordLag:0,ordinaryReaderWork:3,candidateReaderWork:2,candidateReviewWork:1,receivingWork:2,receivingIncrement:4};
}
export function evaluatePlans(c,plans=fixedPlans(),horizon=5){
 return plans.map(p=>{
  const x=run(c,p.schedule);
  return x.feasible?{id:p.id,feasible:true,schedule:p.schedule,report:report(x,c.periods-1,horizon)}:{id:p.id,feasible:false,schedule:p.schedule,errors:x.finance.errors};
 });
}
export function pareto(rows){
 const valid=rows.filter(x=>x.feasible);
 const metrics=x=>[x.report.verified,-x.report.backlogArea,-x.report.receivingBacklogArea,-x.report.financialCost,-sum(resources.map(k=>x.report.resourceTotals[k].unmetOrdinary))];
 const dominates=(a,b)=>{const u=metrics(a),v=metrics(b);return u.every((n,i)=>n>=v[i])&&u.some((n,i)=>n>v[i])};
 return valid.filter(x=>!valid.some(y=>y!==x&&dominates(y,x))).map(x=>x.id);
}
export function scenarioGrid(){
 const out=[];
 for(const arrivals of [3,6])
 for(const reader of [12,20])
 for(const reviewer of [3,8])
 for(const receiver of [4,10])
 for(const receivingEvery of [2,4])
 for(const outageEvery of [0,4])
 for(const candidateDelay of [0,2])
 for(const budget of [7,10,12])
 for(const candidateGate of [false,true]){
  const c=baseContext();
  Object.assign(c,{arrivals,receivingEvery,outageEvery,candidateDelay,candidateGate,budget:Array(c.periods).fill(budget)});
  c.capacity={...c.capacity,reader,reviewer,receiver};
  c.id=[arrivals,reader,reviewer,receiver,receivingEvery,outageEvery,candidateDelay,budget,Number(candidateGate)].join("-");
  out.push(c);
 }
 return out;
}
export function gridSummary(){
 const contexts=scenarioGrid(),plans=fixedPlans();
 const counts=Object.fromEntries(plans.map(p=>[p.id,{feasible:0,infeasible:0,moreVerifiedThanBaseline:0,equalVerified:0,fewerVerified:0,pareto:0}]));
 let runs=0,periods=0;
 for(const c of contexts){
  const rows=evaluatePlans(c,plans),base=rows[0].report,front=pareto(rows);
  for(const x of rows){
   const y=counts[x.id];
   if(!x.feasible){y.infeasible++;continue}
   y.feasible++;runs++;periods+=c.periods;
   const delta=x.report.verified-base.verified;
   if(delta>0)y.moreVerifiedThanBaseline++;else if(delta<0)y.fewerVerified++;else y.equalVerified++;
   if(front.includes(x.id))y.pareto++;
  }
 }
 return {synthetic:true,contexts:contexts.length,plannedEvaluations:contexts.length*plans.length,feasibleRuns:runs,modeledPeriods:periods,counts,clinicalAuthorization:false};
}
