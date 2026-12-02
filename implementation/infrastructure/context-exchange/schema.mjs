// Research-only local contract. This is NOT a FHIR profile, parser,
// authentication mechanism, clinical terminology or permission system.
export const CONTRACT="hc2040-context/0.1.0";
export const ORIENTATION="FHIR-R4-4.0.1";
export const categories=["abstract-observation","abstract-plan","abstract-service"];
export const responseStates=["complete","partial","empty","unavailable","restricted","unknown"];
export const absenceStates=["not-recorded","not-asked","not-permitted","unknown"];
export const mapRelations=["equal","wider","narrower","related","unmapped"];
export const labels=["local-review","no-reuse","restricted"];
export const purposes=["fictional-reconciliation","fictional-review"];
export function need(ok,message){if(!ok)throw Error(message)}
export function token(v){return typeof v==="string"&&/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,127}$/.test(v)}
export function nat(v){return Number.isSafeInteger(v)&&v>=0}
export function uniqueTokens(a){return Array.isArray(a)&&a.every(token)&&new Set(a).size===a.length}
export function object(x){return x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.getPrototypeOf(x)===Object.prototype}
export function exact(x,keys,label){
 need(object(x),label+" must be a plain object");
 need(Object.keys(x).sort().join("|")===keys.slice().sort().join("|"),label+" fields do not match contract");
}
export function subset(a,allowed){return a.every(v=>allowed.includes(v))}
export function sameSet(a,b){return a.length===b.length&&subset(a,b)&&subset(b,a)}
export function sorted(a){return a.slice().sort()}
export function clone(v){return JSON.parse(JSON.stringify(v))}
export function canon(x){
 if(x===null||typeof x!=="object")return JSON.stringify(x);
 if(Array.isArray(x))return "["+x.map(canon).join(",")+"]";
 return "{"+Object.keys(x).sort().map(k=>JSON.stringify(k)+":"+canon(x[k])).join(",")+"}";
}
export function uniqueKey(parts){return JSON.stringify(parts)}
export function refKey(x){return uniqueKey([x.source,x.id,x.version])}
export function logicalKey(x){return uniqueKey([x.source,x.id])}
export function validateRef(x){
 exact(x,["source","id","version"],"reference");
 need(token(x.source)&&token(x.id)&&token(x.version),"invalid versioned reference");
 return x;
}
export function validateCode(x){
 exact(x,["system","version","code"],"code");
 need(token(x.system)&&token(x.version)&&token(x.code),"invalid version-bound fictional code");
 need(x.system.startsWith("fictional:"),"only fictional code systems");
 return x;
}
export function validateValue(x){
 need(object(x),"value required");
 if(x.kind==="quantity"){
  exact(x,["kind","number","unit","system","version"],"quantity");
  need(Number.isSafeInteger(x.number)&&Math.abs(x.number)<=1000000&&token(x.unit)&&token(x.system)&&x.system.startsWith("fictional:")&&token(x.version),"invalid fictional integer quantity");
 }else if(x.kind==="code"){
  exact(x,["kind","coding"],"coded value");validateCode(x.coding);
 }else if(x.kind==="absent"){
  exact(x,["kind","reason"],"absence");need(absenceStates.includes(x.reason),"invalid explicit absence");
 }else throw Error("unsupported value type");
 return x;
}
export function validateRequest(x){
 exact(x,["contract","orientation","synthetic","id","subject","actor","purpose","cutoff","mappingRevision","needs"],"request");
 need(x.contract===CONTRACT&&x.orientation===ORIENTATION&&x.synthetic===true,"research contract/version mismatch");
 need(token(x.id)&&token(x.subject)&&token(x.actor)&&purposes.includes(x.purpose)&&nat(x.cutoff)&&token(x.mappingRevision),"invalid request");
 need(Array.isArray(x.needs)&&x.needs.length>0&&x.needs.length<=100,"invalid needs");
 const ids=new Set();
 for(const n of x.needs){
  exact(n,["source","category","required","maxAge"],"need");
  need(token(n.source)&&categories.includes(n.category)&&typeof n.required==="boolean"&&nat(n.maxAge),"invalid need");
  const key=uniqueKey([n.source,n.category]);need(!ids.has(key),"duplicate need");ids.add(key);
 }
 return x;
}
export function validateGrant(g){
 exact(g,["synthetic","id","revision","subject","actor","purpose","source","categories","allowedLabels","from","until","recorded","status","supersedes"],"grant");
 need(g.synthetic===true&&token(g.id)&&nat(g.revision)&&g.revision>0&&token(g.subject)&&token(g.actor)&&purposes.includes(g.purpose)&&token(g.source),"invalid grant");
 need(uniqueTokens(g.categories)&&g.categories.length>0&&subset(g.categories,categories),"invalid grant category scope");
 need(uniqueTokens(g.allowedLabels)&&subset(g.allowedLabels,labels),"invalid grant label scope");
 need(nat(g.from)&&nat(g.until)&&g.from<=g.until&&nat(g.recorded),"invalid grant time");
 need(["active","revoked"].includes(g.status)&&(g.supersedes===null||nat(g.supersedes)),"invalid grant status");
 return g;
}
export function validateRecord(x){
 exact(x,["synthetic","ref","subject","category","code","value","effective","recorded","status","supersedes","labels","provenance"],"record");
 need(x.synthetic===true&&token(x.subject)&&categories.includes(x.category),"invalid record identity");
 validateRef(x.ref);validateCode(x.code);validateValue(x.value);
 need(nat(x.effective)&&nat(x.recorded)&&x.effective<=x.recorded,"invalid chronology");
 need(["current","corrected","retracted"].includes(x.status),"invalid record status");
 if(x.supersedes!==null){
  validateRef(x.supersedes);
  need(logicalKey(x.supersedes)===logicalKey(x.ref)&&refKey(x.supersedes)!==refKey(x.ref),"invalid supersession target");
 }
 need(x.status==="current"?x.supersedes===null:x.supersedes!==null,"revision must identify predecessor");
 need(uniqueTokens(x.labels)&&subset(x.labels,labels),"unknown/duplicate label");
 exact(x.provenance,["actor","sourceRef","activity","recorded"],"provenance");
 need(token(x.provenance.actor)&&token(x.provenance.sourceRef)&&token(x.provenance.activity)&&nat(x.provenance.recorded)&&x.provenance.recorded>=x.recorded,"invalid declared provenance");
 return x;
}
export function validateResponse(x){
 exact(x,["synthetic","request","source","category","state","asOf","recorded","records","limitations"],"response");
 need(x.synthetic===true&&token(x.request)&&token(x.source)&&categories.includes(x.category)&&responseStates.includes(x.state),"invalid response scope");
 need(nat(x.asOf)&&nat(x.recorded)&&x.asOf<=x.recorded,"invalid response chronology");
 need(Array.isArray(x.records)&&x.records.length<=1000&&uniqueTokens(x.limitations),"invalid response payload");
 for(const a of x.records)validateRecord(a);
 if(["empty","unavailable","restricted","unknown"].includes(x.state))need(x.records.length===0,"non-data state must not carry records");
 if(x.state==="complete")need(x.records.length>0&&x.limitations.length===0,"complete requires records without declared limitations");
 if(x.state==="empty")need(x.limitations.length===0,"explicit empty requires no declared limitations");
 if(!["complete","empty"].includes(x.state))need(x.limitations.length>0,"uncertainty requires reason");
 return x;
}
export function validateMapping(m){
 exact(m,["synthetic","id","source","target","relation","reviewed","revision","context"],"mapping");
 need(m.synthetic===true&&token(m.id)&&mapRelations.includes(m.relation)&&typeof m.reviewed==="boolean"&&token(m.revision)&&categories.includes(m.context),"invalid mapping");
 validateCode(m.source);
 if(m.relation==="unmapped")need(m.target===null,"unmapped target must be null");
 else validateCode(m.target);
 return m;
}
export function validatePackage(p){
 exact(p,["synthetic","request","responses","grants","mappings"],"package");
 need(p.synthetic===true,"fictional packages only");validateRequest(p.request);
 need(Array.isArray(p.responses)&&Array.isArray(p.grants)&&Array.isArray(p.mappings),"arrays required");
 need(p.responses.length<=100&&p.grants.length<=1000&&p.mappings.length<=1000,"research fixture limits");
 for(const r of p.responses)validateResponse(r);
 for(const g of p.grants)validateGrant(g);
 const ids=new Set();
 for(const m of p.mappings){validateMapping(m);need(!ids.has(m.id),"duplicate mapping identity");ids.add(m.id)}
 return p;
}
