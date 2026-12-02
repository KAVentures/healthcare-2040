export const vocab={
  "england": {
    "owner": "referrer",
    "review": "referrer-reviewer",
    "receiver": "specialist",
    "service": "care-provider",
    "adjudicator": "independent-adjudicator",
    "decision": [
      "advice",
      "more-information",
      "referral-accepted",
      "returned"
    ],
    "action": [
      "advice-acted",
      "referral-booked",
      "alternative-agreed"
    ]
  },
  "us": {
    "owner": "ordering-provider",
    "review": "request-reviewer",
    "receiver": "payer-reviewer",
    "service": "care-provider",
    "adjudicator": "independent-adjudicator",
    "decision": [
      "approved",
      "denied",
      "more-information"
    ],
    "action": [
      "treatment-booked",
      "alternative-agreed"
    ]
  }
};

export function need(v,m){if(!v)throw Error(m)}

export function textValue(v){return typeof v==="string"&&v.trim().length>0}

export function nat(v){return Number.isSafeInteger(v)&&v>=0}

export function validateRoster(rows){
 need(Array.isArray(rows)&&rows.length>0,"nonempty roster");
 const m=new Map();
 for(const x of rows){
  need(x.synthetic===true&&textValue(x.id)&&!m.has(x.id),"fictional unique case required");
  need(Object.hasOwn(vocab,x.country)&&textValue(x.site)&&textValue(x.group)&&textValue(x.arm)&&textValue(x.version),"invalid case context");
  need(nat(x.opened)&&nat(x.due)&&x.due>=x.opened,"invalid horizon");
  m.set(x.id,x);
 }
 return m;
}

export function validateHistory(events,roster){
 need(Array.isArray(events),"events required");
 const ids=new Set();
 const types=["facts","draft","review","submit","receipt","decision","appeal","appeal-decision","action","service","closure","choice","invalidate"];
 for(const x of events){
  need(x.synthetic===true&&textValue(x.id)&&!ids.has(x.id)&&roster.has(x.caseId),"invalid event identity");ids.add(x.id);
  need(types.includes(x.type)&&nat(x.observed)&&nat(x.recorded)&&x.observed>=roster.get(x.caseId).opened&&x.recorded>=x.observed,"invalid event chronology");
  need(textValue(x.actor)&&textValue(x.role)&&textValue(x.evidence)&&textValue(x.version),"missing provenance");
  if(["facts","draft","review"].includes(x.type))need(nat(x.revision)&&x.revision>0,"invalid revision");
  if(x.type==="facts")need(["verified","missing","conflict","revoked"].includes(x.status)&&nat(x.validUntil)&&x.validUntil>=x.observed,"invalid facts");
  if(["draft","review","submit"].includes(x.type))need(textValue(x.draftId),"missing draft key");
  if(x.type==="review")need(["approved","denied"].includes(x.status)&&nat(x.expires)&&x.expires>=x.observed,"invalid review");
  if(["submit","receipt","decision","appeal","appeal-decision","action","service","closure"].includes(x.type))need(textValue(x.operation),"operation required");
  if(x.type==="receipt")need(["received","unknown","not-received"].includes(x.status),"invalid receipt");
  if(x.type==="decision"||x.type==="appeal-decision")need(textValue(x.status),"decision required");
  if(x.type==="appeal"||x.type==="appeal-decision")need(textValue(x.appealId),"appeal key required");
  if(x.type==="action")need(textValue(x.status),"action required");
  if(x.type==="service")need(["delivered","not-delivered","unknown"].includes(x.status),"invalid service");
  if(x.type==="closure")need(["verified","not-completed","retracted"].includes(x.status),"invalid closure");
  if(x.type==="choice")need(["declined","withdrawn","retracted"].includes(x.status),"invalid choice");
  if(x.type==="invalidate")need(["material-change","outage","authority","security"].includes(x.status),"invalid material event");
 }
 return [...events].sort((a,b)=>a.recorded-b.recorded||a.observed-b.observed||a.id.localeCompare(b.id));
}

export function init(row){
 return {row,facts:null,epoch:0,invalidated:false,choice:null,drafts:new Map(),reviews:new Map(),operations:new Map(),trace:[],blocked:[]};
}

export function active(s,t){return !s.invalidated&&!s.choice&&s.facts?.status==="verified"&&s.facts.validUntil>=t}

export function handle(s,e){
 const v=vocab[s.row.country],isUS=s.row.country==="us";
 const fail=(reason)=>{s.blocked.push({id:e.id,type:e.type,reason});s.trace.push({id:e.id,status:"blocked",reason});return false};
 const pass=()=>{s.trace.push({id:e.id,status:"recorded"});return true};
 const role=(expected)=>e.role===expected;
 if(e.version!==s.row.version)return fail("version-mismatch");
 if(["facts","draft","review","submit","appeal","action"].includes(e.type)&&e.observed!==e.recorded)return fail("noncontemporaneous-decision");
 const op=e.operation?s.operations.get(e.operation):null;
 if(op&&e.observed<op.lastObserved)return fail("event-out-of-order");
 switch(e.type){
 case "facts":
  if(!role(v.owner)||s.facts&&e.revision<=s.facts.revision)return fail("invalid-fact-revision-role");
  s.facts={...e};return pass();
 case "draft":
  if(!role(v.owner)||!active(s,e.recorded)||e.revision!==s.facts.revision||s.drafts.has(e.draftId))return fail("draft-scope-facts");
  s.drafts.set(e.draftId,{...e,epoch:s.epoch});return pass();
 case "review":{
  const d=s.drafts.get(e.draftId);
  if(!role(v.review)||!d||d.actor===e.actor||!active(s,e.recorded)||d.epoch!==s.epoch||d.revision!==e.revision||e.revision!==s.facts.revision)return fail("review-not-independent-current");
  s.reviews.set(e.draftId,{...e,epoch:s.epoch});return pass();
 }
 case "submit":{
  const d=s.drafts.get(e.draftId),a=s.reviews.get(e.draftId);
  if(!role(v.owner)||!active(s,e.recorded)||!d||!a||a.status!=="approved"||a.expires<e.recorded||a.epoch!==s.epoch||a.revision!==s.facts.revision||d.epoch!==s.epoch)return fail("submission-not-authorized");
  if(s.operations.has(e.operation))return fail("duplicate-operation");
  if([...s.operations.values()].some(p=>!["not-received"].includes(p.receipt)&&!["more-information","returned"].includes(p.decision?.status)))return fail("unresolved-or-decided-operation");
  // A new submission after an information request must use a later reviewed revision.
  if([...s.operations.values()].some(p=>["more-information","returned"].includes(p.decision?.status)&&p.revision>=s.facts.revision))return fail("new-information-not-reviewed");
  s.operations.set(e.operation,{id:e.operation,revision:s.facts.revision,epoch:s.epoch,receipt:"pending",decision:null,appeal:null,action:null,service:null,closure:null,lastObserved:e.observed,submitActor:e.actor});return pass();
 }
 case "receipt":
  if(!op||!role(v.owner)||op.decision||op.receipt==="received"||op.receipt==="not-received")return fail("receipt-conflict");
  op.receipt=e.status;op.lastObserved=e.observed;return pass();
 case "decision":
  if(!op||op.receipt!=="received"||op.decision||!role(v.receiver)||!v.decision.includes(e.status)||op.epoch!==s.epoch)return fail("decision-scope");
  if(isUS&&e.status==="approved"&&(!nat(e.validUntil)||e.validUntil<e.observed))return fail("missing-authorization-validity");
  if(isUS&&e.status==="denied"&&!textValue(e.reason))return fail("missing-denial-reason");
  op.decision={...e};op.lastObserved=e.observed;return pass();
 case "appeal":
  if(!isUS||!op||op.decision?.status!=="denied"||op.appeal||!role(v.owner)||!active(s,e.recorded)||op.epoch!==s.epoch)return fail("appeal-scope");
  op.appeal={...e,decision:null};op.lastObserved=e.observed;return pass();
 case "appeal-decision":
  if(!isUS||!op?.appeal||op.appeal.appealId!==e.appealId||op.appeal.decision||!role(v.receiver)||op.decision.actor===e.actor||!["upheld","reversed"].includes(e.status))return fail("appeal-decision-scope");
  if(e.status==="reversed"&&(!nat(e.validUntil)||e.validUntil<e.observed))return fail("missing-reversal-validity");
  op.appeal.decision={...e};op.lastObserved=e.observed;return pass();
 case "action":{
  if(!op||!op.decision||!role(v.owner)||!active(s,e.recorded)||op.epoch!==s.epoch||op.revision!==s.facts.revision||!v.action.includes(e.status)||op.action)return fail("action-scope");
  const effective=isUS?(op.appeal?.decision?.status==="reversed"?op.appeal.decision:op.decision):op.decision;
  if(isUS&&e.status==="treatment-booked"&&(!["approved","reversed"].includes(effective.status)||effective.validUntil<e.observed))return fail("authorization-not-current");
  if(isUS&&e.status==="alternative-agreed"&&!(["denied","approved"].includes(op.decision.status)))return fail("alternative-unresolved");
  if(!isUS&&((e.status==="advice-acted"&&op.decision.status!=="advice")||(e.status==="referral-booked"&&op.decision.status!=="referral-accepted")||(e.status==="alternative-agreed"&&!["returned","advice"].includes(op.decision.status))))return fail("incompatible-specialist-response");
  op.action={...e};op.lastObserved=e.observed;return pass();
 }
 case "service":{
  if(!op?.action||!role(v.service)||op.epoch!==s.epoch)return fail("service-without-current-action");
  // A record of service is not authority to deliver it. Do not discard actual
  // service merely because later financial authorization has expired.
  op.service={...e};if(e.status!=="delivered")op.closure=null;op.lastObserved=e.observed;return pass();
 }
 case "closure":
  if(!op||!role(v.adjudicator)||e.actor===op.service?.actor||e.actor===op.submitActor)return fail("closure-review-not-independent");
  if(e.status==="not-completed"&&e.observed!==s.row.due)return fail("negative-endpoint-not-at-horizon");
  if(e.status==="verified"&&(!op.action||op.service?.status!=="delivered"||op.epoch!==s.epoch||s.choice||s.invalidated))return fail("closure-chain-incomplete");
  op.closure={...e};op.lastObserved=e.observed;return pass();
 case "choice":
  if(!role(v.owner))return fail("choice-role");
  if(e.status==="retracted"){if(!s.choice)return fail("no-choice-to-retract");s.choice=null}else s.choice=e.status;
  s.epoch++;return pass();
 case "invalidate":
  if(!role(v.owner)&&!role(v.review))return fail("invalidation-role");
  s.invalidated=true;s.epoch++;return pass();
 }
 return fail("unknown-event");
}

export function summarizeCase(s,cutoff){
 const ops=[...s.operations.values()],current=ops.filter(o=>o.epoch===s.epoch);
 const mature=cutoff>=s.row.due;
 const complete=current.some(o=>o.closure?.status==="verified"&&o.closure.observed<=s.row.due)&&!s.invalidated&&!s.choice;
 const noncomplete=current.some(o=>o.closure?.status==="not-completed"&&o.closure.observed<=s.row.due)&&!complete;
 const decision=ops.some(o=>!!o.decision), receipt=ops.some(o=>o.receipt==="received"), action=current.some(o=>!!o.action), service=current.some(o=>o.service?.status==="delivered");
 const status=complete?"verified-complete":noncomplete?"adjudicated-not-complete":s.choice??(s.invalidated?"invalidated":mature?"unresolved-mature":"pending");
 return {...s.row,mature,status,complete,noncomplete,receipt,decision,action,service,attempts:ops.length,unknownReceipt:ops.filter(o=>["pending","unknown"].includes(o.receipt)).length,denials:ops.filter(o=>o.decision?.status==="denied").length,appeals:ops.filter(o=>o.appeal).length,reversals:ops.filter(o=>o.appeal?.decision?.status==="reversed").length,blocked:s.blocked.slice(),trace:s.trace.slice()};
}

export function snapshot(rows,events,cutoff){
 need(nat(cutoff),"invalid cutoff");const roster=validateRoster(rows),ordered=validateHistory(events,roster);
 const states=new Map([...roster].filter(([,x])=>x.opened<=cutoff).map(([id,x])=>[id,init(x)]));
 for(const e of ordered){if(e.recorded>cutoff)break;const s=states.get(e.caseId);if(s)handle(s,e)}
 return [...states.values()].map(s=>summarizeCase(s,cutoff));
}

export function aggregate(rows,keys=["country","arm","site","group"]){
 need(Array.isArray(keys)&&new Set(keys).size===keys.length&&keys.every(k=>["country","arm","site","group"].includes(k)),"invalid grouping");
 const groups=new Map();
 for(const x of rows){
  const k=JSON.stringify(keys.map(g=>x[g]));
  if(!groups.has(k))groups.set(k,{group:Object.fromEntries(keys.map(g=>[g,x[g]])),eligible:0,mature:0,pending:0,complete:0,noncomplete:0,unknown:0,choice:0,invalidated:0,receipt:0,decision:0,action:0,service:0,attempted:0,unknownReceipt:0,denials:0,appeals:0,reversals:0,blockedEvents:0});
  const g=groups.get(k);g.eligible++;g.mature+=Number(x.mature);g.pending+=Number(!x.mature);
  if(x.mature){g.complete+=Number(x.complete);g.noncomplete+=Number(x.noncomplete);g.unknown+=Number(!x.complete&&!x.noncomplete)}
  g.choice+=Number(["declined","withdrawn"].includes(x.status));g.invalidated+=Number(x.status==="invalidated");
  for(const z of ["receipt","decision","action","service"])g[z]+=Number(x[z]);
  g.attempted+=Number(x.attempts>0);
  for(const z of ["unknownReceipt","denials","appeals","reversals"])g[z]+=x[z];
  g.blockedEvents+=x.blocked.length;
 }
 return [...groups.values()].map(g=>({...g,recordedCompletion:g.mature?g.complete/g.mature:null,logicalRange:g.mature?[g.complete/g.mature,(g.complete+g.unknown)/g.mature]:null}));
}
