// Fictional one-period access/capacity model, not clinical guidance.
export function check(v){if(!Number.isFinite(v)||v<0||v>1)throw Error("probability")}
export function evaluate(x,p){
 const {urgentShare,coverage,sensitivity,falsePositive,acceptance,capacity,fallback,ordinary,reserve}=x;
 const urgent=1000*urgentShare,routine=1000-urgent;
 const directUrgent=urgent*coverage*Math.min(1,sensitivity*p.sensitivity);
 const directRoutine=routine*coverage*Math.min(1,falsePositive*p.falsePositive);
 const rescued=(urgent-directUrgent)*fallback*p.fallback;
 const requestedUrgent=(directUrgent+rescued)*acceptance;
 const requestedRoutine=directRoutine*acceptance;
 const protectedOrdinary=Math.min(ordinary,capacity*reserve);
 const remaining=capacity-protectedOrdinary;
 const completedUrgent=Math.min(requestedUrgent,remaining);
 const completedRoutine=Math.min(requestedRoutine,remaining-completedUrgent);
 const completedOrdinary=Math.min(ordinary,capacity-completedUrgent-completedRoutine);
 const missedUrgent=urgent-completedUrgent;
 const backlog=requestedUrgent+requestedRoutine-completedUrgent-completedRoutine;
 return {urgent,routine,directUrgent,directRoutine,rescued,requestedUrgent,requestedRoutine,completedUrgent,completedRoutine,completedOrdinary,missedUrgent,ordinaryMiss:ordinary-completedOrdinary,backlog,unused:capacity-completedUrgent-completedRoutine-completedOrdinary};
}
export function evaluateValidated(x,p){for(const k of ["urgentShare","coverage","sensitivity","falsePositive","acceptance","fallback","reserve"])check(x[k]);for(const k of ["capacity","ordinary"])if(!Number.isFinite(x[k])||x[k]<0)throw Error("capacity");for(const k of ["sensitivity","falsePositive"])if(!Number.isFinite(p[k])||p[k]<0)throw Error("multiplier");check(p.fallback);return evaluate(x,p);}
export const policies=[
  {
    "id": "current",
    "sensitivity": 0.8,
    "falsePositive": 0.7,
    "fallback": 0.5
  },
  {
    "id": "structured",
    "sensitivity": 0.95,
    "falsePositive": 0.8,
    "fallback": 0.8
  },
  {
    "id": "broad",
    "sensitivity": 1.15,
    "falsePositive": 1.5,
    "fallback": 0.8
  },
  {
    "id": "targeted",
    "sensitivity": 1.05,
    "falsePositive": 0.6,
    "fallback": 1
  }
];
export const levels={
  "urgentShare": [
    0.02,
    0.08,
    0.15,
    0.3,
    0.5
  ],
  "coverage": [
    0.3,
    0.5,
    0.7,
    0.85,
    1
  ],
  "sensitivity": [
    0.35,
    0.55,
    0.7,
    0.85,
    1
  ],
  "falsePositive": [
    0.01,
    0.05,
    0.15,
    0.3,
    0.5
  ],
  "acceptance": [
    0.4,
    0.6,
    0.75,
    0.9,
    1
  ],
  "capacity": [
    40,
    100,
    200,
    400,
    800
  ],
  "fallback": [
    0,
    0.15,
    0.35,
    0.6,
    1
  ],
  "ordinary": [
    0,
    80,
    200,
    500
  ],
  "reserve": [
    0,
    0.3
  ]
};
export function* grid(l){const k=Object.keys(l),x={};function* rec(i){if(i===k.length){yield x;return;}for(const v of l[k[i]]){x[k[i]]=v;yield* rec(i+1);}}yield* rec(0);}
export function summarize(levels,policies){
 let contexts=0,evaluations=0,checks=0;const eps=1e-7;
 const stats=Object.fromEntries(policies.map(p=>[p.id,{rows:0,moreUrgent:0,fewerUrgent:0,moreOrdinaryMiss:0,moreRoutineUse:0,dominates:0,meanUrgentMiss:0,meanOrdinaryMiss:0,meanRoutineUse:0,meanBacklog:0}]));
 const assert=b=>{checks++;if(!b)throw Error("invariant");};
 for(const x of grid(levels)){contexts++;let baseline;
 for(const p of policies){evaluations++;const v=evaluate(x,p);if(!baseline)baseline=v;const s=stats[p.id];s.rows++;
 assert(Object.values(v).every(n=>Number.isFinite(n)&&n>=-eps));
 assert(Math.abs(v.urgent+v.routine-1000)<eps);
 assert(v.directUrgent+v.rescued<=v.urgent+eps&&v.directRoutine<=v.routine+eps);
 assert(Math.abs(v.completedUrgent+v.missedUrgent-v.urgent)<eps);
 assert(Math.abs(v.completedOrdinary+v.ordinaryMiss-x.ordinary)<eps);
 assert(Math.abs(v.completedUrgent+v.completedRoutine+v.completedOrdinary+v.unused-x.capacity)<eps);
 assert(v.completedUrgent<=v.requestedUrgent+eps&&v.completedRoutine<=v.requestedRoutine+eps);
 assert(v.completedOrdinary+eps>=Math.min(x.ordinary,x.capacity*x.reserve));
 const du=v.completedUrgent-baseline.completedUrgent,dm=v.ordinaryMiss-baseline.ordinaryMiss,dr=v.completedRoutine-baseline.completedRoutine;
 if(du>eps)s.moreUrgent++;else if(du< -eps)s.fewerUrgent++;
 if(dm>eps)s.moreOrdinaryMiss++;if(dr>eps)s.moreRoutineUse++;
 if(du>=-eps&&dm<=eps&&dr<=eps&&(du>eps||dm< -eps||dr< -eps))s.dominates++;
 s.meanUrgentMiss+=v.missedUrgent;s.meanOrdinaryMiss+=v.ordinaryMiss;s.meanRoutineUse+=v.completedRoutine;s.meanBacklog+=v.backlog;
 }}
 for(const s of Object.values(stats))for(const k of ["meanUrgentMiss","meanOrdinaryMiss","meanRoutineUse","meanBacklog"])s[k]/=s.rows;
 return {contexts,evaluations,checks,stats};
}
