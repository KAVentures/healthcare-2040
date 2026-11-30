import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {summary,grid,csv,verify} from "./model.mjs";
const read=n=>readFileSync(new URL(n,import.meta.url),"utf8"),c=JSON.parse(read("inputs.json"));
assert.equal(verify(c),5946);
assert.equal(csv(c.scenarios.map(s=>summary(c,s))),read("summary.csv"));
assert.equal(csv(grid(c)),read("sensitivity.csv"));
