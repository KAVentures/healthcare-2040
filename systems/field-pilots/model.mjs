export const gates=["clinical-scope","ordinary-alternative","information-permissions","technical-integrity","receiving-capacity","patient-access","independent-safety","finance-sustainability","evaluation-governance"];
export const contexts=["germany","singapore","japan","india","remote-catchment","district-hub"];
export const signatureFields=["construct","unit","cohort","origin","horizon","reference","intercurrent","missingness","direction"];

export function must(x,m){if(!x)throw Error(m)}

export function str(x){return typeof x==="string"&&x.trim().length>0}

export function nat(x){return Number.isSafeInteger(x)&&x>=0}

export function validateStudy(s){
 must(s&&s.synthetic===true&&str(s.id)&&contexts.includes(s.context)&&str(s.site)&&str(s.version)&&str(s.owner)&&str(s.workflow)&&str(s.comparator),"invalid fictional study");
 must(s.endpoint&&signatureFields.every(k=>k==="horizon"?nat(s.endpoint[k])&&s.endpoint[k]>0:str(s.endpoint[k])),"invalid endpoint signature");
 must(["benefit","harm"].includes(s.endpoint.direction),"invalid direction");
 must(Array.isArray(s.arms)&&s.arms.length>=2&&s.arms.every(str)&&new Set(s.arms).size===s.arms.length&&s.arms.includes(s.comparator),"invalid arms");
 return s;
}

export function validateEvidence(x,studies){
 must(x&&x.synthetic===true&&str(x.id)&&studies.has(x.study)&&gates.includes(x.gate)&&str(x.version)&&str(x.actor)&&str(x.reviewer)&&str(x.ref),"invalid fictional evidence");
 must(nat(x.observed)&&nat(x.recorded)&&x.recorded>=x.observed&&nat(x.validUntil)&&x.validUntil>=x.observed,"invalid evidence time");
 must(["local-observation","national-policy","synthetic-test","local-independent-review"].includes(x.kind),"invalid evidence kind");
 must(["pass","fail","insufficient","retracted"].includes(x.status),"invalid evidence status");
 must(x.supersedes===null||str(x.supersedes),"invalid supersedes");
 return x;
}

export function registry(studies){
 must(Array.isArray(studies)&&studies.length>0,"studies required");
 const out=new Map();
 for(const s of studies){validateStudy(s);must(!out.has(s.id),"duplicate study");out.set(s.id,s)}
 return out;
}

export function readiness(studies,evidence,cutoff){
 must(nat(cutoff)&&Array.isArray(evidence),"invalid cutoff/evidence");
 const m=registry(studies),ids=new Set(),latest=new Map(),blocked=[];
 for(const x of evidence){validateEvidence(x,m);must(!ids.has(x.id),"duplicate evidence id");ids.add(x.id)}
 for(const x of [...evidence].sort((a,b)=>a.recorded-b.recorded||a.observed-b.observed||a.id.localeCompare(b.id))){
  if(x.recorded>cutoff)break;
  const s=m.get(x.study),key=x.study+":"+x.gate,prior=latest.get(key);
  let reason=null;
  if(x.version!==s.version)reason="version-mismatch";
  else if(x.supersedes!==(prior?.id??null))reason="unmatched-supersession";
  else if(prior&&x.observed<prior.observed)reason="observation-order";
  else if(x.actor===x.reviewer||x.reviewer===s.owner)reason="review-not-independent";
  else if(x.kind!=="local-independent-review"&&x.status==="pass")reason="nonlocal-or-unreviewed-pass";
  if(reason){blocked.push({id:x.id,reason});continue}
  latest.set(key,x);
 }
 const rows=studies.map(s=>{
  const assessments=gates.map(gate=>{
   const e=latest.get(s.id+":"+gate);
   const state=!e?"missing":e.status==="retracted"?"retracted":e.status==="fail"?"fail":e.validUntil<cutoff?"expired":e.status==="pass"?"declared-pass":"insufficient";
   return {gate,state,evidence:e?.id??null};
  });
  return {study:s.id,context:s.context,version:s.version,assessments,allDeclaredPass:assessments.every(x=>x.state==="declared-pass"),liveAuthorization:false};
 });
 return {cutoff,rows,blocked};
}

export function validateCohort(rows,studies){
 must(Array.isArray(rows),"cohort required");const m=new Map();
 for(const x of rows){
  const s=studies.get(x.study);
  must(x.synthetic===true&&str(x.id)&&!m.has(x.id)&&s&&s.arms.includes(x.arm)&&str(x.stratum)&&nat(x.opened),"invalid cohort row");
  m.set(x.id,x);
 }
 return m;
}

export function outcomeSnapshot(studies,roster,events,cutoff){
 must(nat(cutoff)&&Array.isArray(events),"invalid cutoff/events");
 const reg=registry(studies),cohort=validateCohort(roster,reg),ids=new Set(),current=new Map(),blocked=[];
 for(const e of events){
  must(e.synthetic===true&&str(e.id)&&!ids.has(e.id)&&cohort.has(e.caseId),"invalid event id");ids.add(e.id);
  must(str(e.version)&&str(e.actor)&&str(e.reviewer)&&str(e.ref)&&nat(e.observed)&&nat(e.recorded)&&e.recorded>=e.observed,"invalid outcome event");
  must(["positive","negative","unknown","retracted"].includes(e.status)&&(e.supersedes===null||str(e.supersedes)),"invalid outcome status");
 }
 for(const e of [...events].sort((a,b)=>a.recorded-b.recorded||a.observed-b.observed||a.id.localeCompare(b.id))){
  if(e.recorded>cutoff)break;
  const x=cohort.get(e.caseId),s=reg.get(x.study),old=current.get(x.id),due=x.opened+s.endpoint.horizon;
  let reason=null;
  if(e.version!==s.version)reason="version-mismatch";
  else if(e.actor===e.reviewer||e.reviewer===s.owner)reason="nonindependent-adjudication";
  else if(e.supersedes!==(old?.id??null))reason="unmatched-supersession";
  else if(e.observed<x.opened||old&&e.observed<old.observed)reason="invalid-observation-order";
  else if(e.status==="negative"&&e.observed!==due)reason="negative-not-at-horizon";
  else if(e.status==="positive"&&e.observed>due)reason="positive-after-horizon";
  if(reason){blocked.push({id:e.id,reason});continue}
  current.set(x.id,e);
 }
 const rows=[];
 for(const x of roster){
  if(x.opened>cutoff)continue;
  const s=reg.get(x.study),e=current.get(x.id),mature=cutoff>=x.opened+s.endpoint.horizon;
  const status=!mature?"pending":e?.status==="positive"?"positive":e?.status==="negative"?"negative":"unknown";
  rows.push({...x,mature,status,evidence:e?.id??null});
 }
 return {cutoff,rows,blocked};
}

export function aggregate(rows){
 const m=new Map();
 for(const x of rows){
  const key=JSON.stringify([x.study,x.arm,x.stratum]);
  if(!m.has(key))m.set(key,{study:x.study,arm:x.arm,stratum:x.stratum,eligible:0,mature:0,pending:0,positive:0,negative:0,unknown:0});
  const g=m.get(key);g.eligible++;g[x.status]++;g.mature+=Number(x.mature);
 }
 return [...m.values()].map(g=>({...g,range:g.mature?[g.positive/g.mature,(g.positive+g.unknown)/g.mature]:null}));
}

export function overall(rows,study,arm){
 const a=rows.filter(x=>x.study===study&&x.arm===arm);
 const mature=a.filter(x=>x.mature),p=mature.filter(x=>x.status==="positive").length,n=mature.filter(x=>x.status==="negative").length,u=mature.length-p-n;
 return {eligible:a.length,mature:mature.length,positive:p,negative:n,unknown:u,range:mature.length?[p/mature.length,(p+u)/mature.length]:null};
}

export function comparability(a,b){
 validateStudy(a);validateStudy(b);
 const differences=[];
 for(const k of signatureFields)if(a.endpoint[k]!==b.endpoint[k])differences.push("endpoint:"+k);
 for(const k of ["workflow","version","comparator"])if(a[k]!==b[k])differences.push(k);
 if(a.arms.slice().sort().join("|")!==b.arms.slice().sort().join("|"))differences.push("arms");
 return {structurallyComparable:differences.length===0,differences,causalTransportEstablished:false};
}

export function difference(a,b){return a&&b?[b[0]-a[1],b[1]-a[0]]:null}

export function comparison(studies,rows,aId,bId,arm){
 const m=registry(studies),a=m.get(aId),b=m.get(bId);
 must(a&&b&&a.id!==b.id&&str(arm),"distinct known studies required");
 const check=comparability(a,b);
 if(!check.structurallyComparable||!a.arms.includes(arm)||!b.arms.includes(arm)||arm===a.comparator)return {...check,permitted:false,reason:"incompatible-structural-definitions-or-arm",difference:null};
 const ac=overall(rows,a.id,a.comparator),at=overall(rows,a.id,arm),bc=overall(rows,b.id,b.comparator),bt=overall(rows,b.id,arm);
 const dA=difference(ac.range,at.range),dB=difference(bc.range,bt.range);
 return {...check,permitted:!!dA&&!!dB,reference:{study:a.id,comparator:ac,candidate:at,recordedStateDifference:dA},target:{study:b.id,comparator:bc,candidate:bt,recordedStateDifference:dB},difference:difference(dA,dB),note:"Logical descriptive bounds, not causal effects, sampling intervals, or country ranking."};
}
