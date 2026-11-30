import {configs,run,baselineMap,baselineCsv,partition,demands,loads} from "./model.mjs";
import {readFileSync} from "node:fs";
const cmd=process.argv[2]??"summary";const {m,checks:bc}=baselineMap();
if(cmd==="verify"){let checks=bc;const read=p=>readFileSync(new URL(p,import.meta.url),"utf8");if(read("./baseline.csv")!==baselineCsv(m))throw Error("baseline mismatch");for(const d of demands)for(const l of loads){const p=partition(d,l,m);checks+=p.checks;for(const k of ["trace","summary"])if(read(`./data/${d}-${l}-${k}.csv`)!==p[k])throw Error("CSV mismatch");}console.log(checks+" assertions and 17 CSVs reproduced");}
else if(cmd==="case"){const q=[...configs()].find(x=>x.id===process.argv[3]);if(!q)throw Error("unknown case");console.log(JSON.stringify(run(q),null,2));}
else if(["trace","summary"].includes(cmd)){process.stdout.write(partition(process.argv[3]??"steady",process.argv[4]??"low",m)[cmd]);}else if(cmd==="baseline")process.stdout.write(baselineCsv(m));else throw Error("unknown command");
