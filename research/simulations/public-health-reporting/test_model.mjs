import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {run,summarize,grid,csv,verify} from "./model.mjs";
const read=n=>readFileSync(new URL(n,import.meta.url),"utf8"),c=JSON.parse(read("inputs.json"));
assert.equal(verify(c.baseline),922);
const runs=c.scenarios.map(run);
assert.equal(csv(runs.flatMap(x=>summarize(x.rows))),read("summary.csv"));
assert.equal(csv(runs.flatMap(x=>x.rows)),read("vintages.csv"));
assert.equal(csv(grid(c.baseline).rows),read("sensitivity.csv"));
