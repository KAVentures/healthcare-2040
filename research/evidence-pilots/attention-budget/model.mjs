// Synthetic fractional expected-work allocation. Not a clinical policy or fitted model.
export function evaluate(x,p){
 const {n,prevalence,sensitivity,specificity,repeat,capacity,urgentShare,background,reserve}=x;
 if(!Number.isFinite(n)||n<=0||!Number.isFinite(capacity)||capacity<0||!Number.isFinite(background)||background<0)throw Error("scale");
 for(const v of [prevalence,sensitivity,specificity,repeat,urgentShare,reserve,p.suppressFalse,p.suppressTrue,p.dedup])if(!Number.isFinite(v)||v<0||v>1)throw Error("proportion");
 const actionable=n*prevalence,urgent=actionable*urgentShare,routine=actionable-urgent,non=n-actionable;
 const detectedUrgent=urgent*sensitivity,detectedRoutine=routine*sensitivity;
 const urgentAdmitted=detectedUrgent, routineAdmitted=detectedRoutine*(1-p.suppressTrue),falseAdmitted=non*(1-specificity)*(1-p.suppressFalse);
 const distinct=urgentAdmitted+routineAdmitted+falseAdmitted;
 const duplicate=distinct*repeat*(1-p.dedup);
 const protectedBackground=Math.min(background,capacity*reserve);
 const available=capacity-protectedBackground;
 const urgentDone=Math.min(urgentAdmitted,available);
 const remaining=available-urgentDone;
 const routinePool=routineAdmitted+falseAdmitted+duplicate;
 const fraction=routinePool===0?0:Math.min(1,remaining/routinePool);
 const routineDone=routineAdmitted*fraction,falseDone=falseAdmitted*fraction,duplicateDone=duplicate*fraction;
 const alertWork=urgentDone+routineDone+falseDone+duplicateDone;
 const backgroundDone=Math.min(background,capacity-alertWork);
 const urgentMiss=urgent-urgentDone,routineMiss=routine-routineDone,backgroundMiss=background-backgroundDone;
 const totalMiss=urgentMiss+routineMiss+backgroundMiss;
 return {actionable,urgent,routine,distinct,duplicate,urgentDone,routineDone,falseDone,duplicateDone,alertWork,backgroundDone,urgentMiss,routineMiss,backgroundMiss,totalMiss,unused:capacity-alertWork-backgroundDone};
}
export const policies=[
  {
    "id": "unreformed",
    "suppressFalse": 0,
    "suppressTrue": 0,
    "dedup": 0
  },
  {
    "id": "rule-reform",
    "suppressFalse": 0.35,
    "suppressTrue": 0.01,
    "dedup": 0.6
  },
  {
    "id": "context-reform",
    "suppressFalse": 0.7,
    "suppressTrue": 0.04,
    "dedup": 0.85
  },
  {
    "id": "aggressive",
    "suppressFalse": 0.9,
    "suppressTrue": 0.15,
    "dedup": 0.95
  }
];
export const levels={
  "prevalence": [
    0.02,
    0.08,
    0.15,
    0.3,
    0.5
  ],
  "sensitivity": [
    0.5,
    0.65,
    0.8,
    0.9,
    0.98
  ],
  "specificity": [
    0.5,
    0.7,
    0.85,
    0.95,
    0.99
  ],
  "repeat": [
    0,
    0.1,
    0.3,
    0.6,
    1
  ],
  "capacity": [
    40,
    100,
    200,
    400,
    800
  ],
  "urgentShare": [
    0.05,
    0.15,
    0.3,
    0.5,
    0.75
  ],
  "background": [
    0,
    50,
    150,
    300,
    600
  ],
  "reserve": [
    0,
    0.1,
    0.3,
    0.5
  ]
};
export function* grid(levels){const keys=Object.keys(levels);function* rec(i,x){if(i===keys.length){yield x;return;}const k=keys[i];for(const v of levels[k])yield* rec(i+1,{...x,[k]:v});}yield* rec(0,{});}
export function summarize(levels,policies){
 let contexts=0,evaluations=0,checks=0;const eps=1e-7;
 const stats=Object.fromEntries(policies.map(p=>[p.id,{rows:0,betterTotal:0,worseTotal:0,paretoBetter:0,urgentWorse:0,routineWorse:0,backgroundWorse:0,maxUrgentMiss:0,maxRoutineMiss:0,maxBackgroundMiss:0}]));
 const assert=b=>{checks++;if(!b)throw Error("invariant");};
 for(const c of grid(levels)){contexts++;const x={n:1000,...c};let baseline;
 for(const p of policies){evaluations++;const a=evaluate(x,p);if(!baseline)baseline=a;const s=stats[p.id];s.rows++;
 assert(Object.values(a).every(v=>Number.isFinite(v)&&v>=-eps));
 assert(Math.abs(a.urgentDone+a.urgentMiss-a.urgent)<eps);
 assert(Math.abs(a.routineDone+a.routineMiss-a.routine)<eps);
 assert(Math.abs(a.backgroundDone+a.backgroundMiss-x.background)<eps);
 assert(a.alertWork+a.backgroundDone<=x.capacity+eps);
 assert(Math.abs(a.unused+a.alertWork+a.backgroundDone-x.capacity)<eps);
 assert(a.urgentDone<=a.urgent*x.sensitivity+eps);
 assert(a.routineDone<=a.routine*x.sensitivity*(1-p.suppressTrue)+eps);
 assert(Math.abs(a.totalMiss-a.urgentMiss-a.routineMiss-a.backgroundMiss)<eps);
 const du=a.urgentMiss-baseline.urgentMiss,dr=a.routineMiss-baseline.routineMiss,db=a.backgroundMiss-baseline.backgroundMiss,dt=a.totalMiss-baseline.totalMiss;
 if(dt< -eps)s.betterTotal++;if(dt>eps)s.worseTotal++;
 if(du<=eps&&dr<=eps&&db<=eps&&(du< -eps||dr< -eps||db< -eps))s.paretoBetter++;
 if(du>eps)s.urgentWorse++;if(dr>eps)s.routineWorse++;if(db>eps)s.backgroundWorse++;
 s.maxUrgentMiss=Math.max(s.maxUrgentMiss,a.urgentMiss);s.maxRoutineMiss=Math.max(s.maxRoutineMiss,a.routineMiss);s.maxBackgroundMiss=Math.max(s.maxBackgroundMiss,a.backgroundMiss);
 }}return {contexts,evaluations,checks,stats};
}
