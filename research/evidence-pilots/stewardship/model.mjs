// Research-only descriptive arithmetic and fictional service exercise.
export const requireThat=(ok,message)=>{if(!ok)throw Error(message)};
const nat=x=>Number.isSafeInteger(x)&&x>=0;
const finite=x=>typeof x==="number"&&Number.isFinite(x);
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const unique=xs=>new Set(xs).size===xs.length;
export function bounds(n,p,q){
 requireThat([n,p,q].every(nat)&&p+q<=n,"invalid denominator");
 return {n,positive:p,negative:q,unknown:n-p-q,range:n?[p/n,(n-q)/n]:null};
}
export function riskDifference(a,b){
 requireThat(a.range&&b.range,"empty population");
 return [b.range[0]-a.range[1],b.range[1]-a.range[0]];
}
export function jointBounds(n,a,b){
 requireThat(a.n===n&&b.n===n,"incompatible roster");
 bounds(n,a.positive,a.negative);bounds(n,b.positive,b.negative);
 return [Math.max(0,a.positive+b.positive-n),Math.min(n-a.negative,n-b.negative)];
}
function interval(x,ci){
 requireThat(finite(x)&&Array.isArray(ci)&&ci.length===2&&ci.every(finite)&&ci[0]<=x&&x<=ci[1],"invalid interval");
}
export function marginReadout(x,margin){
 interval(x.value,x.ci);
 requireThat(x.scale==="RR"&&finite(margin)&&margin>1&&x.ci[0]>=0,"relative risk required");
 return {upperBelowMargin:x.ci[1]<margin,intervalExcludesOneOnHigherSide:x.ci[0]>1,margin,clinicalSafetyEstablished:false};
}
export function evidenceSummary(data){
 requireThat(data.schema==="hc2040-stewardship/0.1"&&data.studies.map(x=>x.id).join(",")==="E323,E353,E524","invalid extraction");
 const [c,r,t]=data.studies;
 requireThat(c.design==="cluster-randomized"&&r.design==="cluster-nonrandomized-geographic"&&t.design==="cluster-randomized","study design mismatch");
 requireThat(r.screened>=r.enrolled&&r.enrolled>=r.newConsultations&&r.newConsultations>=r.ppDay0,"invalid flow");
 interval(c.prescribing.adjusted.value,c.prescribing.adjusted.ci);
 interval(t.prescribing.adjustedDifference,t.prescribing.ci);
 requireThat(data.resistanceOutcome===null&&data.isolatedAlgorithmEffect===null&&data.pooledEffect===null&&c.armRecovery===null,"unobserved outcome");
 return {cambodia:{enrolled:c.enrolled.intervention+c.enrolled.control,crudeDifferencePP:c.prescribing.intervention-c.prescribing.control,adjusted:c.prescribing.adjusted,armRecovery:null},
 rwanda:{enrollmentFraction:r.enrolled/r.screened,ppDay0Fraction:r.ppDay0/r.newConsultations,excludedFromPPDay0:r.newConsultations-r.ppDay0,
 comparisons:r.comparisons.map(x=>{interval(x.prescribing.difference,x.prescribing.ci);return {id:x.id,difference:x.prescribing.difference,failure:marginReadout(x.failure,r.failureMargin)}}),
 severeOutcome:r.betweenSitesPPSecondary.find(x=>x.id==="severe-outcome"),lowerBoundDiscrepancy:[r.comparisons[0].prescribing.ci[0],r.comparisons[0].prescribing.mainTextLower]},
 tanzania:{included:t.included.intervention+t.included.control,ppPrescribing:t.ppPrescribing.intervention+t.ppPrescribing.control,ittPrescribing:t.ittPrescribing.intervention+t.ittPrescribing.control,crudeDifferencePP:t.prescribing.intervention-t.prescribing.control,adjustedDifference:t.prescribing.adjustedDifference,failure:marginReadout(t.failure,t.failureMargin)},
 resistanceOutcome:null,isolatedAlgorithmEffect:null,pooledEffect:null,clinicalAuthorization:false};
}
// Explicit fictional independently labeled episodes. No diagnostic rule,
// patient-specific selection, medicine, dose or real referral action.
const labels=["appropriate","inappropriate","unknown"];
const binary=["yes","no","unknown"];
export function reportEpisodes(rows){
 requireThat(Array.isArray(rows)&&unique(rows.map(x=>x.id)),"unique roster required");
 for(const x of rows){
  requireThat(x.synthetic===true&&typeof x.id==="string"&&x.id.length>0&&labels.includes(x.decision)&&binary.includes(x.prescribed)&&binary.includes(x.dispensed)&&binary.includes(x.recovered)&&binary.includes(x.referred)&&binary.includes(x.receivingCompleted)&&binary.includes(x.severe),"invalid fictional episode");
  requireThat(x.dispensed!=="yes"||x.prescribed==="yes","dispensing identity not reconciled");
  requireThat(x.receivingCompleted!=="yes"||x.referred==="yes","referral identity not reconciled");
 }
 const n=rows.length;
 const measure=(k,p="yes",q="no")=>bounds(n,rows.filter(x=>x[k]===p).length,rows.filter(x=>x[k]===q).length);
 const appropriate=measure("decision","appropriate","inappropriate"),recovered=measure("recovered"),severe=measure("severe");
 const knownJoint=rows.filter(x=>x.decision==="appropriate"&&x.recovered==="yes").length;
 const impossible=rows.filter(x=>x.decision==="inappropriate"||x.recovered==="no").length;
 const referrals=rows.filter(x=>x.referred==="yes");
 return {n,appropriate,prescribed:measure("prescribed"),dispensed:measure("dispensed"),recovered,severe,referrals:measure("referred"),
 completedAmongKnownReferrals:bounds(referrals.length,referrals.filter(x=>x.receivingCompleted==="yes").length,referrals.filter(x=>x.receivingCompleted==="no").length),
 jointAppropriateAndRecovered:bounds(n,knownJoint,impossible),marginalJointCountBounds:jointBounds(n,appropriate,recovered),
 clinicalAuthorization:false,resistanceEffect:null};
}
export function fixture(){
 return [
 ["a","appropriate","yes","yes","yes","no","no","no"],
 ["b","appropriate","no","no","yes","no","no","no"],
 ["c","inappropriate","yes","yes","unknown","yes","unknown","unknown"],
 ["d","unknown","unknown","unknown","unknown","unknown","unknown","unknown"],
 ["e","appropriate","yes","no","no","yes","no","yes"],
 ["f","inappropriate","no","no","no","yes","yes","no"],
 ["g","appropriate","no","no","unknown","yes","yes","unknown"],
 ["h","unknown","yes","yes","yes","no","no","no"]
 ].map(([id,decision,prescribed,dispensed,recovered,referred,receivingCompleted,severe])=>({synthetic:true,id,decision,prescribed,dispensed,recovered,referred,receivingCompleted,severe}));
}
// All queues and resources are arbitrary abstract units. "Treatment" is
// an invented required work item, not an antibiotic or clinical decision.
export function baseContext(){
 return {synthetic:true,id:"base",periods:12,arrivals:10,needTreatment:4,needReferral:2,assessment:12,diagnostic:6,pharmacy:4,receiver:2,followup:8,ordinary:2,extraAssessment:3,extraDiagnostics:3,extraDownstream:3,recordLag:1};
}
export function simulate(c,plan){
 requireThat(c.synthetic===true&&typeof c.id==="string"&&Object.keys(baseContext()).every(k=>Object.hasOwn(c,k)),"fictional context");
 for(const [k,v] of Object.entries(c))if(k!=="synthetic"&&k!=="id")requireThat(nat(v)&&v<=100,"invalid "+k);
 requireThat(c.periods>0&&c.periods<=30&&c.needTreatment+c.needReferral<=c.arrivals,"invalid cohort");
 requireThat(["ordinary","assessment-only","diagnostic-package","full-pathway"].includes(plan),"invalid plan");
 const episodes=[],periods=[];
 let next=0;
 for(let t=0;t<c.periods;t++){
  for(let i=0;i<c.arrivals;i++){
   const path=i<c.needTreatment?"treatment":i<c.needTreatment+c.needReferral?"referral":"assessment-only";
   episodes.push({id:next++,opened:t,path,stage:"assessment",assessment:null,diagnostic:null,service:null,followup:null,recorded:null});
  }
  const cap={assessment:c.assessment+(plan!=="ordinary"?c.extraAssessment:0),diagnostic:c.diagnostic+(["diagnostic-package","full-pathway"].includes(plan)?c.extraDiagnostics:0),
   pharmacy:c.pharmacy+(plan==="full-pathway"?c.extraDownstream:0),receiver:c.receiver+(plan==="full-pathway"?c.extraDownstream:0),followup:c.followup+(plan==="full-pathway"?c.extraDownstream:0)};
  const reserved={},unmet={},used={},idle={};
  for(const k of Object.keys(cap)){reserved[k]=Math.min(cap[k],c.ordinary);unmet[k]=c.ordinary-reserved[k];used[k]=0;idle[k]=cap[k]-reserved[k]}
  for(const x of episodes){
   if(x.stage==="done")continue;
   const k=x.stage;
   if(idle[k]===0)continue;
   idle[k]--;used[k]++;
   if(k==="assessment"){x.assessment=t;x.stage=x.path==="assessment-only"?"followup":"diagnostic"}
   else if(k==="diagnostic"){x.diagnostic=t;x.stage=x.path==="treatment"?"pharmacy":"receiver"}
   else if(k==="pharmacy"||k==="receiver"){x.service=t;x.stage="followup"}
   else{x.followup=t;x.recorded=t+c.recordLag;x.stage="done"}
  }
  for(const k of Object.keys(cap))requireThat(cap[k]===reserved[k]+used[k]+idle[k],"resource conservation");
  const stages=Object.fromEntries(["assessment","diagnostic","pharmacy","receiver","followup","done"].map(k=>[k,episodes.filter(x=>x.stage===k).length]));
  requireThat(sum(Object.values(stages))===episodes.length,"roster conservation");
  periods.push({period:t,cap,reserved,unmet,used,idle,stages,eligible:episodes.length});
 }
 return {synthetic:true,context:c,plan,episodes,periods,clinicalAuthorization:false};
}
export function serviceReport(run,cutoff,horizon){
 requireThat(run.synthetic===true&&nat(cutoff)&&cutoff<run.context.periods&&nat(horizon),"invalid cutoff");
 const rows=run.episodes.filter(x=>x.opened<=cutoff),mature=rows.filter(x=>x.opened+horizon<=cutoff),ps=run.periods.filter(x=>x.period<=cutoff);
 const groups=["treatment","referral","assessment-only"].map(path=>{
  const all=rows.filter(x=>x.path===path),m=mature.filter(x=>x.path===path);
  const completed=m.filter(x=>x.followup!==null&&x.followup<=x.opened+horizon);
  const observed=completed.filter(x=>x.recorded<=cutoff);
  return {path,eligible:all.length,mature:m.length,modeledTimely:completed.length,recordedTimely:observed.length,unrecordedTimely:completed.length-observed.length};
 });
 return {plan:run.plan,context:run.context.id,cutoff,horizon,eligible:rows.length,mature:mature.length,groups,
 modeledTimely:sum(groups.map(x=>x.modeledTimely)),recordedTimely:sum(groups.map(x=>x.recordedTimely)),
 backlogArea:sum(ps.map(p=>p.eligible-p.stages.done)),ordinaryUnmet:sum(ps.flatMap(p=>Object.values(p.unmet))),
 actualClinicalOutcome:null,actualAntibioticExposure:null,clinicalAuthorization:false};
}
export function contextGrid(){
 const out=[];
 for(const arrivals of [8,12])
 for(const needTreatment of [2,4])
 for(const needReferral of [1,3])
 for(const diagnostic of [4,8])
 for(const pharmacy of [3,6])
 for(const receiver of [2,5])
 for(const followup of [5,10])
 for(const ordinary of [1,3])
 for(const recordLag of [0,2]){
  const c={...baseContext(),arrivals,needTreatment,needReferral,diagnostic,pharmacy,receiver,followup,ordinary,recordLag};
  c.id=[arrivals,needTreatment,needReferral,diagnostic,pharmacy,receiver,followup,ordinary,recordLag].join("-");
  out.push(c);
 }
 return out;
}
export function compareGrid(){
 return contextGrid().map(c=>{
  const plans=["ordinary","assessment-only","diagnostic-package","full-pathway"];
  const outcomes=Object.fromEntries(plans.map(p=>[p,serviceReport(simulate(c,p),c.periods-1,4)]));
  return {context:c.id,outcomes,clinicalAuthorization:false};
 });
}
export function gridSummary(rows){
 const compare=(a,b)=>({higher:rows.filter(x=>x.outcomes[b].modeledTimely>x.outcomes[a].modeledTimely).length,equal:rows.filter(x=>x.outcomes[b].modeledTimely===x.outcomes[a].modeledTimely).length,lower:rows.filter(x=>x.outcomes[b].modeledTimely<x.outcomes[a].modeledTimely).length});
 return {contexts:rows.length,runs:rows.length*4,assessmentVersusOrdinary:compare("ordinary","assessment-only"),diagnosticsVersusAssessment:compare("assessment-only","diagnostic-package"),fullVersusDiagnostics:compare("diagnostic-package","full-pathway"),actualClinicalOutcome:null,clinicalAuthorization:false};
}
