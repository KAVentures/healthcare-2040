// Research-only synthetic structural consistency audit. No action authorization or execution.
const GATES=["regulatory","product","service","actor","subject","readiness"];
const FIELDS=["actor","action","site","population","configuration","subject"];

function requireThat(x,msg){if(!x)throw Error(msg)}

function plain(x){return x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.getPrototypeOf(x)===Object.prototype}

function id(x){return typeof x==="string"&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,127}$/.test(x)}

function tick(x){return Number.isSafeInteger(x)&&x>=0}

function fields(x,expected,label){
 requireThat(plain(x),label+" must be an object");
 requireThat(Object.keys(x).sort().join("|")===[...expected].sort().join("|"),label+" fields mismatch");
}

function scope(x){
 fields(x,FIELDS,"scope");
 for(const k of FIELDS)requireThat(id(x[k]),"invalid scope "+k);
}

function equalScope(a,b){return FIELDS.every(k=>a[k]===b[k])}

function validate(input){
 fields(input,["notice","cutoff","declarations","requests"],"input");
 requireThat(typeof input.notice==="string"&&input.notice.length>0,"missing notice");
 requireThat(tick(input.cutoff),"invalid cutoff");
 requireThat(Array.isArray(input.declarations)&&Array.isArray(input.requests),"invalid arrays");
 const identifiers=new Set();
 for(const r of input.declarations){
  fields(r,["id","gate","scope","status","issued","start","end","revoked","evidence","issuer"],"declaration");
  requireThat(id(r.id)&&!identifiers.has(r.id),"invalid or duplicate declaration ID");
  identifiers.add(r.id);
  requireThat(GATES.includes(r.gate),"unknown gate");
  scope(r.scope);
  requireThat(["affirmed","hold","denied","unknown"].includes(r.status),"unknown status");
  requireThat(tick(r.issued)&&tick(r.start)&&tick(r.end)&&r.issued<=r.start&&r.start<r.end,"invalid validity interval");
  requireThat(r.revoked===null||(tick(r.revoked)&&r.revoked>=r.issued),"invalid revocation");
  requireThat(id(r.evidence)&&id(r.issuer),"missing evidence or issuer");
 }
 const requestIds=new Set();
 for(const q of input.requests){
  fields(q,["id","scope"],"request");
  requireThat(id(q.id)&&!requestIds.has(q.id),"invalid or duplicate request ID");
  requestIds.add(q.id);scope(q.scope);
 }
}

function temporalState(r,t){
 if(r.issued>t)return "not_issued";
 if(r.revoked!==null&&r.revoked<=t)return "revoked";
 if(r.start>t)return "not_started";
 if(r.end<=t)return "expired";
 return "current";
}

function audit(input){
 validate(input);
 const requests=input.requests.map(q=>{
  const byGate=GATES.map(gate=>{
   const same=input.declarations.filter(r=>r.gate===gate&&equalScope(r.scope,q.scope));
   const annotated=same.map(r=>({id:r.id,state:temporalState(r,input.cutoff),status:r.status})).sort((a,b)=>a.id.localeCompare(b.id));
   const current=annotated.filter(r=>r.state==="current");
   const blockers=current.filter(r=>r.status!=="affirmed").map(r=>r.id);
   const affirmations=current.filter(r=>r.status==="affirmed").map(r=>r.id);
   const state=blockers.length?"current_blocker":affirmations.length?"matching_declaration":"no_current_affirmation";
   return {gate,state,affirmations,blockers,exact_scope_records:annotated};
  });
  return {request:q.id,classification:byGate.every(g=>g.state==="matching_declaration")?"structural_match_only":"structural_gap",gates:byGate};
 });
 return {notice:"Fictional declared-state consistency only; no permission, authenticity, clinical eligibility or execution established.",cutoff:input.cutoff,requests};
}

function clone(x){return JSON.parse(JSON.stringify(x))}

function makeFixture(){
 const s={actor:"fictional-service-A",action:"abstract-task-1",site:"test-site",population:"test-cohort",configuration:"demo-v1",subject:"synthetic-subject-1"};
 const declarations=GATES.map((gate,i)=>({id:"D"+(i+1),gate,scope:{...s},status:"affirmed",issued:5,start:10,end:50,revoked:null,evidence:"evidence-"+gate,issuer:"declared-"+gate}));
 return {notice:"Fictional tokens only; no actual identities or actions",cutoff:20,declarations,requests:[{id:"Q1",scope:s}]};
}

function outcome(input){return audit(input).requests[0].classification}

function cases(){
 const rows=[];
 const add=(name,edit,expected,reason)=>{const a=makeFixture();edit(a);rows.push({name,expected,reason,input:a})};
 add("all_gates",()=>{},"structural_match_only","all six matching current affirmative declarations");
 for(const gate of GATES){
  add("missing_"+gate,a=>a.declarations=a.declarations.filter(r=>r.gate!==gate),"structural_gap","one required gate absent");
  for(const status of ["hold","denied","unknown"])add(status+"_"+gate,a=>a.declarations.find(r=>r.gate===gate).status=status,"structural_gap","current nonaffirmative declaration");
  add("expired_"+gate,a=>a.declarations.find(r=>r.gate===gate).end=a.cutoff,"structural_gap","exclusive validity end");
  add("future_"+gate,a=>a.declarations.find(r=>r.gate===gate).start=a.cutoff+1,"structural_gap","not effective");
  add("revoked_"+gate,a=>a.declarations.find(r=>r.gate===gate).revoked=a.cutoff,"structural_gap","revocation at cutoff");
  add("conflict_"+gate,a=>{const r=clone(a.declarations.find(r=>r.gate===gate));r.id="conflict-"+gate;r.status="hold";a.declarations.push(r)},"structural_gap","current blocker dominates affirmative");
  add("stale_blocker_"+gate,a=>{const r=clone(a.declarations.find(r=>r.gate===gate));r.id="stale-"+gate;r.status="denied";r.end=a.cutoff;a.declarations.push(r)},"structural_match_only","expired blocker not current");
 }
 for(const field of FIELDS){
  add("request_wrong_"+field,a=>a.requests[0].scope[field]="unmatched","structural_gap","exact scope comparison");
  add("one_gate_wrong_"+field,a=>a.declarations[0].scope[field]="unmatched","structural_gap","cannot combine contexts across gates");
 }
 add("effective_at_start",a=>a.cutoff=10,"structural_match_only","inclusive start");
 add("future_revocation",a=>a.declarations[0].revoked=21,"structural_match_only","revocation has not become effective");
 add("issued_after_cutoff",a=>{a.declarations[0].issued=21;a.declarations[0].start=22},"structural_gap","future declaration");
 add("revoked_conflict",a=>{const r=clone(a.declarations[0]);r.id="old-hold";r.status="hold";r.revoked=19;a.declarations.push(r)},"structural_match_only","revoked hold no longer current in toy policy");
 return rows;
}

function invalidCases(){
 const rows=[];
 const add=(name,edit)=>{const a=makeFixture();edit(a);rows.push({name,input:a})};
 add("duplicate_declaration",a=>a.declarations.push(clone(a.declarations[0])));
 add("duplicate_request",a=>a.requests.push(clone(a.requests[0])));
 add("unknown_gate",a=>a.declarations[0].gate="other");
 add("unknown_status",a=>a.declarations[0].status="approved");
 add("reversed_interval",a=>a.declarations[0].end=9);
 add("empty_interval",a=>a.declarations[0].end=a.declarations[0].start);
 add("issued_after_start",a=>a.declarations[0].issued=11);
 add("revoked_before_issue",a=>a.declarations[0].revoked=1);
 add("missing_evidence",a=>delete a.declarations[0].evidence);
 add("missing_issuer",a=>a.declarations[0].issuer="");
 add("wildcard_scope",a=>a.declarations[0].scope.site="*");
 add("missing_subject",a=>delete a.requests[0].scope.subject);
 add("additional_scope",a=>a.requests[0].scope.extra="x");
 add("negative_cutoff",a=>a.cutoff=-1);
 add("fractional_cutoff",a=>a.cutoff=1.1);
 add("unsafe_integer",a=>a.cutoff=Number.MAX_SAFE_INTEGER+1);
 add("invalid_status_type",a=>a.declarations[0].status=null);
 add("nonarray_requests",a=>a.requests={});
 return rows;
}

function subsetGrid(){
 const rows=[];
 for(let mask=0;mask<2**GATES.length;mask++){
  const a=makeFixture();a.declarations=a.declarations.filter((r,i)=>mask&(1<<i));
  const result=outcome(a),present=a.declarations.length;
  rows.push({mask,present,missing:GATES.length-present,expected:present===GATES.length?"structural_match_only":"structural_gap",observed:result});
 }return rows;
}

function verify(){
 let assertions=0;const ck=(x,msg)=>{requireThat(x,msg);assertions++};
 const good=cases();for(const t of good){const original=JSON.stringify(t.input);ck(outcome(t.input)===t.expected,t.name);ck(JSON.stringify(t.input)===original,t.name+" no mutation");const reversed=clone(t.input);reversed.declarations.reverse();ck(JSON.stringify(audit(reversed))===JSON.stringify(audit(t.input)),t.name+" permutation invariant")}
 const bad=invalidCases();for(const t of bad){let rejected=false;try{audit(t.input)}catch(e){rejected=true}ck(rejected,t.name)}
 const grid=subsetGrid();for(const r of grid)ck(r.expected===r.observed,"subset "+r.mask);
 const a=makeFixture();a.requests.push({id:"Q2",scope:{...a.requests[0].scope,subject:"other-subject"}});const result=audit(a);ck(result.requests[0].classification==="structural_match_only","first request");ck(result.requests[1].classification==="structural_gap","subject isolation");
 return {assertions,named_cases:good.length,invalid_cases:bad.length,subsets:grid.length};
}
export {audit,makeFixture,cases,invalidCases,subsetGrid,verify};
