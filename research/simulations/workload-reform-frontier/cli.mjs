import {configs,run,verify,partition,robust,csv,invariants,demands,robustFields} from "./model.mjs";
import {readFileSync} from "node:fs";
const cmd=process.argv[2]??"summary";
if(cmd==="case"){const q=[...configs()].find(x=>x.id===process.argv[3]);if(!q)throw Error("unknown configuration");const x=run(q);console.log(JSON.stringify({checks:verify(q,x),...x},null,2));}
else if(["summary","trace","selected"].includes(cmd)){const d=process.argv[3];if(!demands.includes(d))throw Error("provide demand: "+demands.join(", "));const p=partition(d,{fullTrace:cmd==="trace"});process.stdout.write(cmd==="summary"?p.summaryCsv:p.selectedCsv);}
else if(["verify","screen"].includes(cmd)){const all=[];let checks=0;const read=p=>readFileSync(new URL(p,import.meta.url),"utf8");for(const d of demands){const p=partition(d);all.push(...p.rows);checks+=p.checks;if(cmd==="verify"&&(read(`./data/${d}-summary.csv`)!==p.summaryCsv||read(`./data/${d}-selected-trace.csv`)!==p.selectedCsv))throw Error("partition mismatch: "+d);}const s=robust(all);checks+=invariants(all,s);const out=csv(robustFields,s);if(cmd==="screen")process.stdout.write(out);else{if(read("./data/robust-screen.csv")!==out)throw Error("screen mismatch");console.log(checks+" assertions and nine CSVs reproduced");}}
else throw Error("commands: case, summary, selected, trace, screen, verify");
