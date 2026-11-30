import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {run,summary,grid,csv,verify} from "./model.mjs";
const read=n=>readFileSync(new URL(n,import.meta.url),"utf8"),c=JSON.parse(read("inputs.json"));
assert.equal(verify(c),45);
const r=c.scenarios.map(s=>run(c,s));
assert.equal(csv(r.map(summary)),read("summary.csv"));
assert.equal(csv(r.flatMap(x=>x.rows)),read("trajectories.csv"));
assert.equal(csv(grid(c).rows),read("sensitivity.csv"));
