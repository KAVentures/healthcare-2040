import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {audit,grid,csv,verify} from "./model.mjs";
const read=n=>readFileSync(new URL(n,import.meta.url),"utf8"),examples=JSON.parse(read("examples.json"));
assert.equal(verify(),31499);
assert.equal(csv(examples.map(x=>{const {details,...z}=audit(x.sources);return {id:x.id,...z}})),read("summary.csv"));
assert.equal(csv(examples.flatMap(x=>audit(x.sources).details.map(y=>({id:x.id,...y})))),read("example-details.csv"));
for(const profile of ["empty","distinct","overlap","mixed","redundant","asymmetric"]){const g=grid(profile);assert.equal(csv(g.rows),read("grid-"+profile+".csv"));assert.equal(csv(g.details),read("details-"+profile+".csv"));}
