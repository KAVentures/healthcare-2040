// Synthetic expected-count exercise, never a clinical threshold or validated prediction.
export function evaluate(x,p){
 const {n,low,sensitivity,specificity,override,rescue,observed,demand,minutes}=x;
 if(!Number.isFinite(n)||n<=0||!Number.isFinite(minutes)||minutes<=0||!Number.isFinite(demand)||demand<0)throw Error("invalid scale");
 for(const v of [low,sensitivity,specificity,override,rescue,observed,p.intensity,p.review,p.recovery])if(!Number.isFinite(v)||v<0||v>1)throw Error("invalid proportion");
 const L=n*low,H=n-L,trueFlags=L*sensitivity*p.intensity,falseFlags=H*(1-specificity)*p.intensity;
 const removed=trueFlags*(1-p.review*override),wrong=falseFlags*(1-override),restored=wrong*rescue,omitted=wrong-restored,late=restored,flagged=trueFlags+falseFlags;
 const reviewMinutes=flagged*p.review*minutes,recoveryMinutes=restored*p.recovery*minutes,rawReleased=removed*minutes,netReleased=rawReleased-reviewMinutes-recoveryMinutes;
 const redeployed=Math.min(demand,Math.max(0,netReleased)),observedOmissions=omitted*observed,unseenIndicated=H*(1-observed),missingUpper=H===0?0:Math.min(H,observedOmissions+unseenIndicated)/H;
 return {L,H,trueFlags,falseFlags,removed,wrong,restored,omitted,late,flagged,reviewMinutes,recoveryMinutes,rawReleased,netReleased,redeployed,observedOmissions,missingUpper,omissionRate:H===0?0:omitted/H};
}
export const policies=[
  {
    "id": "unchanged",
    "intensity": 0,
    "review": 0,
    "recovery": 0
  },
  {
    "id": "narrow-review",
    "intensity": 0.25,
    "review": 0.6,
    "recovery": 0.6
  },
  {
    "id": "broad-review",
    "intensity": 0.7,
    "review": 0.7,
    "recovery": 0.7
  },
  {
    "id": "high-coverage",
    "intensity": 1,
    "review": 0.8,
    "recovery": 0.8
  }
];
export const levels={
  "low": [
    0.05,
    0.15,
    0.3,
    0.5
  ],
  "sensitivity": [
    0.35,
    0.55,
    0.75,
    0.9
  ],
  "specificity": [
    0.8,
    0.9,
    0.97,
    0.995
  ],
  "override": [
    0.2,
    0.5,
    0.8,
    0.95
  ],
  "rescue": [
    0.1,
    0.4,
    0.7,
    0.95
  ],
  "observed": [
    0.7,
    0.85,
    0.95,
    0.99
  ],
  "demand": [
    0,
    100,
    500,
    2000
  ],
  "minutes": [
    5,
    10,
    20,
    40
  ]
};
export function* grid(levels){const keys=Object.keys(levels);function* rec(i,x){if(i===keys.length){yield x;return;}const k=keys[i];for(const v of levels[k])yield* rec(i+1,{...x,[k]:v});}yield* rec(0,{});}
export function summarize(levels,policies){
 let contexts=0,comparisons=0,checks=0;const stats=Object.fromEntries(policies.map(p=>[p.id,{rows:0,positiveNet:0,redeployment:0,omissionLe1pct:0,upperLe1pct:0,positiveAndUpper:0,minNet:null,maxNet:null,maxOmission:0}]));
 const assert=b=>{checks++;if(!b)throw Error("invariant failed");}; const eps=1e-8;
 for(const x of grid(levels)){contexts++;for(const p of policies){comparisons++;const a=evaluate({n:1000,...x},p),s=stats[p.id];s.rows++;
 assert(Object.values(a).every(Number.isFinite));
 assert(a.removed>=-eps&&a.removed<=a.L+eps);
 assert(a.wrong>=-eps&&a.wrong<=a.H+eps);
 assert(Math.abs(a.wrong-a.restored-a.omitted)<eps);
 assert(a.redeployed>=-eps&&a.redeployed<=x.demand+eps&&a.redeployed<=Math.max(0,a.netReleased)+eps);
 assert(a.missingUpper+eps>=a.omissionRate&&a.missingUpper<=1+eps);
 assert(Math.abs(a.netReleased-a.rawReleased+a.reviewMinutes+a.recoveryMinutes)<eps);
 if(a.netReleased>eps)s.positiveNet++;if(a.redeployed>eps)s.redeployment++;
 if(a.omissionRate<=.01+eps)s.omissionLe1pct++;if(a.missingUpper<=.01+eps)s.upperLe1pct++;
 if(a.netReleased>eps&&a.missingUpper<=.01+eps)s.positiveAndUpper++;
 s.minNet=s.minNet===null?a.netReleased:Math.min(s.minNet,a.netReleased);s.maxNet=s.maxNet===null?a.netReleased:Math.max(s.maxNet,a.netReleased);s.maxOmission=Math.max(s.maxOmission,a.omissionRate);
 }}return {contexts,comparisons,checks,stats};
}
