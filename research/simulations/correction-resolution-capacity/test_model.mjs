import {configs,partition,demands} from "./model.mjs";
const ids=[...configs()].map(q=>q.id);if(ids.length!==1800||new Set(ids).size!==ids.length)throw Error("configuration cardinality");
let n=0;for(const d of Object.keys(demands))n+=partition(d).checks;console.log(n+" ledger assertions");
