// Synthetic expected episode and review-capacity model; not a calibrated clinical estimator.
export function checkProb(v){if(!Number.isFinite(v)||v<0||v>1)throw Error("invalid probability");}
export function overlap(a,b,t){checkProb(a);checkProb(b);checkProb(t);const lo=Math.max(0,a+b-1),hi=Math.min(a,b);return lo+(hi-lo)*t;}
export function pattern(a,b,t){const j=overlap(a,b,t);return [Math.max(0,1-a-b+j),Math.max(0,a-j),Math.max(0,b-j),j];}
export function evaluate(x,p){
 const {prevalence,sensitivityA,sensitivityB,falseA,falseB,dependTrue,dependFalse,budget,referenceFraction}=x;
 for(const v of [prevalence,sensitivityA,sensitivityB,falseA,falseB,dependTrue,dependFalse,referenceFraction,p.addB,p.falseMultiplier,p.reviewCost])checkProb(v);
 if(!Number.isFinite(budget)||budget<0||!Number.isFinite(p.reviewCost)||p.reviewCost<=0)throw Error("invalid budget");
 const N=1000,positives=N*prevalence,negatives=N-positives;
 const pt=pattern(sensitivityA,sensitivityB*p.addB,dependTrue),pf=pattern(falseA,falseB*p.addB*p.falseMultiplier,dependFalse);
 const trueStrata=pt.map(v=>v*positives),falseStrata=pf.map(v=>v*negatives);
 const missed=trueStrata[0],trueFlag=positives-missed,falseFlag=negatives-falseStrata[0],candidates=trueFlag+falseFlag;
 const referenceWork=budget*referenceFraction,queueWork=budget-referenceWork;
 const reviewed=Math.min(candidates,queueWork/p.reviewCost);
 const frac=candidates===0?0:reviewed/candidates;
 const verifiedTrue=trueFlag*frac,verifiedFalse=falseFlag*frac;
 const unverifiedTrue=positives-verifiedTrue,backlog=candidates-reviewed;
 const ppv=candidates===0?null:trueFlag/candidates;
 const unionSensitivity=positives===0?null:trueFlag/positives;
 const referenceUnits=Math.min(N,referenceWork);
 return {trueStrata,falseStrata,positives,negatives,trueFlag,falseFlag,missed,candidates,reviewed,verifiedTrue,verifiedFalse,unverifiedTrue,backlog,ppv,unionSensitivity,referenceWork,queueWork,referenceUnits,usedQueueWork:reviewed*p.reviewCost};
}
export function estimateStrata(rows){
 let N=0,estimateLo=0,estimateHi=0,exactLo=0,exactHi=0,variance=0,varianceAvailable=true;
 for(const {population:n,sample:m,positive:y,unknown:u} of rows){
  if(![n,m,y,u].every(Number.isInteger)||n<0||m<0||m>n||y<0||u<0||y+u>m)throw Error("invalid counts");
  if(n===0)continue;
  if(m===0)throw Error("nonempty stratum has zero sample");
  N+=n;estimateLo+=n*y/m;estimateHi+=n*(y+u)/m;exactLo+=y;exactHi+=n-(m-y-u);
  if(u>0)varianceAvailable=false;
  else if(m<n&&m===1)varianceAvailable=false;
  else if(m<n){const q=y/m;variance+=n*n*(1-m/n)*q*(1-q)/(m-1);}
 }
 if(N===0)throw Error("empty population");
 return {population:N,estimateLower:estimateLo/N,estimateUpper:estimateHi/N,logicalPopulationLower:exactLo/N,logicalPopulationUpper:exactHi/N,variance:varianceAvailable?variance/(N*N):null};
}
export const policies=[
  {
    "id": "single-channel",
    "addB": 0,
    "falseMultiplier": 1,
    "reviewCost": 0.65
  },
  {
    "id": "two-channel-rule",
    "addB": 0.6,
    "falseMultiplier": 0.7,
    "reviewCost": 0.8
  },
  {
    "id": "two-channel-broad",
    "addB": 1,
    "falseMultiplier": 1,
    "reviewCost": 0.9
  },
  {
    "id": "two-channel-filtered",
    "addB": 0.85,
    "falseMultiplier": 0.4,
    "reviewCost": 0.55
  }
];
export const levels={
  "prevalence": [
    0.005,
    0.02,
    0.05,
    0.15,
    0.3
  ],
  "sensitivityA": [
    0.2,
    0.4,
    0.6,
    0.8,
    0.95
  ],
  "sensitivityB": [
    0.2,
    0.4,
    0.6,
    0.8,
    0.95
  ],
  "falseA": [
    0.005,
    0.02,
    0.05,
    0.15,
    0.3
  ],
  "falseB": [
    0.005,
    0.02,
    0.05,
    0.15,
    0.3
  ],
  "dependTrue": [
    0,
    0.25,
    0.5,
    0.75,
    1
  ],
  "dependFalse": [
    0,
    0.25,
    0.5,
    0.75,
    1
  ],
  "budget": [
    10,
    30,
    80,
    200
  ],
  "referenceFraction": [
    0.1,
    0.2,
    0.4,
    0.6
  ]
};
export function* grid(levels){const keys=Object.keys(levels);function* rec(i,x){if(i===keys.length){yield x;return;}const k=keys[i];for(const v of levels[k])yield* rec(i+1,{...x,[k]:v});}yield* rec(0,{});}
export function summarize(levels,policies){
 let contexts=0,evaluations=0,checks=0;const eps=1e-7;
 const stats=Object.fromEntries(policies.map(p=>[p.id,{rows:0,moreVerified:0,fewerVerified:0,tiedVerified:0,moreBacklog:0,pareto:0,meanVerified:0,meanMissed:0,meanBacklog:0,moreVerifiedThanRule:0,fewerVerifiedThanRule:0}]));
 const assert=b=>{checks++;if(!b)throw Error("invariant");};
 for(const x of grid(levels)){
  contexts++;
  const values=policies.map(p=>evaluate(x,p)),b=values[0],rule=values[1];
  for(let i=0;i<values.length;i++){
   evaluations++;const a=values[i],s=stats[policies[i].id];s.rows++;
   assert(Math.abs(a.trueStrata.reduce((z,v)=>z+v,0)-a.positives)<eps);
   assert(Math.abs(a.falseStrata.reduce((z,v)=>z+v,0)-a.negatives)<eps);
   assert(a.trueFlag>=-eps&&a.falseFlag>=-eps&&a.missed>=-eps&&a.backlog>=-eps);
   assert(Math.abs(a.missed+a.trueFlag-a.positives)<eps);
   assert(Math.abs(a.verifiedTrue+a.verifiedFalse-a.reviewed)<eps);
   assert(a.usedQueueWork<=a.queueWork+eps&&a.referenceWork+a.queueWork<=x.budget+eps);
   assert(Math.abs(a.unverifiedTrue+a.verifiedTrue-a.positives)<eps);
   assert(a.verifiedTrue<=a.trueFlag+eps&&a.reviewed<=a.candidates+eps);
   assert(a.unionSensitivity===null||(a.unionSensitivity>=x.sensitivityA-eps&&a.unionSensitivity<=1+eps));
   const dv=a.verifiedTrue-b.verifiedTrue,db=a.backlog-b.backlog,dr=a.verifiedTrue-rule.verifiedTrue;
   if(dv>eps)s.moreVerified++;else if(dv< -eps)s.fewerVerified++;else s.tiedVerified++;
   if(db>eps)s.moreBacklog++;
   if(dv>eps&&db<=eps)s.pareto++;
   if(dr>eps)s.moreVerifiedThanRule++;else if(dr< -eps)s.fewerVerifiedThanRule++;
   s.meanVerified+=a.verifiedTrue;s.meanMissed+=a.missed;s.meanBacklog+=a.backlog;
  }
 }
 for(const s of Object.values(stats))for(const k of ["meanVerified","meanMissed","meanBacklog"])s[k]/=s.rows;
 return {contexts,evaluations,checks,stats};
}
