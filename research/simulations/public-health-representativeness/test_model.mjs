import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {aggregate,grid,csv,verify} from "./model.mjs";
const read=n=>readFileSync(new URL(n,import.meta.url),"utf8");
assert.equal(verify(),5744);
assert.equal(csv(grid()),read("sensitivity.csv"));
const examples=JSON.parse(read("examples.json"));
assert.equal(csv(examples.map(e=>{const {groups,...z}=aggregate(e.groups);return {scenario:e.id,...z}})),read("summary.csv"));
console.log("Synthetic finite-population bounds reproduced");
