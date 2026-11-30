import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {audit,compactGrid,csv,verify} from "./model.mjs";
const read=n=>readFileSync(new URL(n,import.meta.url),"utf8"),examples=JSON.parse(read("examples.json"));
assert.equal(verify(),24818);
assert.equal(csv(examples.map(x=>{const {steps,...r}=audit(x.path,x.declared);return {id:x.id,...r}})),read("summary.csv"));
assert.equal(csv(examples.flatMap(x=>audit(x.path,x.declared).steps.map(s=>({id:x.id,...s})))),read("steps.csv"));
for(const kind of ["open","closed"])assert.equal(csv(compactGrid(kind)),read(kind+".csv"));
