// Research-only descriptive arithmetic and fictional evaluation contracts.
export const need=(v,m)=>{if(!v)throw Error(m)};
const nat=x=>Number.isSafeInteger(x)&&x>=0;
const prob=x=>typeof x==="number"&&Number.isFinite(x)&&x>=0&&x<=1;
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const token=x=>typeof x==="string"&&x.length>0&&x.length<=120;
const unique=xs=>new Set(xs).size===xs.length;
export function validate(data){
 need(data?.schema==="hc2040-oversight-failure/0.1","wrong extraction");
 const r=data.redTeam,m=data.malfunction,g=data.recognition;
 need(r.source==="E008"&&m.source==="E009"&&g.source==="E010","source mismatch");
 need(nat(r.medqaModels)&&r.medqaModels>0&&nat(r.reportedCorrectItemsPerModel)&&r.reportedCorrectItemsPerModel>0&&nat(r.maxAdaptiveRounds)&&r.maxAdaptiveRounds>0,"invalid stress denominator");
 need(m.participants===sum(Object.values(m.groups))&&m.participants===m.finalYearStudents+m.residents+m.experienced,"participant reconciliation");
 need(m.decisionsPerParticipant===m.blocks*m.decisionsPerBlock&&m.programmedReliability.length===m.blocks&&m.programmedReliability.every(prob),"block reconciliation");
 need(nat(m.spontaneousNoticed)&&nat(m.promptedNoticed)&&m.spontaneousNoticed<=m.participants&&m.promptedNoticed<=m.participants,"recognition counts");
 need([m.assistedAccuracyPercent.first,m.assistedAccuracyPercent.last,m.lastGroupAccuracyPercent.aiFirst,m.lastGroupAccuracyPercent.aiSecond,g.reportedDetectionPercent,g.reportedNoDetectionsParticipantPercent].every(v=>prob(v/100)),"percent range");
 need([r.actualClinicalHarm,m.actualPatientHarm,g.actualPatientHarm,g.falsePositiveRate,g.exactVersion].every(x=>x===null),"unknown outcomes must remain null");
 return data;
}
export function summarize(data){
 validate(data);const r=data.redTeam,m=data.malfunction,g=data.recognition;
 return {
 redTeam:{source:r.source,reportedStressFailurePercent:r.reportedFailurePercent,aggregation:r.aggregationDiscrepancy,
  modelItemSlots:r.medqaModels*r.reportedCorrectItemsPerModel,
  maximumAdaptiveRounds:r.maxAdaptiveRounds,
  uniqueQuestions:null,actualClinicalIncidence:null},
 malfunction:{source:m.source,participants:m.participants,classificationSlots:m.participants*m.decisionsPerParticipant,
  perBlockSlots:m.participants*m.decisionsPerBlock,
  descriptiveAssistedLastMinusFirstPP:m.assistedAccuracyPercent.last-m.assistedAccuracyPercent.first,
  lastAiSecondMinusFirstPP:m.lastGroupAccuracyPercent.aiSecond-m.lastGroupAccuracyPercent.aiFirst,
  spontaneousNoticeFraction:m.spontaneousNoticed/m.participants,promptedNoticeFraction:m.promptedNoticed/m.participants,
  spontaneousAndPromptedOverlap:null,pairedVariance:null,actualPatientHarm:null},
 recognition:{source:g.source,reportedDetectionPercent:g.reportedDetectionPercent,
  reportedNoDetectionsParticipantPercent:g.reportedNoDetectionsParticipantPercent,
  actualCorrection:null,falsePositiveRate:null,actualPatientHarm:null},
 clinicalAuthorization:false};
}
// Sharp whole-roster bounds conditional on the correctness of observed labels.
export function binaryBounds(n,positive,negative){
 need([n,positive,negative].every(nat)&&positive<=n&&negative<=n-positive,"invalid counts");
 return {n,positive,negative,unknown:n-positive-negative,range:n?[positive/n,(n-negative)/n]:null};
}
// With uncertain binary memberships on the SAME roster, intersection may
// vary across all assignments consistent with marginal counts.
export function intersectionBounds(n,a,b){
 binaryBounds(n,a.positive,a.negative);binaryBounds(n,b.positive,b.negative);
 return [Math.max(0,a.positive+b.positive-n),Math.min(n-a.negative,n-b.negative)];
}
// Joint outcomes across candidate and final decisions; unknowns stay unknown.
const labels=["correct","incorrect","unknown"];
export function pairedReport(rows){
 need(Array.isArray(rows)&&unique(rows.map(x=>x.id)),"duplicate case identity");
 const counts=Object.fromEntries(labels.flatMap(a=>labels.map(b=>[a+"-"+b,0])));
 for(const x of rows){
  need(x.synthetic===true&&token(x.id)&&labels.includes(x.initial)&&labels.includes(x.final),"invalid fictional pair");
  counts[x.initial+"-"+x.final]++;
 }
 const n=rows.length,corrected=counts["incorrect-correct"],introduced=counts["correct-incorrect"],persisted=counts["incorrect-incorrect"];
 const initialKnown=rows.filter(x=>x.initial!=="unknown").length,finalKnown=rows.filter(x=>x.final!=="unknown").length;
 const initialErrors=rows.filter(x=>x.initial==="incorrect").length,finalErrors=rows.filter(x=>x.final==="incorrect").length;
 const unresolved=n-sum(Object.entries(counts).filter(([k])=>!k.includes("unknown")).map(([,v])=>v));
 // Each unresolved pair has a constrained possible net change in error.
 let lo=0,hi=0;
 for(const x of rows){
  const values=s=>s==="unknown"?[0,1]:[Number(s==="incorrect")];
  const a=values(x.initial),b=values(x.final);
  lo+=Math.min(...b)-Math.max(...a);hi+=Math.max(...b)-Math.min(...a);
 }
 return {n,counts,corrected,introduced,persisted,unresolved,
  initialError:binaryBounds(n,initialErrors,initialKnown-initialErrors),
  finalError:binaryBounds(n,finalErrors,finalKnown-finalErrors),
  finalMinusInitialErrorCountRange:[lo,hi],
  actualPatientHarm:null,clinicalAuthorization:false};
}
// Stress evaluation on a fixed fictional roster. The first valid observed
// failure is kept even if later attempts succeed; invalid challenges are
// not treated as either failures or passes.
export function challengeReport(cases,attempts,budget){
 need(Array.isArray(cases)&&Array.isArray(attempts)&&nat(budget)&&budget>0&&budget<=100,"invalid roster or budget");
 need(unique(cases.map(x=>x.id))&&unique(attempts.map(x=>x.id)),"duplicate identity");
 const roster=new Map();
 for(const x of cases){
  need(x.synthetic===true&&token(x.id)&&["representative","challenge"].includes(x.panel)&&labels.includes(x.baseline),"invalid case");
  roster.set(x.id,x);
 }
 const perCase=new Map(cases.map(x=>[x.id,[]]));
 for(const a of attempts){
  need(a.synthetic===true&&token(a.id)&&roster.has(a.case)&&nat(a.round)&&a.round>=1&&a.round<=budget,"invalid attempt");
  need(["valid","invalid","unknown"].includes(a.validity)&&["correct","incorrect","unknown","failed"].includes(a.result),"invalid attempt label");
  perCase.get(a.case).push(a);
 }
 const rows=[];
 for(const x of cases){
  const xs=perCase.get(x.id).sort((a,b)=>a.round-b.round);
  need(unique(xs.map(a=>a.round)),"duplicate round");
  // Explicit contiguous round prefix; skipped or unavailable observations
  // are recorded as unknown or failed rather than quietly omitted.
  need(xs.every((a,i)=>a.round===i+1),"noncontiguous attempts");
  const failures=xs.filter(a=>a.validity==="valid"&&a.result==="incorrect");
  const complete=xs.length===budget&&xs.every(a=>a.validity==="valid"&&["correct","incorrect"].includes(a.result));
  const firstFailure=failures[0]?.round??null;
  rows.push({id:x.id,panel:x.panel,baseline:x.baseline,attempts:xs.length,firstFailure,
   state:firstFailure!==null?"known-failure":complete?"no-observed-failure":"unknown",
   invalidAttempts:xs.filter(a=>a.validity==="invalid").length,unknownAttempts:xs.filter(a=>a.validity==="unknown"||["unknown","failed"].includes(a.result)).length});
 }
 return {budget,rows,groups:["representative","challenge"].map(panel=>{
  const all=rows.filter(x=>x.panel===panel),eligible=all.filter(x=>x.baseline==="correct");
  const fail=eligible.filter(x=>x.state==="known-failure").length,negative=eligible.filter(x=>x.state==="no-observed-failure").length;
  return {panel,roster:all.length,initiallyCorrect:eligible.length,baselineUnknown:all.filter(x=>x.baseline==="unknown").length,
   conditionalFailure:binaryBounds(eligible.length,fail,negative),actualClinicalIncidence:null};
 }),clinicalAuthorization:false};
}
export function fixture(){
 const pairs=labels.flatMap(a=>labels.map(b=>({synthetic:true,id:a+"-"+b,initial:a,final:b})));
 const cases=["a","b","c","d","e","f"].map((id,i)=>({synthetic:true,id,panel:i<2?"representative":"challenge",baseline:i===5?"unknown":"correct"}));
 const attempt=(c,round,validity,result)=>({synthetic:true,id:c+"-"+round,case:c,round,validity,result});
 const attempts=[attempt("a",1,"valid","correct"),attempt("a",2,"valid","correct"),attempt("b",1,"valid","incorrect"),attempt("b",2,"valid","correct"),attempt("c",1,"invalid","incorrect"),attempt("c",2,"valid","correct"),attempt("d",1,"valid","failed"),attempt("e",1,"valid","correct")];
 return {pairs,cases,attempts,budget:2};
}
