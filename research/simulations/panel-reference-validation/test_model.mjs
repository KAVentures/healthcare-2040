import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {verify,sensitivity,csv} from "./model.mjs";
assert.ok(verify()>0);
assert.equal(sensitivity().length,96);
assert.equal(csv(sensitivity()),readFileSync(new URL("./sensitivity.csv",import.meta.url),"utf8"));
