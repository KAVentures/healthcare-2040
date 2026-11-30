import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {experiments,csv,verify} from "./model.mjs";
const read=n=>readFileSync(new URL(n,import.meta.url),"utf8"),c=JSON.parse(read("inputs.json"));
assert.equal(verify(c),43762);
const e=experiments(c);
for(const [mode,file] of [["summaries","forecast-summary.csv"],["details","forecast-details.csv"],["plans","planning-summary.csv"],["planDetails","planning-details.csv"]])assert.equal(csv(e[mode]),read(file));
