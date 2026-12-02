// Structural validation, not authenticity or clinical authority.
export const checks = ["identity","appointment","contact-preference","communication-permission","adjudicated-obligation","responsible-service","patient-preference","clinical-scope"];
export const types = ["input","draft","approval","action-attempt","action-outcome","receiver","service","closure","decline","escalation","escalation-ack","fallback","invalidate","withdrawal"];

export function invariant(cond,msg){if(!cond)throw new Error(msg)}

export function nonempty(x){return typeof x==="string"&&x.trim().length>0}

export function uniq(xs){return Array.isArray(xs)&&xs.every(nonempty)&&new Set(xs).size===xs.length}

export function int(x){return Number.isSafeInteger(x)&&x>=0}

export function key(contract){return contract.id+"@"+contract.version}

export function validateContract(c){
 invariant(c&&nonempty(c.id)&&nonempty(c.version)&&c.status==="research-only","invalid research contract");
 invariant(["A0","A1","A2","A3","A4"].includes(c.autonomy),"invalid autonomy");
 for(const k of ["ownerRole","reviewRole","receiverRole","backupRole","purpose"])invariant(nonempty(c[k]),"missing "+k);
 for(const k of ["allowed","forbidden","requiredInputs","approvalRequired","requiredCompletion"])invariant(uniq(c[k])&&c[k].length>0,"invalid "+k);
 invariant(c.allowed.every(a=>!c.forbidden.includes(a)),"action overlap");
 invariant(c.approvalRequired.every(a=>c.allowed.includes(a)),"invalid approval scope");
 invariant(typeof c.clinicalClosure==="boolean"&&typeof c.receiverRequired==="boolean","invalid closure policy");
 invariant(!c.allowed.includes("close-clinical-obligation"),"clinical closure cannot be an automated action");
 if(c.clinicalClosure)invariant(c.receiverRequired&&c.requiredCompletion.includes("closure-verified")&&c.requiredCompletion.includes("service-completed"),"incomplete clinical chain");
 return c;
}

export function makeRegistry(contracts){
 invariant(Array.isArray(contracts)&&contracts.length>0,"registry required");
 const out=new Map();
 for(const c of contracts){validateContract(c);invariant(!out.has(key(c)),"duplicate contract version");out.set(key(c),c)}
 return out;
}

export function validateCase(row,registry){
 invariant(row&&nonempty(row.id)&&nonempty(row.site)&&nonempty(row.group)&&nonempty(row.assignedArm),"invalid case identity");
 invariant(int(row.opened)&&int(row.due)&&row.due>=row.opened,"invalid declared horizon");
 invariant(nonempty(row.contract)&&registry.has(row.contract),"unknown contract");
 invariant(row.synthetic===true,"fictional records only");
 return row;
}

export function validateRoster(roster,registry){
 invariant(Array.isArray(roster)&&roster.length>0,"missing roster");
 const out=new Map();
 for(const row of roster){validateCase(row,registry);invariant(!out.has(row.id),"duplicate case");out.set(row.id,row)}
 return out;
}

export function validateEvent(e,row){
 invariant(e&&nonempty(e.id)&&e.caseId===row.id&&types.includes(e.type),"invalid event identity/type");
 invariant(int(e.observed)&&int(e.recorded)&&e.observed>=row.opened&&e.recorded>=e.observed,"invalid event chronology");
 invariant(nonempty(e.actor)&&nonempty(e.role)&&nonempty(e.ref),"missing declared provenance");
 invariant(e.synthetic===true,"fictional events only");
 switch(e.type){
 case "input":
  invariant(checks.includes(e.input)&&["verified","missing","conflict","stale","revoked"].includes(e.status)&&int(e.revision)&&int(e.validUntil)&&e.validUntil>=e.observed,"invalid input");break;
 case "draft":
  invariant(nonempty(e.action)&&nonempty(e.draftId)&&nonempty(e.contract),"invalid draft");break;
 case "approval":
  invariant(nonempty(e.draftId)&&nonempty(e.action)&&nonempty(e.contract)&&int(e.expires)&&e.expires>=e.observed&&["approved","denied"].includes(e.status),"invalid approval");break;
 case "action-attempt":
  invariant(nonempty(e.draftId)&&nonempty(e.action)&&nonempty(e.contract)&&nonempty(e.operationId),"invalid action attempt");break;
 case "action-outcome":
  invariant(nonempty(e.operationId)&&["accepted","rejected","unknown","delivery-confirmed"].includes(e.status),"invalid outcome");break;
 case "receiver":
  invariant(nonempty(e.operationId)&&["accepted","rejected","unavailable","withdrawn"].includes(e.status),"invalid receiver record");break;
 case "service":
  invariant(nonempty(e.operationId)&&["completed","not-completed","unknown"].includes(e.status),"invalid service");break;
 case "closure":
  invariant(nonempty(e.operationId)&&["verified","retracted"].includes(e.status),"invalid closure");break;
 case "decline":
 case "withdrawal":
  invariant(["confirmed","retracted"].includes(e.status),"invalid patient decision");break;
 case "escalation":
  invariant(nonempty(e.ticket)&&nonempty(e.toRole)&&int(e.ackDue)&&e.ackDue>=e.observed,"invalid escalation");break;
 case "escalation-ack":
  invariant(nonempty(e.ticket)&&["accepted","rejected"].includes(e.status),"invalid escalation response");break;
 case "fallback":
  invariant(["started","completed","unavailable"].includes(e.status)&&nonempty(e.ticket),"invalid fallback");break;
 case "invalidate":
  invariant(["material-change","outage","correction","security","authority"].includes(e.reason),"invalid invalidation");break;
 }
 return e;
}

export function orderedEvents(events,roster){
 invariant(Array.isArray(events),"events required");
 const ids=new Set(),out=[];
 for(const e of events){invariant(e&&roster.has(e.caseId),"unknown case");validateEvent(e,roster.get(e.caseId));invariant(!ids.has(e.id),"duplicate event");ids.add(e.id);out.push(e)}
 return out.sort((a,b)=>a.recorded-b.recorded||a.observed-b.observed||a.id.localeCompare(b.id));
}
