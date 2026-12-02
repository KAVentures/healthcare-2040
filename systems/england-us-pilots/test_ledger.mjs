import assert from "node:assert/strict";
import {vocab,validateRoster,validateHistory,snapshot,aggregate} from "./ledger.mjs";
import {scenarios} from "./scenarios.mjs";
import {fixture} from "./fixture.mjs";

const f=fixture();
const by=(t)=>new Map(snapshot(f.roster,f.events,t).map(x=>[x.id,x]));
const last=by(40);
assert.equal(last.size,47);
assert.equal(f.events.length,348);
for(const d of scenarios){
 const x=last.get(d.id);
 assert.equal(x.status,d.expected,d.id);
 assert.equal(x.country,d.country);
 assert.equal(x.site,d.site);
 assert.equal(x.group,d.group);
 assert.equal(x.arm,d.arm);
 assert.equal(x.mature,d.due<=40);
 assert.equal(x.trace.length,f.events.filter(e=>e.caseId===d.id&&e.recorded<=40).length);
 assert.equal(x.trace.filter(e=>e.status==="blocked").length,x.blocked.length);
 if(x.complete){
  assert.ok(x.receipt&&x.decision&&x.action&&x.service);
  assert.equal(x.noncomplete,false);
 }
}
for(const c of ["england","us"]){
 assert.equal(by(20).get(c+"-late-record").complete,false);
 assert.equal(by(29).get(c+"-late-record").complete,false);
 assert.equal(by(30).get(c+"-late-record").complete,true);
 assert.equal(by(11).get(c+"-retracted").complete,true);
 assert.equal(by(18).get(c+"-retracted").complete,false);
 assert.equal(last.get(c+"-pending").mature,false);
 assert.equal(last.get(c+"-more-info-stale").attempts,1);
 assert.equal(last.get(c+"-more-info-revised").attempts,2);
 assert.equal(last.get(c+"-unknown-retry").attempts,1);
 assert.equal(last.get(c+"-unknown-retry").unknownReceipt,1);
 assert.equal(last.get(c+"-invalidated").complete,false);
}
assert.equal(last.get("us-approved-only").service,false);
assert.equal(last.get("us-appeal-pending").appeals,1);
assert.equal(last.get("us-appeal-pending").reversals,0);
assert.equal(last.get("us-appeal-upheld").reversals,0);
assert.equal(last.get("us-appeal-reversed").reversals,1);
assert.equal(last.get("us-appeal-reversed").complete,true);
assert.equal(last.get("us-appeal-same-actor").reversals,0);
assert.equal(last.get("us-missing-denial-reason").decision,false);
assert.equal(last.get("us-missing-expiry").decision,false);
assert.equal(last.get("us-expired-approval").action,false);
assert.equal(last.get("us-known-no-receipt-retry").attempts,2);
assert.equal(last.get("us-revised-after-review").attempts,0);
assert.equal(last.get("us-same-closure-actor").complete,false);
assert.equal(last.get("england-referral-booked").service,false);
assert.equal(last.get("england-advice-only").action,false);
assert.equal(last.get("england-unauthorized-conversion").action,false);
assert.equal(last.get("england-expired-facts").attempts,0);
assert.equal(last.get("england-independent-negative").noncomplete,true);
assert.equal(by(19).get("england-independent-negative").noncomplete,false);
assert.equal(by(20).get("england-independent-negative").noncomplete,true);
const premature=f.events.map(e=>e.caseId==="england-independent-negative"&&e.type==="closure"?{...e,observed:17,recorded:17}:e);
assert.equal(snapshot(f.roster,premature,40).find(x=>x.id==="england-independent-negative").noncomplete,false);
const revisedAfterDecision={...f.events.find(e=>e.caseId==="us-approved-complete"&&e.type==="facts"),id:"extra-revised-facts",revision:2,observed:8,recorded:8};
assert.equal(snapshot(f.roster,[...f.events,revisedAfterDecision],40).find(x=>x.id==="us-approved-complete").action,false);
const countries=aggregate([...last.values()],["country"]);
assert.equal(countries[0].eligible,22);
assert.equal(countries[0].mature,21);
assert.equal(countries[0].complete,5);
assert.equal(countries[1].eligible,25);
assert.equal(countries[1].mature,24);
assert.equal(countries[1].complete,6);
assert.equal(countries[1].appeals,4);
assert.equal(countries[1].reversals,1);
assert.equal(countries.reduce((s,x)=>s+x.blockedEvents,0),25);
for(let cutoff=0;cutoff<=42;cutoff++){
 const rows=snapshot(f.roster,f.events,cutoff);
 assert.deepEqual(rows,snapshot(f.roster,f.events.filter(e=>e.recorded<=cutoff),cutoff));
 assert.deepEqual(rows,snapshot(f.roster,[...f.events].reverse(),cutoff));
 for(const keys of [["country"],["country","arm"],["country","arm","site","group"]]){
  const summary=aggregate(rows,keys);
  assert.equal(summary.reduce((s,x)=>s+x.eligible,0),rows.length);
  for(const g of summary){
   assert.equal(g.eligible,g.mature+g.pending);
   assert.equal(g.mature,g.complete+g.noncomplete+g.unknown);
   assert.ok(g.reversals<=g.appeals);
   assert.ok(g.complete<=g.mature);
   assert.ok(g.logicalRange===null||g.logicalRange[0]<=g.logicalRange[1]);
  }
 }
}
assert.throws(()=>validateRoster([f.roster[0],f.roster[0]]));
assert.throws(()=>validateRoster([{...f.roster[0],country:"other"}]));
assert.throws(()=>validateRoster([{...f.roster[0],synthetic:false}]));
assert.throws(()=>validateRoster([{...f.roster[0],due:-1}]));
assert.throws(()=>validateHistory([f.events[0],f.events[0]],validateRoster(f.roster)));
assert.throws(()=>snapshot(f.roster,[{...f.events[0],recorded:-1}],0));
assert.throws(()=>snapshot(f.roster,[{...f.events[0],caseId:"unknown"}],0));
assert.throws(()=>snapshot(f.roster,f.events,-1));
assert.throws(()=>aggregate([],["unrecognized"]));
console.log("Comparative ledger regression suite passed.");
