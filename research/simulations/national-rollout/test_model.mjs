import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {summarize,grid,csv,verify} from "./model.mjs";
const read=n=>readFileSync(new URL(n,import.meta.url),"utf8");
const examples=JSON.parse(read("examples.json")),named=examples.map(summarize);
assert.equal(verify(),925);
assert.equal(csv(named.map(x=>{const {floor,...r}=x.summary;return r})),read("summary.csv"));
assert.equal(csv(named.flatMap(x=>[x.exact,x.myopic,x.dependency].flatMap(r=>r.rows.map(y=>({scenario:x.config.id,method:r.mode,...y}))))),read("named-trajectories.csv"));
for(const profile of ["balanced","capital_limited","review_limited","installation_limited","recurrent_limited"]){const r=grid(profile);assert.equal(r.length,216);assert.equal(csv(r.map(x=>x.summary)),read("grid-"+profile+".csv"));assert.equal(csv(r.flatMap(x=>x.exact.rows.map(y=>({scenario:x.config.id,...y})))),read("annual-"+profile+".csv"));}
