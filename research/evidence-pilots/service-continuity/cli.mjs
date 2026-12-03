import {readFileSync} from "node:fs";
import {summarizeEvidence} from "./evidence.mjs";
import {replay} from "./ledger.mjs";
import {fixture} from "./fixture.mjs";
import {baseContext,simulate,capacityReport,gridSummary} from "./capacity.mjs";
const load=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const f=fixture(),base=baseContext();
const result={evidence:summarizeEvidence(load("./extraction.json")),ledger:[5,12,16,22,25,30].map(t=>replay(f.reg,f.events,t)),capacity:capacityReport(simulate(base),base.periods-1,4),grid:gridSummary()};
const mode=process.argv[2]??"summary";
if(mode==="summary")console.log(JSON.stringify(result,null,2));
else if(mode==="check"){
 if(JSON.stringify(result)!==JSON.stringify(load("./derived.json")))throw Error("derived output stale");
 console.log("Derived evidence and fictional continuity outputs match.");
}else throw Error("usage: cli.mjs [summary|check]");
