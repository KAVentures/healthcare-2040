// Fictional longitudinal measurement ledger; not a credentialing system.
// No real learner identities, clinical records or assessment content.
import {requireThat,nat,unique,binaryBounds,pairedBounds} from "./model.mjs";
const token=x=>typeof x==="string"&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,80}$/.test(x);
const phases=["baseline","assisted","delayed","recovery"];
const outcomes=["pass","fail","unknown"];
const modes=["unaided","assisted","recovery"];
const exact=(x,keys,label)=>requireThat(x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===keys.slice().sort().join("|"),label+" fields");
const modeFor={baseline:"unaided",assisted:"assisted",delayed:"unaided",recovery:"recovery"};
function validActor(x){return token(x)}
export function validatePlan(p){
 exact(p,["synthetic","id","rubric","reference","forms","participants","appointments","assessors"],"plan");
 requireThat(p.synthetic===true&&[p.id,p.rubric,p.reference].every(token),"fictional plan");
 requireThat(Array.isArray(p.assessors)&&p.assessors.every(validActor)&&unique(p.assessors),"assessor list");
 requireThat(Array.isArray(p.forms)&&unique(p.forms.map(x=>x.id)),"unique forms");
 const forms=new Map();
 for(const f of p.forms){
  exact(f,["id","bank","version","family","validated","items"],"form");
  requireThat([f.id,f.version,f.family].every(token)&&["training","independent","assisted","recovery"].includes(f.bank)&&typeof f.validated==="boolean","form identity");
  requireThat(Array.isArray(f.items)&&f.items.length>0&&f.items.every(token)&&unique(f.items),"form item identities");
  forms.set(f.id,f);
 }
 requireThat(Array.isArray(p.participants)&&unique(p.participants.map(x=>x.id)),"unique learners");
 const learners=new Map();
 for(const x of p.participants){
  exact(x,["id","assignment","experience","opened"],"learner");
  requireThat([x.id,x.assignment,x.experience].every(token)&&nat(x.opened)&&!p.assessors.includes(x.id),"learner identity");
  learners.set(x.id,x);
 }
 requireThat(Array.isArray(p.appointments)&&unique(p.appointments.map(x=>x.id)),"unique appointments");
 const seen=new Set();
 for(const x of p.appointments){
  exact(x,["id","learner","phase","form","start","due","expectedConfiguration"],"appointment");
  const f=forms.get(x.form),l=learners.get(x.learner);
  requireThat(token(x.id)&&l&&f&&phases.includes(x.phase)&&nat(x.start)&&nat(x.due)&&l.opened<=x.start&&x.start<=x.due,"appointment identity");
  requireThat(token(x.expectedConfiguration),"configuration");
  const key=x.learner+":"+x.phase;
  requireThat(!seen.has(key),"duplicate learner-phase");
  seen.add(key);
  const bank=modeFor[x.phase]==="unaided"?"independent":modeFor[x.phase];
  requireThat(f.bank===bank,"wrong assigned form bank");
 }
 // Every enrolled participant must have every prespecified phase. This
 // avoids dropping unobserved follow-up by removing the appointment.
 requireThat(p.participants.every(x=>phases.every(k=>seen.has(x.id+":"+k))),"incomplete assigned roster");
 for(const learner of p.participants){
  const ap=p.appointments.filter(x=>x.learner===learner.id);
  for(let i=1;i<phases.length;i++){
   const prev=ap.find(a=>a.phase===phases[i-1]),curr=ap.find(a=>a.phase===phases[i]);
   requireThat(prev.due<curr.start,"overlapping or unordered phase windows");
  }
 }
 return p;
}
export function validateHistory(plan,exposures,records){
 validatePlan(plan);
 requireThat(Array.isArray(exposures)&&unique(exposures.map(x=>x.id))&&Array.isArray(records)&&unique(records.map(x=>x.id)),"unique observation IDs");
 const learners=new Set(plan.participants.map(x=>x.id)),forms=new Set(plan.forms.map(x=>x.id)),appointments=new Set(plan.appointments.map(x=>x.id));
 for(const x of exposures){
  exact(x,["id","learner","form","at","recorded"],"exposure");
  requireThat(token(x.id)&&learners.has(x.learner)&&forms.has(x.form)&&nat(x.at)&&nat(x.recorded)&&x.at<=x.recorded,"exposure identity");
  requireThat(x.at>=plan.participants.find(l=>l.id===x.learner).opened,"exposure before roster");
 }
 const byId=new Map(records.map(x=>[x.id,x]));
 const child=new Set(),roots=new Set();
 for(const x of records){
  exact(x,["id","appointment","form","observedMode","configuration","reference","rubric","assessor","independent","scope","outcome","criticalError","at","recorded","supersedes"],"record");
  requireThat([x.id,x.configuration,x.reference,x.rubric,x.assessor].every(token)&&appointments.has(x.appointment)&&forms.has(x.form)&&modes.includes(x.observedMode)&&typeof x.independent==="boolean","record identity");
  requireThat(["complete","partial","unavailable"].includes(x.scope)&&outcomes.includes(x.outcome)&&[true,false,null].includes(x.criticalError)&&nat(x.at)&&nat(x.recorded)&&x.at<=x.recorded,"record values");
  requireThat(x.scope!=="unavailable"||x.outcome==="unknown"&&x.criticalError===null,"unavailable assessment cannot assert result");
  if(x.supersedes===null){
   requireThat(!roots.has(x.appointment),"competing root records");roots.add(x.appointment);
  }else{
   const prev=byId.get(x.supersedes);
   requireThat(prev&&prev.appointment===x.appointment&&prev.recorded<x.recorded&&prev.at===x.at&&!child.has(prev.id),"invalid revision chain");
   child.add(prev.id);
  }
 }
 return {plan,exposures,records};
}
function overlaps(a,b){const s=new Set(a);return b.some(x=>s.has(x))}
export function snapshot(plan,exposures,records,cutoff){
 validateHistory(plan,exposures,records);
 requireThat(nat(cutoff),"invalid cutoff");
 const byForm=new Map(plan.forms.map(x=>[x.id,x]));
 const byLearner=new Map(plan.participants.map(x=>[x.id,x]));
 const visible=records.filter(x=>x.recorded<=cutoff);
 const superseded=new Set(visible.map(x=>x.supersedes).filter(Boolean));
 const current=new Map(visible.filter(x=>!superseded.has(x.id)).map(x=>[x.appointment,x]));
 const rows=[];
 for(const a of plan.appointments){
  const l=byLearner.get(a.learner);
  if(l.opened>cutoff)continue;
  const r=current.get(a.id),f=byForm.get(a.form),reasons=[];
  const mature=a.due<=cutoff;
  let outcome="unknown",criticalError=null;
  if(!r)reasons.push("no-record");
  else{
   if(r.at<a.start||r.at>a.due)reasons.push("outside-window");
   if(r.form!==a.form)reasons.push("wrong-form");
   if(!f.validated)reasons.push("unvalidated-form");
   if(r.observedMode!==modeFor[a.phase])reasons.push("mode-mismatch");
   if(r.configuration!==a.expectedConfiguration)reasons.push("configuration-mismatch");
   if(r.reference!==plan.reference||r.rubric!==plan.rubric)reasons.push("reference-or-rubric-mismatch");
   if(!r.independent||!plan.assessors.includes(r.assessor))reasons.push("independent-assessor-missing");
   // Exposure history is known only when recorded. A subsequent report
   // of earlier exposure can invalidate a previously acceptable readout.
   if(exposures.some(e=>e.learner===l.id&&e.at<=r.at&&e.recorded<=cutoff&&overlaps(byForm.get(e.form).items,f.items)))reasons.push("prior-item-exposure");
   const earlier=plan.appointments.filter(v=>v.learner===l.id&&v.due<a.start);
   if(earlier.some(v=>{
    const previous=current.get(v.id);
    return previous&&previous.at<=r.at&&overlaps(byForm.get(previous.form).items,f.items);
   }))reasons.push("reused-assessment-item");
   if(r.scope!=="complete")reasons.push("reference-incomplete");
   // A valid partial reference can identify a known critical issue, but
   // absence of an issue requires a complete declared reference.
   const fatal=reasons.filter(x=>x!=="reference-incomplete");
   if(!fatal.length&&r.scope!=="unavailable"){
    if(r.criticalError===true)criticalError=true;
    else if(r.scope==="complete")criticalError=r.criticalError;
    if(r.scope==="complete")outcome=r.outcome;
   }
  }
  rows.push({appointment:a.id,learner:l.id,assignment:l.assignment,experience:l.experience,phase:a.phase,mature,record:r?.id??null,
   outcome,criticalError,reasons,credentialGranted:false});
 }
 const groups=[];
 const assignments=[...new Set(plan.participants.map(x=>x.assignment))].sort();
 for(const assignment of assignments)for(const phase of phases){
  const eligible=rows.filter(x=>x.assignment===assignment&&x.phase===phase),m=eligible.filter(x=>x.mature);
  groups.push({assignment,phase,eligible:eligible.length,mature:m.length,pending:eligible.length-m.length,
   competence:binaryBounds(m.length,m.filter(x=>x.outcome==="pass").length,m.filter(x=>x.outcome==="fail").length),
   criticalErrors:binaryBounds(m.length,m.filter(x=>x.criticalError===true).length,m.filter(x=>x.criticalError===false).length)});
 }
 const pairs=[];
 for(const x of plan.participants){
  const baseline=rows.find(y=>y.learner===x.id&&y.phase==="baseline"),followup=rows.find(y=>y.learner===x.id&&y.phase==="delayed");
  if(baseline?.mature&&followup?.mature)pairs.push({id:x.id,baseline:baseline.outcome,followup:followup.outcome});
 }
 return {synthetic:true,cutoff,rows,groups,pairedTransfer:pairedBounds(pairs),credentialGranted:false,clinicalAuthorization:false};
}
export function fixture(){
 const forms=[
  {id:"train",bank:"training",version:"v1",family:"fictional",validated:true,items:["t1","d1"]},
  {id:"baseline",bank:"independent",version:"v1",family:"fictional",validated:true,items:["b1","b2"]},
  {id:"assisted",bank:"assisted",version:"v1",family:"fictional",validated:true,items:["a1","a2"]},
  {id:"delayed",bank:"independent",version:"v1",family:"fictional",validated:true,items:["d1","d2"]},
  {id:"recovery",bank:"recovery",version:"v1",family:"fictional",validated:true,items:["r1","r2"]}
 ];
 const participants=Array.from({length:8},(_,i)=>({id:"l"+i,assignment:i<4?"ordinary":"structured",experience:i%2?"new":"prior",opened:0}));
 const appointments=participants.flatMap(l=>phases.map((phase,i)=>({id:l.id+"-"+phase,learner:l.id,phase,form:phase,start:i*10,due:i*10+5,expectedConfiguration:"cfg1"})));
 const plan={synthetic:true,id:"fictional-assessment",rubric:"rubric-v1",reference:"reference-v1",forms,participants,appointments,assessors:["assessor"]};
 const records=[];
 for(const a of appointments){
  if(a.learner==="l7"&&a.phase==="delayed")continue;
  const record={id:"obs-"+a.id,appointment:a.id,form:a.form,observedMode:modeFor[a.phase],configuration:"cfg1",reference:plan.reference,rubric:plan.rubric,assessor:"assessor",independent:true,scope:"complete",outcome:a.learner==="l0"?"fail":"pass",criticalError:false,at:a.start+1,recorded:a.start+2,supersedes:null};
  if(a.learner==="l1"&&a.phase==="delayed")Object.assign(record,{scope:"partial",criticalError:true,outcome:"unknown"});
  if(a.learner==="l2"&&a.phase==="delayed")record.observedMode="assisted";
  if(a.learner==="l3"&&a.phase==="delayed")record.configuration="stale";
  if(a.learner==="l4"&&a.phase==="recovery")record.reference="stale";
  if(a.learner==="l6"&&a.phase==="delayed")record.recorded=28;
  records.push(record);
 }
 const original=records.find(x=>x.appointment==="l0-delayed");
 records.push({...original,id:"revision-l0-delayed",recorded:29,supersedes:original.id,outcome:"pass"});
 const exposures=[{id:"exposure-l5",learner:"l5",form:"train",at:17,recorded:27}];
 return {plan,records,exposures};
}
