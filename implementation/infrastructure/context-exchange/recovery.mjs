import {need,token,nat,exact,clone,canon,uniqueKey} from "./schema.mjs";

// Read-only recovery history. No network, actual task, prescription, clinical
// decision, real actor identity or real permissions are represented.
export const recoveryContract="hc2040-recovery/0.1.0";
export const recoveryTypes=["approval","attempt","transport","receipt","application","correction","fallback","invalidate"];
export function validateRecoveryRoster(rows){
 need(Array.isArray(rows)&&rows.length>0,"recovery roster required");
 const out=new Map();
 for(const x of rows){
  exact(x,["synthetic","id","version","subject","owner","reviewer","receiver","fallbackOwner","opened"],"recovery case");
  need(x.synthetic===true&&["id","version","subject","owner","reviewer","receiver","fallbackOwner"].every(k=>token(x[k]))&&nat(x.opened),"invalid recovery case");
  need(new Set([x.owner,x.reviewer,x.receiver,x.fallbackOwner]).size===4&&!out.has(x.id),"ambiguous actors or case");
  out.set(x.id,x);
 }
 return out;
}
export function validateRecoveryEvent(e,roster){
 exact(e,["synthetic","id","caseId","version","type","actor","observed","recorded","operation","revision","status","evidence","validUntil"],"recovery event");
 need(e.synthetic===true&&token(e.id)&&roster.has(e.caseId)&&token(e.version)&&recoveryTypes.includes(e.type)&&token(e.actor)&&token(e.operation)&&token(e.revision)&&token(e.evidence),"invalid event identity");
 const row=roster.get(e.caseId);
 need(nat(e.observed)&&nat(e.recorded)&&e.observed>=row.opened&&e.recorded>=e.observed,"invalid time");
 need(e.validUntil===null||nat(e.validUntil)&&e.validUntil>=e.observed,"invalid validity");
 const allowed={approval:["approved","denied"],attempt:["attempted"],transport:["sent","unknown","failed"],receipt:["received","not-received","unknown"],application:["applied","not-applied","unknown"],correction:["changed"],fallback:["started","completed","unavailable"],invalidate:["blocked"]};
 need(allowed[e.type].includes(e.status),"invalid recovery event status");
 need(e.type==="approval"?e.validUntil!==null:e.validUntil===null,"validity only belongs to approval");
 return e;
}
function state(row){return {row,epoch:0,revision:null,invalidated:false,approval:null,ops:new Map(),fallback:"none",blocked:[],trace:[]}}
function apply(s,e){
 const fail=reason=>{s.blocked.push({id:e.id,reason});s.trace.push({id:e.id,result:"blocked"});return false};
 const pass=()=>{s.trace.push({id:e.id,result:"recorded"});return true};
 const role=k=>e.actor===s.row[k];
 if(e.version!==s.row.version)return fail("version-mismatch");
 if(["approval","attempt","correction","invalidate"].includes(e.type)&&e.observed!==e.recorded)return fail("noncontemporaneous-decision");
 const op=s.ops.get(e.operation);
 if(op&&e.observed<op.lastObserved)return fail("observation-order");
 switch(e.type){
 case "approval":
  if(!role("reviewer")||s.invalidated||s.ops.has(e.operation)||s.revision!==null&&s.revision!==e.revision)return fail("approval-scope");
  if(s.revision===null)s.revision=e.revision;
  s.approval={...e,epoch:s.epoch};return pass();
 case "attempt":{
  const a=s.approval;
  if(!role("owner")||s.invalidated||!a||a.status!=="approved"||a.operation!==e.operation||a.revision!==e.revision||a.epoch!==s.epoch||a.validUntil<e.recorded||s.ops.has(e.operation))return fail("attempt-not-authorized");
  // Unknown transport or receipt never proves that an operation was not
  // applied. Only a separate declared receiver reconciliation permits retry.
  if([...s.ops.values()].some(p=>p.application!=="not-applied"))return fail("prior-operation-unreconciled-or-applied");
  s.ops.set(e.operation,{id:e.operation,revision:e.revision,epoch:s.epoch,transport:"pending",receipt:"pending",application:"pending",lastObserved:e.observed});
  s.approval=null;return pass();
 }
 case "transport":
  if(!op||!role("owner")||op.revision!==e.revision||op.transport!=="pending")return fail("transport-scope");
  op.transport=e.status;op.lastObserved=e.observed;return pass();
 case "receipt":
  if(!op||!role("receiver")||op.revision!==e.revision||!["pending","unknown"].includes(op.receipt)||!["pending","unknown"].includes(op.application))return fail("receipt-scope");
  op.receipt=e.status;op.lastObserved=e.observed;return pass();
 case "application":
  if(!op||!role("receiver")||op.revision!==e.revision||!["pending","unknown"].includes(op.application))return fail("application-scope");
  if(e.status==="applied"&&op.receipt!=="received")return fail("applied-without-receipt");
  op.application=e.status;op.lastObserved=e.observed;return pass();
 case "correction":
  if(!role("owner")||s.revision===null||e.revision===s.revision)return fail("invalid-revision-change");
  s.revision=e.revision;s.epoch++;s.approval=null;return pass();
 case "fallback":
  if(!role("fallbackOwner")||e.revision!==s.revision)return fail("fallback-scope");
  if(e.status==="completed"&&s.fallback!=="started")return fail("fallback-without-start");
  s.fallback=e.status;return pass();
 case "invalidate":
  if(!role("owner")&&!role("reviewer"))return fail("invalidation-role");
  s.invalidated=true;s.epoch++;s.approval=null;return pass();
 }
 return fail("unknown-event");
}
function describe(s){
 const ops=[...s.ops.values()].map(clone);
 return {id:s.row.id,version:s.row.version,revision:s.revision,invalidated:s.invalidated,epoch:s.epoch,operations:ops,
  unresolved:ops.filter(x=>["pending","unknown"].includes(x.application)).length,
  applied:ops.filter(x=>x.application==="applied").length,
  confirmedNotApplied:ops.filter(x=>x.application==="not-applied").length,
  fallback:s.fallback,blocked:s.blocked.slice(),trace:s.trace.slice(),
  // Historical application may have occurred even after version invalidation.
  // The simulator never interprets it as delivered care or authorizes retry.
  clinicalCompletion:false,liveAuthorization:false};
}
export function recoverySnapshot(rows,events,cutoff){
 need(nat(cutoff)&&Array.isArray(events),"invalid history/cutoff");
 const roster=validateRecoveryRoster(rows),ids=new Set();
 for(const e of events){validateRecoveryEvent(e,roster);need(!ids.has(e.id),"duplicate recovery event");ids.add(e.id)}
 const ordered=[...events].sort((a,b)=>a.recorded-b.recorded||a.observed-b.observed||a.id.localeCompare(b.id));
 const states=new Map([...roster].filter(([,x])=>x.opened<=cutoff).map(([id,x])=>[id,state(x)]));
 for(const e of ordered){if(e.recorded>cutoff)break;if(states.has(e.caseId))apply(states.get(e.caseId),e)}
 return [...states.values()].map(describe);
}
export function recoveryFidelity(sourceRows,sourceEvents,targetRows,targetEvents,cutoffs){
 need(Array.isArray(cutoffs)&&cutoffs.length>0&&cutoffs.every(nat),"cutoffs required");
 const sortById=xs=>xs.slice().sort((a,b)=>a.id.localeCompare(b.id));
 const historyEqual=canon(sortById(sourceRows))===canon(sortById(targetRows))&&canon(sortById(sourceEvents))===canon(sortById(targetEvents));
 const checks=cutoffs.map(t=>{
  const a=sortById(recoverySnapshot(sourceRows,sourceEvents,t)),b=sortById(recoverySnapshot(targetRows,targetEvents,t));
  return {cutoff:t,equal:canon(a)===canon(b)};
 });
 return {synthetic:true,historyEqual,checks,pass:historyEqual&&checks.every(x=>x.equal),liveAuthorization:false};
}
