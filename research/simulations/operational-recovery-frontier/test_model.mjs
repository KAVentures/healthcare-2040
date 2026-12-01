import {selfTest,partition,demands} from "./model.mjs";
let checks=selfTest(),runs=0,periods=0;for(const d of demands){const p=partition(d);checks+=p.checks;runs+=p.runs;periods+=p.periods;}if(runs!==104976||periods!==6718464)throw Error("grid cardinality");console.log(checks+" consistency assertions passed");
