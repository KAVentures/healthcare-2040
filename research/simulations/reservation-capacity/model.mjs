// Synthetic structural service accounting, not clinical or staffing guidance.
function check(ok,msg){if(!ok)throw Error(msg)}
const POLICIES=[
  {
    "id": "local-only",
    "dispatch": "none",
    "order": "ordinary-first"
  },
  {
    "id": "open-protected",
    "dispatch": "open",
    "order": "floor"
  },
  {
    "id": "past-spare-protected",
    "dispatch": "past",
    "order": "floor"
  },
  {
    "id": "reservation-first",
    "dispatch": "reserve",
    "order": "inherited-first"
  },
  {
    "id": "reservation-protected",
    "dispatch": "reserve",
    "order": "floor"
  },
  {
    "id": "reservation-ordinary-first",
    "dispatch": "reserve",
    "order": "ordinary-first"
  }
];
function validate(c,p){
 for(const k of ["horizon","incident","duration","cohort","lag","forecast","ordinary"])check(Number.isInteger(c[k])&&c[k]>0,"invalid "+k);
 check(c.incident+c.duration<c.horizon,"incident window");
 check(["none","surge","outage","correlated"].includes(c.shock),"shock");
 check(["steady","revoked"].includes(c.permission),"permission");
 check(POLICIES.some(x=>x.id===p),"policy");
}
function run(c,policyId,trace=false){
 validate(c,policyId);const policy=POLICIES.find(p=>p.id===policyId);
 const nominal=[9,8,7],ordinary=[0,0,0],arrivals=[0,0,0],ordinaryDone=[0,0,0],areas=[0,0,0],priorSpare=[0,0,0],cal=[new Map(),new Map(),new Map()];
 const jobs=[],periods=[];let dispatches=0,accepted=0,refused=0,recalls=0,returns=0,reservations=0,reviewOnTime=0,actionOnTime=0,reviewLate=0,actionLate=0,reviewEarly=0,actionEarly=0,canceledPlans=0,completed=[0,0,0],unresolvedArea=0,maxAge=0,assertions=0;
 const assert=(ok,msg)=>{assertions++;check(ok,msg)};
 const sourceOut=t=>t>=c.incident&&t<c.incident+c.duration;
 const permission=(s,t)=>!(c.permission==="revoked"&&s===1&&t>=c.incident+8&&t<c.incident+18);
 const shockActive=t=>t>=c.incident+4&&t<c.incident+15;
 const capacity=(s,t)=>s===0?(sourceOut(t)?2:nominal[0]):shockActive(t)&&((c.shock==="outage"&&s===1)||c.shock==="correlated")?1:nominal[s];
 const demand=(s,t)=>c.ordinary+(s===0&&sourceOut(t)?1:0)+(s>0&&shockActive(t)&&((c.shock==="surge"&&s===1)||c.shock==="correlated")?4:0);
 const calendarAdd=(s,t,n)=>{const a=(cal[s].get(t)||0)+n;assert(a>=0,"negative calendar");if(a===0)cal[s].delete(t);else cal[s].set(t,a);return a};
 const release=(j)=>{if(j.plan){calendarAdd(j.site,j.plan.review,-2);calendarAdd(j.site,j.plan.action,-1);j.plan=null;canceledPlans++}};
 const available=(s,t)=>Math.max(0,nominal[s]-c.forecast)-(cal[s].get(t)||0);
 const counts=()=>{const out={sourceReview:0,sourceAction:0,receiverReview:0,receiverAction:0,outbound:0,returning:0,done:0};for(const j of jobs){if(j.stage==="done")out.done++;else if(j.stage==="outbound")out.outbound++;else if(j.stage==="returning")out.returning++;else if(j.site===0)out[j.stage==="review"?"sourceReview":"sourceAction"]++;else out[j.stage==="review"?"receiverReview":"receiverAction"]++}return out};
 for(let t=0;t<c.horizon;t++){
  if(t===c.incident)for(let k=0;k<c.cohort;k++)jobs.push({id:k,site:0,stage:"review",ready:t,plan:null});
  const baseDone=ordinaryDone.slice(),baseCompleted=completed.slice(),used=[0,0,0],dispatchBefore=dispatches;
  for(let s=0;s<3;s++){const n=demand(s,t);arrivals[s]+=n;ordinary[s]+=n;}
  for(const j of jobs){
   if(j.stage==="outbound"&&j.ready<=t){if(permission(j.site,t)){j.stage="review";j.ready=t;accepted++}else{release(j);j.stage="returning";j.ready=t+c.lag;refused++}}
   else if(j.stage==="returning"&&j.ready<=t){j.site=0;j.stage="review";j.ready=t;returns++}
   else if(j.site>0&&(j.stage==="review"||j.stage==="action")&&!permission(j.site,t)){release(j);j.stage="returning";j.ready=t+c.lag;recalls++}
  }
  if(sourceOut(t)&&policy.dispatch!=="none"){
   const candidates=jobs.filter(j=>j.site===0&&j.stage==="review"&&j.ready<=t);
   let quotas=[0,4,4];if(policy.dispatch==="past")quotas=quotas.map((q,s)=>s===0?0:Math.min(q,Math.floor(priorSpare[s]/3)));
   for(const j of candidates){
    const future=t+c.lag,choices=[1,2].filter(s=>quotas[s]>0&&permission(s,t)&&(policy.dispatch!=="reserve"||(available(s,future)>=2&&available(s,future+1)>=1)));
    if(!choices.length)break;
    const outstanding=s=>jobs.filter(x=>x.site===s&&x.stage!=="done"&&x.stage!=="returning").length;
    choices.sort((a,b)=>outstanding(a)-outstanding(b)||a-b);const s=choices[0];
    j.site=s;j.stage="outbound";j.ready=future;quotas[s]--;dispatches++;
    if(policy.dispatch==="reserve"){j.plan={review:future,action:future+1};calendarAdd(s,future,2);calendarAdd(s,future+1,1);reservations++}
   }
  }
  for(let s=0;s<3;s++){
   const budget=capacity(s,t);let left=budget;
   const spendOrd=n=>{const done=Math.min(n,left,ordinary[s]);ordinary[s]-=done;ordinaryDone[s]+=done;left-=done;return done};
   const order=s===0?"ordinary-first":policy.order;
   if(order==="ordinary-first")spendOrd(left);else if(order==="floor")spendOrd(c.ordinary);
   const actions=jobs.filter(j=>j.site===s&&j.stage==="action"&&j.ready<=t).sort((a,b)=>(a.plan?.action??Infinity)-(b.plan?.action??Infinity)||a.id-b.id);
   for(const j of actions){if(left<1)break;left--;if(j.plan){if(t===j.plan.action)actionOnTime++;else if(t>j.plan.action)actionLate++;else actionEarly++;calendarAdd(s,j.plan.review,-2);calendarAdd(s,j.plan.action,-1);j.plan=null}j.stage="done";completed[s]++;maxAge=Math.max(maxAge,t-c.incident)}
   const reviews=jobs.filter(j=>j.site===s&&j.stage==="review"&&j.ready<=t).sort((a,b)=>(a.plan?.review??Infinity)-(b.plan?.review??Infinity)||a.id-b.id);
   for(const j of reviews){if(left<2)break;left-=2;if(j.plan){if(t===j.plan.review)reviewOnTime++;else if(t>j.plan.review)reviewLate++;else reviewEarly++}j.stage="action";j.ready=t+1}
   spendOrd(left);used[s]=budget-left;priorSpare[s]=left;
   assert(used[s]>=0&&used[s]<=budget,"capacity");
   assert(ordinary[s]===arrivals[s]-ordinaryDone[s]&&ordinary[s]>=0,"ordinary conservation");areas[s]+=ordinary[s];
  }
  for(let s=1;s<3;s++)for(const [slot,n] of cal[s])assert(n>=0&&n<=Math.max(0,nominal[s]-c.forecast),"reservation calendar cap");
  const stock=counts();assert(Object.values(stock).reduce((a,b)=>a+b,0)===jobs.length,"custody");assert(stock.done===completed.reduce((a,b)=>a+b,0),"completion ledger");
  assert(dispatches===stock.outbound+accepted+refused,"dispatch ledger");
  assert(accepted===stock.receiverReview+stock.receiverAction+completed[1]+completed[2]+recalls,"acceptance ledger");
  assert(refused+recalls===stock.returning+returns,"return ledger");
  assert(jobs.every(j=>j.stage!=="done"||j.plan===null),"no live completed plan");
  assert(reviewEarly===0&&actionEarly===0,"no premature plan work");
  const unresolved=jobs.length-stock.done;unresolvedArea+=unresolved;
  if(trace)periods.push({tick:t,ordinaryBacklog:ordinary.slice(),ordinaryCompletions:ordinaryDone.map((v,s)=>v-baseDone[s]),inheritedCompletions:completed.map((v,s)=>v-baseCompleted[s]),used,capacity:nominal.map((_,s)=>capacity(s,t)),dispatches:dispatches-dispatchBefore,...stock,unresolved});
 }
 const stock=counts();return {policy:policyId,context:c,ordinaryDone,ordinaryBacklog:ordinary,ordinaryBacklogArea:areas,inheritedDone:stock.done,inheritedUnresolved:jobs.length-stock.done,inheritedArea:unresolvedArea,maxCompletedAge:maxAge,dispatches,accepted,refused,recalls,returns,reservations,reviewOnTime,reviewLate,actionOnTime,actionLate,canceledPlans,livePlans:jobs.filter(j=>j.plan).length,assertions, ...(trace?{periods}:{})};
}
function* contexts(){for(const cohort of [24,48,72])for(const duration of [12,20])for(const lag of [1,3])for(const forecast of [2,4,6])for(const shock of ["none","surge","outage","correlated"])for(const ordinary of [2,4])for(const permission of ["steady","revoked"])yield {horizon:64,incident:8,duration,cohort,lag,forecast,shock,ordinary,permission}}
function compare(base,result){const od=result.ordinaryDone.map((v,i)=>v-base.ordinaryDone[i]);const area=result.ordinaryBacklogArea.map((v,i)=>v-base.ordinaryBacklogArea[i]);const gain=result.inheritedDone-base.inheritedDone;const allCounts=od.every(v=>v>=0)&&gain>=0;const allArea=area.every(v=>v<=0)&&result.inheritedArea<=base.inheritedArea;return {gain,ordinaryDifference:od,ordinaryAreaDifference:area,inheritedAreaDifference:result.inheritedArea-base.inheritedArea,preservedCounts:allCounts,preservedAreas:allArea,strictCountGain:allCounts&&(gain>0||od.some(v=>v>0)),strictAreaGain:allArea&&(area.some(v=>v<0)||result.inheritedArea<base.inheritedArea)}}
function grid(){let contextsN=0,runs=0,assertions=0;const aggregate=Object.fromEntries(POLICIES.slice(1).map(p=>[p.id,{runs:0,preservedCounts:0,preservedAreas:0,strictCountGain:0,strictAreaGain:0,inheritedImproved:0,inheritedAreaImproved:0,ordinaryCountLoss:0,ordinaryAreaLoss:0,dispatches:0,reservations:0,reviewOnTime:0,reviewLate:0,actionOnTime:0,actionLate:0,canceledPlans:0}]));for(const c of contexts()){contextsN++;const base=run(c,"local-only");runs++;assertions+=base.assertions;for(const p of POLICIES.slice(1)){const out=run(c,p.id);runs++;assertions+=out.assertions;const d=compare(base,out),a=aggregate[p.id];a.runs++;for(const k of ["preservedCounts","preservedAreas","strictCountGain","strictAreaGain"])a[k]+=Number(d[k]);a.inheritedImproved+=Number(d.gain>0);a.inheritedAreaImproved+=Number(d.inheritedAreaDifference<0);a.ordinaryCountLoss+=Number(d.ordinaryDifference.some(v=>v<0));a.ordinaryAreaLoss+=Number(d.ordinaryAreaDifference.some(v=>v>0));for(const k of ["dispatches","reservations","reviewOnTime","reviewLate","actionOnTime","actionLate","canceledPlans"])a[k]+=out[k]}}return {contexts:contextsN,runs,periods:runs*64,matchedComparisons:runs-contextsN,assertions,aggregate}}
export { POLICIES, run, contexts, compare, grid };
