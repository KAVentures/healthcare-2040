// Research-only structural exercise-evidence checker. No clinical authorization.
function evaluate(plan, records){
 const fail=m=>{throw Error(m)};
 const obj=(v,m)=>{if(!v||typeof v!=="object"||Array.isArray(v))fail(m)};
 const fields=(v,keys,m)=>{obj(v,m);if(Object.keys(v).sort().join("|")!==[...keys].sort().join("|"))fail("unexpected fields: "+m)};
 const str=(v,m)=>{if(typeof v!=="string"||!v.trim()||v!==v.trim()||v.length>200)fail("invalid "+m)};
 const bool=(v,m)=>{if(typeof v!=="boolean")fail("invalid "+m)};
 const ids=(v,m)=>{if(!Array.isArray(v)||v.length>64)fail("invalid "+m);for(const x of v)str(x,m);if(new Set(v).size!==v.length)fail("duplicate "+m);return [...v].sort()};
 const scopeKeys=["release","site","role","shift","task","faults"];
 function scope(v){fields(v,scopeKeys,"scope");for(const k of scopeKeys.filter(x=>x!=="faults"))str(v[k],k);return JSON.stringify([v.release,v.site,v.role,v.shift,v.task,ids(v.faults,"faults")])}
 fields(plan,["schema","claims"],"plan");if(plan.schema!==1||!Array.isArray(plan.claims)||!plan.claims.length||plan.claims.length>1000)fail("invalid plan");
 if(!Array.isArray(records)||records.length>10000)fail("invalid records");
 const claimIds=new Set(),known=new Map(),eventIds=new Set();
 const claims=plan.claims.map(c=>{
  fields(c,["id","scope","requiredEvidence"],"claim");str(c.id,"claim id");
  if(claimIds.has(c.id))fail("duplicate claim id");claimIds.add(c.id);
  const k=scope(c.scope),required=ids(c.requiredEvidence,"required evidence");
  if(!required.length)fail("empty evidence requirement");
  const x={id:c.id,k,required};const list=known.get(k)??[];list.push(x);known.set(k,list);return x;
 });
 const evidence=records.map(r=>{
  fields(r,["id","scope","sequence","exercise","status","faultsActuallyRepresented","evidence","operator","reviewer","isolated","ordinaryCareProtected","deviations","supersedes"],"record");
  str(r.id,"record id");if(eventIds.has(r.id))fail("duplicate record id");eventIds.add(r.id);
  const k=scope(r.scope);str(r.exercise,"exercise id");
  if(!Number.isSafeInteger(r.sequence)||r.sequence<1)fail("invalid sequence");
  if(!["demonstrated","failed","unresolved","stopped"].includes(r.status))fail("invalid status");
  ids(r.faultsActuallyRepresented,"represented faults");ids(r.evidence,"evidence");ids(r.deviations,"deviations");ids(r.supersedes,"supersedes");
  str(r.operator,"operator");str(r.reviewer,"reviewer");bool(r.isolated,"isolated");bool(r.ordinaryCareProtected,"ordinary care");
  return {...r,k};
 }).sort((a,b)=>a.sequence-b.sequence);
 const byId=new Map(),retired=new Set(),seq=new Set();
 // Supersession is evidence governance only: a later matching-scope record may explicitly replace older records.
 for(const r of evidence){
  if(seq.has(r.sequence))fail("duplicate sequence");seq.add(r.sequence);
  for(const id of r.supersedes){const old=byId.get(id);if(!old||old.k!==r.k)fail("invalid supersession");if(retired.has(id))fail("already superseded");retired.add(id)}
  byId.set(r.id,r);
 }
 const summary=claims.map(c=>{
  const relevant=evidence.filter(r=>r.k===c.k),active=relevant.filter(r=>!retired.has(r.id));
  const assessed=active.map(r=>{
   const reasons=[];
   if(r.status!=="demonstrated")reasons.push("record:"+r.status);
   if(JSON.stringify([...r.scope.faults].sort())!==JSON.stringify([...r.faultsActuallyRepresented].sort()))reasons.push("fault-representation-mismatch");
   if(!r.isolated)reasons.push("not-isolated");
   if(!r.ordinaryCareProtected)reasons.push("ordinary-care-protection-not-established");
   if(r.operator===r.reviewer)reasons.push("reviewer-not-distinct");
   if(r.deviations.length)reasons.push("unresolved-deviations");
   for(const e of c.required)if(!r.evidence.includes(e))reasons.push("missing:"+e);
   return {id:r.id,valid:r.status==="demonstrated"&&!reasons.length,failed:r.status==="failed",reasons};
  });
  // An active contrary result cannot be hidden behind a passing exercise.
  const status=!active.length?"not-exercised":assessed.some(a=>a.failed)?"failed":assessed.every(a=>a.valid)?"demonstrated":"unresolved";
  return {id:c.id,status,active:assessed,superseded:relevant.filter(r=>retired.has(r.id)).map(r=>r.id)};
 });
 return {status:summary.every(c=>c.status==="demonstrated")?"all-registered-exercise-claims-demonstrated":"incomplete-exercise-evidence",clinicalAuthorization:false,claims:summary,unmatchedRecords:evidence.filter(r=>!known.has(r.k)).map(r=>r.id)};
}
function example(){
 const scope=(release,shift,faults)=>({release,site:"fictional-A",role:"qualified-review-team",shift,task:"pending-result",faults});
 const requiredEvidence=["identity","source-version","receiver-handling","independent-test-check"];
 const plan={schema:1,claims:[
  {id:"day-ai-only",scope:scope("v2","day",["ai"]),requiredEvidence},
  {id:"night-ai-only",scope:scope("v2","night",["ai"]),requiredEvidence},
  {id:"day-combined",scope:scope("v2","day",["ai","identity"]),requiredEvidence},
  {id:"night-combined",scope:scope("v2","night",["ai","identity"]),requiredEvidence}
 ]};
 const record=(id,sequence,s,extras={})=>({id,sequence,scope:s,exercise:"fictional-exercise-"+id,status:"demonstrated",faultsActuallyRepresented:[...s.faults],evidence:[...requiredEvidence],operator:"fictional-operator",reviewer:"fictional-independent-reviewer",isolated:true,ordinaryCareProtected:true,deviations:[],supersedes:[],...extras});
 const records=[
  record("prior-version",1,scope("v1","night",["ai","identity"])),
  record("day-pass",2,scope("v2","day",["ai"])),
  record("night-stop",3,scope("v2","night",["ai"]),{status:"stopped"}),
  record("combined-incomplete",4,scope("v2","day",["ai","identity"]),{faultsActuallyRepresented:["ai"]}),
  record("day-failure",5,scope("v2","day",["ai"]),{status:"failed"}),
  record("day-reexercise",6,scope("v2","day",["ai"]),{supersedes:["day-pass","day-failure"]})
 ];
 const expected=["demonstrated","unresolved","unresolved","not-exercised"];
 const out=evaluate(plan,records);
 if(JSON.stringify(out.claims.map(x=>x.status))!==JSON.stringify(expected))throw Error("fixture");
 return {plan,records,result:out};
}
function checks(){
 const {plan,records}=example(),copy=x=>JSON.parse(JSON.stringify(x));
 let count=0,rejected=0;
 const check=(v,m)=>{if(!v)throw Error(m);count++};
 const reject=(p,r)=>{let b=false;try{evaluate(p,r)}catch{b=true}check(b,"expected rejection");rejected++};
 check(evaluate(plan,records).clinicalAuthorization===false,"authorization");
 check(evaluate(plan,records.slice(0,5)).claims[0].status==="failed","active failure");
 check(evaluate(plan,records).unmatchedRecords.join()==="prior-version","release mismatch");
 check(evaluate(plan,records).claims[3].status==="not-exercised","shift mismatch");
 let r=copy(records);r[5].reviewer=r[5].operator;check(evaluate(plan,r).claims[0].status==="unresolved","reviewer");
 r=copy(records);r[5].evidence.pop();check(evaluate(plan,r).claims[0].status==="unresolved","missing evidence");
 r=copy(records);r[5].ordinaryCareProtected=false;check(evaluate(plan,r).claims[0].status==="unresolved","ordinary care");
 r=copy(records);r[5].isolated=false;check(evaluate(plan,r).claims[0].status==="unresolved","isolated");
 r=copy(records);r[5].deviations=["unresolved"];check(evaluate(plan,r).claims[0].status==="unresolved","deviation");
 r=copy(records);r[5].supersedes=["prior-version"];reject(plan,r);
 r=copy(records);r[5].supersedes=["missing"];reject(plan,r);
 r=copy(records);r[5].sequence=5;reject(plan,r);
 r=copy(records);r[5].id=r[4].id;reject(plan,r);
 r=copy(records);r[5].scope.faults=["ai","ai"];reject(plan,r);
 let p=copy(plan);p.claims[0].requiredEvidence=[];reject(p,records);
 p=copy(plan);p.claims[0].unexpected=true;reject(p,records);
 const single={schema:1,claims:[plan.claims[0]]};
 check(evaluate(single,[records[1]]).status==="all-registered-exercise-claims-demonstrated","single exact claim");
 check(evaluate(single,[records[1],records[4]]).status==="incomplete-exercise-evidence","failure cannot hide");
 check(evaluate(plan,[]).claims.every(x=>x.status==="not-exercised"),"empty record set");
 // Enumerate all status, representation and review/quality conditions for one registered claim.
 const flags=["demonstrated","failed","unresolved","stopped"];let combinations=0;
 for(const status of flags)for(let mask=0;mask<64;mask++){
  const x=copy(records[1]);x.status=status;
  if(mask&1)x.faultsActuallyRepresented=[];
  if(mask&2)x.evidence=[];
  if(mask&4)x.operator=x.reviewer;
  if(mask&8)x.isolated=false;
  if(mask&16)x.ordinaryCareProtected=false;
  if(mask&32)x.deviations=["unresolved"];
  const want=status==="failed"?"failed":status==="demonstrated"&&mask===0?"demonstrated":"unresolved";
  check(evaluate(single,[x]).claims[0].status===want,"combination");combinations++;
 }
 return {checks:count,rejectedMalformed:rejected,combinations};
}
console.log(JSON.stringify({fixture:example(),checks:checks()},null,2));
