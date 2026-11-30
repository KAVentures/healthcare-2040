import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {grid,csv,verify} from "./model.mjs";
assert.equal(verify(),7698);
assert.equal(grid().length,210);
assert.equal(csv(grid()),readFileSync(new URL("./sensitivity.csv",import.meta.url),"utf8"));
