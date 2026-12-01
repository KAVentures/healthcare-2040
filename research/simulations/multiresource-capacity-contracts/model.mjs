// Synthetic service-network resource accounting. Not clinical, legal, or staffing guidance.
const SITES = 3;
const R = 3;
const RESOURCE_NAMES = ["clinical","procedure","coordination"];
const BASE = [[8,7,6],[7,7,6],[7,6,5]];
const PACKAGE = [1,1,1];
const ORDINARY = [[2,1,1],[1,2,1]];
const REVIEW = [2,1,1];
const ACTION = [1,2,1];
const DISPATCH = [0,0,1];
const ADMISSION = [0,0,1];
const POLICIES = [
  {id:"local-only", transfer:"none", timing:"guarded", contracts:[0,0,0]},
  {id:"open-preempt", transfer:"open", timing:"preempt", contracts:[0,0,0]},
  {id:"open-guarded", transfer:"open", timing:"guarded", contracts:[0,0,0]},
  {id:"nominal-reservation", transfer:"reserve", timing:"guarded", contracts:[0,0,0]},
  {id:"local-incremental", transfer:"none", timing:"guarded", contracts:[2,0,0]},
  {id:"remote-incremental-open", transfer:"open", timing:"guarded", contracts:[0,1,1]},
  {id:"remote-incremental-reserve", transfer:"reserve", timing:"guarded", contracts:[0,1,1]},
  {id:"remote-incremental-preempt", transfer:"reserve", timing:"preempt", contracts:[0,1,1]}
];
const zero = () => [0,0,0];
const add = (a,b) => a.map((v,i)=>v+b[i]);
const sub = (a,b) => a.map((v,i)=>v-b[i]);
const scale = (a,k) => a.map(v=>v*k);
const sum = a => a.reduce((s,v)=>s+v,0);
const fits = (budget,need) => need.every((v,i)=>v<=budget[i]);
function requireCondition(ok,msg){if(!ok)throw Error(msg)}
function validate(c,id){
  for(const key of ["horizon","incident","duration","cohort","lag","load"])
    requireCondition(Number.isSafeInteger(c[key])&&c[key]>0,"Invalid "+key);
  requireCondition(c.horizon<=512&&c.cohort<=10000&&c.load<=20,"Context exceeds prototype scope");
  requireCondition(c.incident+c.duration<c.horizon,"Invalid incident interval");
  requireCondition(["none","surge","loss","correlated"].includes(c.shock),"Invalid shock");
  requireCondition(["steady","revoked"].includes(c.permission),"Invalid permission");
  requireCondition([0,1].includes(c.support),"Invalid support mode");
  requireCondition(["independent","shared"].includes(c.dependency),"Invalid contract dependency");
  requireCondition(POLICIES.some(p=>p.id===id),"Invalid policy");
}
function run(c,id,trace=false){
  validate(c,id);
  const p=POLICIES.find(x=>x.id===id);
  const queues=Array.from({length:SITES},()=>({jobs:[],head:0}));
  const ordinaryArrivals=zero(),ordinaryDone=zero(),ordinaryArea=zero();
  const ordinaryByType=Array.from({length:SITES},()=>[0,0]);
  const jobs=[],periods=[];
  const calendars=Array.from({length:SITES},()=>new Map());
  const resourceSpent=Array.from({length:SITES},zero);
  const resourceAvailable=Array.from({length:SITES},zero);
  const purchased=Array.from({length:SITES},zero);
  const realized=Array.from({length:SITES},zero);
  const supportRequired=zero(),supportPaid=zero(),supportUnmet=zero();
  const completed=zero();
  let dispatches=0,accepted=0,refused=0,recalls=0,returned=0;
  let planIssued=0,planCompleted=0,planCanceled=0,planReviewOnTime=0,planActionOnTime=0;
  let planReviewLate=0,planActionLate=0,inheritedArea=0,checks=0;
  const check=(ok,msg)=>{checks++;requireCondition(ok,msg)};
  const sourceDown=t=>t>=c.incident&&t<c.incident+c.duration;
  const shockActive=t=>t>=c.incident+4&&t<c.incident+14;
  const receiverLoss=(s,t)=>s>0&&shockActive(t)&&((c.shock==="loss"&&s===1)||c.shock==="correlated");
  const receiverSurge=(s,t)=>s>0&&shockActive(t)&&((c.shock==="surge"&&s===1)||c.shock==="correlated");
  const permit=(s,t)=>s===0||!(c.permission==="revoked"&&s===1&&t>=c.incident+7&&t<c.incident+15);
  const siteDown=(s,t)=>s===0?sourceDown(t):receiverLoss(s,t);
  const ordinarySize=s=>queues[s].jobs.length-queues[s].head;
  function calendarChange(s,t,v,sign){
    const value=add(calendars[s].get(t)||zero(),scale(v,sign));
    check(value.every(n=>n>=0),"Negative calendar commitment");
    if(sum(value)===0)calendars[s].delete(t);else calendars[s].set(t,value);
  }
  function releasePlan(j,canceled){
    if(!j.plan)return;
    calendarChange(j.site,j.plan.review,add(REVIEW,ADMISSION),-1);
    calendarChange(j.site,j.plan.action,ACTION,-1);
    if(canceled)planCanceled++;else planCompleted++;
    j.plan=null;
  }
  function forecastCapacity(s){
    // Constant forecast at booking: no future realized arrivals, shocks or permission states.
    return sub(add(BASE[s],scale(PACKAGE,p.contracts[s])),
      [Math.ceil(1.5*c.load),Math.ceil(1.5*c.load),c.load]).map(v=>Math.max(0,v));
  }
  function canBook(s,t){
    const cap=forecastCapacity(s);
    return fits(sub(cap,calendars[s].get(t)||zero()),add(REVIEW,ADMISSION))
      &&fits(sub(cap,calendars[s].get(t+1)||zero()),ACTION);
  }
  function book(j,s,t){
    check(canBook(s,t),"Booking exceeded nominal forecast residual");
    j.plan={review:t,action:t+1};
    calendarChange(s,t,add(REVIEW,ADMISSION),1);
    calendarChange(s,t+1,ACTION,1);
    planIssued++;
  }
  function countStates(){
    const x={sourceReview:0,sourceAction:0,outbound:0,waiting:0,
      remoteReview:0,remoteAction:0,returning:0,done:0};
    for(const j of jobs){
      if(j.stage==="done")x.done++;
      else if(j.stage==="outbound"||j.stage==="waiting"||j.stage==="returning")x[j.stage]++;
      else if(j.stage==="review")x[j.site===0?"sourceReview":"remoteReview"]++;
      else if(j.stage==="action")x[j.site===0?"sourceAction":"remoteAction"]++;
      else throw Error("Unknown custody state");
    }
    return x;
  }
  for(let t=0;t<c.horizon;t++){
    if(t===c.incident)for(let k=0;k<c.cohort;k++)
      jobs.push({id:k,site:0,stage:"review",ready:t,plan:null});
    const oldOrd=ordinaryDone.slice(),oldDone=completed.slice();
    const budget=BASE.map((b,s)=>{
      const base=siteDown(s,t)?(s===0?[2,2,2]:[2,2,1]):b.slice();
      const contract=scale(PACKAGE,p.contracts[s]);
      purchased[s]=add(purchased[s],contract);
      const extra=(c.dependency==="shared"&&siteDown(s,t))?zero():contract;
      realized[s]=add(realized[s],extra);
      const available=add(base,extra);
      resourceAvailable[s]=add(resourceAvailable[s],available);
      return available;
    });
    const left=budget.map(v=>v.slice());
    const spentByKind=Array.from({length:SITES},()=>({ordinary:zero(),support:zero(),admission:zero(),dispatch:zero(),review:zero(),action:zero()}));
    const spend=(s,need,kind)=>{
      if(!fits(left[s],need))return false;
      left[s]=sub(left[s],need);
      spentByKind[s][kind]=add(spentByKind[s][kind],need);
      return true;
    };
    for(let s=0;s<SITES;s++){
      const n=c.load+(s===0&&sourceDown(t)?1:0)+(receiverSurge(s,t)?2:0);
      for(let k=0;k<n;k++)queues[s].jobs.push((t+s+k)%2);
      ordinaryArrivals[s]+=n;
    }
    // A transfer is not acceptance. Arrived work waits for receiver coordination capacity.
    for(const j of jobs){
      if(j.stage==="returning"&&j.ready<=t){
        j.site=0;j.stage="review";j.ready=t;returned++;
      }else if(j.stage==="outbound"&&j.ready<=t){
        if(!permit(j.site,t)){
          releasePlan(j,true);j.stage="returning";j.ready=t+c.lag;refused++;
        }else{j.stage="waiting";j.ready=t}
      }else if(j.stage==="waiting"&&!permit(j.site,t)){
        releasePlan(j,true);j.stage="returning";j.ready=t+c.lag;refused++;
      }else if(j.site>0&&(j.stage==="review"||j.stage==="action")&&!permit(j.site,t)){
        releasePlan(j,true);j.stage="returning";j.ready=t+c.lag;recalls++;
      }
    }
    const blocked=Array(SITES).fill(false);
    // Stipulated non-deferrable support burden of previously accepted unresolved remote work.
    // In the coupled fixture it consumes shared coordination capacity BEFORE ordinary work.
    for(let s=1;s<SITES;s++){
      const active=jobs.filter(j=>j.site===s&&(j.stage==="review"||j.stage==="action")).length;
      const need=c.support?Math.ceil(active/4):0;
      const paid=Math.min(need,left[s][2]);
      check(spend(s,[0,0,paid],"support"),"Support spend");
      supportRequired[s]+=need;supportPaid[s]+=paid;supportUnmet[s]+=need-paid;
      blocked[s]=paid<need;
    }
    function ordinary(s){
      const q=queues[s];
      while(q.head<q.jobs.length){
        const type=q.jobs[q.head];
        if(!spend(s,ORDINARY[type],"ordinary"))break;
        q.head++;ordinaryDone[s]++;ordinaryByType[s][type]++;
      }
      // Avoid retaining unbounded history while keeping a precise cumulative ledger.
      if(q.head>256){q.jobs=q.jobs.slice(q.head);q.head=0}
    }
    function admit(s){
      if(s===0||blocked[s]||!permit(s,t))return;
      const waiting=jobs.filter(j=>j.site===s&&j.stage==="waiting"&&j.ready<=t)
        .sort((a,b)=>(a.plan?.review??Infinity)-(b.plan?.review??Infinity)||a.id-b.id);
      for(const j of waiting){
        if(!spend(s,ADMISSION,"admission"))break;
        j.stage="review";j.ready=t;accepted++;
      }
    }
    function dispatch(){
      if(!sourceDown(t)||p.transfer==="none")return;
      const quota=[0,3,3];
      const active=[0,1,2].map(s=>jobs.filter(j=>j.site===s&&
        ["outbound","waiting","review","action"].includes(j.stage)).length);
      const limit=Math.max(2,Math.ceil(c.cohort/2));
      for(const j of jobs){
        if(j.site!==0||j.stage!=="review"||j.ready>t)continue;
        if(!fits(left[0],DISPATCH))break;
        const future=t+c.lag;
        const candidates=[1,2].filter(s=>quota[s]>0&&active[s]<limit&&permit(s,t)&&
          !blocked[s]&&(p.transfer!=="reserve"||canBook(s,future)));
        candidates.sort((a,b)=>active[a]-active[b]||a-b);
        if(!candidates.length)break;
        const s=candidates[0];
        check(spend(0,DISPATCH,"dispatch"),"Dispatch capacity");
        j.site=s;j.stage="outbound";j.ready=future;
        if(p.transfer==="reserve")book(j,s,future);
        quota[s]--;active[s]++;dispatches++;
      }
    }
    if(p.timing==="preempt"){
      for(let s=1;s<SITES;s++)admit(s);
      dispatch();
    }
    for(let s=0;s<SITES;s++)ordinary(s);
    if(p.timing==="guarded"){
      for(let s=1;s<SITES;s++)admit(s);
      dispatch();
    }
    for(let s=0;s<SITES;s++){
      if(blocked[s]||!permit(s,t))continue;
      const action=jobs.filter(j=>j.site===s&&j.stage==="action"&&j.ready<=t)
        .sort((a,b)=>(a.plan?.action??Infinity)-(b.plan?.action??Infinity)||a.id-b.id);
      for(const j of action){
        if(!spend(s,ACTION,"action"))break;
        if(j.plan){
          check(t>=j.plan.action,"Action before planned stage");
          if(t===j.plan.action)planActionOnTime++;else planActionLate++;
          releasePlan(j,false);
        }
        j.stage="done";completed[s]++;
      }
      const review=jobs.filter(j=>j.site===s&&j.stage==="review"&&j.ready<=t)
        .sort((a,b)=>(a.plan?.review??Infinity)-(b.plan?.review??Infinity)||a.id-b.id);
      for(const j of review){
        if(!spend(s,REVIEW,"review"))break;
        if(j.plan){
          check(t>=j.plan.review,"Review before planned arrival");
          if(t===j.plan.review)planReviewOnTime++;else planReviewLate++;
        }
        j.stage="action";j.ready=t+1;
      }
    }
    for(let s=0;s<SITES;s++){
      const used=sub(budget[s],left[s]);
      const byKind=Object.values(spentByKind[s]).reduce(add,zero());
      check(used.every((v,i)=>v>=0&&v<=budget[s][i]),"Resource bound");
      check(used.every((v,i)=>v===byKind[i]),"Resource accounting");
      check(ordinarySize(s)===ordinaryArrivals[s]-ordinaryDone[s],"Ordinary conservation");
      check(sum(ordinaryByType[s])===ordinaryDone[s],"Ordinary type conservation");
      check(supportPaid[s]+supportUnmet[s]===supportRequired[s],"Support ledger");
      resourceSpent[s]=add(resourceSpent[s],used);ordinaryArea[s]+=ordinarySize(s);
      for(const v of calendars[s].values())check(fits(forecastCapacity(s),v),"Calendar capacity");
    }
    const stock=countStates();
    check(sum(Object.values(stock))===jobs.length,"Inherited custody conservation");
    check(stock.done===sum(completed),"Inherited completion ledger");
    check(dispatches===stock.outbound+stock.waiting+accepted+refused,"Dispatch ledger");
    check(accepted===stock.remoteReview+stock.remoteAction+completed[1]+completed[2]+recalls,"Acceptance ledger");
    check(refused+recalls===stock.returning+returned,"Return ledger");
    check(planIssued===planCompleted+planCanceled+jobs.filter(j=>j.plan).length,"Plan ledger");
    check(planActionOnTime+planActionLate===planCompleted,"Plan completion timing");
    const unresolved=jobs.length-stock.done;
    inheritedArea+=unresolved;
    if(trace)periods.push({tick:t,ordinaryBacklog:queues.map((_,s)=>ordinarySize(s)),
      ordinaryCompletions:ordinaryDone.map((v,s)=>v-oldOrd[s]),
      inheritedCompletions:completed.map((v,s)=>v-oldDone[s]),budget,used:budget.map((v,s)=>sub(v,left[s])),
      spentByKind,blocked,stock,unresolved});
  }
  const end=countStates();
  return {policy:id,context:c,ordinaryDone,ordinaryBacklog:queues.map((_,s)=>ordinarySize(s)),
    ordinaryArea,ordinaryByType,inheritedDone:end.done,inheritedUnresolved:jobs.length-end.done,
    inheritedArea,completedBySite:completed,dispatches,accepted,refused,recalls,returned,
    end,planIssued,planCompleted,planCanceled,livePlans:jobs.filter(j=>j.plan).length,
    planReviewOnTime,planReviewLate,planActionOnTime,planActionLate,
    purchased,realized,resourceSpent,resourceAvailable,supportRequired,supportPaid,supportUnmet,checks,
    ...(trace?{periods}:{})};
}
function* contexts(){
  for(const cohort of [18,36,54])for(const duration of [10,18])for(const lag of [1,3])
  for(const load of [2,3])for(const shock of ["none","surge","loss","correlated"])
  for(const permission of ["steady","revoked"])for(const support of [0,1])
  for(const dependency of ["independent","shared"])
    yield {horizon:48,incident:6,cohort,duration,lag,load,shock,permission,support,dependency};
}
function compare(base,result){
  const count=result.ordinaryDone.map((v,s)=>v-base.ordinaryDone[s]);
  const area=result.ordinaryArea.map((v,s)=>v-base.ordinaryArea[s]);
  const h=result.inheritedDone-base.inheritedDone;
  const ha=result.inheritedArea-base.inheritedArea;
  const ordinaryCountPreserved=count.every(v=>v>=0);
  const ordinaryAreaPreserved=area.every(v=>v<=0);
  return {ordinaryCountDelta:count,ordinaryAreaDelta:area,inheritedCountDelta:h,inheritedAreaDelta:ha,
    ordinaryCountPreserved,ordinaryAreaPreserved,
    jointCountPreserved:ordinaryCountPreserved&&h>=0,
    jointAreaPreserved:ordinaryAreaPreserved&&ha<=0,
    allPreserved:ordinaryCountPreserved&&ordinaryAreaPreserved&&h>=0&&ha<=0};
}
function contextKey(c){return [c.cohort,c.duration,c.lag,c.load,c.shock,c.permission,c.support,c.dependency].join("/")}
function newAggregate(){
  return {n:0,ordinaryCountPreserved:0,ordinaryAreaPreserved:0,jointCountPreserved:0,
    jointAreaPreserved:0,allPreserved:0,inheritedCountImproved:0,inheritedAreaImproved:0,
    inheritedCountWorse:0,inheritedAreaWorse:0,ordinaryCountLoss:0,ordinaryAreaLoss:0,
    inheritedCountDeltaTotal:0,inheritedAreaDeltaTotal:0,purchasedUnits:0,realizedUnits:0,
    planIssued:0,planCompleted:0,planCanceled:0,livePlans:0,planActionOnTime:0,supportUnmet:0};
}
function accumulate(a,d,out){
  a.n++;
  for(const key of ["ordinaryCountPreserved","ordinaryAreaPreserved","jointCountPreserved","jointAreaPreserved","allPreserved"])
    a[key]+=Number(d[key]);
  a.inheritedCountImproved+=Number(d.inheritedCountDelta>0);
  a.inheritedAreaImproved+=Number(d.inheritedAreaDelta<0);
  a.inheritedCountWorse+=Number(d.inheritedCountDelta<0);
  a.inheritedAreaWorse+=Number(d.inheritedAreaDelta>0);
  a.ordinaryCountLoss+=Number(!d.ordinaryCountPreserved);
  a.ordinaryAreaLoss+=Number(!d.ordinaryAreaPreserved);
  a.inheritedCountDeltaTotal+=d.inheritedCountDelta;a.inheritedAreaDeltaTotal+=d.inheritedAreaDelta;
  a.purchasedUnits+=sum(out.purchased.flat());a.realizedUnits+=sum(out.realized.flat());
  for(const k of ["planIssued","planCompleted","planCanceled","livePlans","planActionOnTime"])a[k]+=out[k];
  a.supportUnmet+=sum(out.supportUnmet);
}
function grid(){
  const aggregate={},strata={},equalBudget={},rows=[];
  let n=0,runs=0,checks=0,periods=0,guardedInvariantChecks=0;
  const contractIds=POLICIES.filter(p=>p.id.startsWith("remote-incremental")).map(p=>p.id);
  for(const c of contexts()){
    const outputs=Object.fromEntries(POLICIES.map(p=>[p.id,run(c,p.id)]));
    const base=outputs["local-only"],local=outputs["local-incremental"];
    n++;runs+=POLICIES.length;periods+=POLICIES.length*c.horizon;
    checks+=Object.values(outputs).reduce((s,x)=>s+x.checks,0);
    for(const p of POLICIES.slice(1)){
      const out=outputs[p.id],d=compare(base,out);
      if(!aggregate[p.id])aggregate[p.id]=newAggregate();
      accumulate(aggregate[p.id],d,out);
      const key=[p.id,c.shock,c.support,c.dependency].join("/");
      if(!strata[key])strata[key]=newAggregate();
      accumulate(strata[key],d,out);
      if(c.support===0&&["open-guarded","nominal-reservation"].includes(p.id)){
        requireCondition(d.ordinaryCountDelta.every(v=>v===0)&&d.ordinaryAreaDelta.every(v=>v===0),"Guarded ordinary recurrence failed");
        guardedInvariantChecks++;
      }
      const equal=contractIds.includes(p.id)?compare(local,out):null;
      if(equal){
        requireCondition(sum(local.purchased.flat())===sum(out.purchased.flat()),"Unequal purchased contract units");
        if(!equalBudget[p.id])equalBudget[p.id]=newAggregate();
        accumulate(equalBudget[p.id],equal,out);
      }
      rows.push({context:contextKey(c),...c,policy:p.id,...d,
        inheritedDone:out.inheritedDone,inheritedArea:out.inheritedArea,
        purchasedUnits:sum(out.purchased.flat()),realizedUnits:sum(out.realized.flat()),
        supportUnmet:sum(out.supportUnmet),dispatches:out.dispatches,accepted:out.accepted,
        planIssued:out.planIssued,planActionOnTime:out.planActionOnTime,planCompleted:out.planCompleted,
        planCanceled:out.planCanceled,livePlans:out.livePlans,equalBudget:equal});
    }
  }
  return {summary:{contexts:n,runs,periods,matchedComparisons:rows.length,
    equalBudgetComparisons:n*contractIds.length,checks,guardedInvariantChecks,aggregate,equalBudget,strata},rows};
}
function comparisonCsv(rows){
  const columns=["context","policy","ordinary_count_delta_0","ordinary_count_delta_1","ordinary_count_delta_2",
    "ordinary_area_delta_0","ordinary_area_delta_1","ordinary_area_delta_2","inherited_count_delta","inherited_area_delta",
    "all_preserved","inherited_done","inherited_area","purchased_units","realized_units","support_unmet",
    "dispatches","accepted","plans_issued","plans_action_on_time","plans_completed","plans_canceled","live_plans",
    "equal_budget_inherited_delta","equal_budget_inherited_area_delta","equal_budget_all_preserved"];
  const lines=rows.map(x=>[x.context,x.policy,...x.ordinaryCountDelta,...x.ordinaryAreaDelta,
    x.inheritedCountDelta,x.inheritedAreaDelta,Number(x.allPreserved),x.inheritedDone,x.inheritedArea,
    x.purchasedUnits,x.realizedUnits,x.supportUnmet,x.dispatches,x.accepted,x.planIssued,x.planActionOnTime,
    x.planCompleted,x.planCanceled,x.livePlans,x.equalBudget?.inheritedCountDelta??"",
    x.equalBudget?.inheritedAreaDelta??"",x.equalBudget?Number(x.equalBudget.allPreserved):""].join(","));
  return [columns.join(","),...lines].join("\n")+"\n";
}
export {RESOURCE_NAMES,POLICIES,run,contexts,compare,contextKey,grid,comparisonCsv};
