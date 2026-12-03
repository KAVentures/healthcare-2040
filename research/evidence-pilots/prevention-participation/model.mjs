// Aggregate arithmetic only; no clinical rules or recommendations.
export const requireThat=(v,m)=>{if(!v)throw Error(m)};
const nat=x=>Number.isSafeInteger(x)&&x>=0;
const finite=x=>typeof x==="number"&&Number.isFinite(x);
const sum=x=>x.reduce((a,b)=>a+b,0);
const p=x=>finite(x)&&x>=0&&x<=100;
export function roundedCounts(n,percent,digits=0){
 requireThat(nat(n)&&n>0&&p(percent)&&nat(digits)&&digits<=3,"invalid rounded denominator");
 const half=0.5*10**(-digits);
 // Closed endpoints deliberately include either rounding tie convention.
 return Array.from({length:n+1},(_,i)=>i).filter(i=>Math.abs(100*i/n-percent)<=half+1e-10);
}
export function binaryBounds(n,positive,negative){
 requireThat([n,positive,negative].every(nat)&&positive+negative<=n,"invalid binary cohort");
 return {n,positive,negative,unknown:n-positive-negative,range:n?[positive/n,(n-negative)/n]:null};
}
export function reconstructArm(a){
 requireThat([a.n,a.initiated,a.achieved].every(nat)&&a.n>0&&a.initiated<=a.n&&a.achieved<=a.n&&a.achieved>0,"invalid arm");
 requireThat(a.stageAchievementPercent.length===3&&a.achieverStagePercent.length===3,"three stage categories required");
 const solutions=[];
 for(const complete of roundedCounts(a.n,a.completionPercent,1)){
  if(complete>a.initiated)continue;
  const n=[a.n-a.initiated,a.initiated-complete,complete];
  if(n.some(x=>x===0))continue;
  const candidates=n.map((v,i)=>roundedCounts(v,a.stageAchievementPercent[i]).filter(k=>roundedCounts(a.achieved,a.achieverStagePercent[i]).includes(k)));
  for(const x of candidates[0])for(const y of candidates[1])for(const z of candidates[2]){
   if(x+y+z!==a.achieved)continue;
   solutions.push({stageN:n,stageAchieved:[x,y,z]});
  }
 }
 return {id:a.id,solutions,unique:solutions.length===1,roundingAssumption:"nearest displayed decimal, inclusive ties",publishedExactCells:false};
}
// Sharp logical bound given only total missing allocation and positive counts.
// Missing participants were classified as nonachievement by the reported ITT.
// This is a different estimand, not a reconstruction of the trial CI.
export function missingAllocationBounds(a,b,totalMissing){
 requireThat([a.n,b.n,a.achieved,b.achieved,totalMissing].every(nat)&&a.n>0&&b.n>0&&a.achieved<=a.n&&b.achieved<=b.n&&totalMissing<=a.n+b.n-a.achieved-b.achieved,"invalid missing counts");
 const allocations=[];
 for(let mA=Math.max(0,totalMissing-(b.n-b.achieved));mA<=Math.min(totalMissing,a.n-a.achieved);mA++){
  const mB=totalMissing-mA;
  const lower=a.achieved/a.n-(b.achieved+mB)/b.n;
  const upper=(a.achieved+mA)/a.n-b.achieved/b.n;
  allocations.push({missingA:mA,missingB:mB,differenceRange:[lower,upper]});
 }
 return {allocations,range:[Math.min(...allocations.map(x=>x.differenceRange[0])),Math.max(...allocations.map(x=>x.differenceRange[1]))],confidenceInterval:false};
}
export function preferenceBounds(a){
 requireThat(nat(a.assigned)&&a.assigned>0&&nat(a.survey)&&a.survey>0&&a.survey<=a.assigned,"invalid survey denominator");
 const possibleCounts=roundedCounts(a.survey,a.otherPreferredPercent,1);
 requireThat(possibleCounts.length>0,"no possible survey counts");
 const bounds=possibleCounts.map(k=>binaryBounds(a.assigned,k,a.survey-k));
 return {id:a.id,respondents:a.survey,assigned:a.assigned,responseFraction:a.survey/a.assigned,possibleOtherPreferredCounts:possibleCounts,
  allAssignedOtherPreferenceRange:[Math.min(...bounds.map(x=>x.range[0])),Math.max(...bounds.map(x=>x.range[1]))],reportedExactCount:false,baselinePreference:null,choiceEffect:null};
}
export function validate(data){
 requireThat(data?.schema==="hc2040-prevention-participation/0.1"&&data.family.trial==="NCT05056376","unexpected extraction");
 const t=data.primary,e=data.engagement,q=data.preference;
 requireThat(t.arms.length===2&&t.arms.map(x=>x.id).join(",")==="ai,human","arms");
 requireThat(sum(t.arms.map(x=>x.n))===t.randomized&&t.screened>=t.randomized&&t.complete12Month<=t.randomized&&t.restrictedAnalysis+t.prohibitedMedicationAmongComplete===t.complete12Month,"trial flow");
 requireThat(t.armMissingCounts===null&&t.analysisMissingAsNonachievement===true,"missingness definition");
 requireThat(t.arms.every(x=>reconstructArm(x).solutions.length>0),"rounding inconsistencies");
 requireThat(q.arms.length===2&&q.arms.every((x,i)=>x.id===t.arms[i].id&&x.assigned===t.arms[i].n),"survey roster");
 q.arms.forEach(preferenceBounds);
 requireThat(nat(e.analyticN)&&e.analyticN<=e.parentAI&&e.parentAI===t.arms[0].n&&nat(e.surveyN)&&e.surveyN<=e.analyticN,"secondary sample");
 requireThat(e.distribution.every(x=>x.length===2&&x.every(nat))&&sum(e.distribution.map(x=>x[1]))===e.analyticN,"displayed distribution");
 requireThat(e.contrasts.every(x=>finite(x.or)&&x.ci.length===2&&x.ci.every(finite)&&x.ci[0]>0&&x.ci[0]<=x.or&&x.or<=x.ci[1]),"OR intervals");
 requireThat(t.actualDiabetesIncidenceEffect===null&&t.actualCashSaved===null&&q.choiceStrategyEffect===null&&e.causalEffect===null,"unknown outcomes");
 return data;
}
export function summarize(data){
 validate(data);const t=data.primary,q=data.preference,e=data.engagement,[a,b]=t.arms;
 const arms=t.arms.map(x=>({id:x.id,n:x.n,initiation:x.initiated/x.n,reportedComposite:x.achieved/x.n,reconstruction:reconstructArm(x)}));
 const missing=missingAllocationBounds(a,b,t.randomized-t.complete12Month);
 return {trial:data.family.trial,randomized:t.randomized,retention:t.complete12Month/t.randomized,
  initiationDifference:a.initiated/a.n-b.initiated/b.n,compositeDifference:a.achieved/a.n-b.achieved/b.n,
  reportedNoninferiority:{marginPP:t.marginPP,lower95PP:t.oneSidedLower95PP,meetsReportedRule:t.oneSidedLower95PP>=t.marginPP,independentMarginAppraisal:false},
  arms,missingAllocation:missing,preference:q.arms.map(preferenceBounds),
  engagement:{analyticFraction:e.analyticN/e.parentAI,surveyFractionOfAnalytic:e.surveyN/e.analyticN,surveyFractionOfAssigned:e.surveyN/e.parentAI,displayedHistogramTotal:sum(e.distribution.map(x=>x[1])),causalEffect:null},
  actualDiabetesIncidenceEffect:null,actualCashSaved:null,clinicalAuthorization:false};
}
