import assert from "node:assert/strict";
import {clone,canon,validatePackage} from "./schema.mjs";
import {evaluate} from "./evaluate.mjs";
import {encodeA,encodeB,decodeA,decodeB,migrationAudit,compareArchives} from "./migration.mjs";
import {recoverySnapshot,recoveryFidelity} from "./recovery.mjs";
import {fixture,alter,contextCases,recoveryFixture} from "./fixtures.mjs";

const base=fixture(),baseline=evaluate(base);
assert.equal(contextCases.length,47);
assert.equal(baseline.allRequiredUsable,true);
assert.equal(baseline.clinicalAuthorization,false);
assert.equal(baseline.rows[0].records[0].ref.version,"v2");
assert.equal(baseline.rows[0].records[0].value.number,4);
assert.equal(baseline.rows[0].history.length,2);
assert.equal(baseline.rows[0].records[0].conceptMapping.relation,"equal");
assert.equal(baseline.rows[0].records[0].provenance.sourceRef,"fixture-b");
for(const [kind,want,reason] of contextCases){
 const p=alter(kind),x=evaluate(p),row=x.rows[0];
 assert.equal(x.allRequiredUsable,want,kind);
 assert.equal(row.reason,reason,kind);
 assert.equal(x.clinicalAuthorization,false);
 assert.equal(x.usableCount<=x.declaredCovered,true);
 assert.equal(x.declaredCovered<=x.requiredCount,true);
 if(reason){
  assert.deepEqual(row.records,[]);
  assert.deepEqual(row.history,[]);
  assert.equal(row.grant,null);
 }
 assert.deepEqual(evaluate(decodeA(encodeA(p))),x);
 assert.deepEqual(evaluate(decodeB(encodeB(p))),x);
 const audit=migrationAudit(encodeA(p),encodeB(p));
 // The comparator refuses to certify duplicate record identities even when
 // both copies contain the same ambiguity.
 assert.equal(audit.pass,kind!=="duplicate-version",kind);
 assert.equal(audit.authorization,false);
}
assert.equal(evaluate(alter("explicit-empty")).rows[0].state,"empty");
assert.equal(evaluate(alter("explicit-empty")).rows[0].records.length,0);
assert.equal(evaluate(alter("zero-value")).rows[0].records[0].value.number,0);
assert.equal(evaluate(alter("absent-value")).rows[0].records[0].value.reason,"not-asked");
assert.equal(evaluate(alter("retraction")).rows[0].records[0].value,null);
assert.ok(evaluate(alter("no-reuse-label")).rows[0].records[0].labels.includes("no-reuse"));
assert.equal(evaluate(alter("partial-response")).rows[0].declaredCoverage,false);
assert.equal(evaluate(alter("unsolicited-response")).unsolicited,1);
assert.equal(evaluate(alter("coded-value-mapped")).rows[0].records[0].valueMapping.relation,"equal");
assert.deepEqual(evaluate(alter("wrong-record-order")),baseline);
const archiveMutations=[
 p=>{p.responses[0].records[0].value.number=99},
 p=>{p.responses[0].records[1].value.number=99},
 p=>{p.responses[0].records[0].provenance.sourceRef="changed"},
 p=>{p.responses[0].records[1].ref.version="v3"},
 p=>{p.grants[0].until=25},
 p=>{p.grants[0].allowedLabels=["local-review"]},
 p=>{p.mappings[0].target.code="changed"},
 p=>{p.request.cutoff=13},
 p=>{p.request.mappingRevision="map-2"},
 p=>{p.responses[0].records.shift()},
 p=>{p.responses[0].asOf=9},
 p=>{p.responses[0].state="partial";p.responses[0].limitations=["incomplete"]},
 p=>{p.grants.push({...p.grants[0],revision:2,status:"revoked",supersedes:1,recorded:13})},
 p=>{p.responses[0].records[1].labels.push("no-reuse")},
 p=>{p.responses[0].records[0].effective=0}
];
for(const mutate of archiveMutations){
 const p=fixture();mutate(p);
 const a=migrationAudit(encodeA(base),encodeB(p));
 assert.equal(a.pass,false);
 assert.equal(a.archiveEquivalent,false);
 assert.equal(a.authorization,false);
 assert.ok(a.issues.length>0);
}
const oldValueChanged=fixture();
oldValueChanged.responses[0].records[0].value.number=9;
const historic=migrationAudit(encodeA(base),encodeB(oldValueChanged));
assert.equal(historic.manifestEquivalent,true);
assert.equal(historic.archiveEquivalent,false);
assert.equal(historic.pass,false);
const p=fixture();
p.responses[0].records.reverse();
p.grants[0].allowedLabels.reverse();
assert.equal(migrationAudit(encodeA(base),encodeB(p)).pass,true);
const badWire=encodeB(base);
badWire.records[0][0]="orphan";
assert.equal(migrationAudit(encodeA(base),badWire).stage,"target-decode");
const wrongWidth=encodeB(base);wrongWidth.records[0].pop();
assert.throws(()=>decodeB(wrongWidth));
const extraField=encodeA(base);extraField.body.responses[0].records[0].extra="unmodeled";
assert.throws(()=>decodeA(extraField));
const badResponse=encodeB(base);badResponse.responses.push(clone(badResponse.responses[0]));
assert.throws(()=>decodeB(badResponse));
const wrongFormat=encodeA(base);wrongFormat.format="newer";
assert.equal(migrationAudit(wrongFormat,encodeB(base)).stage,"source-decode");
for(const mutate of [
 x=>{x.request.synthetic=false},
 x=>{x.request.orientation="R5"},
 x=>{x.request.needs.push(clone(x.request.needs[0]))},
 x=>{x.responses[0].records[0].value.number=NaN},
 x=>{x.responses[0].records[0].value.extra="unmodeled"},
 x=>{x.responses[0].state="empty"},
 x=>{x.responses[0].records[0].code.system="real-system"},
 x=>{x.responses[0].records[0].labels=["unknown-label"]},
 x=>{x.responses[0].records[0].provenance.recorded=0}
]){
 const x=fixture();mutate(x);assert.throws(()=>validatePackage(x));
}
// Independent factorial check: three separate mechanisms must all pass.
// These configurations are deliberate synthetic combinations, not a population.
let grid=0;
for(const grant of ["active","expired","revoked","missing"])for(const response of ["complete","empty","partial","unavailable","stale"])for(const mapping of ["equal","wider","unreviewed","missing","wrong-revision"])for(const value of ["quantity","absent","zero"])for(const required of [true,false]){
 const x=fixture(),g=x.grants[0],r=x.responses[0],m=x.mappings[0];
 if(grant==="expired")g.until=10;
 if(grant==="revoked")x.grants.push({...g,revision:2,supersedes:1,status:"revoked",recorded:8});
 if(grant==="missing")x.grants=[];
 if(value==="absent")r.records[1].value={kind:"absent",reason:"unknown"};
 if(value==="zero")r.records[1].value.number=0;
 if(response==="empty"){r.state="empty";r.records=[]}
 if(response==="partial"){r.state="partial";r.limitations=["incomplete"]}
 if(response==="unavailable"){r.state="unavailable";r.records=[];r.limitations=["outage"]}
 if(response==="stale")x.request.needs[0].maxAge=1;
 if(mapping==="wider")m.relation="wider";
 if(mapping==="unreviewed")m.reviewed=false;
 if(mapping==="missing")x.mappings=[];
 if(mapping==="wrong-revision")m.revision="map-2";
 x.request.needs[0].required=required;
 const expected=grant==="active"&&(response==="empty"||response==="complete"&&mapping==="equal"&&value!=="absent");
 const result=evaluate(x);
 assert.equal(result.rows[0].usable,expected);
 assert.equal(result.allRequiredUsable,required&&expected);
 assert.equal(result.clinicalAuthorization,false);
 assert.equal(migrationAudit(encodeA(x),encodeB(x)).pass,true);
 grid++;
}
assert.equal(grid,600);
const f=recoveryFixture(),last=recoverySnapshot(f.rows,f.events,20);
assert.equal(f.rows.length,15);
assert.equal(f.events.length,77);
const get=(id,t=20)=>recoverySnapshot(f.rows,f.events,t).find(x=>x.id===id);
const expected=[
 ["applied",1,1,0,0],["sent-only",1,0,1,0],["unknown-retry",1,0,1,1],["confirmed-retry",2,1,0,0],
 ["stale-approval",0,0,0,1],["correction-then-retry",2,1,0,0],["late-receipt",1,1,0,0],["fallback-only",1,0,1,0],
 ["invalidation",1,1,0,2],["unauthorized-receiver",1,0,1,2],["applied-without-receipt",1,0,1,1],["duplicate-attempt",1,0,1,1],
 ["denied-approval",0,0,0,1],["expired-approval",0,0,0,1],["transport-failed",1,0,1,1]
];
for(const [id,ops,applied,unresolved,blocked] of expected){
 const x=get(id);
 assert.equal(x.operations.length,ops,id);
 assert.equal(x.applied,applied,id);
 assert.equal(x.unresolved,unresolved,id);
 assert.equal(x.blocked.length,blocked,id);
 assert.equal(x.clinicalCompletion,false);
 assert.equal(x.liveAuthorization,false);
}
assert.equal(get("late-receipt",8).applied,0);
assert.equal(get("late-receipt",9).operations[0].receipt,"received");
assert.equal(get("late-receipt",10).applied,1);
assert.equal(get("fallback-only").fallback,"completed");
assert.equal(get("fallback-only").unresolved,1);
for(let cutoff=0;cutoff<=25;cutoff++){
 const x=recoverySnapshot(f.rows,f.events,cutoff);
 assert.deepEqual(x,recoverySnapshot(f.rows,f.events.filter(e=>e.recorded<=cutoff),cutoff));
 assert.deepEqual(x,recoverySnapshot(f.rows,[...f.events].reverse(),cutoff));
 for(const row of x){
  assert.equal(row.operations.length,row.applied+row.unresolved+row.confirmedNotApplied);
  assert.equal(row.clinicalCompletion,false);
  assert.equal(row.liveAuthorization,false);
 }
}
const cutoffs=Array.from({length:26},(_,i)=>i);
assert.equal(recoveryFidelity(f.rows,f.events,[...f.rows].reverse(),[...f.events].reverse(),cutoffs).pass,true);
const missing=f.events.filter(e=>e.id!=="late-receipt-04");
assert.equal(recoveryFidelity(f.rows,f.events,f.rows,missing,cutoffs).pass,false);
assert.throws(()=>recoverySnapshot(f.rows,[...f.events,f.events[0]],20));
assert.throws(()=>recoverySnapshot(f.rows,[{...f.events[0],recorded:-1}],20));
console.log("Synthetic context exchange and recovery regression suite passed.");
