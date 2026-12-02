import assert from "node:assert/strict";
import {gates,contexts,validateStudy,registry,readiness,outcomeSnapshot,aggregate,overall,comparability,comparison,difference} from "./model.mjs";
import {fixture} from "./fixture.mjs";
const f=fixture();
assert.equal(f.studies.length,7);
assert.equal(f.roster.length,224);
assert.equal(f.evidence.length,69);
assert.equal(f.events.length,182);
const read=(t)=>readiness(f.studies,f.evidence,t);
const out=(t)=>outcomeSnapshot(f.studies,f.roster,f.events,t);
const gate=(t,id,g)=>read(t).rows.find(x=>x.study===id).assessments.find(x=>x.gate===g).state;
assert.equal(gate(1,"germany-a","clinical-scope"),"missing");
assert.equal(gate(2,"germany-a","clinical-scope"),"declared-pass");
assert.equal(gate(10,"germany-b","receiving-capacity"),"insufficient");
assert.equal(gate(12,"germany-b","receiving-capacity"),"declared-pass");
assert.equal(gate(13,"germany-a","technical-integrity"),"declared-pass");
assert.equal(gate(14,"germany-a","technical-integrity"),"retracted");
assert.equal(gate(11,"japan-a","finance-sustainability"),"declared-pass");
assert.equal(gate(12,"japan-a","finance-sustainability"),"expired");
assert.equal(gate(9,"india-a","information-permissions"),"declared-pass");
assert.equal(gate(9,"singapore-a","independent-safety"),"declared-pass");
assert.equal(gate(31,"singapore-a","clinical-scope"),"expired");
assert.equal(read(20).blocked.length,3);
assert.equal(read(20).rows.some(x=>x.liveAuthorization),false);
const target=(t,id)=>out(t).rows.find(x=>x.id===id);
assert.equal(target(9,"germany-a:ordinary-plus:0").status,"pending");
assert.equal(target(10,"germany-a:ordinary-plus:0").status,"positive");
assert.equal(target(10,"germany-a:ordinary-plus:1").status,"negative");
assert.equal(target(17,"germany-a:ordinary-plus:2").status,"unknown");
assert.equal(target(18,"germany-a:ordinary-plus:2").status,"positive");
assert.equal(target(13,"germany-a:candidate:3").status,"positive");
assert.equal(target(14,"germany-a:candidate:3").status,"unknown");
const a=f.studies.find(x=>x.id==="germany-a"),b=f.studies.find(x=>x.id==="germany-b");
assert.equal(comparability(a,b).structurallyComparable,true);
assert.equal(comparability(a,b).causalTransportEstablished,false);
for(const k of Object.keys(a.endpoint)){
 const value=k==="horizon"?11:k==="direction"?"harm":a.endpoint[k]+"-changed";
 const c=comparability(a,{...b,endpoint:{...b.endpoint,[k]:value}});
 assert.equal(c.structurallyComparable,false);
 assert.ok(c.differences.includes("endpoint:"+k));
}
const incompatible=comparison(f.studies,out(20).rows,"germany-a","japan-a","candidate");
assert.equal(incompatible.permitted,false);
assert.equal(incompatible.difference,null);
const matched=comparison(f.studies,out(20).rows,"germany-a","germany-b","candidate");
assert.equal(matched.permitted,true);
assert.equal(matched.causalTransportEstablished,false);
assert.ok(matched.difference[0]<=0&&matched.difference[1]>=0);
assert.deepEqual(difference([0.2,0.5],[0.5,0.7]),[0,0.49999999999999994]);
for(let t=0;t<=40;t++){
 const p=out(t),q=read(t);
 assert.deepEqual(p,outcomeSnapshot(f.studies,f.roster,f.events.filter(e=>e.recorded<=t),t));
 assert.deepEqual(p,outcomeSnapshot(f.studies,f.roster,[...f.events].reverse(),t));
 assert.deepEqual(q,readiness(f.studies,f.evidence.filter(e=>e.recorded<=t),t));
 assert.deepEqual(q,readiness(f.studies,[...f.evidence].reverse(),t));
 assert.equal(q.rows.some(x=>x.liveAuthorization),false);
 for(const x of aggregate(p.rows)){
  assert.equal(x.eligible,x.mature+x.pending);
  assert.equal(x.mature,x.positive+x.negative+x.unknown);
  assert.ok(x.range===null||x.range[0]<=x.range[1]);
 }
 for(const s of f.studies)for(const arm of s.arms){
  const x=overall(p.rows,s.id,arm);
  assert.equal(x.mature,x.positive+x.negative+x.unknown);
  assert.ok(x.range===null||x.range.every(v=>v>=0&&v<=1));
 }
}
for(const s of f.studies)for(const t of f.studies)if(s.id!==t.id){
 const c=comparison(f.studies,out(20).rows,s.id,t.id,"candidate");
 assert.equal(c.causalTransportEstablished,false);
 assert.equal(c.permitted,s.context==="germany"&&t.context==="germany");
}
assert.throws(()=>registry([a,a]));
assert.throws(()=>validateStudy({...a,synthetic:false}));
assert.throws(()=>validateStudy({...a,endpoint:{...a.endpoint,horizon:0}}));
assert.throws(()=>readiness(f.studies,[f.evidence[0],f.evidence[0]],20));
assert.throws(()=>outcomeSnapshot(f.studies,[f.roster[0],f.roster[0]],f.events,20));
assert.throws(()=>outcomeSnapshot(f.studies,f.roster,[f.events[0],f.events[0]],20));
assert.throws(()=>comparison(f.studies,out(20).rows,a.id,a.id,"candidate"));
const negative=f.events.find(e=>e.status==="negative");
const early={...negative,observed:negative.observed-1,recorded:negative.recorded-1};
const invalid=outcomeSnapshot(f.studies,f.roster,f.events.map(e=>e.id===negative.id?early:e),20);
assert.ok(invalid.blocked.some(e=>e.reason==="negative-not-at-horizon"));
console.log("Field-pilot regression checks passed.");
