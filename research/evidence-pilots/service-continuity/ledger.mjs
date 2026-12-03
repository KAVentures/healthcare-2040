// Fictional obligation ledger. No live messages, record access, authorization,
// clinical decision, identity verification or actual service control.
export const requireThat=(ok,message)=>{if(!ok)throw Error(message)};
export const nat=x=>Number.isSafeInteger(x)&&x>=0;
const token=x=>typeof x==="string"&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,100}$/.test(x);
const distinct=xs=>new Set(xs).size===xs.length;
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const sorted=xs=>[...xs].sort((a,b)=>a.id.localeCompare(b.id));
const common=["id","type","at","recorded","actor"];
const fields={
 suspend:[],restore:[],reconcile:["roster"],reopen:["reconciliation"],
 revise:["obligation","previous","version"],
 register:["obligation","version","attempt","channel","receiver"],
 send:["attempt"],
 receipt:["attempt","evidence"],
 handle:["attempt","evidence"],
 verify:["attempt","handling","evidence"]
};
function exact(x,keys,label){
 requireThat(x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===keys.slice().sort().join("|"),label+" fields");
}
export function validateRegistration(reg){
 exact(reg,["synthetic","id","configuration","owner","reviewers","senders","obligations"],"registration");
 requireThat(reg.synthetic===true&&[reg.id,reg.configuration,reg.owner].every(token),"fictional registration");
 for(const xs of [reg.reviewers,reg.senders])requireThat(Array.isArray(xs)&&xs.length>0&&xs.every(token)&&distinct(xs),"actor list");
 requireThat(!reg.reviewers.includes(reg.owner)&&reg.reviewers.every(x=>!reg.senders.includes(x)),"review role collision");
 requireThat(Array.isArray(reg.obligations)&&distinct(reg.obligations.map(x=>x.id)),"obligation roster");
 for(const x of reg.obligations){
  exact(x,["id","site","version","receiver","opened","due"],"obligation");
  requireThat([x.id,x.site,x.version,x.receiver].every(token)&&nat(x.opened)&&nat(x.due)&&x.due>=x.opened,"invalid obligation");
  requireThat(!reg.reviewers.includes(x.receiver)&&x.receiver!==reg.owner,"receiver/reviewer collision");
 }
 return reg;
}
export function validateHistory(reg,events){
 validateRegistration(reg);
 requireThat(Array.isArray(events)&&distinct(events.map(e=>e.id)),"event identity");
 let at=0,recorded=0;
 for(const e of events){
  requireThat(Object.hasOwn(fields,e.type),"unknown event type");
  exact(e,[...common,...fields[e.type]],"event");
  requireThat(token(e.id)&&token(e.actor)&&nat(e.at)&&nat(e.recorded)&&e.at<=e.recorded&&e.at>=at&&e.recorded>=recorded,"history chronology");
  at=e.at;recorded=e.recorded;
  for(const k of fields[e.type]){
   if(k==="roster"){
    requireThat(Array.isArray(e.roster)&&distinct(e.roster.map(x=>x.id)),"reconciliation roster");
    for(const x of e.roster){exact(x,["id","version","open"],"roster entry");requireThat(token(x.id)&&token(x.version)&&typeof x.open==="boolean","roster entry")}
   }else requireThat(token(e[k]),"invalid "+k);
  }
  if(e.type==="register")requireThat(["candidate","ordinary"].includes(e.channel),"invalid channel");
 }
 return events;
}
function makeState(reg){
 return {
  mode:"available",
  reconciliation:null,
  obligations:new Map(reg.obligations.map(x=>[x.id,{...x,current:x.version,versions:new Set([x.version]),verified:null,verificationHistory:[]}])),
  attempts:new Map(),
  evidence:new Set(),
  decisions:[],
  transitions:[]
 };
}
function viewRoster(s,at){
 return sorted([...s.obligations.values()].filter(x=>x.opened<=at).map(x=>({id:x.id,version:x.current,open:x.verified===null})));
}
const sameRoster=(a,b)=>JSON.stringify(sorted(a))===JSON.stringify(sorted(b));
function apply(reg,s,e){
 const accept=(reason="accepted")=>({accepted:true,reason});
 const reject=reason=>({accepted:false,reason});
 const owner=e.actor===reg.owner;
 const reviewer=reg.reviewers.includes(e.actor);
 const sender=reg.senders.includes(e.actor);
 const obligation=id=>{const x=s.obligations.get(id);return x&&x.opened<=e.at?x:null};
 const noteTransition=()=>s.transitions.push({event:e.id,at:e.at,recorded:e.recorded,mode:s.mode});
 switch(e.type){
  case "suspend":{
   if(!owner)return reject("owner-required");
   if(s.mode==="suspended")return reject("already-suspended");
   s.mode="suspended";s.reconciliation=null;noteTransition();return accept();
  }
  case "restore":{
   if(!owner)return reject("owner-required");
   if(s.mode!=="suspended")return reject("not-suspended");
   s.mode="restored-unreconciled";s.reconciliation=null;noteTransition();return accept();
  }
  case "reconcile":{
   if(!reviewer)return reject("distinct-reviewer-required");
   if(s.mode!=="restored-unreconciled")return reject("not-restored");
   const expected=viewRoster(s,e.at);
   if(!sameRoster(expected,e.roster))return reject("roster-or-version-mismatch");
   s.reconciliation={id:e.id,actor:e.actor,roster:expected};
   return accept();
  }
  case "reopen":{
   if(!owner)return reject("owner-required");
   if(s.mode!=="restored-unreconciled"||!s.reconciliation)return reject("reconciliation-required");
   if(s.reconciliation.id!==e.reconciliation)return reject("reconciliation-version-mismatch");
   if(!sameRoster(s.reconciliation.roster,viewRoster(s,e.at)))return reject("reconciliation-stale");
   s.mode="available";s.reconciliation=null;noteTransition();return accept("fictional-structural-reopen");
  }
  case "revise":{
   if(!owner)return reject("owner-required");
   const x=obligation(e.obligation);
   if(!x)return reject("unknown-or-not-open");
   if(e.previous!==x.current)return reject("stale-source");
   if(x.versions.has(e.version))return reject("source-version-reuse");
   x.current=e.version;x.versions.add(e.version);x.verified=null;
   s.reconciliation=null;return accept();
  }
  case "register":{
   if(!sender)return reject("sender-required");
   const x=obligation(e.obligation);
   if(!x)return reject("unknown-or-not-open");
   if(x.current!==e.version)return reject("stale-source");
   if(e.receiver!==x.receiver)return reject("receiver-mismatch");
   const old=s.attempts.get(e.attempt);
   if(old){
    if(old.obligation===e.obligation&&old.version===e.version&&old.channel===e.channel&&old.receiver===e.receiver&&old.sender===e.actor)return accept("duplicate-registration");
    return reject("attempt-identity-conflict");
   }
   if(x.verified)return reject("current-version-already-verified");
   s.attempts.set(e.attempt,{id:e.attempt,obligation:e.obligation,version:e.version,channel:e.channel,receiver:e.receiver,sender:e.actor,registered:e.at,sent:null,sendObservations:0,receipt:null,handling:null,verification:null});
   return accept();
  }
  default:break;
 }
 const a=s.attempts.get(e.attempt);
 if(!a)return reject("unknown-attempt");
 const x=obligation(a.obligation);
 if(!x||x.current!==a.version)return reject("stale-attempt");
 if(e.type==="send"){
  if(e.actor!==a.sender)return reject("sender-mismatch");
  if(a.channel==="candidate"&&s.mode!=="available")return reject("candidate-blocked");
  if(a.sent!==null){a.sendObservations++;return accept("duplicate-send-observation")}
  if(x.verified)return reject("current-version-already-verified");
  a.sent=e.at;a.sendObservations++;return accept();
 }
 if(e.type==="receipt"){
  if(e.actor!==a.receiver)return reject("receiver-mismatch");
  if(a.sent===null)return reject("send-required");
  if(a.receipt!==null){
   if(a.receipt.evidence===e.evidence)return accept("duplicate-receipt-observation");
   return reject("conflicting-receipt");
  }
  if(s.evidence.has(e.evidence))return reject("evidence-token-reuse");
  s.evidence.add(e.evidence);a.receipt={at:e.at,evidence:e.evidence};return accept();
 }
 if(e.type==="handle"){
  if(e.actor!==a.receiver)return reject("receiver-mismatch");
  if(!a.receipt)return reject("receipt-required");
  if(a.handling!==null){
   if(a.handling.evidence===e.evidence)return accept("duplicate-handling-observation");
   return reject("conflicting-handling");
  }
  if(s.evidence.has(e.evidence))return reject("evidence-token-reuse");
  s.evidence.add(e.evidence);a.handling={at:e.at,evidence:e.evidence};return accept();
 }
 if(e.type==="verify"){
  if(!reviewer)return reject("distinct-reviewer-required");
  if(!a.handling||a.handling.evidence!==e.handling)return reject("handling-evidence-mismatch");
  if(a.verification!==null){
   if(a.verification.evidence===e.evidence&&a.verification.actor===e.actor)return accept("duplicate-verification-observation");
   return reject("conflicting-verification");
  }
  if(x.verified)return reject("current-version-already-verified");
  if(s.evidence.has(e.evidence))return reject("evidence-token-reuse");
  s.evidence.add(e.evidence);
  a.verification={at:e.at,recorded:e.recorded,evidence:e.evidence,actor:e.actor};
  x.verified={version:x.current,attempt:a.id,...a.verification};
  x.verificationHistory.push(x.verified);
  return accept();
 }
 throw Error("unhandled event");
}
export function replay(reg,events,cutoff){
 validateHistory(reg,events);
 requireThat(nat(cutoff),"invalid cutoff");
 const s=makeState(reg);
 for(const e of events){
  if(e.recorded>cutoff)break;
  const decision=apply(reg,s,e);
  s.decisions.push({id:e.id,type:e.type,at:e.at,recorded:e.recorded,...decision});
 }
 const obligations=sorted([...s.obligations.values()].filter(x=>x.opened<=cutoff)).map(x=>{
  const attempts=sorted([...s.attempts.values()].filter(a=>a.obligation===x.id)).map(a=>({...a,current:a.version===x.current}));
  const current=attempts.filter(a=>a.current);
  return {id:x.id,site:x.site,opened:x.opened,due:x.due,current:x.current,mature:x.due<=cutoff,
   attempts:attempts.length,currentAttempts:current.length,sent:current.some(a=>a.sent!==null),received:current.some(a=>a.receipt!==null),handled:current.some(a=>a.handling!==null),
   verified:x.verified!==null,verifiedByDue:x.verified!==null&&x.verified.at<=x.due,verification:x.verified,
   previousVerifications:x.verificationHistory.filter(v=>v.version!==x.current).length,
   staleAttempts:attempts.filter(a=>!a.current).length,attemptRows:attempts,actualPatientOutcome:null};
 });
 const mature=obligations.filter(x=>x.mature),verifiedByDue=mature.filter(x=>x.verifiedByDue).length;
 const unresolvedMature=mature.filter(x=>!x.verified).length;
 const bySite=[...new Set(obligations.map(x=>x.site))].sort().map(site=>{
  const rows=obligations.filter(x=>x.site===site),m=rows.filter(x=>x.mature);
  return {site,eligible:rows.length,mature:m.length,verified:m.filter(x=>x.verified).length,verifiedByDue:m.filter(x=>x.verifiedByDue).length,unresolved:m.filter(x=>!x.verified).length};
 });
 return {synthetic:true,configuration:reg.configuration,cutoff,mode:s.mode,reconciliation:s.reconciliation,
  eligible:obligations.length,mature:mature.length,pending:obligations.length-mature.length,
  verified:obligations.filter(x=>x.verified).length,verifiedByDue,unresolvedMature,
  // Unresolved is a status of available records, not evidence that no
  // appropriate care occurred. The range assumes known closure times valid.
  conditionalTimelyRange:mature.length?[verifiedByDue/mature.length,(verifiedByDue+unresolvedMature)/mature.length]:null,
  rejectedEvents:s.decisions.filter(x=>!x.accepted).length,duplicateObservations:s.decisions.filter(x=>x.accepted&&x.reason.startsWith("duplicate-")).length,
  distinctAttempts:s.attempts.size,decisions:s.decisions,transitions:s.transitions,bySite,obligations,clinicalAuthorization:false,actualHarm:null};
}
