// Research-only audience-feedback accounting. No real participant records in the public repository.
// The code accepts manually coded observations; it does not assess natural-language responses.
const AUDIENCES=Object.freeze(["public","professional","policy"]);
const OUTCOMES=Object.freeze(["understood","partial","misunderstood","not-assessed"]);
const ACCESS=Object.freeze(["none-reported","barrier-reported","not-assessed"]);
const ID=/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,95}$/;
const id=x=>typeof x==="string"&&ID.test(x);
const object=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
const own=(x,k)=>Object.prototype.hasOwnProperty.call(x,k);
const nonempty=x=>typeof x==="string"&&x.trim().length>0;
const unique=x=>new Set(x).size===x.length;
function assert(ok,msg){if(!ok)throw Error(msg)}
function shape(x,allowed,required,label){
 assert(object(x),label+" must be an object");
 assert(Object.keys(x).every(k=>allowed.includes(k)),label+" contains unknown field");
 assert(required.every(k=>own(x,k)),label+" missing required field");
}
function validateBank(bank){
 shape(bank,["schema","version","notice","scenarios"],["schema","version","notice","scenarios"],"bank");
 assert(bank.schema===1&&id(bank.version)&&nonempty(bank.notice),"Invalid bank");
 assert(Array.isArray(bank.scenarios)&&bank.scenarios.length>0&&bank.scenarios.length<=500,"Bank size");
 const byId=new Map();
 for(const s of bank.scenarios){
  const fields=["id","title","vignette","domain","requiredConcept","criticalMisunderstanding","questions","discussion"];
  shape(s,fields,fields,"scenario");
  assert(id(s.id)&&!byId.has(s.id),"Duplicate/invalid scenario");
  for(const k of fields.filter(k=>k!=="id"&&k!=="questions"))assert(nonempty(s[k]),"Missing scenario "+k);
  shape(s.questions,AUDIENCES,AUDIENCES,"questions");
  assert(AUDIENCES.every(a=>nonempty(s.questions[a])),"Empty question");
  byId.set(s.id,s);
 }
 return byId;
}
function validatePlan(bank,plan){
 const scenarios=validateBank(bank);
 const fields=["schema","studyId","bankVersion","manuscriptRevision","planned"];
 shape(plan,fields,fields,"plan");
 assert(plan.schema===1&&id(plan.studyId)&&plan.bankVersion===bank.version,"Plan identity");
 assert(typeof plan.manuscriptRevision==="string"&&/^[a-f0-9]{40}$/.test(plan.manuscriptRevision),"Freeze exact revision");
 assert(Array.isArray(plan.planned)&&plan.planned.length>0&&plan.planned.length<=100000,"Planned records");
 const sessions=new Map();
 for(const s of plan.planned){
  const fs=["id","audience","scenarios"];
  shape(s,fs,fs,"planned session");
  assert(id(s.id)&&!sessions.has(s.id),"Duplicate/invalid session");
  assert(AUDIENCES.includes(s.audience),"Unknown audience");
  assert(Array.isArray(s.scenarios)&&s.scenarios.length>0&&unique(s.scenarios)&&s.scenarios.every(k=>scenarios.has(k)),"Scenario allocation");
  sessions.set(s.id,s);
 }
 return {scenarios,sessions};
}
function validateRecords(bank,plan,records){
 const {sessions,scenarios}=validatePlan(bank,plan);
 const fields=["schema","studyId","bankVersion","manuscriptRevision","attendance","observations"];
 shape(records,fields,fields,"records");
 assert(records.schema===1&&records.studyId===plan.studyId&&records.bankVersion===plan.bankVersion&&records.manuscriptRevision===plan.manuscriptRevision,"Record/plan version mismatch");
 assert(Array.isArray(records.attendance)&&Array.isArray(records.observations),"Missing arrays");
 assert(records.attendance.length<=sessions.size&&records.observations.length<=sessions.size*500*4,"Record size");
 const attendance=new Map(),observations=new Map();
 for(const a of records.attendance){
  const fs=["session","state"];
  shape(a,fs,fs,"attendance");
  assert(sessions.has(a.session)&&!attendance.has(a.session),"Unknown/duplicate session attendance");
  assert(["completed","partial","declined","no-show","withdrawn","unknown"].includes(a.state),"Attendance state");
  attendance.set(a.session,a.state);
 }
 for(const o of records.observations){
  const fs=["session","scenario","reviewer","comprehension","critical","access"];
  shape(o,fs,fs,"observation");
  assert(sessions.has(o.session)&&scenarios.has(o.scenario)&&sessions.get(o.session).scenarios.includes(o.scenario),"Unplanned observation");
  assert(["completed","partial"].includes(attendance.get(o.session)),"Observation outside completed/partial attendance");
  assert(id(o.reviewer),"Reviewer identifier");
  assert(OUTCOMES.includes(o.comprehension)&&ACCESS.includes(o.access),"Unknown code");
  assert(["present","absent","not-assessed"].includes(o.critical),"Critical code");
  // A positive comprehension code cannot coexist with an explicit critical misunderstanding.
  assert(!(o.comprehension==="understood"&&o.critical==="present"),"Inconsistent comprehension and critical flag");
  const key=o.session+"|"+o.scenario;
  if(!observations.has(key))observations.set(key,new Map());
  const byReviewer=observations.get(key);
  assert(!byReviewer.has(o.reviewer),"Duplicate reviewer observation");
  assert(byReviewer.size<4,"Prototype permits up to four coders per planned response");
  byReviewer.set(o.reviewer,o);
 }
 return {sessions,scenarios,attendance,observations};
}
function empty(){
 return {plannedItems:0,eligibleObservedItems:0,noObservation:0,
  noComprehensionCode:0,agreedUnderstood:0,agreedPartial:0,agreedMisunderstood:0,
  disputedComprehension:0,criticalPresent:0,criticalDisputed:0,criticalAbsentOnly:0,
  criticalNotAssessed:0,accessBarrier:0,accessDisputed:0,accessNoneReportedOnly:0,accessNotAssessed:0,
  singleCoderItems:0,multipleCoderItems:0,coderPairsComparable:0,coderPairsAgree:0,
  criticalPairsComparable:0,criticalPairsAgree:0};
}
function meaningful(values,missing){return values.filter(x=>x!==missing)}
function assess(codes){
 const comprehension=meaningful(codes.map(c=>c.comprehension),"not-assessed");
 const critical=meaningful(codes.map(c=>c.critical),"not-assessed");
 const access=meaningful(codes.map(c=>c.access),"not-assessed");
 const cset=new Set(comprehension),kset=new Set(critical),aset=new Set(access);
 const cResult=cset.size===0?"noComprehensionCode":cset.size>1?"disputedComprehension":
  {understood:"agreedUnderstood",partial:"agreedPartial",misunderstood:"agreedMisunderstood"}[comprehension[0]];
 const criticalResult=kset.size===0?"criticalNotAssessed":kset.size>1?"criticalDisputed":
  kset.has("present")?"criticalPresent":"criticalAbsentOnly";
 const accessResult=aset.size===0?"accessNotAssessed":aset.size>1?"accessDisputed":
  aset.has("barrier-reported")?"accessBarrier":"accessNoneReportedOnly";
 let pairs=0,agree=0,criticalPairs=0,criticalAgree=0;
 for(let i=0;i<codes.length;i++)for(let j=i+1;j<codes.length;j++){
  const a=codes[i],b=codes[j];
  if(a.comprehension!=="not-assessed"&&b.comprehension!=="not-assessed"){pairs++;agree+=Number(a.comprehension===b.comprehension)}
  if(a.critical!=="not-assessed"&&b.critical!=="not-assessed"){criticalPairs++;criticalAgree+=Number(a.critical===b.critical)}
 }
 return {cResult,criticalResult,accessResult,pairs,agree,criticalPairs,criticalAgree,coderCount:codes.length};
}
function add(a,codes,attended){
 a.plannedItems++;
 a.eligibleObservedItems+=Number(attended);
 if(!codes.length){a.noObservation++;return}
 const x=assess(codes);
 a[x.cResult]++;a[x.criticalResult]++;a[x.accessResult]++;
 a.singleCoderItems+=Number(x.coderCount===1);a.multipleCoderItems+=Number(x.coderCount>1);
 a.coderPairsComparable+=x.pairs;a.coderPairsAgree+=x.agree;
 a.criticalPairsComparable+=x.criticalPairs;a.criticalPairsAgree+=x.criticalAgree;
}
function finalize(a){
 const recorded=a.plannedItems-a.noObservation;
 assert(recorded===a.noComprehensionCode+a.agreedUnderstood+a.agreedPartial+a.agreedMisunderstood+a.disputedComprehension,"Comprehension partition");
 assert(recorded===a.criticalPresent+a.criticalDisputed+a.criticalAbsentOnly+a.criticalNotAssessed,"Critical partition");
 assert(recorded===a.accessBarrier+a.accessDisputed+a.accessNoneReportedOnly+a.accessNotAssessed,"Access partition");
 assert(recorded===a.singleCoderItems+a.multipleCoderItems,"Coder count partition");
 assert(recorded<=a.eligibleObservedItems&&a.eligibleObservedItems<=a.plannedItems,"Observation coverage");
 const rate=(n,d)=>d?n/d:null;
 return {...a,recordedItems:recorded,coverage:rate(recorded,a.plannedItems),
  comprehensionAssessed:recorded-a.noComprehensionCode,
  // This is a coded-description share, not a population comprehension estimate.
  understoodAmongAssessed:rate(a.agreedUnderstood,recorded-a.noComprehensionCode),
  rawComprehensionPairAgreement:rate(a.coderPairsAgree,a.coderPairsComparable),
  rawCriticalPairAgreement:rate(a.criticalPairsAgree,a.criticalPairsComparable),
  criticalConcernItems:a.criticalPresent+a.criticalDisputed,
  accessConcernItems:a.accessBarrier+a.accessDisputed};
}
function attendanceCounts(sessions,attendance){
 const a={planned:0,completed:0,partial:0,declined:0,"no-show":0,withdrawn:0,unknown:0,unrecorded:0};
 for(const s of sessions){
  a.planned++;
  const state=attendance.get(s.id)||"unrecorded";
  a[state]++;
 }
 assert(a.planned===Object.keys(a).filter(k=>k!=="planned").reduce((n,k)=>n+a[k],0),"Attendance reconciliation");
 return a;
}
function summarize(bank,plan,records){
 const {sessions,scenarios,attendance,observations}=validateRecords(bank,plan,records);
 const overall=empty();
 const perAudience=new Map(AUDIENCES.map(a=>[a,empty()]));
 const perScenario=new Map([...scenarios.keys()].map(k=>[k,empty()]));
 const cells=new Map();
 const reviewItems=[];
 for(const s of sessions.values()){
  for(const scenario of s.scenarios){
   const key=s.id+"|"+scenario;
   const values=[...(observations.get(key)?.values()||[])];
   const attended=["completed","partial"].includes(attendance.get(s.id));
   const cell=s.audience+"|"+scenario;
   if(!cells.has(cell))cells.set(cell,empty());
   for(const a of [overall,perAudience.get(s.audience),perScenario.get(scenario),cells.get(cell)])add(a,values,attended);
   if(values.length){
    const x=assess(values),reasons=[];
    if(["criticalPresent","criticalDisputed"].includes(x.criticalResult))reasons.push("critical-concern");
    if(["accessBarrier","accessDisputed"].includes(x.accessResult))reasons.push("access-concern");
    if(x.cResult==="disputedComprehension")reasons.push("coder-disagreement");
    if(["agreedMisunderstood","agreedPartial"].includes(x.cResult))reasons.push("clarity-review");
    if(reasons.length)reviewItems.push({audience:s.audience,scenario,reasons});
   }
  }
 }
 // Aggregated issue queue: no session or reviewer identifiers in output.
 const queue=new Map();
 for(const x of reviewItems){
  const key=x.audience+"|"+x.scenario;
  if(!queue.has(key))queue.set(key,{audience:x.audience,scenario:x.scenario,counts:{}});
  const q=queue.get(key);for(const reason of x.reasons)q.counts[reason]=(q.counts[reason]||0)+1;
 }
 for(const a of Object.keys(overall)){
  assert([...perAudience.values()].reduce((n,v)=>n+v[a],0)===overall[a],"Audience denominator reconciliation");
  assert([...perScenario.values()].reduce((n,v)=>n+v[a],0)===overall[a],"Scenario denominator reconciliation");
  assert([...cells.values()].reduce((n,v)=>n+v[a],0)===overall[a],"Cell denominator reconciliation");
 }
 const audience=Object.fromEntries([...perAudience].map(([a,v])=>[a,{attendance:attendanceCounts([...sessions.values()].filter(s=>s.audience===a),attendance),items:finalize(v)}]));
 return {schema:1,studyId:plan.studyId,bankVersion:bank.version,manuscriptRevision:plan.manuscriptRevision,
 notice:"Manual coded observations only. Not a validated scale, clinical competence test, population estimate, clinical approval, or editorial release decision. Small-cell aggregates may still be sensitive; do not publish actual participant data without appropriate review.",
 attendance:attendanceCounts([...sessions.values()],attendance),overall:finalize(overall),audience,
 scenarios:[...perScenario].map(([scenario,counts])=>({scenario,...finalize(counts)})),
 cells:[...cells].sort(([a],[b])=>a.localeCompare(b)).map(([key,counts])=>({audience:key.split("|")[0],scenario:key.split("|")[1],...finalize(counts)})),
 reviewQueue:[...queue.values()].sort((a,b)=>a.audience.localeCompare(b.audience)||a.scenario.localeCompare(b.scenario))};
}
export {AUDIENCES,OUTCOMES,ACCESS,validateBank,validatePlan,validateRecords,assess,summarize};
