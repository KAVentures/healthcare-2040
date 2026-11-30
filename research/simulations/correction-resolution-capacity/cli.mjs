import {configs,run,partition,demands} from "./model.mjs";
import {readFileSync} from "node:fs";
const cmd=process.argv[2]??"summary";
if(cmd==="verify"){let checks=0;for(const d of Object.keys(demands)){const p=partition(d);checks+=p.checks;for(const k of ["trace","summary"]){if(readFileSync(new URL(`./data/${d}-${k}.csv`,import.meta.url),"utf8")!==p[k])throw Error("CSV mismatch");}}console.log(checks+" assertions and eight CSVs verified");}
else if(cmd==="case"){const q=[...configs()].find(x=>x.id===process.argv[3]);if(!q)throw Error("unknown case");console.log(JSON.stringify(run(q),null,2));}
else if(["trace","summary"].includes(cmd)){process.stdout.write(partition(process.argv[3]??"steady")[cmd]);}else throw Error("unknown command");
