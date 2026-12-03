// Aggregate descriptive arithmetic. No claims adjudication, real coding,
// patient care, automated authorization, or causal estimation.
export function need(ok,message){if(!ok)throw Error(message)}
export function nat(x){return Number.isSafeInteger(x)&&x>=0}
export function sum(xs){return xs.reduce((a,b)=>a+b,0)}
export function finite(x){return typeof x==="number"&&Number.isFinite(x)}
export function fraction(x){return finite(x)&&x>=0&&x<=1}
export function validateArm(x,key){
 need(nat(x.n)&&x.n>0&&nat(x[key])&&x[key]<=x.n,"invalid arm");
}
export function countContrast(c,i,key){
 validateArm(c,key);validateArm(i,key);
 const control=c[key]/c.n,intervention=i[key]/i.n;
 return {control,intervention,difference:intervention-control,ratio:control?intervention/control:null};
}
export function validate(x){
 need(x?.schema==="hc2040-admin-extraction/0.1"&&x.coding.source==="E342"&&x.authorization.source==="E344","wrong extraction");
 const c=x.coding,a=x.authorization;
 need(c.periods.length===2&&new Set(c.periods.map(p=>p.id)).size===2,"invalid periods");
 need(nat(c.participantsEnrolled)&&nat(c.participantsAnalyzed)&&c.participantsAnalyzed<=c.participantsEnrolled&&sum(c.sequences)===c.participantsAnalyzed,"participant denominator");
 for(const p of c.periods){
  for(const arm of [p.control,p.intervention]){
   validateArm(arm,"correct");need(finite(arm.medianSeconds)&&arm.medianSeconds>0&&arm.iqr.length===2&&arm.iqr[0]<=arm.medianSeconds&&arm.medianSeconds<=arm.iqr[1],"invalid timing");
  }
  need(p.ci.length===2&&p.ci[0]<=p.reportedTimeContrastControlMinusIntervention&&p.ci[1]>=p.reportedTimeContrastControlMinusIntervention,"reported contrast");
 }
 need(sum(c.periods.map(p=>p.control.n+p.intervention.n))===c.notes,"note count");
 for(const arm of [a.control,a.intervention])validateArm(arm,"denied");
 need(a.intervention.aligned<=a.intervention.n&&nat(a.intervention.aligned),"alignment");
 for(const list of [a.payers,a.locations]){
  need(new Set(list.map(p=>p.id)).size===list.length,"duplicate stratum");
  for(const p of list){validateArm(p.control,"denied");validateArm(p.intervention,"denied")}
 }
 need(a.actualTreatmentCompletion===null&&a.actualPatientOutcome===null&&a.actualCashSaved===null,"unknown outcome must remain null");
 need(x.draftQuality?.source==="E511"&&x.review?.source==="E512","wrong note quality identities");
 const q=x.draftQuality;
 need(nat(q.totalDrafts)&&nat(q.ratedDrafts)&&q.ratedDrafts>0&&q.ratedDrafts<=q.totalDrafts&&nat(q.noConcerns)&&q.noConcerns<=q.ratedDrafts&&nat(q.severeDrafts)&&q.severeDrafts<=q.ratedDrafts-q.noConcerns,"invalid draft counts");
 need(Object.keys(q.categoryCountsBySeverity).length===4,"expected four category marginals");
 for(const c of Object.values(q.categoryCountsBySeverity))need(c.length===6&&c.every(nat)&&sum(c)===q.ratedDrafts,"invalid severity marginal");
 need(nat(q.vendorEditMetrics.n)&&q.vendorEditMetrics.n<=q.totalDrafts&&nat(q.vendorEditMetrics.unedited)&&q.vendorEditMetrics.unedited<=q.vendorEditMetrics.n,"invalid edit denominator");
 return x;
}
export function codingArithmetic(x){
 validate(x);
 return {source:x.coding.source,participants:x.coding.participantsAnalyzed,notes:x.coding.notes,
  periods:x.coding.periods.map(p=>({id:p.id,accuracy:countContrast(p.control,p.intervention,"correct"),
   rawDifferenceOfMedians:p.control.medianSeconds-p.intervention.medianSeconds,
   rawRelativeDifferenceOfMedians:1-p.intervention.medianSeconds/p.control.medianSeconds,
   reportedTimeContrast:p.reportedTimeContrastControlMinusIntervention,reportedTimeCI:p.ci,
   reportedAccuracyContrast:p.reportedAccuracyContrastControlMinusIntervention,reportedAccuracyCI:p.accuracyCI,
   // A difference of medians is not the reported Mann-Whitney location estimate.
   populationInteraction:null,meanTimeSaving:null})),
  satisfactionResponseFraction:x.coding.satisfaction.rated/x.coding.satisfaction.eligible,
  actualPatientOutcome:null,actualCashSaved:null,causalInferenceFromPooledNotes:false};
}
function summarizeStrata(a,list){
 const rows=list.map(p=>({id:p.id,control:p.control,intervention:p.intervention,contrast:countContrast(p.control,p.intervention,"denied")}));
 const residual={id:"not-listed",control:{n:a.control.n-sum(list.map(p=>p.control.n)),denied:a.control.denied-sum(list.map(p=>p.control.denied))},intervention:{n:a.intervention.n-sum(list.map(p=>p.intervention.n)),denied:a.intervention.denied-sum(list.map(p=>p.intervention.denied))}};
 for(const arm of [residual.control,residual.intervention])need(nat(arm.n)&&nat(arm.denied)&&arm.denied<=arm.n,"inconsistent stratum totals");
 if(residual.control.n===0&&residual.intervention.n===0)need(residual.control.denied===0&&residual.intervention.denied===0,"residual events without denominator");
 else{
  // Both arms have support in this extraction. Fail closed if one does not.
  rows.push({...residual,contrast:countContrast(residual.control,residual.intervention,"denied")});
 }
 const cWeights=rows.map(p=>p.control.n/a.control.n),iWeights=rows.map(p=>p.intervention.n/a.intervention.n);
 const controlStandardized=sum(rows.map((p,j)=>cWeights[j]*p.control.denied/p.control.n));
 const interventionStandardized=sum(rows.map((p,j)=>cWeights[j]*p.intervention.denied/p.intervention.n));
 const reverseControl=sum(rows.map((p,j)=>iWeights[j]*p.control.denied/p.control.n));
 const reverseIntervention=sum(rows.map((p,j)=>iWeights[j]*p.intervention.denied/p.intervention.n));
 return {rows,controlWeightContrast:interventionStandardized-controlStandardized,interventionWeightContrast:reverseIntervention-reverseControl,
  // Descriptive standardization is not causal adjustment; stratum mix,
  // referral selection, site and time may still confound the association.
  causalAdjustment:false};
}
export function authorizationArithmetic(x){
 validate(x);const a=x.authorization,raw=countContrast(a.control,a.intervention,"denied");
 return {source:a.source,cases:a.control.n+a.intervention.n,raw,relativeReduction:1-raw.ratio,
  differenceOfMedians:a.intervention.medianBusinessDays-a.control.medianBusinessDays,
  rawRelativeMedianReduction:1-a.intervention.medianBusinessDays/a.control.medianBusinessDays,
  baselineMedianOutsideReportedIqr:!(a.control.reportedIqr[0]<=a.control.medianBusinessDays&&a.control.medianBusinessDays<=a.control.reportedIqr[1]),
  abstractP90Difference:a.abstractP90[0]-a.abstractP90[1],bodyP90Reduction:a.bodyP90ReductionBusinessDays,
  timingDiscrepancyUnresolved:true,alignmentFraction:a.intervention.aligned/a.intervention.n,
  payerStrata:summarizeStrata(a,a.payers),locationStrata:summarizeStrata(a,a.locations),
  actualTreatmentCompletion:null,actualPatientOutcome:null,actualCashSaved:null,causalInference:false};
}
// Conditional bounds given an eligible source roster with a known number
// of extra episodes outside the submitted-case sample. Unknown outcomes
// can be either positive or negative; not-submitted is not denial.
export function binaryBounds({eligible,positive,negative}){
 need(nat(eligible)&&nat(positive)&&nat(negative)&&positive<=eligible&&negative<=eligible-positive,"invalid counts");
 return {eligible,positive,negative,unknown:eligible-positive-negative,range:eligible?[positive/eligible,(eligible-negative)/eligible]:null};
}
export function denialSensitivity(x){
 validate(x);const a=x.authorization,rows=[];
 for(const extraControl of [0,100,250,500,1000,2000])
 for(const extraIntervention of [0,100,250,500,1000,2000]){
  const c=binaryBounds({eligible:a.control.n+extraControl,positive:a.control.denied,negative:a.control.n-a.control.denied});
  const i=binaryBounds({eligible:a.intervention.n+extraIntervention,positive:a.intervention.denied,negative:a.intervention.n-a.intervention.denied});
  rows.push({extraControl,extraIntervention,control:c.range,intervention:i.range,difference:[i.range[0]-c.range[1],i.range[1]-c.range[0]],assumptionsNotMeasured:true,causalInference:false});
 }
 return rows;
}
// Independently hypothesized conversion parameters, never inferred from
// reported medians or from authorizations. Units are abstract hours/currency.
export function resourceBridge(p){
 for(const k of ["episodes","grossMinutesAvoided","reviewMinutes","correctionMinutes","receivingMinutes","staffHourCost","receivingHourCost","incrementalFixedCost"])need(finite(p[k])&&p[k]>=0,"invalid "+k);
 need(nat(p.episodes)&&p.episodes>0&&fraction(p.realizableFraction)&&fraction(p.cashFraction),"invalid resource assumption");
 const gross=p.episodes*p.grossMinutesAvoided/60;
 const review=p.episodes*p.reviewMinutes/60,correction=p.episodes*p.correctionMinutes/60;
 const receiving=p.episodes*p.receivingMinutes/60;
 const net=gross-review-correction;
 const usable=Math.max(0,net)*p.realizableFraction;
 const releasedCash=usable*p.cashFraction*p.staffHourCost;
 const additionalSourceCash=Math.max(0,-net)*p.staffHourCost;
 const additionalReceivingCash=receiving*p.receivingHourCost;
 return {assumptions:{...p},gross,review,correction,receiving,net,usable,releasedCash,additionalSourceCash,additionalReceivingCash,
  netIncrementalCash:p.incrementalFixedCost+additionalSourceCash+additionalReceivingCash-releasedCash,
  empiricalEstimate:false,clinicalAuthorization:false};
}
export function draftQualityArithmetic(x){
 validate(x);
 const q=x.draftQuality;
 const categories=Object.entries(q.categoryCountsBySeverity).map(([id,counts])=>({id,counts,anyConcern:sum(counts.slice(1)),severe:counts[4]+counts[5]}));
 const anyConcern=q.ratedDrafts-q.noConcerns;
 const categoryConcerns=sum(categories.map(c=>c.anyConcern)),categorySevere=sum(categories.map(c=>c.severe));
 need(anyConcern>=Math.max(...categories.map(c=>c.anyConcern))&&anyConcern<=Math.min(q.ratedDrafts,categoryConcerns),"union inconsistent with category marginals");
 need(q.severeDrafts>=Math.max(...categories.map(c=>c.severe))&&q.severeDrafts<=Math.min(anyConcern,categorySevere),"severe union inconsistent");
 const b=(positive,n)=>binaryBounds({eligible:q.totalDrafts,positive,negative:n-positive});
 // Logical whole-pilot bounds require the explicit counterfactual
 // assumption that ratings are correct for observed drafts. No sampling
 // inference, independently adjudicated post-review error, or harm rate.
 return {source:q.source,totalDrafts:q.totalDrafts,ratedDrafts:q.ratedDrafts,
 ratingCoverage:q.ratedDrafts/q.totalDrafts,anyConcern,severeDrafts:q.severeDrafts,
 observedAnyConcernFraction:anyConcern/q.ratedDrafts,observedSevereFraction:q.severeDrafts/q.ratedDrafts,
 categoryConcerns,categorySevere,categories,
 conditionalWholePilotAnyConcern:b(anyConcern,q.ratedDrafts).range,
 conditionalWholePilotSevere:b(q.severeDrafts,q.ratedDrafts).range,
 editCoverage:q.vendorEditMetrics.n/q.totalDrafts,
 observedUneditedFraction:q.vendorEditMetrics.unedited/q.vendorEditMetrics.n,
 conditionalWholePilotUnedited:b(q.vendorEditMetrics.unedited,q.vendorEditMetrics.n).range,
 ratingEditSampleOverlap:null,editMetricPredictiveValidity:null,
 actualPatientHarm:null,verifiedPostReviewErrors:null,randomSample:false};
}
export function summarize(x){
 return {coding:codingArithmetic(x),authorization:authorizationArithmetic(x),denialSensitivity:denialSensitivity(x),
 inpatient:{source:x.inpatient.source,rawDifference:x.inpatient.dailyNoteMinutes[1]-x.inpatient.dailyNoteMinutes[0],reportedP:x.inpatient.p,causalInference:false},
 simulation:{source:x.simulation.source,noteErrorPercent:x.simulation.meanNotePercentError,actualPatientHarm:null},draftQuality:draftQualityArithmetic(x),
 clinicalAuthorization:false};
}
