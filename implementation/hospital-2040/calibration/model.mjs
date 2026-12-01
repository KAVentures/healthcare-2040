// Fictional aggregate calibration and temporal holdout audit. No patient records or clinical decisions.
const ID=/^[A-Za-z0-9][A-Za-z0-9_.-]{0,95}$/;
const id=x=>typeof x==="string"&&ID.test(x);
const int=x=>Number.isSafeInteger(x)&&x>=0;
const arr=Array.isArray;
const unique=x=>new Set(x).size===x.length;
const check=(v,m)=>{if(!v)throw Error(m)};
const STAGES=["arrival","assessment","diagnostic-start","diagnostic-result","admission-decision","ward-transfer","ready-discharge","departure","receiver-confirmation"];
const PAIRS=[
 {id:"arrival-assessment",from:"arrival",to:"assessment"},
 {id:"diagnostic-turnaround",from:"diagnostic-start",to:"diagnostic-result"},
 {id:"boarding",from:"admission-decision",to:"ward-transfer"},
 {id:"ward-to-readiness",from:"ward-transfer",to:"ready-discharge"},
 {id:"ready-to-departure",from:"ready-discharge",to:"departure"},
 {id:"departure-to-receiver",from:"departure",to:"receiver-confirmation"}
];
const CAPACITY=["assessmentSlots","diagnosticSlots","physicalBeds","staffedBeds","occupiedBeds","receiverSlots"];
function exact(x,keys,label){check(x&&typeof x==="object"&&!arr(x),label+" object");check(Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k)),label+" fields")}
function validatePlan(p){
 exact(p,["schema","id","split","finalCutoff","followup","thresholds","sites","cohort"],"plan");
 check(p.schema===1&&id(p.id)&&int(p.split)&&int(p.finalCutoff)&&p.split>0&&p.finalCutoff>p.split&&p.finalCutoff<=366*24&&int(p.followup)&&p.followup>0&&p.followup<=p.finalCutoff,"Plan dates");
 check(arr(p.sites)&&unique(p.sites)&&p.sites.length>0&&p.sites.every(id),"Sites");
 exact(p.thresholds,PAIRS.map(x=>x.id),"thresholds");
 for(const v of Object.values(p.thresholds))check(int(v)&&v>0&&v<=p.followup,"Fictional threshold");
 check(arr(p.cohort)&&p.cohort.length>0&&p.cohort.length<=100000,"Cohort");
 const episodes=new Map();
 for(const x of p.cohort){
  exact(x,["id","site","entry","route","expected"],"episode");
  check(id(x.id)&&!episodes.has(x.id)&&p.sites.includes(x.site)&&int(x.entry)&&x.entry<p.finalCutoff&&Number.isSafeInteger(x.entry+p.followup),"Episode identity");
  check(["ordinary-exit","admitted","admitted-receiver"].includes(x.route),"Declared route");
  check(arr(x.expected)&&unique(x.expected)&&x.expected[0]==="arrival"&&x.expected.includes("assessment")&&x.expected.includes("departure"),"Expected pathway");
  check(x.expected.every(s=>STAGES.includes(s))&&x.expected.every((s,i)=>i===0||STAGES.indexOf(s)>STAGES.indexOf(x.expected[i-1])),"Expected stage order");
  const diag=x.expected.includes("diagnostic-start"),diagResult=x.expected.includes("diagnostic-result");
  check(diag===diagResult,"Diagnostic stage pair");
  const ward=["admission-decision","ward-transfer","ready-discharge"];
  check(ward.every(s=>x.expected.includes(s)===(x.route!=="ordinary-exit")),"Declared ward route mismatch");
  check(x.expected.includes("receiver-confirmation")===(x.route==="admitted-receiver"),"Declared receiving route mismatch");
  episodes.set(x.id,x);
 }
 return episodes;
}
function validateObservations(p,records){
 const episodes=validatePlan(p);
 exact(records,["schema","planId","events","capacity"],"observations");
 check(records.schema===1&&records.planId===p.id&&arr(records.events)&&records.events.length<=1000000&&arr(records.capacity)&&records.capacity.length<=100000,"Record identity");
 const seen=new Set(),byEpisode=new Map();
 for(const e of records.events){
  exact(e,["id","episode","stage","observedAt","recordedAt","evidence"],"event");
  const x=episodes.get(e.episode);
  check(id(e.id)&&!seen.has(e.id)&&x&&x.expected.includes(e.stage)&&e.stage!=="arrival","Event scope");
  seen.add(e.id);
  check(int(e.observedAt)&&int(e.recordedAt)&&e.observedAt>=x.entry&&e.observedAt<=x.entry+p.followup&&e.recordedAt>=e.observedAt&&id(e.evidence),"Event time/evidence");
  if(!byEpisode.has(e.episode))byEpisode.set(e.episode,new Map());
  const stages=byEpisode.get(e.episode);
  check(!stages.has(e.stage),"Duplicate stage");stages.set(e.stage,e);
 }
 for(const x of episodes.values()){
  const m=byEpisode.get(x.id)||new Map();
  let time=x.entry;
  // Missing intermediate stages do not fabricate timestamps or erase later events.
  for(const s of x.expected.slice(1)){
   const v=m.get(s);if(v){check(v.observedAt>=time,"Declared event order conflict");time=v.observedAt}
  }
 }
 const days=new Map();
 for(const row of records.capacity){
  exact(row,["site","day","recordedAt",...CAPACITY],"capacity row");
  check(p.sites.includes(row.site)&&int(row.day)&&Number.isSafeInteger((row.day+1)*24)&&int(row.recordedAt)&&row.recordedAt>=(row.day+1)*24,"Capacity row timing");
  const key=row.site+"|"+row.day;check(!days.has(key),"Duplicate capacity row");
  for(const k of CAPACITY)check(row[k]===null||int(row[k]),"Invalid capacity");
  if(row.staffedBeds!==null&&row.physicalBeds!==null)check(row.staffedBeds<=row.physicalBeds,"Staffed exceeds physical beds");
  days.set(key,row);
 }
 return {episodes,byEpisode,days};
}
function pairState(x,pair,p,byEpisode,cutoff){
 if(!x.expected.includes(pair.from)||!x.expected.includes(pair.to))return {state:"not-applicable"};
 if(x.entry+p.followup>cutoff)return {state:"not-mature"};
 const stages=byEpisode.get(x.id)||new Map();
 const get=s=>s==="arrival"?x.entry:(stages.get(s)?.recordedAt<=cutoff?stages.get(s).observedAt:null);
 const from=get(pair.from),to=get(pair.to);
 if(from===null||to===null)return {state:"missing",missingFrom:from===null,missingTo:to===null};
 const duration=to-from;
 check(duration>=0,"Duration ordering");
 return {state:"known",duration,within:duration<=p.thresholds[pair.id]};
}
function quantile(sorted,q){return sorted.length?sorted[Math.ceil(q*sorted.length)-1]:null}
function summarizeStates(states){
 let eligible=0,notMature=0,mature=0,missing=0,missingFrom=0,missingTo=0,within=0;
 const known=[];
 for(const x of states){
  if(x.state==="not-applicable")continue;
  eligible++;
  if(x.state==="not-mature"){notMature++;continue}
  mature++;
  if(x.state==="missing"){missing++;missingFrom+=Number(x.missingFrom);missingTo+=Number(x.missingTo)}
  else{known.push(x.duration);within+=Number(x.within)}
 }
 known.sort((a,b)=>a-b);
 check(eligible===notMature+mature&&mature===known.length+missing,"Denominator conservation");
 return {eligible,notMature,mature,known:known.length,missing,missingFrom,missingTo,within,
  observedWithinShare:known.length?within/known.length:null,
  withinBounds:mature?{lower:within/mature,upper:(within+missing)/mature}:null,
  observedMedian:quantile(known,0.5),observedP90:quantile(known,0.9)};
}
function weekday(entry){return Math.floor(entry/24)%7<5?"weekday":"weekend"}
function groups(episodes,p,pair,byEpisode,cutoff){
 return {overall:summarizeStates(episodes.map(x=>pairState(x,pair,p,byEpisode,cutoff))),
  bySite:p.sites.map(site=>({site,...summarizeStates(episodes.filter(x=>x.site===site).map(x=>pairState(x,pair,p,byEpisode,cutoff)))})),
  byDayType:["weekday","weekend"].map(dayType=>({dayType,...summarizeStates(episodes.filter(x=>weekday(x.entry)===dayType).map(x=>pairState(x,pair,p,byEpisode,cutoff)))}))};
}
function compareForecast(pred,observed){
 if(pred===null||!observed.withinBounds)return null;
 const {lower,upper}=observed.withinBounds;
 return {predictedWithinShare:pred,observedBounds:{lower,upper},distanceOutsideBounds:Math.max(0,lower-pred,pred-upper),
  observedCompleteCaseAbsoluteError:observed.observedWithinShare===null?null:Math.abs(pred-observed.observedWithinShare)};
}
function capacityReport(p,days,cutoff){
 const lastDay=Math.floor(cutoff/24)-1;
 const summary=[];
 for(const site of p.sites){
  const counts={expectedDays:Math.max(0,lastDay+1),recordedDays:0,missingRows:0,occupancyExceedsStaffedDays:0,knownOccupancyStaffedPairs:0,fields:Object.fromEntries(CAPACITY.map(k=>[k,{knownDays:0,missingDays:0,sum:0}]))};
  for(let day=0;day<=lastDay;day++){
   const row=days.get(site+"|"+day);
   const visible=row&&row.recordedAt<=cutoff;
   if(visible)counts.recordedDays++;else counts.missingRows++;
   for(const k of CAPACITY){
    const v=visible?row[k]:null;
    if(v===null)counts.fields[k].missingDays++;
    else{counts.fields[k].knownDays++;counts.fields[k].sum+=v}
   }
   if(visible&&row.occupiedBeds!==null&&row.staffedBeds!==null){
    counts.knownOccupancyStaffedPairs++;
    counts.occupancyExceedsStaffedDays+=Number(row.occupiedBeds>row.staffedBeds);
   }
  }
  for(const x of Object.values(counts.fields))check(x.knownDays+x.missingDays===counts.expectedDays,"Capacity missingness");
  summary.push({site,...counts});
 }
 return summary;
}
function evaluate(p,records){
 const {episodes,byEpisode,days}=validateObservations(p,records);
 const all=[...episodes.values()],train=all.filter(x=>x.entry<p.split),holdout=all.filter(x=>x.entry>=p.split);
 check(train.length>0&&holdout.length>0,"Both temporal partitions required");
 const results=[];
 for(const pair of PAIRS){
  const a=groups(train,p,pair,byEpisode,p.split);
  const b=groups(holdout,p,pair,byEpisode,p.finalCutoff);
  // Training only: estimate descriptive within-threshold fractions among observed pairs.
  // Pooled and day-type estimators; no fitting or tuning against holdout.
  const pooled=a.overall.observedWithinShare;
  const byDay=b.byDayType.map(obs=>{
   const fit=a.byDayType.find(x=>x.dayType===obs.dayType);
   return {dayType:obs.dayType,pooled:compareForecast(pooled,obs),stratified:compareForecast(fit.observedWithinShare,obs)};
  });
  const stratumPredictions=byDay.filter(x=>x.stratified!==null).length;
  results.push({pair:pair.id,threshold:p.thresholds[pair.id],training:a,holdout:b,
   pooled:compareForecast(pooled,b.overall),byDay,stratumPredictions});
  for(const g of [a,b])for(const field of ["eligible","notMature","mature","known","missing","within"]){
   check(g.bySite.reduce((n,x)=>n+x[field],0)===g.overall[field],"Site partition");
   check(g.byDayType.reduce((n,x)=>n+x[field],0)===g.overall[field],"Day type partition");
  }
 }
 return {schema:1,planId:p.id,split:p.split,finalCutoff:p.finalCutoff,trainingEpisodes:train.length,holdoutEpisodes:holdout.length,results,
  trainingCapacity:capacityReport(p,days,p.split),finalCapacity:capacityReport(p,days,p.finalCutoff),
  notice:"Fictional timing and measurement audit; observed-pair descriptive estimators, not calibrated clinical thresholds, predictions of patient waiting, causal effects, or staffing recommendations."};
}
export {STAGES,PAIRS,CAPACITY,validatePlan,validateObservations,pairState,summarizeStates,compareForecast,capacityReport,evaluate};
