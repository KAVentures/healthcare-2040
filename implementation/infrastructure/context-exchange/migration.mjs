import {need,exact,clone,canon,uniqueKey,refKey,validatePackage,validateRequest,validateResponse,validateRecord,validateGrant,validateMapping} from "./schema.mjs";
import {evaluate} from "./evaluate.mjs";

// These encodings are invented, independent research fixture formats.
// Neither is a FHIR serialization or a real vendor interface.
export const A="fictional-object-export/0.1";
export const B="fictional-relational-export/0.1";
const columns={
 need:["source","category","required","maxAge"],
 response:["source","category","request","state","asOf","recorded","limitations"],
 record:["responseKey","ref","subject","category","code","value","effective","recorded","status","supersedes","labels","provenance"],
 grant:["id","revision","subject","actor","purpose","source","categories","allowedLabels","from","until","recorded","status","supersedes"],
 mapping:["id","source","target","relation","reviewed","revision","context"]
};
function pack(obj,keys){return keys.map(k=>clone(obj[k]))}
function unpack(row,keys){
 need(Array.isArray(row)&&row.length===keys.length,"relational row width mismatch");
 return Object.fromEntries(keys.map((k,i)=>[k,clone(row[i])]));
}
function responseKey(r){return uniqueKey([r.request,r.source,r.category,r.recorded,r.asOf])}
function orderKey(x){return canon(x)}
function sortedObjects(xs){return xs.slice().sort((a,b)=>orderKey(a).localeCompare(orderKey(b)))}
function sortPackage(p){
 const x=clone(p);
 x.request.needs=sortedObjects(x.request.needs);
 x.responses=sortedObjects(x.responses.map(r=>({...r,limitations:r.limitations.slice().sort(),records:sortedObjects(r.records.map(z=>({...z,labels:z.labels.slice().sort()})))})));
 x.grants=sortedObjects(x.grants.map(g=>({...g,categories:g.categories.slice().sort(),allowedLabels:g.allowedLabels.slice().sort()})));
 x.mappings=sortedObjects(x.mappings);
 return x;
}
export function encodeA(p){
 validatePackage(p);
 return {format:A,synthetic:true,body:clone(p)};
}
export function decodeA(x){
 exact(x,["format","synthetic","body"],"object export");
 need(x.format===A&&x.synthetic===true,"object export version");
 return clone(validatePackage(x.body));
}
export function encodeB(p){
 validatePackage(p);
 const {needs,...header}=p.request;
 const seen=new Set(),responses=[],records=[];
 for(const r of p.responses){
  const key=responseKey(r);
  need(!seen.has(key),"ambiguous relational response key");
  seen.add(key);
  responses.push([key,...pack(r,columns.response)]);
  for(const z of r.records)records.push(pack({responseKey:key,...z},columns.record));
 }
 return {format:B,synthetic:true,header:clone(header),needs:needs.map(n=>pack(n,columns.need)),responses,records,grants:p.grants.map(g=>pack(g,columns.grant)),mappings:p.mappings.map(m=>pack(m,columns.mapping))};
}
export function decodeB(x){
 exact(x,["format","synthetic","header","needs","responses","records","grants","mappings"],"relational export");
 need(x.format===B&&x.synthetic===true,"relational export version");
 for(const k of ["needs","responses","records","grants","mappings"])need(Array.isArray(x[k]),"missing table");
 exact(x.header,["contract","orientation","synthetic","id","subject","actor","purpose","cutoff","mappingRevision"],"relational header");
 const request={...clone(x.header),needs:x.needs.map(n=>unpack(n,columns.need))};
 validateRequest(request);
 const responses=[],byKey=new Map();
 for(const row of x.responses){
  need(Array.isArray(row)&&row.length===columns.response.length+1,"response row width");
  const [key,...cells]=row;
  const r={synthetic:true,...unpack(cells,columns.response),records:[]};
  need(key===responseKey(r)&&!byKey.has(key),"duplicate or invalid response key");
  byKey.set(key,r);responses.push(r);
 }
 for(const row of x.records){
  const {responseKey:key,...z}=unpack(row,columns.record);
  need(byKey.has(key),"orphan record");
  const item={synthetic:true,...z};validateRecord(item);
  byKey.get(key).records.push(item);
 }
 const grants=x.grants.map(row=>({synthetic:true,...unpack(row,columns.grant)}));
 const mappings=x.mappings.map(row=>({synthetic:true,...unpack(row,columns.mapping)}));
 return validatePackage({synthetic:true,request,responses,grants,mappings});
}
export function decode(x){
 if(x?.format===A)return decodeA(x);
 if(x?.format===B)return decodeB(x);
 throw Error("unsupported export version");
}
function indexRows(xs,key){
 const m=new Map();
 for(const x of xs){const k=key(x);if(!m.has(k))m.set(k,[]);m.get(k).push(x)}
 return m;
}
function compareCollections(a,b,key,scope){
 const left=indexRows(a,key),right=indexRows(b,key),issues=[];
 for(const k of new Set([...left.keys(),...right.keys()])){
  const l=left.get(k)??[],r=right.get(k)??[];
  if(l.length!==1||r.length!==1){
   issues.push({scope,kind:l.length===0?"unexpected":r.length===0?"missing":"ambiguous",sourceCount:l.length,targetCount:r.length});
   continue;
  }
  if(canon(l[0])!==canon(r[0]))issues.push({scope,kind:"changed",sourceCount:1,targetCount:1});
 }
 return issues;
}
// This privileged synthetic archive comparison is deliberately separate from
// context evaluation. It does NOT grant access to historic or hidden values.
// Reports omit actual values, IDs and denied record contents.
export function compareArchives(source,target){
 validatePackage(source);validatePackage(target);
 const a=sortPackage(source),b=sortPackage(target),issues=[];
 if(canon(a.request)!==canon(b.request))issues.push({scope:"request",kind:"changed"});
 issues.push(...compareCollections(a.responses.map(({records,...x})=>x),b.responses.map(({records,...x})=>x),responseKey,"response"));
 const flatten=p=>p.responses.flatMap(r=>r.records.map(x=>({response:responseKey(r),...x})));
 issues.push(...compareCollections(flatten(a),flatten(b),x=>uniqueKey([x.response,refKey(x.ref)]),"record-history"));
 issues.push(...compareCollections(a.grants,b.grants,x=>uniqueKey([x.id,x.revision]),"grant-history"));
 issues.push(...compareCollections(a.mappings,b.mappings,x=>x.id,"mapping"));
 return {synthetic:true,archiveEquivalent:issues.length===0,issues,authorization:false};
}
export function migrationAudit(sourceWire,targetWire){
 let source,target;
 try{source=decode(sourceWire)}catch{return {synthetic:true,pass:false,stage:"source-decode",archiveEquivalent:false,manifestEquivalent:false,authorization:false}}
 try{target=decode(targetWire)}catch{return {synthetic:true,pass:false,stage:"target-decode",archiveEquivalent:false,manifestEquivalent:false,authorization:false}}
 const archival=compareArchives(source,target);
 const first=evaluate(source),second=evaluate(target);
 const manifestEquivalent=canon(first)===canon(second);
 // An identical unusable snapshot can pass fidelity but is not fit for clinical use.
 return {synthetic:true,pass:archival.archiveEquivalent&&manifestEquivalent,stage:"compared",archiveEquivalent:archival.archiveEquivalent,manifestEquivalent,issues:archival.issues,sourceAllRequiredUsable:first.allRequiredUsable,targetAllRequiredUsable:second.allRequiredUsable,authorization:false};
}
