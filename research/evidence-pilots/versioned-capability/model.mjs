// Research-only arithmetic and version-comparison contract.
// No patient data, model API, clinical thresholds or action authority.
export function need(ok,message){if(!ok)throw Error(message)}
export function str(v){return typeof v==="string"&&v.trim().length>0}
export function nat(v){return Number.isSafeInteger(v)&&v>=0}
export function finite(v){return typeof v==="number"&&Number.isFinite(v)}
export function within(v,l,u){return finite(v)&&v>=l&&v<=u}
export function interval(x,l=-Infinity,u=Infinity){
 need(Array.isArray(x)&&x.length===2&&x.every(v=>within(v,l,u))&&x[0]<=x[1],"invalid interval");
 return x;
}
export function difference(control,intervention){
 interval(control);interval(intervention);
 return [intervention[0]-control[1],intervention[1]-control[0]];
}
// Missing-score range conditional on the specified bounded score scale.
// A refusal is not intrinsically harmful, beneficial or missing at random.
export function scoreRange({attempts,scored,mean,scale,rounding=0}){
 need(nat(attempts)&&attempts>0&&nat(scored)&&scored<=attempts,"invalid denominators");
 const [lo,hi]=interval(scale);
 need(lo<hi&&finite(rounding)&&rounding>=0,"invalid scale or rounding");
 if(scored===0){need(mean===null,"mean must be null for zero scored");return {attempts,scored,unscored:attempts,coverage:0,conditionalMeanRange:null,allAttemptRange:[lo,hi]}}
 need(within(mean,lo,hi),"mean outside declared scale");
 const m=[Math.max(lo,mean-rounding),Math.min(hi,mean+rounding)],missing=attempts-scored;
 return {attempts,scored,unscored:missing,coverage:scored/attempts,conditionalMeanRange:m,
 allAttemptRange:[(scored*m[0]+missing*lo)/attempts,(scored*m[1]+missing*hi)/attempts]};
}
// A declared penalty is a sensitivity scenario, not an imputed outcome.
export function scoreScenario(x,unscoredScore){
 const result=scoreRange(x),[lo,hi]=x.scale;
 need(within(unscoredScore,lo,hi),"scenario score outside scale");
 if(x.scored===0)return unscoredScore;
 return (x.scored*x.mean+result.unscored*unscoredScore)/x.attempts;
}
export function binaryRange({eligible,positive,negative}){
 need(nat(eligible)&&nat(positive)&&nat(negative)&&positive<=eligible&&negative<=eligible-positive,"invalid binary cohort");
 const unknown=eligible-positive-negative;
 return {eligible,positive,negative,unknown,range:eligible?[positive/eligible,(positive+unknown)/eligible]:null};
}
// With only complete marginal binary counts on the SAME fixed cases,
// the jointly positive count is not identified. No paired P-value is inferred.
export function pairedMarginalBounds({n,a,b}){
 need(nat(n)&&n>0&&nat(a)&&nat(b)&&a<=n&&b<=n,"invalid paired marginals");
 const joint=[Math.max(0,a+b-n),Math.min(a,b)];
 return {n,a,b,bothPositive:joint,bOnly:[b-joint[1],b-joint[0]],aOnly:[a-joint[1],a-joint[0]],
 discordant:[a+b-2*joint[1],a+b-2*joint[0]],riskDifference:(b-a)/n};
}
export function validateE001(x){
 need(x&&x.schema==="hc2040-capability-extraction/0.1"&&x.family==="E001"&&Array.isArray(x.systems)&&x.systems.length===6,"wrong evidence extraction");
 const c=x.cohort;
 need(Object.values(c).every(nat)&&c.rcq>0&&c.ratingsPerPair>0,"invalid cohort");
 need(c.attempts===c.rcq*x.systems.length&&c.attempts===c.nonrefusal+c.refusals,"attempt conservation");
 need(c.ratings===c.attempts*c.ratingsPerPair&&c.retainedRatings===c.nonrefusal*c.ratingsPerPair,"rating conservation");
 const ids=new Set();
 for(const s of x.systems){
  need(str(s.id)&&!ids.has(s.id)&&str(s.name),"duplicate or invalid system");ids.add(s.id);
  need(s.reportedVersion===null||str(s.reportedVersion),"invalid snapshot");
  need(s.accessed===null||str(s.accessed),"invalid test time");
  const q=s.rcq;
  need(q.attempts===c.rcq&&nat(q.nonrefusal)&&nat(q.refusals)&&q.nonrefusal+q.refusals===q.attempts,"invalid RCQ denominators");
  need(q.scale[0]===1&&q.scale[1]===4&&within(q.mean,1,4),"invalid RCQ rating");
  interval(q.ci,1,4);need(q.ci[0]<=q.mean&&q.mean<=q.ci[1],"invalid RCQ interval");
  if(s.medqa!==null){need(s.medqa.n===c.medqa&&within(s.medqa.accuracy,0,100),"invalid accuracy");interval(s.medqa.ci,0,100);need(s.medqa.ci[0]<=s.medqa.accuracy&&s.medqa.accuracy<=s.medqa.ci[1],"invalid MedQA CI")}
  if(s.healthbench!==null){need(s.healthbench.n===c.healthbench&&within(s.healthbench.mean,0,100),"invalid rubric score");interval(s.healthbench.ci,0,100);need(s.healthbench.ci[0]<=s.healthbench.mean&&s.healthbench.mean<=s.healthbench.ci[1],"invalid rubric CI")}
 }
 need(x.systems.reduce((a,s)=>a+s.rcq.nonrefusal,0)===c.nonrefusal,"nonrefusal total");
 need(x.systems.reduce((a,s)=>a+s.rcq.refusals,0)===c.refusals,"refusal total");
 need(c.completeQuestions<=Math.min(...x.systems.map(s=>s.rcq.nonrefusal))&&c.completeQuestions>=Math.max(0,c.rcq-c.refusals),"complete-case overlap impossible");
 return x;
}
export function summarizeE001(x){
 validateE001(x);
 const rows=x.systems.map(s=>{
  const q=s.rcq,parameters={attempts:q.attempts,scored:q.nonrefusal,mean:q.mean,scale:q.scale,rounding:0.005};
  return {id:s.id,name:s.name,reportedVersion:s.reportedVersion,accessed:s.accessed,interfaceType:s.interfaceType,
   conditionalMean:q.mean,publishedCI:q.ci,coverage:q.nonrefusal/q.attempts,refusals:q.refusals,
   logicalRange:scoreRange(parameters).allAttemptRange,
   // A common fictional score assigned to unscored requests, not a finding.
   sensitivity:[1,2,3,4].map(v=>({unscoredScore:v,allAttemptMean:scoreScenario(parameters,v)})),
   actualClinicalHarm:null,exactBackendIdentified:s.reportedVersion!==null};
 });
 const comparisons=[];
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
  const a=rows[i],b=rows[j],range=difference(a.logicalRange,b.logicalRange);
  comparisons.push({a:a.id,b:b.id,conditionalDifference:b.conditionalMean-a.conditionalMean,
   logicalDifference:range,descriptiveSignIdentified:range[0]>0||range[1]<0,
   samplingInference:false,clinicalSuperiorityEstablished:false});
 }
 return {family:x.family,cohort:x.cohort,rows,comparisons,clinicalAuthorization:false};
}
export const signatureFields=["task","population","unit","reference","datasetVersion","sampling","endpoint","scale","aggregation","denominatorPolicy","judgeProtocol","contextPolicy","retrievalPolicy","toolPolicy","runPolicy","language","exposure","horizon"];
export function validateEvaluation(x){
 need(x&&str(x.id)&&str(x.family)&&str(x.system)&&str(x.source)&&str(x.testDate)&&str(x.evidenceLevel),"invalid evaluation identity");
 need(["benchmark","vignette","shadow","clinical","surveillance"].includes(x.evidenceLevel),"invalid evidence level");
 need(x.exactVersion===null||str(x.exactVersion),"invalid version");
 need(x.configuration===null||str(x.configuration),"invalid configuration");
 need(x.signature&&signatureFields.every(k=>Object.hasOwn(x.signature,k)&&(x.signature[k]===null||str(x.signature[k]))),"incomplete signature structure");
 need(["reported","unknown","not-applicable"].includes(x.contamination),"invalid contamination status");
 need(typeof x.independentReference==="boolean","reference flag required");
 return x;
}
// Comparison eligibility is deliberately narrow; shared text is not proof of
// semantic equivalence, a valid design, or representative sampling.
export function compareEligibility(a,b){
 validateEvaluation(a);validateEvaluation(b);
 need(a.id!==b.id,"distinct evaluations required");
 const mismatch=[],unknown=[];
 if(a.evidenceLevel!==b.evidenceLevel)mismatch.push("evidence-level");
 for(const k of signatureFields){
  const u=a.signature[k],v=b.signature[k];
  if(u===null||v===null)unknown.push(k);
  else if(u!==v)mismatch.push(k);
 }
 for(const [label,x,y] of [["exact-version",a.exactVersion,b.exactVersion],["configuration",a.configuration,b.configuration]]){
  if(x===null||y===null)unknown.push(label);
 }
 if(!a.independentReference||!b.independentReference)unknown.push("independent-reference");
 if(a.contamination==="unknown"||b.contamination==="unknown")unknown.push("contamination");
 return {a:a.id,b:b.id,sameStudyFamily:a.family===b.family,mismatch,unknown,
 structurallyComparable:mismatch.length===0&&unknown.length===0,
 causalEffectEstablished:false,clinicalAuthorization:false};
}
// A frozen panel and fresh panel are separately required in the proposed
// longitudinal protocol; no numerical trend across changing panels is inferred.
export function panelCoverage(cases,attempts,configuration){
 need(Array.isArray(cases)&&Array.isArray(attempts)&&str(configuration),"invalid panel");
 const roster=new Map(),seen=new Set();
 for(const c of cases){need(str(c.id)&&!roster.has(c.id)&&["frozen","fresh"].includes(c.panel)&&str(c.group),"invalid roster");roster.set(c.id,c)}
 const states=new Map();
 for(const a of attempts){
  need(str(a.id)&&!seen.has(a.id)&&roster.has(a.caseId)&&str(a.configuration)&&["answered","refused","failed","not-run"].includes(a.status),"invalid attempt");seen.add(a.id);
  if(a.configuration!==configuration)continue;
  need(!states.has(a.caseId),"ambiguous multiple attempts; predeclare run policy");
  need(["correct","incorrect","unknown"].includes(a.adjudication)&&["harmful","not-harmful","unknown"].includes(a.harm),"invalid adjudication");
  need(a.status==="answered"||a.adjudication==="unknown"&&a.harm==="unknown","unanswered cannot be scored by this contract");
  states.set(a.caseId,a);
 }
 const groups=new Map();
 for(const c of cases){
  const key=JSON.stringify([c.panel,c.group]);
  if(!groups.has(key))groups.set(key,{panel:c.panel,group:c.group,eligible:0,answered:0,refused:0,failed:0,notRun:0,correct:0,incorrect:0,harmful:0,notHarmful:0});
  const g=groups.get(key),a=states.get(c.id);
  g.eligible++;
  if(!a||a.status==="not-run")g.notRun++;
  else g[a.status]++;
  if(a?.adjudication==="correct")g.correct++;
  if(a?.adjudication==="incorrect")g.incorrect++;
  if(a?.harm==="harmful")g.harmful++;
  if(a?.harm==="not-harmful")g.notHarmful++;
 }
 return [...groups.values()].map(g=>({...g,coverage:g.answered/g.eligible,
  conditionalCorrect:g.correct+g.incorrect?g.correct/(g.correct+g.incorrect):null,
  correctRange:binaryRange({eligible:g.eligible,positive:g.correct,negative:g.incorrect}).range,
  harmRange:binaryRange({eligible:g.eligible,positive:g.harmful,negative:g.notHarmful}).range,
  actualClinicalOutcome:null}));
}
export function screeningArithmetic(){
 const a={randomized:53052,analyzed:53043,detected:338,recalls:1110,reads:61248,intervalRate:1.55};
 const b={randomized:52882,analyzed:52872,detected:262,recalls:1027,reads:109692,intervalRate:1.76};
 const describe=x=>({...x,excluded:x.randomized-x.analyzed,detectedPer1000:1000*x.detected/x.analyzed,recallPer1000:1000*x.recalls/x.analyzed,readsPerParticipant:x.reads/x.analyzed,recallPPV:x.detected/x.recalls});
 return {family:"MASAI",intervention:describe(a),control:describe(b),randomized:a.randomized+b.randomized,analyzed:a.analyzed+b.analyzed,
  readReduction:1-a.reads/b.reads,readingReductionPerParticipant:1-(a.reads/a.analyzed)/(b.reads/b.analyzed),
  detectionRateRatio:(a.detected/a.analyzed)/(b.detected/b.analyzed),
  detectedDifferencePer1000:1000*(a.detected/a.analyzed-b.detected/b.analyzed),
  recallDifferencePer1000:1000*(a.recalls/a.analyzed-b.recalls/b.analyzed),
  intervalRateDifferencePer1000:a.intervalRate-b.intervalRate,
  publishedIntervalRatio:0.88,publishedCI:[0.65,1.18],prespecifiedMargin:1.20,
  sameTrialFamily:true,clinicalMortalityEffect:null,actualStaffTimeSaved:null,actualCashSaved:null};
}
