import {readFileSync} from "node:fs";
import {summarize} from "./model.mjs";
import {cohortAt,fixtureEpisodes} from "./paired-audit.mjs";
import {timeFixture,timeReport,reconcileCash} from "./accounting.mjs";
const load=name=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
const f=timeFixture();
const out={evidence:summarize(load("./extraction.json")),fixture:cohortAt(fixtureEpisodes(),10),time:timeReport(f.shifts,f.events,60),cash:reconcileCash(f.actors,f.transactions,60)};
const mode=process.argv[2]??"summary";
if(mode==="summary")console.log(JSON.stringify(out,null,2));
else if(mode==="check"){
 if(JSON.stringify(out)!==JSON.stringify(load("./derived.json")))throw Error("derived record stale; review changes before regeneration");
 console.log("Derived evidence and fictional accounting records match.");
}else throw Error("usage: cli.mjs [summary|check]");
