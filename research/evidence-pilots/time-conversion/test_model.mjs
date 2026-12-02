import assert from "node:assert/strict";
import {categories,validateShift,summarize,compare,ledgerGrid} from "./model.mjs";
const grid=ledgerGrid();
assert.equal(grid.length,288);
for(const row of grid){
  for(const role of Object.values(row.result)){
    assert.equal(categories.reduce((s,k)=>s+role.delta[k],0),0);
  }
  assert.equal(row.result.clinician.documentationReduction,row.savings);
  assert.equal(row.result.receiving.reviewIncrease,row.transfer);
  assert.equal(row.result.clinician.delta.relief,row.relief);
  assert.equal(row.result.clinician.uncertain,row.missing>0);
  assert.equal(row.netKnownDocumentationReview,row.missing?null:row.savings-row.rework-row.transfer);
}
const base={id:"x",role:"clinician",minutes:1,time:{documentation:1,review:0,directCare:0,otherClinical:0,administration:0,relief:0,unobserved:0}};
assert.throws(()=>validateShift({...base,minutes:2}));
assert.throws(()=>validateShift({...base,time:{...base.time,review:-1}}));
assert.throws(()=>summarize([base,base]));
assert.throws(()=>compare([base],[{...base,role:"other"}]));
assert.throws(()=>compare([base],[{...base,id:"y",minutes:2,time:{...base.time,documentation:2}}]));
console.log("Synthetic accounting checks passed for "+grid.length+" scenarios");
