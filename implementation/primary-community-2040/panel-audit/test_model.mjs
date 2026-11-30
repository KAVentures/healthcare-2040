import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {audit,verify} from "./model.mjs";
const read=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const fixture=read("./fixture.json");
assert.ok(verify(fixture)>0);
assert.deepEqual(audit(fixture),read("./example-report.json"));
console.log("Synthetic fixture and negative cases passed");
