// Descriptive evidence arithmetic and conditional bounds, not clinical advice.
export const requireThat=(ok,message)=>{if(!ok)throw Error(message)};
export const nat=x=>Number.isSafeInteger(x)&&x>=0;
export const finite=x=>typeof x==="number"&&Number.isFinite(x);
export const sum=xs=>xs.reduce((a,b)=>a+b,0);
export const unique=xs=>new Set(xs).size===xs.length;
export function validateCell(x){
 requireThat(x&&nat(x.n)&&nat(x.events)&&x.n>0&&x.events<=x.n,"invalid count");
 return x;
}
export function contrast(a,b){
 validateCell(a);validateCell(b);
 const pa=a.events/a.n,pb=b.events/b.n;
 return {baseline:pa,comparison:pb,difference:pb-pa,ratio:pa>0?pb/pa:null,
  oddsRatio:a.events>0&&a.events<a.n&&b.events<b.n?b.events*(a.n-a.events)/(a.events*(b.n-b.events)):null};
}
function validateInterval(point,ci){
 requireThat(finite(point)&&Array.isArray(ci)&&ci.length===2&&ci.every(finite)&&ci[0]<=point&&point<=ci[1],"invalid interval");
}
export function validate(data){
 requireThat(data?.schema==="hc2040-retained-competence/0.1","invalid schema");
 const {observational:o,prospective:p,fellowTrial:f,review:r}=data;
 requireThat([o.source,o.correction,p.source,f.source,r.source].join(",")==="E390,E520,E521,E522,E523","source mismatch");
 requireThat(o.endpoint==="ADR"&&p.endpoint==="PDR-5"&&f.endpoint==="ADR","endpoint mismatch");
 validateCell(o.pre);validateCell(o.post);
 validateInterval(o.reportedDifferencePP,o.reportedCI);validateInterval(o.adjustedOR,o.adjustedCI);
 requireThat(o.adjustedSupplementVerified===false&&o.clinicalLongTermOutcome===null,"unverified outcomes");
 requireThat(p.phases.map(x=>x.id).join(",")==="pre,assisted,post","phase sequence");
 for(const phase of p.phases)validateCell(phase);
 requireThat(p.inexperienced+p.experienced===p.operators&&sum(p.phases.map(x=>x.n))<=p.totalProcedures,"cohort count mismatch");
 validateInterval(p.assistedAdjustedOR,p.assistedCI);validateInterval(p.postAdjustedOR,p.postCI);
 requireThat(p.experiencedPhaseCells===null&&p.clinicalLongTermOutcome===null&&f.postUnaided===null,"unavailable outcomes");
 for(const x of [f.overall,f.right]){requireThat([x.ai,x.ordinary].every(v=>finite(v)&&v>=0&&v<=100),"invalid reported rate");validateInterval(x.difference,x.ci)}
 requireThat(r.trials===5&&r.patients===3158&&r.laterUnaidedTrials===0&&r.clinicalLongTermOutcome===null,"review scope mismatch");
 for(const x of r.measures){validateInterval(x.rr,x.ci);requireThat(x.pi.length===2&&x.pi.every(finite)&&x.pi[0]<=x.rr&&x.rr<=x.pi[1],"prediction interval")}
 return data;
}
export function summarize(data){
 validate(data);
 const {observational:o,prospective:p,fellowTrial:f,review:r}=data;
 return {observational:{endpoint:o.endpoint,n:o.pre.n+o.post.n,raw:contrast(o.pre,o.post),reportedDifferencePP:o.reportedDifferencePP,reportedCI:o.reportedCI,adjustedOR:o.adjustedOR,adjustedCI:o.adjustedCI,correction:o.correction,causalSkillEffect:null},
 prospective:{endpoint:p.endpoint,operators:p.operators,inexperiencedProcedures:sum(p.phases.map(x=>x.n)),otherProcedures:p.totalProcedures-sum(p.phases.map(x=>x.n)),during:contrast(p.phases[0],p.phases[1]),after:contrast(p.phases[0],p.phases[2]),adjustedDuring:{or:p.assistedAdjustedOR,ci:p.assistedCI},adjustedAfter:{or:p.postAdjustedOR,ci:p.postCI},experiencedPhaseCells:null,causalSkillEffect:null},
 fellowTrial:{...f,independentTransfer:null},review:{...r,allPredictionIntervalsIncludeNull:r.measures.every(x=>x.pi[0]<=1&&x.pi[1]>=1)},pooledEffect:null,clinicalAuthorization:false};
}
// Conditional logical bounds assuming observed labels and membership are correct.
// A missing assessment is not a failed examination.
export function binaryBounds(n,positive,negative){
 requireThat([n,positive,negative].every(nat)&&positive<=n&&negative<=n-positive,"invalid denominator");
 return {n,positive,negative,unknown:n-positive-negative,range:n?[positive/n,(n-negative)/n]:null};
}
export function differenceBounds(a,b){
 requireThat(a?.range&&b?.range,"nonempty cohorts required");
 return [b.range[0]-a.range[1],b.range[1]-a.range[0]];
}
export function pairedBounds(pairs){
 requireThat(Array.isArray(pairs)&&unique(pairs.map(x=>x.id)),"unique pairs required");
 const labels=["pass","fail","unknown"];
 let lo=0,hi=0;
 const counts=Object.fromEntries(labels.flatMap(a=>labels.map(b=>[a+"-"+b,0])));
 for(const x of pairs){
  requireThat(typeof x.id==="string"&&x.id&&labels.includes(x.baseline)&&labels.includes(x.followup),"invalid pair");
  counts[x.baseline+"-"+x.followup]++;
  const allowed=s=>s==="unknown"?[0,1]:[Number(s==="pass")];
  const a=allowed(x.baseline),b=allowed(x.followup);
  lo+=Math.min(...b)-Math.max(...a);hi+=Math.max(...b)-Math.min(...a);
 }
 return {n:pairs.length,counts,knownGain:counts["fail-pass"],knownLoss:counts["pass-fail"],
  completePairs:sum(Object.entries(counts).filter(([k])=>!k.includes("unknown")).map(([,v])=>v)),
  followupMinusBaselineCountRange:[lo,hi],clinicalAuthorization:false};
}
// Deliberately hypothetical selected follow-up denominators; no estimate
// of missing participants in the published studies is inferred.
export function missingnessGrid(){
 const rows=[];
 for(const aObserved of [40,60,80,100])
 for(const bObserved of [40,60,80,100])
 for(const aSuccess of [0.4,0.6,0.8])
 for(const bSuccess of [0.4,0.6,0.8]){
  const a=binaryBounds(100,Math.round(aObserved*aSuccess),aObserved-Math.round(aObserved*aSuccess));
  const b=binaryBounds(100,Math.round(bObserved*bSuccess),bObserved-Math.round(bObserved*bSuccess));
  rows.push({aObserved,bObserved,aObservedFraction:aSuccess,bObservedFraction:bSuccess,conditionalDifference:differenceBounds(a,b),assumptionsNotMeasured:true});
 }
 return rows;
}
