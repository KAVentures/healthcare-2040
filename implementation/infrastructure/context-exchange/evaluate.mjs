import {need,token,nat,exact,clone,canon,uniqueKey,refKey,logicalKey,subset,sorted,validatePackage,validateRequest,validateCode} from "./schema.mjs";

// A denial produces only requested source/category and abstract reason codes.
// The function never authenticates the caller or grants real access.
export function grantAt(grants,request,needRow){
 const matching=grants.filter(g=>g.recorded<=request.cutoff);
 const groups=new Map();
 for(const g of matching){
  if(!groups.has(g.id))groups.set(g.id,[]);
  groups.get(g.id).push(g);
 }
 const candidates=[];
 for(const [id,chain] of groups){
  chain.sort((a,b)=>a.revision-b.revision);
  // A grant's category history may change; only its latest current scope counts.
  if(!chain.some(g=>g.source===needRow.source&&g.subject===request.subject&&g.actor===request.actor&&g.purpose===request.purpose&&g.categories.includes(needRow.category)))continue;
  for(let i=0;i<chain.length;i++){
   const x=chain[i],prev=chain[i-1];
   if(x.revision!==(prev?prev.revision+1:1)||x.supersedes!==(prev?prev.revision:null)||prev&&x.recorded<prev.recorded)return {ok:false,reason:"invalid-grant-chain"};
   if(prev&&["source","subject","actor","purpose"].some(k=>prev[k]!==x[k]))return {ok:false,reason:"grant-identity-changed"};
   if(prev?.status==="revoked")return {ok:false,reason:"revoked-grant-reused"};
  }
  candidates.push(chain.at(-1));
 }
 if(candidates.length!==1)return {ok:false,reason:candidates.length?"ambiguous-grant":"no-grant"};
 const g=candidates[0];
 if(g.status!=="active")return {ok:false,reason:"grant-revoked"};
 if(request.cutoff<g.from||request.cutoff>g.until)return {ok:false,reason:"grant-outside-window"};
 if(!g.categories.includes(needRow.category))return {ok:false,reason:"grant-category-removed"};
 return {ok:true,grant:g};
}
export function normalizeRecord(x,mappings){
 function resolve(code){
  const found=mappings.filter(m=>m.context===x.category&&canon(m.source)===canon(code));
  if(found.length!==1)return {usable:false,reason:found.length?"ambiguous-map":"missing-map",mapping:null};
  const m=found[0];
  const mapping={id:m.id,revision:m.revision,relation:m.relation,target:m.target===null?null:clone(m.target)};
  return m.reviewed&&m.relation==="equal"?{usable:true,reason:null,mapping}:{usable:false,reason:!m.reviewed?"unreviewed-map":"non-equivalent-map",mapping};
 }
 const concept=resolve(x.code);
 const coded=x.value.kind==="code"?resolve(x.value.coding):null;
 const reasons=[concept.reason,coded?.reason].filter(Boolean);
 if(x.value.kind==="absent")reasons.push("explicit-value-absence");
 if(x.status==="retracted")reasons.push("retracted-record");
 return {
  ref:clone(x.ref),category:x.category,originalCode:clone(x.code),
  value:x.status==="retracted"?null:clone(x.value),
  effective:x.effective,recorded:x.recorded,status:x.status,
  supersedes:clone(x.supersedes),labels:sorted(x.labels),provenance:clone(x.provenance),
  conceptMapping:concept.mapping,valueMapping:coded?.mapping??null,
  usable:reasons.length===0,reasons
 };
}
export function currentRecords(records){
 const byRef=new Map(),groups=new Map();
 for(const x of records){
  const key=refKey(x.ref),logical=logicalKey(x.ref);
  if(byRef.has(key))return {ok:false,reason:"duplicate-record-version"};
  byRef.set(key,x);
  if(!groups.has(logical))groups.set(logical,[]);
  groups.get(logical).push(x);
 }
 const current=[],history=[];
 for(const xs of groups.values()){
  const roots=xs.filter(x=>x.supersedes===null);
  if(roots.length!==1)return {ok:false,reason:"missing-or-ambiguous-root"};
  const children=new Map();
  for(const x of xs){
   if(x.supersedes===null)continue;
   const prev=byRef.get(refKey(x.supersedes));
   if(!prev)return {ok:false,reason:"missing-predecessor"};
   if(prev.status==="retracted"||x.recorded<=prev.recorded)return {ok:false,reason:"invalid-record-revision"};
   const key=refKey(prev.ref);
   if(children.has(key))return {ok:false,reason:"revision-fork"};
   children.set(key,x);
  }
  let x=roots[0],n=0;
  while(x){
   history.push({ref:clone(x.ref),supersedes:clone(x.supersedes),status:x.status,recorded:x.recorded,provenance:clone(x.provenance),labels:sorted(x.labels)});
   n++;
   if(n>xs.length)return {ok:false,reason:"revision-cycle"};
   const next=children.get(refKey(x.ref));
   if(!next){current.push(x);break}
   x=next;
  }
  if(n!==xs.length)return {ok:false,reason:"disconnected-record-chain"};
 }
 return {ok:true,current:current.sort((a,b)=>refKey(a.ref).localeCompare(refKey(b.ref))),history:history.sort((a,b)=>refKey(a.ref).localeCompare(refKey(b.ref)))};
}
export function reject(needRow,state,reason){
 return {source:needRow.source,category:needRow.category,required:needRow.required,state,reason,declaredCoverage:false,usable:false,records:[],history:[],grant:null,asOf:null,limitations:[]};
}
export function evaluateNeed(p,n){
 const q=p.request,g=grantAt(p.grants,q,n);
 if(!g.ok)return reject(n,"restricted",g.reason);
 const rows=p.responses.filter(x=>x.source===n.source&&x.category===n.category&&x.request===q.id&&x.recorded<=q.cutoff);
 if(rows.length!==1)return reject(n,"unknown",rows.length?"ambiguous-response":"no-current-response");
 const r=rows[0];
 if(q.cutoff-r.asOf>n.maxAge)return reject(n,"unknown","stale-response");
 // Validate all included history, not merely the selected current record.
 if(r.records.some(x=>x.subject!==q.subject||x.ref.source!==n.source||x.category!==n.category))return reject(n,"unknown","identity-or-scope-mismatch");
 if(r.records.some(x=>x.recorded>r.asOf||x.provenance.recorded>r.asOf))return reject(n,"unknown","record-not-known-at-response");
 if(r.records.some(x=>!subset(x.labels,g.grant.allowedLabels)))return reject(n,"restricted","label-not-permitted");
 const chain=currentRecords(r.records);
 if(!chain.ok)return reject(n,"unknown",chain.reason);
 const current=chain.current.map(x=>normalizeRecord(x,p.mappings.filter(m=>m.revision===q.mappingRevision)));
 const declaredCoverage=r.state==="complete"||r.state==="empty";
 // Explicit empty means only "source declared no items in the bounded scope".
 // It does not imply absence of a clinical condition.
 const usable=declaredCoverage&&(r.state==="empty"||current.length>0&&current.every(x=>x.usable));
 return {source:n.source,category:n.category,required:n.required,state:r.state,reason:null,declaredCoverage,usable,records:current,history:chain.history,grant:{id:g.grant.id,revision:g.grant.revision,until:g.grant.until,labels:sorted(g.grant.allowedLabels)},asOf:r.asOf,limitations:sorted(r.limitations)};
}
export function evaluate(p){
 validatePackage(p);
 const q=p.request;
 const requested=new Set(q.needs.map(n=>uniqueKey([n.source,n.category])));
 // Report only a count, not the contents or identities of unsolicited responses.
 const unsolicited=p.responses.filter(x=>x.recorded<=q.cutoff&&(x.request!==q.id||!requested.has(uniqueKey([x.source,x.category])))).length;
 const rows=q.needs.map(n=>evaluateNeed(p,n)).sort((a,b)=>uniqueKey([a.source,a.category]).localeCompare(uniqueKey([b.source,b.category])));
 const required=rows.filter(x=>x.required);
 return {synthetic:true,contract:q.contract,orientation:q.orientation,request:q.id,subject:q.subject,actor:q.actor,purpose:q.purpose,cutoff:q.cutoff,mappingRevision:q.mappingRevision,
  rows,unsolicited,requiredCount:required.length,declaredCovered:required.filter(x=>x.declaredCoverage).length,usableCount:required.filter(x=>x.usable).length,
  allRequiredUsable:required.length>0&&required.every(x=>x.usable)&&unsolicited===0,clinicalAuthorization:false};
}
