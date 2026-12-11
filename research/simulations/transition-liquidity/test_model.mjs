import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {grid,csv,verify,summarize,solve,scenario} from "./model.mjs";
const read=n=>readFileSync(new URL(n,import.meta.url),"utf8"),examples=JSON.parse(read("examples.json"));
assert.equal(verify(),8974);
assert.equal(csv(examples.map(summarize)),read("summary.csv"));
assert.equal(csv(grid()),read("sensitivity.csv"));
const trajectories = examples.flatMap(s => {
  const r = solve(scenario(s));
  return r.trace.map((z, i) => ({
    scenario: s.id, ...z,
    transfer: r.witness ? r.witness[i].transfer_B_to_A : null,
    balance_A: r.witness ? r.witness[i].balance_A : null,
    balance_B: r.witness ? r.witness[i].balance_B : null,
  }));
});
assert.equal(csv(trajectories), read("trajectories.csv"));
