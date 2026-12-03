// Synthetic conditional expected continuity model; not a patient risk estimator.
export function evaluate(x,p){
 const {error,drift,sourceAccess,refresh,acceptance,capacity,common,hops,budget}=x;
 if(!Number.isInteger(hops)||hops<1||!Number.isFinite(budget)||budget<0)throw Error("invalid scale");
 for(const v of [error,drift,sourceAccess,refresh,acceptance,capacity,common,p.refreshMultiplier,p.errorMultiplier,p.acceptanceMultiplier,p.fallback])if(!Number.isFinite(v)||v<0||v>1)throw Error("invalid probability");
 const e=error*p.errorMultiplier;
 const q=refresh*p.refreshMultiplier;
 const workload=hops*p.reviewCost;
 const available=budget===0?0:Math.min(1,budget/(workload+p.actionCost));
 const perAcceptance=acceptance*p.acceptanceMultiplier+(1-acceptance*p.acceptanceMultiplier)*p.fallback;
 let good=1,bad=1,ownership=1;
 const normalRefresh=q*sourceAccess;
 for(let h=0;h<hops;h++){
  good=(normalRefresh+(1-normalRefresh)*good*(1-drift))*(1-e);
  bad=bad*(1-drift)*(1-e);
  ownership*=perAcceptance;
 }
 const current=(1-common)*good+common*bad;
 const action=capacity*available;
 const joint=current*ownership*action;
 const stale=1-current,unaccepted=current*(1-ownership),unexecuted=current*ownership*(1-action);
 return {good,bad,current,ownership,action,joint,stale,unaccepted,unexecuted,workload,available};
}
export const policies=[
  {
    "id": "usual",
    "refreshMultiplier": 0.15,
    "errorMultiplier": 1,
    "acceptanceMultiplier": 0.9,
    "fallback": 0,
    "reviewCost": 0.2,
    "actionCost": 1
  },
  {
    "id": "structured",
    "refreshMultiplier": 0.55,
    "errorMultiplier": 0.75,
    "acceptanceMultiplier": 1,
    "fallback": 0.25,
    "reviewCost": 0.5,
    "actionCost": 1
  },
  {
    "id": "source-linked",
    "refreshMultiplier": 1,
    "errorMultiplier": 0.5,
    "acceptanceMultiplier": 1,
    "fallback": 0.45,
    "reviewCost": 0.9,
    "actionCost": 1
  },
  {
    "id": "fast-draft",
    "refreshMultiplier": 0.65,
    "errorMultiplier": 0.85,
    "acceptanceMultiplier": 0.95,
    "fallback": 0.05,
    "reviewCost": 0.12,
    "actionCost": 1
  }
];
export const levels={
  "error": [
    0,
    0.01,
    0.04,
    0.12,
    0.25
  ],
  "drift": [
    0,
    0.01,
    0.05,
    0.15,
    0.3
  ],
  "sourceAccess": [
    0.25,
    0.5,
    0.75,
    0.9,
    1
  ],
  "refresh": [
    0,
    0.25,
    0.5,
    0.75,
    1
  ],
  "acceptance": [
    0.5,
    0.7,
    0.85,
    0.95,
    1
  ],
  "capacity": [
    0.3,
    0.5,
    0.7,
    0.9,
    1
  ],
  "common": [
    0,
    0.05,
    0.15,
    0.3,
    0.6
  ],
  "hops": [
    1,
    2,
    4,
    8
  ],
  "budget": [
    0.5,
    1.5,
    4,
    12
  ]
};
export function* grid(levels){const keys=Object.keys(levels);function* rec(i,x){if(i===keys.length){yield x;return;}const k=keys[i];for(const v of levels[k])yield* rec(i+1,{...x,[k]:v});}yield* rec(0,{});}
export function summarize(levels,policies){
 const eps=1e-8;let contexts=0,evaluations=0,checks=0;
 const stats=Object.fromEntries(policies.map(p=>[p.id,{rows:0,better:0,worse:0,tied:0,betterThanStructured:0,worseThanStructured:0,tiedToStructured:0,meanJoint:0,meanStale:0,meanUnaccepted:0,meanUnexecuted:0,maxJoint:0,minJoint:1}]));
 const assert=b=>{checks++;if(!b)throw Error("invariant");};
 for(const x of grid(levels)){
  contexts++;
  const values=policies.map(p=>evaluate(x,p)),baseline=values[0].joint,structured=values[1].joint;
  for(let i=0;i<values.length;i++){
   evaluations++;const a=values[i],s=stats[policies[i].id];s.rows++;
   assert(a.current>=-eps&&a.current<=1+eps&&a.joint>=-eps&&a.joint<=1+eps);
   assert(a.good>=a.bad-eps&&a.bad>=-eps&&a.good<=1+eps);
   assert(Math.abs(a.current-((1-x.common)*a.good+x.common*a.bad))<eps);
   assert(Math.abs(a.stale+a.unaccepted+a.unexecuted+a.joint-1)<eps);
   assert(a.joint<=a.current+eps&&a.joint<=a.ownership+eps&&a.joint<=a.action+eps);
   assert(a.ownership>=-eps&&a.ownership<=1+eps&&a.action>=-eps&&a.action<=1+eps);
   assert(a.workload>=0&&a.available>=-eps&&a.available<=1+eps);
   if(a.joint>baseline+eps)s.better++;else if(a.joint<baseline-eps)s.worse++;else s.tied++;
   if(a.joint>structured+eps)s.betterThanStructured++;else if(a.joint<structured-eps)s.worseThanStructured++;else s.tiedToStructured++;
   s.meanJoint+=a.joint;s.meanStale+=a.stale;s.meanUnaccepted+=a.unaccepted;s.meanUnexecuted+=a.unexecuted;
   s.maxJoint=Math.max(s.maxJoint,a.joint);s.minJoint=Math.min(s.minJoint,a.joint);
  }
 }
 for(const s of Object.values(stats))for(const k of ["meanJoint","meanStale","meanUnaccepted","meanUnexecuted"])s[k]/=s.rows;
 return {contexts,evaluations,checks,stats};
}
