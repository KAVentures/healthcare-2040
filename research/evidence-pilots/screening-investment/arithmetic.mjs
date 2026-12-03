// Aggregate public evidence arithmetic; no patient-level inference or clinical routing.
export function need(v,m){if(!v)throw Error(m)}
export function nat(v){return Number.isSafeInteger(v)&&v>=0}
export function positive(v){return Number.isFinite(v)&&v>0}
export function fraction(v){return Number.isFinite(v)&&v>=0&&v<=1}
export function sum(xs){return xs.reduce((a,b)=>a+b,0)}
export function finite(v){return typeof v==="number"&&Number.isFinite(v)}
export function validateExtraction(x){
 need(x?.schema==="hc2040-screening-investment/0.1"&&x.trial?.family==="MASAI"&&x.trial.source==="E468"&&x.economic?.source==="E478","wrong extraction");
 const t=x.trial;
 for(const a of [t.intervention,t.control]){
  need(["randomized","analyzed","reads","recalls","screenDetected","invasive"].every(k=>nat(a[k])),"invalid trial counts");
  need(a.randomized>=a.analyzed&&a.analyzed>0&&a.analyzed>=a.recalls&&a.recalls>=a.screenDetected&&a.screenDetected>=a.invasive,"trial count order");
 }
 need(nat(t.differenceConsensusMeetings),"invalid consensus difference");
 const e=x.economic;
 need(e.currency==="EUR"&&e.priceYear===2023&&e.cohortPerArm===1000&&e.perspective==="healthcare"&&e.horizon==="lifetime","economic basis mismatch");
 need(["interventionTotal","controlTotal","reportedTotalSaving","reportedReadingCountReduction","reportedReadingCostReduction","reportedLicenseCost"].every(k=>nat(e.base[k]))&&finite(e.base.reportedScreeningIncrement)&&finite(e.base.reportedQalyGain),"invalid model outputs");
 return x;
}
export function trialArithmetic(x){
 validateExtraction(x);
 const t=x.trial,describe=a=>({...a,excluded:a.randomized-a.analyzed,readsPer1000:1000*a.reads/a.analyzed,recallsPer1000:1000*a.recalls/a.analyzed,screenDetectedPer1000:1000*a.screenDetected/a.analyzed,invasivePer1000:1000*a.invasive/a.analyzed,recallWithoutScreenDetection:a.recalls-a.screenDetected,recallWithoutScreenDetectionPer1000:1000*(a.recalls-a.screenDetected)/a.analyzed});
 const i=describe(t.intervention),c=describe(t.control);
 const readsAvoidedPer1000=c.readsPer1000-i.readsPer1000,extraRecallsPer1000=i.recallsPer1000-c.recallsPer1000;
 return {family:t.family,source:t.source,intervention:i,control:c,
 randomized:i.randomized+c.randomized,analyzed:i.analyzed+c.analyzed,
 rawReadCountDifference:i.reads-c.reads,rawRecallCountDifference:i.recalls-c.recalls,rawReadingReduction:1-i.reads/c.reads,
 normalizedReadingReduction:1-i.readsPer1000/c.readsPer1000,readsAvoidedPer1000,extraRecallsPer1000,
 extraScreenDetectedPer1000:i.screenDetectedPer1000-c.screenDetectedPer1000,
 extraInvasivePer1000:i.invasivePer1000-c.invasivePer1000,
 extraRecallsWithoutScreenDetectionPer1000:i.recallWithoutScreenDetectionPer1000-c.recallWithoutScreenDetectionPer1000,
 // The raw meeting-count difference is across unequal denominators.
 // Do not divide by an arbitrary arm and call it a rate contrast.
 rawConsensusCountDifference:t.differenceConsensusMeetings,
 normalizedConsensusDifference:null,actualHoursFreed:null,actualCashSaved:null,
 mortalityEffect:null,clinicalAuthorization:false};
}
export function economicArithmetic(x){
 validateExtraction(x);
 const b=x.economic.base;
 const roundedTotalIncrement=b.interventionTotal-b.controlTotal;
 const reportedTotalIncrement=-b.reportedTotalSaving;
 const readingAndLicenseIncrement=b.reportedLicenseCost-b.reportedReadingCostReduction;
 const otherScreeningResidual=b.reportedScreeningIncrement-readingAndLicenseIncrement;
 const modeledDownstreamIncrement=reportedTotalIncrement-b.reportedScreeningIncrement;
 return {source:x.economic.source,perspective:x.economic.perspective,priceYear:x.economic.priceYear,currency:x.economic.currency,horizon:x.economic.horizon,cohortPerArm:x.economic.cohortPerArm,
 roundedTotalIncrement,reportedTotalIncrement,roundingDifference:roundedTotalIncrement-reportedTotalIncrement,
 readingAndLicenseIncrement,otherScreeningResidual,screeningIncrement:b.reportedScreeningIncrement,modeledDownstreamIncrement,reportedQalyGain:b.reportedQalyGain,
 actualCostEffect:null,actualQalyEffect:null,clinicalAuthorization:false};
}
// This algebra explores a declared retention factor applied to an already
// modeled downstream increment. It does NOT re-estimate the disease model.
export function economicSensitivity(x,p){
 const a=economicArithmetic(x);
 need(fraction(p.downstreamRetention)&&fraction(p.qalyRetention)&&finite(p.screeningMultiplier)&&p.screeningMultiplier>=0&&finite(p.extraCost)&&p.extraCost>=0&&finite(p.extraQalyLoss)&&p.extraQalyLoss>=0,"invalid sensitivity assumption");
 const screening=a.screeningIncrement*p.screeningMultiplier+p.extraCost;
 const downstream=a.modeledDownstreamIncrement*p.downstreamRetention;
 const total=screening+downstream,qaly=a.reportedQalyGain*p.qalyRetention-p.extraQalyLoss;
 const classification=total<0&&qaly>0?"lower-modeled-cost-higher-modeled-qaly":total>0&&qaly<0?"higher-modeled-cost-lower-modeled-qaly":"tradeoff-or-boundary";
 return {assumptions:{...p},screening,downstream,total,qaly,classification,
  // Cost neutrality conditional on retained modeled downstream savings.
  retentionForCostNeutrality:a.modeledDownstreamIncrement<0?screening/(-a.modeledDownstreamIncrement):null,
  notAnEmpiricalEstimate:true,clinicalAuthorization:false};
}
// Translate normalized trial count changes into CONDITIONAL resource hours.
// The per-read and per-recall time assumptions are not observed in MASAI.
// No cross-role addition is used to infer interchangeable capacity.
export function resourceBridge(x,p){
 const a=trialArithmetic(x);
 need(nat(p.episodes)&&p.episodes>0&&positive(p.minutesPerRead)&&positive(p.minutesPerRecall)&&finite(p.addedReviewMinutesPerEpisode)&&p.addedReviewMinutesPerEpisode>=0&&fraction(p.realizableReaderFraction)&&fraction(p.readerCashFraction)&&finite(p.readerHourCost)&&p.readerHourCost>=0&&finite(p.diagnosticHourCost)&&p.diagnosticHourCost>=0&&finite(p.extraCashCost)&&p.extraCashCost>=0,"invalid bridge");
 const readChange=-a.readsAvoidedPer1000*p.episodes/1000;
 const recallChange=a.extraRecallsPer1000*p.episodes/1000;
 const grossReaderHours=-readChange*p.minutesPerRead/60;
 const additionalReviewHours=p.addedReviewMinutesPerEpisode*p.episodes/60;
 const netReaderHours=grossReaderHours-additionalReviewHours;
 const availableReaderHours=Math.max(0,netReaderHours)*p.realizableReaderFraction;
 const releasedReaderCash=availableReaderHours*p.readerCashFraction*p.readerHourCost;
 const diagnosticHours=recallChange*p.minutesPerRecall/60;
 return {assumptions:{...p},normalizedReadChange:readChange,normalizedRecallChange:recallChange,
  grossReaderHours,additionalReviewHours,netReaderHours,availableReaderHours,releasedReaderCash,diagnosticHours,
  // This conditional expense calculation assumes diagnostic time is purchased
  // at the declared marginal cash price. It is not societal resource cost.
  incrementalCash:diagnosticHours*p.diagnosticHourCost+p.extraCashCost-releasedReaderCash,
  observedStaffTime:false,clinicalAuthorization:false};
}
export function sensitivityGrid(x){
 const rows=[];
 for(const downstreamRetention of [0,0.01,0.1,0.25,0.5,1])
 for(const qalyRetention of [0,0.25,0.5,1])
 for(const screeningMultiplier of [0.5,1,2])
 for(const extraCost of [0,500,5000,20000])
 for(const extraQalyLoss of [0,2,12])
 rows.push(economicSensitivity(x,{downstreamRetention,qalyRetention,screeningMultiplier,extraCost,extraQalyLoss}));
 return rows;
}
export function bridgeGrid(x){
 const rows=[];
 for(const episodes of [1000,10000])
 for(const minutesPerRead of [1,2,4])
 for(const minutesPerRecall of [20,60,120])
 for(const addedReviewMinutesPerEpisode of [0,0.5,1,2])
 for(const realizableReaderFraction of [0,0.5,1])
 for(const readerCashFraction of [0,0.5,1])
 rows.push(resourceBridge(x,{episodes,minutesPerRead,minutesPerRecall,addedReviewMinutesPerEpisode,realizableReaderFraction,readerCashFraction,readerHourCost:79,diagnosticHourCost:79,extraCashCost:0}));
 return rows;
}
