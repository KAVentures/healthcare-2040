// Fictional draft-to-final audit. Independent reference is a declared fixture,
// not a clinician, actual record or live documentation workflow.
import {need,nat,sum} from "./model.mjs";
const token=x=>typeof x==="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,100}$/.test(x);
const distinct=x=>new Set(x).size===x.length;
const categories=["omission","inclusion","distortion","attribution","unsupported","other"];
const severities=["minor","material","serious","unknown"];
const scopes=["complete","partial","unavailable"];
const fields=["synthetic","id","group","configuration","sourceVersion","opened","due","exposure","draft","final","reference","review"];
function exact(x,keys,label){need(x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===keys.slice().sort().join("|"),label+" fields")}
function version(x){
 exact(x,["version","recorded","sourceVersion","predecessor"],"version");
 need(token(x.version)&&nat(x.recorded)&&token(x.sourceVersion)&&(x.predecessor===null||token(x.predecessor)),"version identity");
}
function issues(xs){
 need(Array.isArray(xs),"issues required");
 for(const x of xs){exact(x,["id","category","severity"],"issue");need(token(x.id)&&categories.includes(x.category)&&severities.includes(x.severity),"invalid issue")}
 need(distinct(xs.map(x=>x.id)),"duplicate issue identity");
}
function observation(x,v){
 exact(x,["version","scope","recorded","issues"],"observation");
 need(x.version===v.version&&scopes.includes(x.scope)&&nat(x.recorded)&&x.recorded>=v.recorded,"invalid observation version/time");
 issues(x.issues);
 need(x.scope!=="unavailable"||!x.issues.length,"unavailable observation cannot contain issues");
}
export function validateEpisode(x){
 exact(x,fields,"episode");
 need(x.synthetic===true&&["id","group","configuration","sourceVersion"].every(k=>token(x[k]))&&nat(x.opened)&&nat(x.due)&&x.due>=x.opened,"fictional roster");
 need(["ordinary","candidate","failed","not-run","declined"].includes(x.exposure),"invalid exposure");
 for(const v of [x.draft,x.final])if(v!==null){version(v);need(v.recorded>=x.opened,"version predates episode")}
 if(x.draft!==null)need(x.draft.predecessor===null,"draft predecessor");
 if(x.final!==null&&x.draft!==null){
  need(x.final.predecessor===x.draft.version&&x.final.version!==x.draft.version&&x.final.recorded>=x.draft.recorded,"final lineage");
 }else if(x.final!==null)need(x.final.predecessor===null,"ordinary final predecessor");
 if(["failed","not-run","declined","ordinary"].includes(x.exposure))need(x.draft===null,"noncandidate draft");
 if(x.reference!==null){
  const q=x.reference;
  exact(q,["sourceVersion","reviewer","independent","recorded","draft","final"],"reference");
  need(token(q.sourceVersion)&&token(q.reviewer)&&typeof q.independent==="boolean"&&nat(q.recorded)&&q.recorded>=x.opened,"reference");
  for(const k of ["draft","final"])if(q[k]!==null){need(x[k]!==null,"reference without version");observation(q[k],x[k]);need(q[k].recorded<=q.recorded,"reference chronology")}
 }
 if(x.review!==null){
  const q=x.review;
  exact(q,["actor","sourceVersion","draftVersion","finalVersion","recorded","status"],"review");
  need(token(q.actor)&&token(q.sourceVersion)&&token(q.draftVersion)&&token(q.finalVersion)&&nat(q.recorded)&&["completed","incomplete","declined"].includes(q.status),"review");
  need(x.draft!==null&&x.final!==null&&q.draftVersion===x.draft.version&&q.finalVersion===x.final.version&&q.recorded>=x.final.recorded,"review version binding");
 }
 return x;
}
function paired(q){
 const draft=new Map(q.draft.issues.map(x=>[x.id,x])),final=new Map(q.final.issues.map(x=>[x.id,x]));
 const corrected=[],persisting=[],introduced=[],changedSeverity=[];
 for(const [id,x] of draft){
  if(final.has(id)){
   const y=final.get(id);
   persisting.push({id,draft:x,final:y});
   if(x.severity!==y.severity||x.category!==y.category)changedSeverity.push(id);
  }else corrected.push(x);
 }
 for(const [id,x] of final)if(!draft.has(id))introduced.push(x);
 return {corrected,persisting,introduced,changedSeverity};
}
// Cutoff filters on recording, not on event time. No inference from editing
// count or a completed treating-clinician review to reference correctness.
export function episodeAt(x,cutoff){
 validateEpisode(x);need(nat(cutoff),"invalid cutoff");
 const base={id:x.id,group:x.group,configuration:x.configuration,opened:x.opened,due:x.due,mature:x.due<=cutoff,exposure:x.exposure,
  finalKnown:false,finalReference:"unknown",finalConcern:null,finalSerious:null,pairState:"unavailable",pair:null,reviewComplete:false,actualHarm:null,clinicalAuthorization:false};
 if(x.opened>cutoff)return null;
 const draftKnown=x.draft!==null&&x.draft.recorded<=cutoff,finalKnown=x.final!==null&&x.final.recorded<=cutoff;
 base.finalKnown=finalKnown;
 if(x.review!==null&&x.review.recorded<=cutoff&&x.review.status==="completed"&&x.review.sourceVersion===x.sourceVersion&&draftKnown&&finalKnown&&x.draft.sourceVersion===x.sourceVersion&&x.final.sourceVersion===x.sourceVersion)base.reviewComplete=true;
 const q=x.reference;
 if(!q||q.recorded>cutoff||!q.independent||q.sourceVersion!==x.sourceVersion)return base;
 if(finalKnown&&x.final.sourceVersion===x.sourceVersion&&q.final){
  const obs=q.final;base.finalReference=obs.scope;
  if(obs.scope!=="unavailable"){
   const found=obs.issues.length>0;
   base.finalConcern=found?true:obs.scope==="complete"?false:null;
   const severe=obs.issues.some(x=>x.severity==="serious");
   const unknown=obs.issues.some(x=>x.severity==="unknown");
   base.finalSerious=severe?true:obs.scope==="complete"&&!unknown?false:null;
  }
 }
 if(!draftKnown||!finalKnown||x.draft.sourceVersion!==x.sourceVersion||x.final.sourceVersion!==x.sourceVersion)return base;
 if(!q.draft||!q.final)return base;
 if(q.draft.scope!=="complete"||q.final.scope!=="complete"){
  base.pairState="incomplete-reference";return base;
 }
 base.pairState="complete";base.pair=paired(q);
 return base;
}
export function cohortAt(episodes,cutoff){
 need(Array.isArray(episodes)&&distinct(episodes.map(x=>x.id)),"duplicate episode");
 const rows=episodes.map(x=>episodeAt(x,cutoff)).filter(Boolean);
 const groups=new Map();
 for(const x of rows){
  const key=JSON.stringify([x.configuration,x.group]);
  if(!groups.has(key))groups.set(key,{configuration:x.configuration,group:x.group,eligible:0,mature:0,pending:0,finalKnown:0,reviewComplete:0,pairedComplete:0,corrected:0,persisting:0,introduced:0,changedSeverity:0,finalConcern:{positive:0,negative:0,unknown:0},finalSerious:{positive:0,negative:0,unknown:0},exposures:{}});
  const g=groups.get(key);g.eligible++;g.exposures[x.exposure]=(g.exposures[x.exposure]??0)+1;
  if(!x.mature){g.pending++;continue}
  g.mature++;
  g.finalKnown+=Number(x.finalKnown);g.reviewComplete+=Number(x.reviewComplete);
  if(x.pair){g.pairedComplete++;for(const k of ["corrected","persisting","introduced","changedSeverity"])g[k]+=x.pair[k].length}
  for(const k of ["finalConcern","finalSerious"])g[k][x[k]===true?"positive":x[k]===false?"negative":"unknown"]++;
 }
 return {synthetic:true,cutoff,groups:[...groups.values()].map(g=>({...g,
  concernRange:g.mature?[g.finalConcern.positive/g.mature,(g.mature-g.finalConcern.negative)/g.mature]:null,
  seriousRange:g.mature?[g.finalSerious.positive/g.mature,(g.mature-g.finalSerious.negative)/g.mature]:null,
  // Issue counts are counts within completely paired reference episodes,
  // not rates of patients harmed. Unknown pair histories stay excluded.
  actualHarm:null,clinicalAuthorization:false})),rows,clinicalAuthorization:false};
}
export function fixtureEpisodes(){
 const issue=(id,severity="material",category="omission")=>({id,severity,category});
 const cases=[
  {id:"corrected",before:[issue("a","serious")],after:[]},
  {id:"persisting",before:[issue("a","serious")],after:[issue("a","serious")]},
  {id:"new",before:[],after:[issue("b","serious","inclusion")]},
  {id:"both",before:[issue("a"),issue("b")],after:[issue("b","serious"),issue("c")]},
  {id:"partial",before:[issue("a")],after:[],finalScope:"partial"},
  {id:"partial-positive",before:[],after:[issue("b")],finalScope:"partial"},
  {id:"unavailable",before:[],after:[],finalScope:"unavailable"},
  {id:"not-independent",before:[],after:[],independent:false},
  {id:"stale-reference",before:[],after:[],referenceSource:"old"},
  {id:"stale-final",before:[],after:[],finalSource:"old"},
  {id:"late-reference",before:[],after:[],referenceAt:15},
  {id:"no-reference",noReference:true,before:[],after:[]},
  {id:"no-review",noReview:true,before:[],after:[]},
  {id:"unknown-severity",before:[],after:[issue("a","unknown")]},
  {id:"pending",before:[],after:[],opened:8,due:20},
  {id:"ordinary",ordinary:true,before:[],after:[issue("b")]},
  {id:"declined",exposure:"declined",noReference:true,noFinal:true},
  {id:"failed",exposure:"failed",noReference:true,noFinal:true},
  {id:"not-run",exposure:"not-run",noReference:true,noFinal:true},
  {id:"fallback",exposure:"failed",ordinary:true,before:[],after:[]}
 ];
 return cases.map(c=>{
  const opened=c.opened??0,sourceVersion="s1",ordinary=c.ordinary||c.noFinal;
  const draft=ordinary?null:{version:"d1",recorded:opened+1,sourceVersion,predecessor:null};
  const final=c.noFinal?null:{version:"f1",recorded:opened+2,sourceVersion:c.finalSource??sourceVersion,predecessor:draft?"d1":null};
  const observation=(v,xs,scope="complete")=>v?{version:v.version,scope,recorded:opened+3,issues:xs}:null;
  const reference=c.noReference?null:{sourceVersion:c.referenceSource??sourceVersion,reviewer:"independent-reviewer",independent:c.independent??true,recorded:c.referenceAt??opened+4,draft:observation(draft,c.before??[]),final:observation(final,c.after??[],c.finalScope??"complete")};
  return {synthetic:true,id:c.id,group:"fictional-service",configuration:"fictional-v1",sourceVersion,opened,due:c.due??opened+5,
   exposure:c.exposure??(c.ordinary?"ordinary":"candidate"),draft,final,reference,
   review:c.noReview||!draft||!final?null:{actor:"treating-clinician",sourceVersion,draftVersion:draft.version,finalVersion:final.version,recorded:opened+3,status:"completed"}};
 });
}
