// Main adaptive verification experiment (MIT).
import {writeFileSync} from "node:fs";
import {run} from "./core.mjs";
const r=run();const header="delay,verification_lag,budget,tolerance,prefix_gate,terminal_weight,boarding_weight,base_fee,query_fee,regime,free_blind,paid_blind,no_verify,always_verify,adaptive,worst_absolute,max_cost,early_mask,query_branches,first_branches,query_scenario_edges,first_scenario_edges,terminal_edges,plan";
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify({stats:r.S,by:r.by,examples:r.examples},null,2)+"\n");
writeFileSync(new URL("./observation-trees.json",import.meta.url),JSON.stringify(r.trees,null,2)+"\n");
for(const [d,rows] of Object.entries(r.rows))writeFileSync(new URL("./policy-delay-"+d+".csv",import.meta.url),header+"\n"+rows.join("\n")+"\n");
console.log(JSON.stringify(r.S,null,2));
