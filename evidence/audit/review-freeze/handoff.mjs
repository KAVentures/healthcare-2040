// Proposed editorial handoff, not authentication or independent appraisal.
import {need} from "./model.mjs";
const text=x=>typeof x==="string"&&x.trim().length>0;
const id=x=>typeof x==="string"&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,100}$/.test(x);
const sha=x=>typeof x==="string"&&/^[a-f0-9]{40}$/.test(x);
const date=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!Number.isNaN(Date.parse(x+"T00:00:00Z"))&&new Date(x+"T00:00:00Z").toISOString().slice(0,10)===x;
const unique=x=>[...new Set(x)].sort();
const same=(a,b)=>JSON.stringify(unique(a))===JSON.stringify(unique(b));
const exact=(x,keys,label)=>need(x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===keys.slice().sort().join("|"),label+" fields");
const judgments=["supported","needs-qualification","incorrect","not-assessable","disputed"];
const scopes=["clinical","methods","economics","institutional","editorial","patient-public"];
const access=["full-text","official-document","partial","unavailable"];
const sourceKeys=["source","access","version","locator","limitations"];
export function validateFreeze(freeze){
 need(freeze?.schema==="hc2040-review-freeze/0.1"&&sha(freeze.base)&&Array.isArray(freeze.inputs)&&Array.isArray(freeze.claims),"invalid freeze");
 need(unique(freeze.inputs.map(x=>x.path)).length===freeze.inputs.length&&freeze.inputs.every(x=>text(x.path)&&sha(x.blob)),"invalid input manifest");
 need(unique(freeze.claims.map(x=>x.claim)).length===freeze.claims.length,"duplicate frozen claim");
 for(const c of freeze.claims){
  need(/^C\d{3,}$/.test(c.claim)&&text(c.wording)&&text(c.package)&&Array.isArray(c.sources)&&c.sources.length>0&&unique(c.sources).length===c.sources.length&&c.sources.every(s=>/^E\d{3,}$/.test(s)),"invalid frozen claim");
  need(c.review==="pending"&&c.scientificSupportAssessed===false,"frozen assignments must not assert review");
 }
 return freeze;
}
export function validateSubmission(record,freeze){
 validateFreeze(freeze);
 exact(record,["synthetic","record","base","claim","wording","reviewer","scope","reviewDate","recordedDate","independence","conflicts","qualification","method","sources","judgment","rationale","revisedWording","remainingWork","supersedes"],"submission");
 // This implementation accepts only declared synthetic records. Actual
 // reviews require the repository's existing reviewed intake procedure.
 need(record.synthetic===true&&id(record.record)&&id(record.reviewer)&&record.base===freeze.base,"synthetic pinned review required");
 const claim=freeze.claims.find(x=>x.claim===record.claim);
 need(claim&&record.wording===claim.wording,"review wording differs from frozen claim");
 need(scopes.includes(record.scope)&&date(record.reviewDate)&&date(record.recordedDate)&&record.reviewDate<=record.recordedDate,"review scope/date");
 need(["declared-independent","not-independent","unclear"].includes(record.independence)&&text(record.conflicts)&&text(record.qualification)&&text(record.method),"missing declared review context");
 need(Array.isArray(record.sources)&&record.sources.length>0&&unique(record.sources.map(x=>x.source)).length===record.sources.length,"duplicate or empty source observations");
 for(const s of record.sources){
  exact(s,sourceKeys,"source observation");
  need(claim.sources.includes(s.source)&&access.includes(s.access)&&text(s.version)&&text(s.locator)&&text(s.limitations),"invalid source observation");
 }
 need(judgments.includes(record.judgment)&&text(record.rationale)&&text(record.remainingWork),"missing judgment");
 need(record.revisedWording===null||text(record.revisedWording),"invalid revised wording");
 if(["needs-qualification","incorrect"].includes(record.judgment))need(text(record.revisedWording),"revised wording required");
 need(record.supersedes===null||id(record.supersedes)&&record.supersedes!==record.record,"invalid predecessor");
 return record;
}
function currentReviewRecords(records,freeze,cutoff){
 need(Array.isArray(records)&&date(cutoff),"invalid review history");
 const map=new Map(),chains=new Map();
 for(const r of records){
  validateSubmission(r,freeze);
  need(!map.has(r.record),"duplicate review record");map.set(r.record,r);
  const key=JSON.stringify([r.claim,r.reviewer,r.scope]);
  if(!chains.has(key))chains.set(key,[]);
  chains.get(key).push(r);
 }
 const rows=[];
 for(const chain of chains.values()){
  const visible=chain.filter(r=>r.recordedDate<=cutoff);
  if(!visible.length)continue;
  const roots=visible.filter(r=>r.supersedes===null);
  need(roots.length===1,"multiple or missing roots");
  const child=new Map();
  for(const r of visible){
   if(r.supersedes===null)continue;
   const prev=map.get(r.supersedes);
   need(prev&&prev.recordedDate<=cutoff&&prev.claim===r.claim&&prev.reviewer===r.reviewer&&prev.scope===r.scope&&prev.recordedDate<r.recordedDate,"invalid review revision");
   need(!child.has(prev.record),"review revision fork");child.set(prev.record,r);
  }
  let x=roots[0],n=0;
  while(x){n++;need(n<=visible.length,"review revision cycle");if(!child.has(x.record))break;x=child.get(x.record)}
  need(n===visible.length,"disconnected review chain");
  rows.push(x);
 }
 return rows.sort((a,b)=>a.record.localeCompare(b.record));
}
export function reviewSnapshot(freeze,records,cutoff){
 validateFreeze(freeze);
 const latest=currentReviewRecords(records,freeze,cutoff);
 const rows=freeze.claims.map(c=>{
  const relevant=latest.filter(r=>r.claim===c.claim);
  const complete=r=>same(r.sources.map(s=>s.source),c.sources)&&r.sources.every(s=>["full-text","official-document"].includes(s.access));
  const usable=relevant.filter(r=>r.independence==="declared-independent"&&complete(r));
  const reviewers=unique(usable.map(r=>r.reviewer));
  const reviewerScopes=unique(usable.map(r=>r.scope));
  const concerns=relevant.filter(r=>r.judgment!=="supported").map(r=>({record:r.record,judgment:r.judgment}));
  const support=usable.filter(r=>r.judgment==="supported");
  const supportReviewers=unique(support.map(r=>r.reviewer));
  let state="awaiting-review";
  if(relevant.length)state="review-incomplete";
  if(concerns.length)state="concern-unresolved";
  else if(supportReviewers.length>=2&&reviewerScopes.length>=2)state="structural-review-candidate";
  return {claim:c.claim,package:c.package,priority:c.priority,state,
   submissions:relevant.length,declaredIndependentCompleteReviewers:reviewers.length,
   scopes:reviewerScopes,concerns,records:relevant.map(r=>r.record),
   // Two declared reviewers and scopes are merely a routing condition.
   // No attested identity, source integrity, truth or actual sign-off.
   independentAppraisalEstablished:false,publicationAuthorized:false,clinicalAuthorization:false};
 });
 return {synthetic:true,base:freeze.base,cutoff,rows,
  stateCounts:Object.fromEntries(["awaiting-review","review-incomplete","concern-unresolved","structural-review-candidate"].map(s=>[s,rows.filter(r=>r.state===s).length])),
  independentAppraisalEstablished:false,publicationAuthorized:false,clinicalAuthorization:false};
}
export function compareFrozenClaim(freeze,claim,current,sourceChanges=[]){
 validateFreeze(freeze);
 need(Array.isArray(sourceChanges)&&unique(sourceChanges).length===sourceChanges.length,"invalid changed sources");
 const old=freeze.claims.find(x=>x.claim===claim);
 need(old,"unknown frozen claim");
 if(!current)return {claim,changed:true,reasons:["missing-current-claim"],publicationAuthorized:false};
 const reasons=[];
 if(current.id!==claim)reasons.push("claim-id");
 if(current.text!==old.wording)reasons.push("wording");
 if(!Array.isArray(current.sources)||!same(current.sources,old.sources))reasons.push("source-set");
 if(current.status!==old.status)reasons.push("status");
 if(current.certainty!==old.certainty)reasons.push("certainty");
 if(current.limitations!==old.limitations)reasons.push("limitations");
 for(const field of ["type","design","setting","comparator","outcome","locator"])if(current[field]!==old[field])reasons.push(field);
 if(old.sources.some(s=>sourceChanges.includes(s)))reasons.push("source-record-changed");
 return {claim,changed:reasons.length>0,reasons,publicationAuthorized:false};
}
export function fixtureFreeze(){
 return {schema:"hc2040-review-freeze/0.1",base:"a".repeat(40),inputs:[{path:"evidence/SOURCES.md",blob:"b".repeat(40)}],claims:[
  {claim:"C001",wording:"Invented claim one",package:"A",priority:"first-pass",sources:["E001","E002"],status:"extracted",certainty:"not assessed",limitations:"fictional",review:"pending",scientificSupportAssessed:false},
  {claim:"C002",wording:"Invented claim two",package:"B",priority:"standard",sources:["E001"],status:"extracted",certainty:"not assessed",limitations:"fictional",review:"pending",scientificSupportAssessed:false}
 ]};
}
export function fixtureSubmission(freeze,options={}){
 const c=freeze.claims.find(x=>x.claim===(options.claim??"C001"));
 return {synthetic:true,record:"AR-fixture-1",base:freeze.base,claim:c.claim,wording:c.wording,reviewer:"fictional-reviewer-1",scope:"clinical",reviewDate:"2026-12-01",recordedDate:"2026-12-02",independence:"declared-independent",conflicts:"fictional declaration",qualification:"fictional competence",method:"fictional method",sources:c.sources.map(source=>({source,access:"full-text",version:"fictional-version",locator:"fictional-location",limitations:"fictional"})),judgment:"supported",rationale:"fictional",revisedWording:null,remainingWork:"fictional",supersedes:null,...options};
}
