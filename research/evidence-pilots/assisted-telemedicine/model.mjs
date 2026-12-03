// Research-only arithmetic. Aggregate published data and invented sensitivity
// assumptions; no clinical decisions, service forecasting or patient records.
export function need(ok,message){if(!ok)throw Error(message)}
export function nat(x){return Number.isSafeInteger(x)&&x>=0}
export function sum(xs){return xs.reduce((a,b)=>a+b,0)}
export function fraction(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0&&x<=1}
export function ratio(n,d){return d===0?null:n/d}
export function distinct(xs){return new Set(xs).size===xs.length}
export function validate(data){
 need(data?.schema==="hc2040-assisted-telemedicine/0.1","wrong extraction version");
 const n=data.national,r=data.rural,t=n.table2;
 need(n.source==="E508"&&r.source==="E509"&&data.administrative.source==="E507"&&data.viewpoint.source==="E510","unexpected source identity");
 need(t.regions.length===36&&distinct(t.regions.map(x=>x.region)),"invalid regional roster");
 for(const x of t.regions){
  need(nat(x.registered)&&nat(x.operational)&&x.operational<=x.registered,"invalid facility counts");
  need(x.registered===0?x.reportedPercent===null:typeof x.reportedPercent==="number"&&x.reportedPercent>=0&&x.reportedPercent<=100,"invalid published percent");
 }
 const i=r.intervention,c=r.comparison;
 need([i.records,i.consultations,i.firstVisits,i.followupVisits,c.records,c.formalVisits,r.ecg.selected,r.ecg.abnormal].every(nat),"invalid count");
 need(i.firstVisits+i.followupVisits===i.records&&i.consultations<=i.records&&c.formalVisits<=c.records&&r.ecg.abnormal<=r.ecg.selected,"inconsistent records");
 need(i.records>0&&c.records>0&&r.ecg.selected>0,"invalid denominator");
 need(r.uniqueEligiblePersons===null&&r.actualReferralCompletion===null&&r.clinicalOutcome===null&&r.isolatedAIEffect===null,"unreported clinical data must stay unknown");
 return data;
}
export function nationalArithmetic(data){
 validate(data);
 const {table2:t,table3:q}=data.national;
 const rows=t.regions.map(x=>({...x,calculatedPercent:x.registered===0?null:100*x.operational/x.registered,notOperational:x.registered-x.operational}));
 const registered=sum(rows.map(x=>x.registered)),operational=sum(rows.map(x=>x.operational));
 const valid=rows.filter(x=>x.calculatedPercent!==null);
 const tableNames=q.topTotal.map(x=>x[0]),proseNames=q.topNamesInProse;
 return {source:data.national.source,unit:t.unit,period:t.period,rows,registered,operational,notOperational:registered-operational,
 weightedPercent:100*operational/registered,
 unweightedRegionalPercent:sum(valid.map(x=>x.calculatedPercent))/valid.length,
 zeroDenominatorRegions:rows.filter(x=>x.registered===0).map(x=>x.region),
 nationalCountsMatch:registered===t.reportedNational.registered&&operational===t.reportedNational.operational,
 regionalRoundingDiscrepancies:valid.filter(x=>Math.abs(x.calculatedPercent-x.reportedPercent)>0.05000001).map(x=>x.region),
 table3:{period:q.period,topTotalCount:sum(q.topTotal.map(x=>x[1])),
 tableOnly:tableNames.filter(x=>!proseNames.includes(x)),proseOnly:proseNames.filter(x=>!tableNames.includes(x)),
 exactNationalDenominator:null,exactConcentrationShare:null,reportedProseSharePercent:q.reportedProseSharePercent},
 actualCoverageOfNeed:null,actualStaffedCapacity:null,actualClinicalOutcome:null};
}
// Integer possibilities under a hypothetical nearest-one-decimal rounding
// convention. Retain ambiguity rather than invent a published event count.
export function roundedCountRange(n,reportedPercent){
 need(nat(n)&&n>0&&typeof reportedPercent==="number"&&Number.isFinite(reportedPercent)&&reportedPercent>=0&&reportedPercent<=100,"invalid rounding inputs");
 const lo=Math.max(0,reportedPercent-0.05),hi=Math.min(100,reportedPercent+0.05);
 // Closed endpoints are conservative for unspecified tie conventions.
 const min=Math.max(0,Math.ceil(n*lo/100-1e-10)),max=Math.min(n,Math.floor(n*hi/100+1e-10));
 return min<=max?[min,max]:null;
}
export function ruralArithmetic(data){
 validate(data);const r=data.rural,i=r.intervention,c=r.comparison;
 const noReferralRange=roundedCountRange(i.consultations,r.reportedNoReferralPercent);
 return {source:r.source,design:r.design,interventionRecords:i.records,comparisonRecords:c.records,totalRecords:i.records+c.records,
 interventionConsultationFraction:i.consultations/i.records,comparisonFormalVisitFraction:c.formalVisits/c.records,
 descriptiveRecordFractionDifference:i.consultations/i.records-c.formalVisits/c.records,
 comparisonNoFormalVisitRecords:c.records-c.formalVisits,
 firstVisitFraction:i.firstVisits/i.records,repeatVisitFraction:i.followupVisits/i.records,
 noReferralCountPossibleRange:noReferralRange,
 referralOrCombinedCountPossibleRange:noReferralRange?[i.consultations-noReferralRange[1],i.consultations-noReferralRange[0]]:null,
 selectedEcgAbnormalFraction:r.ecg.abnormal/r.ecg.selected,
 // Nothing here identifies an eligible-person population or a causal effect.
 sameAscertainment:false,uniqueEligiblePersons:null,clinicalSafety:null,
 appropriateReferralRate:null,actualReferralCompletion:null,isolatedAIEffect:null,causalInference:false};
}
// A sensitivity assumption supplies an independently hypothesized count of
// otherwise unobserved eligible episodes. No assumption is estimated from
// the study; an unknown number of records cannot be solved by this function.
export function coverageBounds({observedEligible,observedAccess,unobservedEligible}){
 need([observedEligible,observedAccess,unobservedEligible].every(nat)&&observedAccess<=observedEligible,"invalid assumed episode counts");
 const total=observedEligible+unobservedEligible;
 need(Number.isSafeInteger(total),"unsafe total");
 return {observedEligible,observedAccess,unobservedEligible,total,
 range:total?[observedAccess/total,(observedAccess+unobservedEligible)/total]:null};
}
export function contrastBounds(a,b){
 need(a?.range&&b?.range,"nonempty cohorts required");
 return [a.range[0]-b.range[1],a.range[1]-b.range[0]];
}
export function sensitivity(data){
 validate(data);const r=data.rural,rows=[];
 // First-visit records are an episode proxy, not verified unique episodes.
 // Comparison records have a different ascertainment mechanism.
 for(const unobservedIntervention of [0,250,500,1000,2000,4000,8000])
 for(const unobservedComparison of [0,250,500,1000,2000,4000]){
  const i=coverageBounds({observedEligible:r.intervention.firstVisits,observedAccess:r.intervention.firstVisits,unobservedEligible:unobservedIntervention});
  const c=coverageBounds({observedEligible:r.comparison.records,observedAccess:r.comparison.formalVisits,unobservedEligible:unobservedComparison});
  const difference=contrastBounds(i,c);
  rows.push({assumedInterventionUnobserved:unobservedIntervention,assumedComparisonUnobserved:unobservedComparison,
   intervention:i.range,comparison:c.range,difference,signIdentifiedUnderAssumptions:difference[0]>0||difference[1]<0,
   assumptionsNotEstimated:true,causalInference:false});
 }
 return rows;
}
// Generic endpoint ladder for prospective, explicitly synthetic aggregate
// records. Stage-specific observations are not all nested: an independent
// completed-care outcome can be observed through ordinary care as well.
export const endpointFields=["need","offered","contacted","consulted","requiredReceiving","acceptedReceiving","actualReceiving","completedCare","harm"];
export function validateLadder(x){
 need(x?.synthetic===true&&typeof x.id==="string"&&x.id.length>0&&typeof x.group==="string"&&x.group.length>0,"fictional aggregate required");
 need(nat(x.roster)&&nat(x.mature)&&x.mature<=x.roster,"invalid roster maturity");
 need(Object.keys(x.endpoints).length===endpointFields.length,"unexpected endpoint");
 for(const k of endpointFields){
  const v=x.endpoints[k];need(v&&Object.keys(v).length===3&&[v.positive,v.negative,v.unknown].every(nat),"invalid endpoint "+k);
  need(v.positive+v.negative+v.unknown===x.mature,"endpoint denominator mismatch "+k);
 }
 // No unverified nesting of marginals across different reference records.
 return x;
}
export function ladderReport(x){
 validateLadder(x);
 const m=x.mature,rows=endpointFields.map(k=>{
  const v=x.endpoints[k];
  return {endpoint:k,...v,denominator:m,logicalRange:m?[v.positive/m,(v.positive+v.unknown)/m]:null};
 });
 return {synthetic:true,id:x.id,group:x.group,roster:x.roster,mature:m,pending:x.roster-m,rows,
  clinicalAuthorization:false,causalInference:false,jointStageCompletion:null};
}
// Marginal counts cannot identify joint stage completion. Sharp bounds for
// two binary positive sets with uncertain membership on the same roster.
export function jointPositiveBounds(n,a,b){
 need(nat(n)&&a&&b&&[a.positive,a.negative,b.positive,b.negative].every(nat),"invalid marginals");
 need(a.positive+a.negative<=n&&b.positive+b.negative<=n,"invalid marginals");
 return [Math.max(0,a.positive+b.positive-n),Math.min(n-a.negative,n-b.negative)];
}
export function summarize(data){
 return {national:nationalArithmetic(data),rural:ruralArithmetic(data),sensitivity:sensitivity(data),
 administrative:{date:data.administrative.date,unit:data.administrative.unit,cumulativeConsultationMilestone:data.administrative.cumulativeConsultationMilestone,uniqueUsers:null,completedReferral:null},
 clinicalAuthorization:false};
}
