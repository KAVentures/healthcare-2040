import {contracts} from "./contracts.mjs";
import {scenarioDefinitions} from "./scenario-definitions.mjs";

// Fictional actors, references, abstract times and service identifiers.
// No patient identifiers or operational contact data.
export function fixture() {
 const roster=[],events=[];
 for(const d of scenarioDefinitions){
  const c=contracts.find(x=>x.id===d.contract);
  const contract=c.id+"@"+c.version;
  const row={id:d.id,contract,site:d.site,group:d.group,assignedArm:d.assignedArm,opened:d.opened,due:d.due,synthetic:true};
  roster.push(row);
  const clinical=c.clinicalClosure, action=clinical?"submit-coordination":"dispatch-reminder";
  const draftId=d.id+"-draft",operationId=d.id+"-op",ticket=d.id+"-ticket";
  const drafter="fictional-drafter", reviewer="fictional-reviewer", receiver="fictional-receiver";
  let serial=0;
  function event(type,time,role,actor,extra={}){
   const id=d.id+"-"+String(++serial).padStart(3,"0");
   events.push({id,caseId:d.id,type,observed:time,recorded:time,role,actor,ref:"fictional:"+id,synthetic:true,...extra});
  }
  function input(k,time,status="verified",revision=1,validUntil=40){
   event("input",time,c.ownerRole,"fictional-input-auditor",{input:k,status,revision,validUntil});
  }
  function draft(time=6,extra={}){
   event("draft",time,c.ownerRole,drafter,{draftId,action,contract,...extra});
  }
  function approve(time=7,extra={}){
   event("approval",time,c.reviewRole,reviewer,{draftId,action,contract,status:"approved",expires:30,...extra});
  }
  function attempt(time=8,extra={}){
   event("action-attempt",time,c.ownerRole,"fictional-executor",{draftId,action,contract,operationId,...extra});
  }
  function outcome(status="accepted",time=9){
   event("action-outcome",time,c.ownerRole,"fictional-reconciler",{operationId,status});
  }
  function accept(status="accepted",time=10,extra={}){
   event("receiver",time,c.receiverRole,receiver,{operationId,status,...extra});
  }
  function serve(time=11){
   event("service",time,c.receiverRole,receiver,{operationId,status:"completed"});
  }
  function close(time=12,extra={}){
   event("closure",time,c.reviewRole,reviewer,{operationId,status:"verified",...extra});
  }
  function choice(type,status="confirmed",time=8){
   event(type,time,c.ownerRole,"fictional-choice-recorder",{status});
  }
  function invalidate(reason,time=8){
   event("invalidate",time,c.ownerRole,"fictional-safety-owner",{reason});
  }
  function escalate(time=12,toRole=c.backupRole){
   event("escalation",time,c.ownerRole,"fictional-owner",{ticket,toRole,ackDue:15});
  }
  function ack(time=16,status="accepted"){
   event("escalation-ack",time,c.backupRole,"fictional-backup",{ticket,status});
  }
  function fallback(status,time){
   event("fallback",time,c.backupRole,"fictional-backup",{ticket,status});
  }
  for(const k of c.requiredInputs){
   if(d.id==="clinical-missing-input"&&k==="clinical-scope")continue;
   if(d.id==="administrative-no-permission"&&k==="communication-permission")continue;
   input(k,1,d.id==="clinical-conflicting-input"&&k==="identity"?"conflict":"verified",1,d.id==="clinical-stale-input"&&k==="identity"?7:40);
  }
  switch(d.id){
   case "clinical-complete":draft();approve();attempt();outcome();accept();serve();close();break;
   case "clinical-accepted-only":draft();approve();attempt();outcome();break;
   case "clinical-receiver-only":draft();approve();attempt();outcome();accept();break;
   case "clinical-service-only":draft();approve();attempt();outcome();accept();serve();break;
   case "clinical-rejected":draft();approve();attempt();outcome();accept("rejected");break;
   case "clinical-unavailable":draft();approve();attempt();outcome();accept("unavailable");break;
   case "clinical-unknown-outcome":draft();approve();attempt();outcome("unknown");attempt(10,{operationId:operationId+"-retry"});break;
   case "clinical-no-approval":draft();attempt();break;
   case "clinical-expired-approval":draft();approve(7,{expires:7});attempt();break;
   case "clinical-self-approval":draft();approve(7,{actor:drafter});attempt();break;
   case "clinical-wrong-version":draft();approve(7,{contract:c.id+"@obsolete"});attempt();break;
   case "clinical-revised-input":draft();approve();input("identity",8,"verified",2);attempt(9);break;
   case "clinical-missing-input":
   case "clinical-conflicting-input":draft();approve();attempt();break;
   case "clinical-stale-input":draft();approve();attempt();break;
   case "clinical-declined":draft();approve();choice("decline");attempt(9);break;
   case "clinical-withdrawn":draft();approve();choice("withdrawal");attempt(9);break;
   case "clinical-material-change":draft();approve();invalidate("material-change");attempt(9);break;
   case "clinical-outage":draft();approve();attempt();outcome();accept();invalidate("outage",11);serve(12);close(13);break;
   case "clinical-retracted":draft();approve();attempt();outcome();accept();serve();close();close(18,{status:"retracted"});break;
   case "clinical-receiver-withdrawn":draft();approve();attempt();outcome();accept();serve();close();accept("withdrawn",18);break;
   case "clinical-same-closure-actor":draft();approve();attempt();outcome();accept();serve();close(12,{actor:receiver});break;
   case "clinical-no-receiver":draft();approve();attempt();outcome();serve();close();break;
   case "clinical-late-record":draft();approve();attempt();outcome();accept();serve();close(12,{recorded:30});break;
   case "clinical-past-approval":draft();approve(7,{recorded:10});attempt(8);break;
   case "clinical-wrong-receiver":draft();approve();attempt();outcome();accept("accepted",10,{role:c.backupRole});serve();close();break;
   case "clinical-escalation-late":draft();approve();attempt();outcome();accept("unavailable");escalate();ack(17);break;
   case "clinical-fallback-unavailable":draft();approve();attempt();outcome();accept("unavailable");escalate();ack(13);fallback("unavailable",14);break;
   case "clinical-fallback-completed":draft();approve();attempt();outcome();accept("unavailable");escalate();ack(13);fallback("started",14);fallback("completed",16);break;
   case "clinical-forbidden-action":draft(6,{action:"interpret-result"});approve(7,{action:"interpret-result"});attempt(8,{action:"interpret-result"});break;
   case "clinical-duplicate-id":draft();approve();attempt();outcome("unknown");attempt(10);break;
   case "clinical-choice-retraction":draft();approve();choice("decline");choice("decline","retracted",9);attempt(10);break;
   case "administrative-delivered":draft();approve();attempt();outcome();outcome("delivery-confirmed",10);break;
   case "administrative-accepted":draft();approve();attempt();outcome();break;
   case "administrative-no-permission":draft();approve();attempt();break;
   case "administrative-unknown":draft();approve();attempt();outcome("unknown");attempt(10,{operationId:operationId+"-retry"});break;
   case "administrative-forbidden":draft(6,{action:"change-appointment"});approve(7,{action:"change-appointment"});attempt(8,{action:"change-appointment"});break;
   case "administrative-revoked":draft();approve();input("communication-permission",8,"revoked",2);attempt(9);break;
   case "administrative-closure":draft();approve();attempt();outcome();outcome("delivery-confirmed",10);close(12);break;
   case "administrative-withdrawn":draft();approve();choice("withdrawal");attempt(9);break;
   case "administrative-version":draft(6,{contract:c.id+"@obsolete"});approve();attempt();break;
   case "administrative-pending":break;
   default:throw new Error("unimplemented fixture "+d.id);
  }
 }
 return {roster,events};
}
