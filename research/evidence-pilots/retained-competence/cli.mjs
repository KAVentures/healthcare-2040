import {readFileSync} from "node:fs";
import {summarize,missingnessGrid} from "./model.mjs";
import {fixture,snapshot} from "./assessment.mjs";
import {baseContext,simulate,report,compareGrid,gridSummary} from "./capacity.mjs";
const load=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const f=fixture(),base=baseContext(),grid=compareGrid();
const result={evidence:summarize(load("./extraction.json")),missingness:missingnessGrid(),
 assessment:[5,15,25,27,28,29,35].map(t=>snapshot(f.plan,f.exposures,f.records,t)),
 capacity:["ordinary","routine-assistance","protected-practice","faculty-investment"].map(p=>report(simulate(base,p),base.periods-1)),grid:gridSummary(grid)};
const mode=process.argv[2]??"summary";
if(mode==="summary")console.log(JSON.stringify(result,null,2));
else if(mode==="check"){
 if(JSON.stringify(result)!==JSON.stringify(load("./derived.json")))throw Error("derived record stale");
 const saved=readFileSync(new URL("./contexts.jsonl",import.meta.url),"utf8");
 if(saved!==grid.map(x=>JSON.stringify(x)).join("\n")+"\n")throw Error("context output stale");
 console.log("Derived evidence and fictional model output match.");
}else throw Error("usage: cli.mjs [summary|check]");
