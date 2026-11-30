import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {grid,csv,verify} from "./model.mjs";
assert.equal(verify(),4506);
assert.equal(grid().length,900);
assert.equal(csv(grid()),readFileSync(new URL("./sensitivity.csv",import.meta.url),"utf8"));
