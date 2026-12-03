// Fictional workforce exercise: dimensionless skill units and work slots.
// No empirical learning curve, staffing prescription, credential or patient outcome.
import {requireThat,nat,unique,sum} from "./model.mjs";
const policies=["ordinary","routine-assistance","protected-practice","faculty-investment"];
const exact=(x,keys)=>requireThat(x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===keys.slice().sort().join("|"),"unexpected fields");
export function baseContext(){
 return {synthetic:true,id:"fictional-base",periods:16,workers:8,experienced:4,initialNew:3,initialPrior:7,maxSkill:12,
  initialQueue:0,arrivals:13,ordinaryDemand:3,workSlotsPerWorker:2,facultySlots:2,facultyIncrement:2,
  practiceTarget:2,practiceGain:2,ordinaryGain:1,assistedGain:0,decay:1,decayAfter:2,
  independentThreshold:5,assistantExtraSlots:1,outageStart:9,outageLength:3,lateHorizon:3};
}
export function validateContext(x){
 exact(x,Object.keys(baseContext()));
 requireThat(x.synthetic===true&&typeof x.id==="string"&&x.id.length>0&&x.id.length<=120,"fictional context");
 for(const [k,v] of Object.entries(x))if(!["synthetic","id"].includes(k))requireThat(nat(v)&&v<=100,"invalid "+k);
 requireThat(x.periods>=2&&x.periods<=36&&x.workers>=1&&x.workers<=20&&x.experienced<=x.workers&&x.initialQueue<=40&&x.arrivals<=40,"scope");
 requireThat(x.initialNew<=x.maxSkill&&x.initialPrior<=x.maxSkill&&x.independentThreshold<=x.maxSkill&&x.maxSkill>0,"skill units");
 requireThat(x.workSlotsPerWorker>=1&&x.workSlotsPerWorker<=6&&x.outageStart<x.periods&&x.lateHorizon>=1&&x.decayAfter>=1,"horizon/slots");
 return x;
}
function startWorkers(c){
 return Array.from({length:c.workers},(_,i)=>({id:i,experience:i<c.experienced?"prior":"new",skill:i<c.experienced?c.initialPrior:c.initialNew,unexercised:0,practice:0,assistedWork:0,ordinaryWork:0}));
}
function allocatePractice(workers,available,faculty,target,offset){
 // Round-robin allocation, not clinical prioritization. Practice consumes
 // one work slot and one distinct faculty slot. Each worker at most once.
 const allocated=[];
 for(let i=0;i<workers.length&&allocated.length<target&&allocated.length<faculty;i++){
  const w=workers[(offset+i)%workers.length];
  if(available[w.id]>0){available[w.id]--;allocated.push(w.id)}
 }
 return allocated;
}
function take(queue,t,worker,kind,available){
 if(!queue.length||available[worker.id]===0)return null;
 const x=queue.shift();
 available[worker.id]--;
 return {...x,completed:t,worker:worker.id,kind};
}
export function simulate(c,policy){
 validateContext(c);requireThat(policies.includes(policy),"unknown policy");
 const workers=startWorkers(c),queue=[],completed=[],periods=[];
 let nextId=0;
 const newCase=t=>({id:nextId++,arrived:t});
 for(let i=0;i<c.initialQueue;i++)queue.push(newCase(0));
 for(let t=0;t<c.periods;t++){
  for(let i=0;i<c.arrivals;i++)queue.push(newCase(t));
  const outage=t>=c.outageStart&&t<c.outageStart+c.outageLength;
  const assisted=policy!=="ordinary"&&policy!=="faculty-investment"&&!outage;
  const baseSlots=c.workers*c.workSlotsPerWorker;
  const available=workers.map(()=>c.workSlotsPerWorker);
  const ordinaryByWorker=workers.map(()=>0),independent=workers.map(()=>0),assistedWork=workers.map(()=>0);
  let protectedDemandDone=0;
  // Protect other declared ordinary work first. This resource is not
  // credited as independently assessed skill practice in this toy.
  for(let i=0;i<c.ordinaryDemand;i++){
   const j=workers.findIndex(w=>available[w.id]>0);
   if(j===-1)break;
   available[j]--;ordinaryByWorker[j]++;protectedDemandDone++;
  }
  const facultyBudget=c.facultySlots+(policy==="faculty-investment"?c.facultyIncrement:0);
  const practiceTarget=policy==="protected-practice"||policy==="faculty-investment"?c.practiceTarget:0;
  const practicing=allocatePractice(workers,available,facultyBudget,practiceTarget,t%workers.length);
  const practiceSet=new Set(practicing);
  const qualifiedAtStart=workers.filter(w=>w.skill>=c.independentThreshold).map(w=>w.id);
  const qualified=new Set(qualifiedAtStart);
  let ordinaryCompleted=0,assistedCompleted=0,extraCreated=0,extraUsed=0;
  // Only a declared qualified worker uses ordinary service slots. A
  // fictional assistant can add throughput slots while it is available.
  // This assumption is not evidence that real unqualified clinicians can
  // provide care, and all modeled completion is purely abstract.
  for(const w of workers){
   if(assisted){
    const spare=available[w.id];
    while(available[w.id]>0&&queue.length){
     const x=take(queue,t,w,"assisted",available);
     completed.push(x);assistedWork[w.id]++;assistedCompleted++;
    }
    // Extra slots require at least one base slot actually used in that
    // period. No extra slot is credited solely for scheduled capacity.
    if(spare>available[w.id]){
     extraCreated+=c.assistantExtraSlots;
     const n=Math.min(c.assistantExtraSlots,queue.length);
     for(let i=0;i<n;i++){
      const x=queue.shift();completed.push({...x,completed:t,worker:w.id,kind:"assisted-extra"});
      assistedWork[w.id]++;assistedCompleted++;extraUsed++;
     }
    }
   }else if(qualified.has(w.id)){
    while(available[w.id]>0&&queue.length){
     completed.push(take(queue,t,w,"ordinary",available));independent[w.id]++;ordinaryCompleted++;
    }
   }
  }
  const idle=sum(available);
  requireThat(baseSlots===protectedDemandDone+practicing.length+ordinaryCompleted+assistedCompleted-extraUsed+idle,"work slot conservation");
  requireThat(extraUsed<=extraCreated,"extra slot conservation");
  const transitions=[];
  for(const w of workers){
   const before=w.skill,priorUnexercised=w.unexercised;
   const practiced=practiceSet.has(w.id),independentWork=independent[w.id]>0,usedAssist=assistedWork[w.id]>0;
   let change=0;
   // At most one contribution of each kind per period. Separate declared
   // gain from non-exercise; clipping conserves the declared state space.
   if(practiced)change+=c.practiceGain;
   if(independentWork)change+=c.ordinaryGain;
   if(usedAssist)change+=c.assistedGain;
   w.unexercised=practiced||independentWork?0:w.unexercised+1;
   if(w.unexercised>=c.decayAfter)change-=c.decay;
   w.skill=Math.min(c.maxSkill,Math.max(0,w.skill+change));
   w.practice+=Number(practiced);w.ordinaryWork+=independent[w.id];w.assistedWork+=assistedWork[w.id];
   transitions.push({id:w.id,before,after:w.skill,priorUnexercised,unexercised:w.unexercised,practiced,independentWork:independent[w.id],assistedWork:assistedWork[w.id],protectedDemand:ordinaryByWorker[w.id],idle:available[w.id]});
  }
  requireThat(nextId===queue.length+completed.length,"case conservation");
  periods.push({period:t,outage,assisted,arrivedTotal:nextId,baseSlots,protectedDemandDone,protectedDemandUnmet:c.ordinaryDemand-protectedDemandDone,
   facultyBudget,practice:practicing.length,ordinaryCompleted,assistedCompleted,extraCreated,extraUsed,idle,queue:queue.length,qualifiedAtStart:qualifiedAtStart.length,
   qualifiedAfter:workers.filter(w=>w.skill>=c.independentThreshold).length,transitions});
 }
 return {synthetic:true,policy,context:c,workers,completed,pending:queue,periods,clinicalAuthorization:false};
}
export function report(run,cutoff){
 requireThat(run.synthetic===true&&nat(cutoff)&&cutoff<run.context.periods,"invalid cutoff");
 const c=run.context,ps=run.periods.filter(x=>x.period<=cutoff),last=ps.at(-1),due=run.completed.filter(x=>x.arrived+c.lateHorizon<=cutoff);
 // The denominator is all arrived cases mature at the cutoff, including
 // those still pending or completed only after the cutoff.
 const eligible=c.initialQueue+(cutoff+1)*c.arrivals;
 const mature=cutoff>=c.lateHorizon?c.initialQueue+(cutoff-c.lateHorizon+1)*c.arrivals:0;
 const timely=due.filter(x=>x.completed<=cutoff&&x.completed<=x.arrived+c.lateHorizon).length;
 const completed=run.completed.filter(x=>x.completed<=cutoff).length;
 const outagePeriods=ps.filter(x=>x.outage);
 return {policy:run.policy,context:c.id,cutoff,eligible,mature,pendingOutcome:eligible-mature,completed,timely,
  timelyFraction:mature?timely/mature:null,queue:eligible-completed,queueArea:sum(ps.map(x=>x.queue)),
  protectedDemandUnmet:sum(ps.map(x=>x.protectedDemandUnmet)),practiceSlots:sum(ps.map(x=>x.practice)),
  facultySlotsAvailable:sum(ps.map(x=>x.facultyBudget)),baseSlots:sum(ps.map(x=>x.baseSlots)),assistantExtraUsed:sum(ps.map(x=>x.extraUsed)),
  qualifiedAtEnd:last.qualifiedAfter,meanSkill:last.transitions.reduce((n,x)=>n+x.after,0)/c.workers,
  outageCompletion:sum(outagePeriods.map(x=>x.ordinaryCompleted+x.assistedCompleted)),outagePeriods:outagePeriods.length,
  actualCompetence:null,actualPatientOutcome:null,clinicalAuthorization:false};
}
export function contextGrid(){
 const out=[];
 for(const arrivals of [10,16])
 for(const initialNew of [3,5])
 for(const facultySlots of [1,3])
 for(const decay of [0,1])
 for(const assistedGain of [0,1])
 for(const practiceGain of [1,2])
 for(const outageLength of [1,4])
 for(const ordinaryDemand of [2,6]){
  const c={...baseContext(),arrivals,initialNew,facultySlots,decay,assistedGain,practiceGain,outageLength,ordinaryDemand};
  c.id=[arrivals,initialNew,facultySlots,decay,assistedGain,practiceGain,outageLength,ordinaryDemand].join("-");
  out.push(c);
 }
 return out;
}
export function compareGrid(){
 const rows=[];
 for(const c of contextGrid()){
  const outcomes=Object.fromEntries(policies.map(p=>[p,report(simulate(c,p),c.periods-1)]));
  const a=outcomes["routine-assistance"],b=outcomes["protected-practice"],f=outcomes["faculty-investment"];
  rows.push({context:c.id,parameters:{arrivals:c.arrivals,initialNew:c.initialNew,facultySlots:c.facultySlots,decay:c.decay,assistedGain:c.assistedGain,practiceGain:c.practiceGain,outageLength:c.outageLength,ordinaryDemand:c.ordinaryDemand},
   outcomes:Object.fromEntries(policies.map(p=>{const x=outcomes[p];return [p,{timely:x.timely,qualifiedAtEnd:x.qualifiedAtEnd,outageCompletion:x.outageCompletion,practiceSlots:x.practiceSlots,queueArea:x.queueArea,protectedDemandUnmet:x.protectedDemandUnmet}]})),
   protectedMinusRoutine:{timely:b.timely-a.timely,qualified:b.qualifiedAtEnd-a.qualifiedAtEnd,outageCompletion:b.outageCompletion-a.outageCompletion},
   facultyMinusProtected:{timely:f.timely-b.timely,qualified:f.qualifiedAtEnd-b.qualifiedAtEnd,outageCompletion:f.outageCompletion-b.outageCompletion},clinicalAuthorization:false});
 }
 return rows;
}
export function gridSummary(rows){
 requireThat(Array.isArray(rows)&&unique(rows.map(x=>x.context)),"unique matched contexts");
 const counts=(f)=>({better:rows.filter(x=>f(x)>0).length,equal:rows.filter(x=>f(x)===0).length,worse:rows.filter(x=>f(x)<0).length});
 return {contexts:rows.length,runs:rows.length*policies.length,
  protectedVersusRoutine:{timely:counts(x=>x.protectedMinusRoutine.timely),qualified:counts(x=>x.protectedMinusRoutine.qualified),outageCompletion:counts(x=>x.protectedMinusRoutine.outageCompletion),
   timelyLossWithQualifiedGain:rows.filter(x=>x.protectedMinusRoutine.timely<0&&x.protectedMinusRoutine.qualified>0).length},
  facultyVersusProtected:{timely:counts(x=>x.facultyMinusProtected.timely),qualified:counts(x=>x.facultyMinusProtected.qualified),outageCompletion:counts(x=>x.facultyMinusProtected.outageCompletion)},
  actualPatientOutcome:null,clinicalAuthorization:false};
}
