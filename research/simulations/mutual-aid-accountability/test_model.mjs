import {selfTest,partition,demands} from "./model.mjs";
let checks=selfTest(),runs=0,periods=0,comparisons=0;
for(const d of demands){const p=partition(d);checks+=p.checks;runs+=p.runs;periods+=p.periods;comparisons+=p.ncomparisons;}
if(runs!==209952||periods!==26873856||comparisons!==183708)throw Error("grid cardinality");
console.log(JSON.stringify({checks,runs,periods,comparisons}));
