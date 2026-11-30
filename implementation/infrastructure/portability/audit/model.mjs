export function audit(source,target){
 const findings=[];const add=(code,path)=>findings.push({code,path});
 const validId=x=>typeof x==="string"&&/^[A-Za-z0-9._:-]+$/.test(x);
 const fields={records:["id","subject","codeSystem","code","unit","value","status","effectiveTime","version","provenance"],obligations:["id","subject","owner","status","version","recordIds"],grants:["id","role","purpose","subject","operations","active"]};
 function index(snapshot,label){
  const out={};
  if(!snapshot||typeof snapshot!=="object"||Array.isArray(snapshot)){add("INVALID_SNAPSHOT",label);return null;}
  for(const [kind,required] of Object.entries(fields)){
   const map=new Map();out[kind]=map;
   if(!Array.isArray(snapshot[kind])){add("MISSING_COLLECTION",`${label}.${kind}`);continue;}
   for(const [i,row] of snapshot[kind].entries()){
    const path=`${label}.${kind}[${i}]`;
    if(!row||typeof row!=="object"||Array.isArray(row)||!validId(row.id)){add("INVALID_ROW",path);continue;}
    if(map.has(row.id)){add("DUPLICATE_ID",`${label}.${kind}.${row.id}`);continue;}
    map.set(row.id,row);
    for(const k of required)if(!Object.hasOwn(row,k))add("MISSING_FIELD",`${path}.${k}`);
    for(const k of Object.keys(row))if(!required.includes(k))add("UNMAPPED_FIELD",`${path}.${k}`);
    for(const k of required.filter(k=>!["value","version","recordIds","operations","active"].includes(k)))if(typeof row[k]!=="string"||!row[k].trim())add("INVALID_FIELD",`${path}.${k}`);
    if(kind!=="grants"&&(!Number.isSafeInteger(row.version)||row.version<1))add("INVALID_VERSION",path);
    if(kind==="records"&&!(typeof row.value==="string"||(typeof row.value==="number"&&Number.isFinite(row.value))))add("INVALID_VALUE",path);
    if(kind==="grants"&&typeof row.active!=="boolean")add("INVALID_ACTIVE_FLAG",path);
    for(const k of ["recordIds","operations"].filter(k=>required.includes(k))){
     if(!Array.isArray(row[k])||row[k].some(x=>!validId(x))||new Set(row[k]).size!==row[k].length)add("INVALID_SET",`${path}.${k}`);
    }
   }
  }
  for(const [id,task] of out.obligations)if(Array.isArray(task.recordIds))for(const r of task.recordIds){
   const rec=out.records.get(r);
   if(!rec)add("DANGLING_REFERENCE",`${label}.obligations.${id}.${r}`);
   else if(rec.subject!==task.subject)add("CROSS_SUBJECT_REFERENCE",`${label}.obligations.${id}.${r}`);
  }
  return out;
 }
 const a=index(source,"source"),b=index(target,"target");
 if(a&&b)for(const [kind,required] of Object.entries(fields)){
  for(const [id,row] of a[kind]){
   const other=b[kind].get(id),prefix=`${kind}.${id}`;
   if(!other){add("MISSING_TARGET_ROW",prefix);continue;}
   for(const key of required){
    const l=row[key],r=other[key];
    const equal=Array.isArray(l)&&Array.isArray(r)?JSON.stringify([...l].sort())===JSON.stringify([...r].sort()):Object.is(l,r);
    if(!equal)add(kind==="grants"?"PERMISSION_MISMATCH":"SEMANTIC_MISMATCH",`${prefix}.${key}`);
   }
  }
  for(const id of b[kind].keys())if(!a[kind].has(id))add("UNEXPECTED_TARGET_ROW",`${kind}.${id}`);
 }
 return {notice:"Synthetic semantic contract only; no FHIR conformance, clinical safety, legal compliance or release decision.",passed:findings.length===0,findings:findings.sort((a,b)=>(a.path+a.code).localeCompare(b.path+b.code))};
}

export function fixture(){return {records:[{id:"r1",subject:"fiction-a",codeSystem:"fictional",code:"X1",unit:"unit-a",value:12,status:"final",effectiveTime:"2030-01-01T10:00:00Z",version:2,provenance:"fiction-source-v2"},{id:"r2",subject:"fiction-b",codeSystem:"fictional",code:"X2",unit:"unit-b",value:"unknown",status:"amended",effectiveTime:"2030-01-01T11:00:00Z",version:3,provenance:"fiction-source-v3"}],obligations:[{id:"t1",subject:"fiction-a",owner:"fiction-team",status:"accepted",version:1,recordIds:["r1"]}],grants:[{id:"g1",role:"fiction-reviewer",purpose:"fiction-care",subject:"fiction-a",operations:["read"],active:true},{id:"g2",role:"fiction-reviewer",purpose:"fiction-care",subject:"fiction-b",operations:["read"],active:false}]};}

export function verify(){
 const source=fixture(),clone=x=>JSON.parse(JSON.stringify(x));let checks=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m)};
 ck(audit(source,clone(source)).passed,"identity");
 const shuffled=clone(source);shuffled.records.reverse();shuffled.grants.reverse();ck(audit(source,shuffled).passed,"row order");
 const cases=[
 ["missing record",x=>x.records.pop(),"MISSING_TARGET_ROW"],
 ["unexpected record",x=>x.records.push({...x.records[0],id:"r3"}),"UNEXPECTED_TARGET_ROW"],
 ["duplicate",x=>x.records.push(x.records[0]),"DUPLICATE_ID"],
 ["unit",x=>x.records[0].unit="other-unit","SEMANTIC_MISMATCH"],
 ["status",x=>x.records[0].status="preliminary","SEMANTIC_MISMATCH"],
 ["provenance",x=>delete x.records[0].provenance,"MISSING_FIELD"],
 ["version",x=>x.records[0].version=1,"SEMANTIC_MISMATCH"],
 ["subject",x=>x.records[0].subject="fiction-b","CROSS_SUBJECT_REFERENCE"],
 ["dangling",x=>x.obligations[0].recordIds=["r9"],"DANGLING_REFERENCE"],
 ["owner",x=>x.obligations[0].owner="other-team","SEMANTIC_MISMATCH"],
 ["status sent versus accepted",x=>x.obligations[0].status="sent","SEMANTIC_MISMATCH"],
 ["privilege expanded",x=>x.grants[0].operations.push("write"),"PERMISSION_MISMATCH"],
 ["revoked grant reactivated",x=>x.grants[1].active=true,"PERMISSION_MISMATCH"],
 ["duplicate operation",x=>x.grants[0].operations.push("read"),"INVALID_SET"],
 ["new grant",x=>x.grants.push({...x.grants[0],id:"g3"}),"UNEXPECTED_TARGET_ROW"],
 ["unmapped field",x=>x.records[0].extra="unknown","UNMAPPED_FIELD"],
 ["missing collection",x=>delete x.obligations,"MISSING_COLLECTION"],
 ["invalid version",x=>x.obligations[0].version=0,"INVALID_VERSION"],
 ["invalid grant flag",x=>x.grants[0].active="true","INVALID_ACTIVE_FLAG"]
 ];
 const results=[];for(const [name,mutate,code] of cases){const target=clone(source);mutate(target);const r=audit(source,target);ck(!r.passed,name);ck(r.findings.some(f=>f.code===code),name+" code");results.push({name,expectedCode:code,report:r});}
 return {checks,results};
}
