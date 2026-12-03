// Synthetic decision-opportunity model; not a prescribing tool or a calibrated patient risk model.
export function check(v){if(!Number.isFinite(v)||v<0||v>1)throw Error("invalid probability");}
export function evaluate(x,p){
 const {prevalence,sensitivity,falsePositive,reviewAccuracy,followNeed,followCapacity,reviewBudget,acceptance,sourceCoverage}=x;
 for(const v of [prevalence,sensitivity,falsePositive,reviewAccuracy,followNeed,acceptance,sourceCoverage,p.detect,p.filter,p.reviewCost,p.followSupport])check(v);
 if(!Number.isFinite(reviewBudget)||reviewBudget<0||!Number.isFinite(followCapacity)||followCapacity<0||p.reviewCost<=0)throw Error("capacity");
 const N=1000,warranted=N*prevalence,unwarranted=N-warranted;
 const trueProposal=warranted*sourceCoverage*sensitivity*p.detect,falseProposal=unwarranted*sourceCoverage*falsePositive*p.filter;
 const candidates=trueProposal+falseProposal,reviewed=Math.min(candidates,reviewBudget/p.reviewCost);
 const reviewFraction=candidates===0?0:reviewed/candidates;
 const justified=trueProposal*reviewFraction*reviewAccuracy*acceptance;
 const unjustified=falseProposal*reviewFraction*(1-reviewAccuracy)*acceptance;
 const followDemand=(justified+unjustified)*followNeed;
 const followed=Math.min(followDemand,followCapacity*p.followSupport);
 const unresolved=followDemand-followed;
 return {warranted,unwarranted,trueProposal,falseProposal,candidates,reviewed,justified,unjustified,missed:warranted-justified,backlog:candidates-reviewed,followDemand,followed,unresolved,reviewWork:reviewed*p.reviewCost};
}
export function loss(v,w){for(const z of [w.omission,w.commission,w.unresolved])if(!Number.isFinite(z)||z<0)throw Error("weight");return w.omission*v.missed+w.commission*v.unjustified+w.unresolved*v.unresolved;}
export function dominates(a,b,eps=1e-8){const ks=["missed","unjustified","unresolved","reviewWork"];return ks.every(k=>a[k]<=b[k]+eps)&&ks.some(k=>a[k]<b[k]-eps);}
export function worstRegret(values,weights){if(!values.length||!weights.length)throw Error("empty input");const out=values.map(()=>0);for(const w of weights){const z=values.map(v=>loss(v,w)),best=Math.min(...z);for(let i=0;i<z.length;i++)out[i]=Math.max(out[i],z[i]-best);}return out;}
export const policies=[
  {
    "id": "basic",
    "detect": 0.55,
    "filter": 0.55,
    "reviewCost": 0.65,
    "followSupport": 0.65
  },
  {
    "id": "structured",
    "detect": 0.8,
    "filter": 0.65,
    "reviewCost": 0.8,
    "followSupport": 0.9
  },
  {
    "id": "broad",
    "detect": 1,
    "filter": 1,
    "reviewCost": 0.85,
    "followSupport": 0.9
  },
  {
    "id": "targeted",
    "detect": 0.9,
    "filter": 0.4,
    "reviewCost": 0.6,
    "followSupport": 1
  }
];
export const levels={
  "prevalence": [
    0.02,
    0.08,
    0.2,
    0.4
  ],
  "sensitivity": [
    0.4,
    0.65,
    0.85,
    1
  ],
  "falsePositive": [
    0.01,
    0.05,
    0.15,
    0.3
  ],
  "reviewAccuracy": [
    0.7,
    0.85,
    0.95,
    1
  ],
  "followNeed": [
    0.1,
    0.3,
    0.6,
    1
  ],
  "followCapacity": [
    10,
    30,
    80,
    200
  ],
  "reviewBudget": [
    20,
    60,
    150,
    400
  ],
  "acceptance": [
    0.5,
    0.75,
    1
  ],
  "sourceCoverage": [
    0.4,
    0.7,
    1
  ]
};
export const weights=[
  {
    "omission": 1,
    "commission": 1,
    "unresolved": 1
  },
  {
    "omission": 1,
    "commission": 4,
    "unresolved": 2
  },
  {
    "omission": 4,
    "commission": 1,
    "unresolved": 2
  },
  {
    "omission": 1,
    "commission": 2,
    "unresolved": 4
  },
  {
    "omission": 2,
    "commission": 2,
    "unresolved": 1
  }
];
export function* grid(l){const k=Object.keys(l),x={};function* rec(i){if(i===k.length){yield x;return;}for(const v of l[k[i]]){x[k[i]]=v;yield* rec(i+1);}}yield* rec(0);}
export function summarize(levels,policies,weights){
 let contexts=0,evaluations=0,checks=0;const eps=1e-7;
 const s=Object.fromEntries(policies.map(p=>[p.id,{rows:0,moreJustified:0,moreUnjustified:0,moreUnresolved:0,dominatesStructured:0,dominatedByStructured:0,meanMissed:0,meanUnjustified:0,meanUnresolved:0,meanReviewWork:0,minimumWorstRegret:0,meanWorstRegret:0}]));
 const assert=b=>{checks++;if(!b)throw Error("invariant");};
 for(const x of grid(levels)){contexts++;const vs=policies.map(p=>evaluate(x,p)),b=vs[1],regret=worstRegret(vs,weights),minRegret=Math.min(...regret);
  for(let i=0;i<vs.length;i++){evaluations++;const a=vs[i],z=s[policies[i].id];z.rows++;
   assert(Object.values(a).every(v=>Number.isFinite(v)&&v>=-eps));
   assert(Math.abs(a.warranted+a.unwarranted-1000)<eps);
   assert(Math.abs(a.justified+a.missed-a.warranted)<eps);
   assert(a.justified<=a.trueProposal+eps&&a.unjustified<=a.falseProposal+eps);
   assert(a.justified+a.unjustified<=a.reviewed+eps);
   assert(Math.abs(a.reviewed+a.backlog-a.candidates)<eps);
   assert(a.reviewWork<=x.reviewBudget+eps);
   assert(Math.abs(a.followed+a.unresolved-a.followDemand)<eps&&a.followed<=x.followCapacity*policies[i].followSupport+eps);
   assert(regret[i]>=-eps);
   if(a.justified>b.justified+eps)z.moreJustified++;if(a.unjustified>b.unjustified+eps)z.moreUnjustified++;if(a.unresolved>b.unresolved+eps)z.moreUnresolved++;
   if(dominates(a,b))z.dominatesStructured++;if(dominates(b,a))z.dominatedByStructured++;
   if(regret[i]<=minRegret+eps)z.minimumWorstRegret++;
   z.meanMissed+=a.missed;z.meanUnjustified+=a.unjustified;z.meanUnresolved+=a.unresolved;z.meanReviewWork+=a.reviewWork;z.meanWorstRegret+=regret[i];
 }}
 for(const z of Object.values(s))for(const k of ["meanMissed","meanUnjustified","meanUnresolved","meanReviewWork","meanWorstRegret"])z[k]/=z.rows;
 return {contexts,evaluations,checks,stats:s,weights};
}
