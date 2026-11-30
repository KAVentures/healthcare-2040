import {configs,baselineMap,partition,demands,loads} from "./model.mjs";
const ids=[...configs()].map(q=>q.id);if(ids.length!==864||new Set(ids).size!==ids.length)throw Error("configuration cardinality");
const {m,checks:bc}=baselineMap();if(m.size!==48)throw Error("baseline cardinality");let n=bc;for(const d of demands)for(const l of loads)n+=partition(d,l,m).checks;console.log(n+" ledger assertions");
