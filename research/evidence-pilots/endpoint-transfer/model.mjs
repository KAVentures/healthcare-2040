// Aggregate descriptive arithmetic only; no patient-level data or clinical decisions.
const need=(x,m)=>{if(!x)throw Error(m)};
const nat=x=>Number.isSafeInteger(x)&&x>=0;
const pct=x=>typeof x==="number"&&Number.isFinite(x)&&x>=0&&x<=100;
export function bounds(n,yes,no){
 need([n,yes,no].every(nat)&&yes+no<=n,"invalid binary cohort");
 return {n,yes,no,unknown:n-yes-no,range:n?[yes/n,(n-no)/n]:null};
}
export function contrast(a,b){
 need(a.range&&b.range,"empty cohort");
 return [a.range[0]-b.range[1],a.range[1]-b.range[0]];
}
export function summarize(x){
 need(x.schema==="hc2040-endpoint-transfer/0.1"&&x.pooledEffect===null&&x.clinicalAuthorization===false,"schema");
 const {prescreen:p,linkHF:h,timHF:t,outreach:o}=x;
 need(p.lung+p.colorectal===p.charts&&p.charts===355&&p.actualEnrollment===null,"chart roster");
 need([...Object.values(p.abstract),...Object.values(p.results)].every(pct),"accuracy");
 need(h.randomized.intervention>=h.analyzed.intervention&&h.randomized.control>=h.analyzed.control,"analysis roster");
 const n=h.notifications;
 need(n.generated===n.communicated+n.suppressed,"notification reconciliation");
 need(n.communicated===n.contactWithin1+n.within2Additional+n.within3Additional+n.within5Additional+n.noContact,"contact reconciliation");
 const a=bounds(h.randomized.intervention,h.hospitalized.intervention,h.analyzed.intervention-h.hospitalized.intervention);
 const c=bounds(h.randomized.control,h.hospitalized.control,h.analyzed.control-h.hospitalized.control);
 need(t.extension.intervention<=t.originalAnalysis.intervention&&t.extension.control<=t.originalAnalysis.control,"extension roster");
 need(o.exactOutcomeDenominators===null&&o.cancerMortalityEffect===null,"unobserved outcome");
 return {prescreen:{chartCount:p.charts,abstractDifferencePP:p.abstract.assisted-p.abstract.human,resultsDifferencePP:p.results.assisted-p.results.human,
  abstractResultsDisagree:p.abstract.assisted!==p.results.assisted||p.abstract.human!==p.results.human,reportedTimeDifferenceMinutes:p.time.assisted-p.time.human,actualEnrollment:null},
 linkHF:{randomized:h.randomized.intervention+h.randomized.control,analyzed:h.analyzed.intervention+h.analyzed.control,rawHospitalizationDifference:h.hospitalized.intervention/h.analyzed.intervention-h.hospitalized.control/h.analyzed.control,
  conditionalAssignedHospitalizationDifference:contrast(a,c),assignedBounds:{intervention:a,control:c},communicatedFraction:n.communicated/n.generated,
  contactedFractionOfCommunicated:(n.communicated-n.noContact)/n.communicated,contactedFractionOfGenerated:(n.communicated-n.noContact)/n.generated,withinOneDayFractionOfCommunicated:n.contactWithin1/n.communicated,actualAppropriateAction:null,
  alertDayPostHoc:h.alertDays.postHoc,clinicalSuperiorityEstablished:false},
 timHF:{extensionEntrants:t.extension.intervention+t.extension.control,extensionNotEntered:t.originalAnalysis.intervention+t.originalAnalysis.control-t.extension.intervention-t.extension.control,
  extensionDifferencePP:t.daysLostPercent.intervention-t.daysLostPercent.control,combinedDifferencePP:t.combined.intervention-t.combined.control,reportedExtensionRatio:t.daysLostPercent.reportedRatio,reportedExtensionCI:t.daysLostPercent.ci},
 outreach:{month3DifferencePP:o.month3.intervention-o.month3.control,month6DifferencePP:o.month6.intervention-o.month6.control,exactOutcomeDenominators:null,cancerMortalityEffect:null},
 pooledEffect:null,clinicalAuthorization:false};
}
// Conditional missing-outcome exercise on invented whole-roster outcomes.
// Every input is declared, no extrapolation from published trial results.
export function sensitivity(){
 const rows=[];
 for(const n of [20,40,80])for(const a of [0.2,0.4,0.6])for(const b of [0.2,0.4,0.6])for(const missingA of [0,0.1,0.2])for(const missingB of [0,0.1,0.2]){
  const ma=Math.round(n*missingA),mb=Math.round(n*missingB),pa=Math.round((n-ma)*a),pb=Math.round((n-mb)*b);
  const x=bounds(n,pa,n-ma-pa),y=bounds(n,pb,n-mb-pb),range=contrast(x,y);
  rows.push({synthetic:true,n,a,b,missingA,missingB,observedDifference:pa/(n-ma)-pb/(n-mb),range,sign:range[0]>0?"positive":range[1]<0?"negative":"unresolved"});
 }
 return rows;
}
