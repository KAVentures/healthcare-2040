// Synthetic policy exposure model. Not clinical risk estimates or release authorization.
export function check(v){if(!Number.isFinite(v)||v<0||v>1)throw Error("probability")}
export function evaluateValidated(x,p){for(const k of ["weight","baseError","drift","extra","repair","regression","screen","delay","detect","restore"])check(x[k]);for(const k of ["margin","screenFactor","falseHalt","monitorFactor","falseAlarm","initial"])check(p[k]);return evaluate(x,p);}
export function evaluate(x,p){
 const {weight,baseError,drift,extra,repair,regression,screen,delay,detect,restore}=x;
 const oldA=Math.min(1,baseError+drift),oldB=Math.min(1,baseError+drift+extra);
 const newA=Math.min(1,baseError+drift*(1-repair)),newB=Math.min(1,baseError+(drift+extra)*(1-repair)+regression);
 const da=newA-oldA,db=newB-oldB,overall=(1-weight)*da+weight*db;
 const harmful=p.group?Math.max(da,db)>p.margin:overall>p.margin;
 const pre=harmful?screen*p.screenFactor:p.falseHalt;
 const pass=p.active?1-pre:0;
 const alarm=harmful?detect*p.monitorFactor:p.falseAlarm;
 const exposure=pass*(p.initial*delay+(1-delay)*(1-alarm*restore));
 const a=oldA+exposure*da,b=oldB+exposure*db,loss=(1-weight)*a+weight*b;
 return {oldA,oldB,newA,newB,da,db,overall,harmful,pass,alarm,exposure,a,b,loss,oldLoss:(1-weight)*oldA+weight*oldB,benefit:Math.max(0,-overall)*exposure,foregone:Math.max(0,-overall)*(1-exposure),excessGroup:Math.max(0,db)*exposure};
}
export const policies=[
  {
    "id": "retain",
    "active": false,
    "group": false,
    "margin": 0,
    "screenFactor": 0,
    "falseHalt": 0,
    "monitorFactor": 0,
    "falseAlarm": 0,
    "initial": 0
  },
  {
    "id": "immediate",
    "active": true,
    "group": false,
    "margin": 0,
    "screenFactor": 0,
    "falseHalt": 0,
    "monitorFactor": 0,
    "falseAlarm": 0,
    "initial": 1
  },
  {
    "id": "aggregate-gate",
    "active": true,
    "group": false,
    "margin": 0.01,
    "screenFactor": 0.8,
    "falseHalt": 0.02,
    "monitorFactor": 0.8,
    "falseAlarm": 0.02,
    "initial": 0.25
  },
  {
    "id": "subgroup-gate",
    "active": true,
    "group": true,
    "margin": 0.01,
    "screenFactor": 1,
    "falseHalt": 0.04,
    "monitorFactor": 1,
    "falseAlarm": 0.04,
    "initial": 0.1
  }
];
export const levels={
  "weight": [
    0.02,
    0.05,
    0.1,
    0.25,
    0.5
  ],
  "baseError": [
    0.01,
    0.03,
    0.06,
    0.12,
    0.25
  ],
  "drift": [
    0,
    0.01,
    0.04,
    0.1,
    0.2
  ],
  "extra": [
    0,
    0.02,
    0.08,
    0.2,
    0.4
  ],
  "repair": [
    0,
    0.25,
    0.5,
    0.75,
    1
  ],
  "regression": [
    0,
    0.02,
    0.08,
    0.2,
    0.4
  ],
  "screen": [
    0,
    0.25,
    0.5,
    0.75,
    1
  ],
  "delay": [
    0,
    0.25,
    0.5,
    1
  ],
  "detect": [
    0,
    0.25,
    0.75,
    1
  ],
  "restore": [
    0,
    0.25,
    0.75,
    1
  ]
};
export function* grid(l){const k=Object.keys(l),x={};function* rec(i){if(i===k.length){yield x;return;}for(const v of l[k[i]]){x[k[i]]=v;yield* rec(i+1);}}yield* rec(0);}
export function summarize(levels,policies){
 let contexts=0,evaluations=0,checks=0;const eps=1e-8;
 const stats=Object.fromEntries(policies.map(p=>[p.id,{rows:0,lowerLoss:0,higherLoss:0,tied:0,groupWorse:0,overallBetterGroupWorse:0,meanLoss:0,meanExposure:0,meanForegone:0,meanGroupExcess:0}]));
 for(const x of grid(levels)){contexts++;for(const p of policies){evaluations++;const v=evaluate(x,p),s=stats[p.id];s.rows++;
  if(!(v.exposure>=-eps&&v.exposure<=1+eps&&v.pass>=-eps&&v.pass<=1+eps&&v.alarm>=-eps&&v.alarm<=1+eps))throw Error("exposure");checks++;
  if(!(v.a>=-eps&&v.a<=1+eps&&v.b>=-eps&&v.b<=1+eps&&v.loss>=-eps&&v.loss<=1+eps))throw Error("loss");checks++;
  if(Math.abs(v.loss-v.oldLoss-v.exposure*v.overall)>eps)throw Error("mixture");checks++;
  if(Math.abs(v.b-v.oldB-v.exposure*v.db)>eps)throw Error("group");checks++;
  if(Math.abs(v.benefit+v.foregone-Math.max(0,-v.overall))>eps)throw Error("opportunity");checks++;
  if(!p.active&&Math.abs(v.loss-v.oldLoss)>eps)throw Error("retention");checks++;
  if(v.loss<v.oldLoss-eps)s.lowerLoss++;else if(v.loss>v.oldLoss+eps)s.higherLoss++;else s.tied++;
  if(v.b>v.oldB+eps)s.groupWorse++;
  if(v.loss<v.oldLoss-eps&&v.b>v.oldB+eps)s.overallBetterGroupWorse++;
  s.meanLoss+=v.loss;s.meanExposure+=v.exposure;s.meanForegone+=v.foregone;s.meanGroupExcess+=v.excessGroup;
 }}
 for(const s of Object.values(stats))for(const k of ["meanLoss","meanExposure","meanForegone","meanGroupExcess"])s[k]/=s.rows;
 return {contexts,evaluations,checks,stats};
}
