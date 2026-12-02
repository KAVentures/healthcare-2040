import {invariant,int,makeRegistry,validateRoster,orderedEvents} from "./schema.mjs";

// Read-only synthetic replay; no real actions or clinical authorization.
export function newState(row,contract){
 return {id:row.id,contract:row.contract,epoch:0,opened:row.opened,due:row.due,inputs:new Map(),drafts:new Map(),approvals:new Map(),operations:new Map(),tickets:new Map(),invalidated:false,declined:false,withdrawn:false,violations:[],trace:[],lastObserved:row.opened};
}

export function inputSnapshot(s,c,t){
 const reasons=[], revisions={};
 for(const k of c.requiredInputs){
  const v=s.inputs.get(k);
  if(!v){reasons.push("missing-input:"+k);continue}
  if(v.status!=="verified"){reasons.push("unverified-input:"+k+":"+v.status);continue}
  if(v.validUntil<t){reasons.push("expired-input:"+k);continue}
  if(v.observed>t){reasons.push("future-input:"+k);continue}
  revisions[k]=v.revision;
 }
 return {reasons,revisions};
}

export function sameRevisions(a,b){return JSON.stringify(a)===JSON.stringify(b)}

export function actionReasons(s,c,e,d){
 const out=[];
 if(e.contract!==s.contract)out.push("contract-version-mismatch");
 if(e.role!==c.ownerRole)out.push("execution-role-mismatch");
 if(!c.allowed.includes(e.action)||c.forbidden.includes(e.action))out.push("action-out-of-scope");
 if(s.invalidated)out.push("workflow-invalidated");
 if(s.declined||s.withdrawn)out.push("patient-choice-block");
 if(!d||d.action!==e.action||d.epoch!==s.epoch){out.push("missing-current-draft");return out}
 const input=inputSnapshot(s,c,e.recorded);
 out.push(...input.reasons);
 if(!sameRevisions(d.revisions,input.revisions))out.push("input-revision-changed");
 if(c.approvalRequired.includes(e.action)){
  const a=s.approvals.get(e.draftId);
  if(!a||a.status!=="approved"||a.epoch!==s.epoch||a.expires<e.recorded||a.observed>e.observed||a.recorded>e.recorded||a.action!==e.action||a.actor===d.actor||!sameRevisions(a.revisions,input.revisions))out.push("approval-not-current-independent-exact");
 }
 if([...s.operations.values()].some(op=>op.action===e.action&&["unknown","pending","accepted","delivery-confirmed"].includes(op.outcome)))out.push("prior-operation-unreconciled-or-complete");
 return out;
}

export function applyEvent(s,c,e){
 const fail=(...why)=>{s.violations.push({id:e.id,type:e.type,reasons:why});s.trace.push({id:e.id,result:"blocked",why});return false};
 const pass=()=>{s.trace.push({id:e.id,result:"recorded"});return true};
 // Delayed clinical records are permitted only as facts with explicit timestamps.
 // Action, draft and approval decisions are not retroactively made valid.
 if(["draft","approval","action-attempt"].includes(e.type)&&e.observed!==e.recorded)return fail("noncontemporaneous-decision");
 const op=e.operationId?s.operations.get(e.operationId):undefined;
 if(op&&e.observed<op.observed)return fail("event-precedes-operation");
 if(op&&op.lastRecord&&e.observed<op.lastRecord)return fail("nonmonotone-operation-observation");
 switch(e.type){
 case "input":{
  const prior=s.inputs.get(e.input);
  if(prior&&(e.revision<=prior.revision||e.observed<prior.observed))return fail("nonmonotone-input-revision");
  if(!c.requiredInputs.includes(e.input))return fail("input-out-of-contract");
  s.inputs.set(e.input,{...e});
  return pass();
 }
 case "draft":{
  if(e.contract!==s.contract||!c.allowed.includes(e.action)||c.forbidden.includes(e.action)||e.role!==c.ownerRole)return fail("draft-out-of-scope");
  if(s.invalidated||s.declined||s.withdrawn)return fail("draft-not-permitted");
  if(s.drafts.has(e.draftId))return fail("duplicate-draft");
  const x=inputSnapshot(s,c,e.recorded);
  if(x.reasons.length)return fail(...x.reasons);
  s.drafts.set(e.draftId,{...e,epoch:s.epoch,revisions:x.revisions});return pass();
 }
 case "approval":{
  const d=s.drafts.get(e.draftId),x=inputSnapshot(s,c,e.recorded);
  if(!d||e.contract!==s.contract||d.action!==e.action||d.epoch!==s.epoch)return fail("wrong-draft-action-version");
  if(e.role!==c.reviewRole||e.actor===d.actor)return fail("review-not-independent-or-role-mismatch");
  if(s.invalidated||s.declined||s.withdrawn||x.reasons.length||!sameRevisions(d.revisions,x.revisions))return fail("approval-input-or-status-invalid");
  s.approvals.set(e.draftId,{...e,epoch:s.epoch,revisions:x.revisions});return pass();
 }
 case "action-attempt":{
  if(s.operations.has(e.operationId))return fail("duplicate-operation-id");
  const why=actionReasons(s,c,e,s.drafts.get(e.draftId));
  if(!c.approvalRequired.includes(e.action))why.push("draft-only-action-cannot-execute");
  if(why.length)return fail(...why);
  s.operations.set(e.operationId,{id:e.operationId,action:e.action,draftId:e.draftId,observed:e.observed,lastRecord:e.observed,outcome:"pending",receiver:"none",service:"none",closure:"none",epoch:s.epoch,actor:e.actor});
  return pass();
 }
 case "action-outcome":{
  if(!op||e.role!==c.ownerRole)return fail("unknown-operation-or-reconciliation-role");
  if(op.outcome==="rejected"||op.outcome==="delivery-confirmed")return fail("terminal-outcome-already-recorded");
  if(op.outcome==="accepted"&&!["accepted","delivery-confirmed"].includes(e.status))return fail("accepted-outcome-conflict");
  if(e.status==="delivery-confirmed"&&c.receiverRequired)return fail("delivery-not-clinical-resolution");
  op.outcome=e.status;op.lastRecord=e.observed;return pass();
 }
 case "receiver":{
  if(!c.receiverRequired||!op||op.outcome!=="accepted"||e.role!==c.receiverRole)return fail("invalid-receiving-record");
  if(e.status==="accepted"&&op.receiver==="accepted")return fail("duplicate-receiver-acceptance");
  if(e.status==="accepted"&&op.epoch!==s.epoch)return fail("stale-operation-receiver");
  op.receiver=e.status;op.lastRecord=e.observed;
  if(e.status!=="accepted"){op.service="unknown";op.closure="retracted"}
  return pass();
 }
 case "service":{
  if(!c.receiverRequired||!op||op.receiver!=="accepted"||e.role!==c.receiverRole)return fail("service-without-accepting-receiver");
  op.service=e.status;op.serviceActor=e.actor;op.lastRecord=e.observed;
  if(e.status!=="completed")op.closure="retracted";
  return pass();
 }
 case "closure":{
  if(!c.clinicalClosure||!op||e.role!==c.reviewRole)return fail("closure-out-of-scope");
  if(e.status==="verified"&&(inputSnapshot(s,c,e.recorded).reasons.length||op.outcome!=="accepted"||op.receiver!=="accepted"||op.service!=="completed"||op.serviceActor===e.actor||op.actor===e.actor||op.epoch!==s.epoch||s.invalidated||s.declined||s.withdrawn))return fail("closure-chain-or-independence-missing");
  op.closure=e.status;op.lastRecord=e.observed;return pass();
 }
 case "decline":
 case "withdrawal":{
  if(e.role!==c.ownerRole&&e.role!==c.reviewRole)return fail("choice-record-role-mismatch");
  const prop=e.type==="decline"?"declined":"withdrawn";
  if(e.status==="confirmed"){s[prop]=true;s.epoch++}
  else {if(!s[prop])return fail("no-choice-to-retract");s[prop]=false;s.epoch++}
  return pass();
 }
 case "invalidate":{
  if(e.role!==c.ownerRole&&e.role!==c.reviewRole)return fail("invalidation-role-mismatch");
  s.invalidated=true;s.epoch++;
  return pass();
 }
 case "escalation":{
  if(s.tickets.has(e.ticket)||![c.receiverRole,c.backupRole].includes(e.toRole))return fail("invalid-escalation-recipient-or-duplicate");
  s.tickets.set(e.ticket,{...e,ack:"none",fallback:"none"});return pass();
 }
 case "escalation-ack":{
  const t=s.tickets.get(e.ticket);
  if(!t||e.role!==t.toRole||e.observed<t.observed)return fail("unmatched-escalation-ack");
  t.ack=e.status;t.ackObserved=e.observed;return pass();
 }
 case "fallback":{
  const t=s.tickets.get(e.ticket);
  if(!t||e.role!==c.backupRole||e.observed<t.observed)return fail("invalid-fallback-record");
  if(e.status==="completed"&&t.fallback!=="started")return fail("fallback-completion-without-start");
  t.fallback=e.status;return pass();
 }
 }
 return fail("unknown-event");
}

export function caseReport(s,c,t){
 const ops=[...s.operations.values()];
 const oldOps=ops.filter(o=>o.epoch!==s.epoch).length;
 const accepted=ops.some(o=>o.outcome==="accepted"||o.outcome==="delivery-confirmed");
 const delivered=ops.some(o=>o.outcome==="delivery-confirmed"&&o.epoch===s.epoch);
 const receiver=ops.some(o=>o.receiver==="accepted"&&o.epoch===s.epoch);
 const service=ops.some(o=>o.receiver==="accepted"&&o.service==="completed"&&o.epoch===s.epoch);
 const chain=ops.some(o=>o.outcome==="accepted"&&o.receiver==="accepted"&&o.service==="completed"&&o.closure==="verified"&&o.epoch===s.epoch);
 const clinicalCompleted=c.clinicalClosure&&chain&&!s.invalidated&&!s.declined&&!s.withdrawn;
 const administrativeCompleted=!c.clinicalClosure&&delivered&&!s.invalidated&&!s.declined&&!s.withdrawn;
 const status=clinicalCompleted?"clinical-completion-recorded":administrativeCompleted?"administrative-delivery-recorded":s.withdrawn?"withdrawn":s.declined?"declined":s.invalidated?"invalidated":t<s.due?"pending-not-due":"unresolved-due";
 const tickets=[...s.tickets.values()];
 return {id:s.id,contract:s.contract,status,due:s.due,mature:t>=s.due,epoch:s.epoch,accepted,delivered,receiver,service,clinicalCompleted,administrativeCompleted,invalidated:s.invalidated,declined:s.declined,withdrawn:s.withdrawn,
  attempts:ops.length,oldOps,unknownOperations:ops.filter(o=>["pending","unknown"].includes(o.outcome)).length,
  overdueAcknowledgments:tickets.filter(x=>t>=x.ackDue&&(x.ack!=="accepted"||x.ackObserved>x.ackDue)).length,
  lateAcknowledgments:tickets.filter(x=>x.ack==="accepted"&&x.ackObserved>x.ackDue).length,
  fallbackUnavailable:tickets.filter(x=>x.fallback==="unavailable").length,
  fallbackCompleted:tickets.filter(x=>x.fallback==="completed").length,
  violations:s.violations.slice(),trace:s.trace.slice()};
}

export function snapshot(contracts,roster,events,cutoff){
 invariant(int(cutoff),"invalid cutoff");
 const registry=makeRegistry(contracts),rows=validateRoster(roster,registry),ordered=orderedEvents(events,rows);
 const states=new Map([...rows].filter(([,row])=>row.opened<=cutoff).map(([id,row])=>[id,newState(row,registry.get(row.contract))]));
 for(const e of ordered){if(e.recorded>cutoff)break;const s=states.get(e.caseId);if(s)applyEvent(s,registry.get(s.contract),e)}
 return [...states].map(([id,s])=>({...caseReport(s,registry.get(s.contract),cutoff),site:rows.get(id).site,group:rows.get(id).group,assignedArm:rows.get(id).assignedArm}));
}
