import {readFileSync} from "node:fs";
import {report} from "./model.mjs";
import {registration,events} from "./fixture.mjs";
const args=process.argv.slice(2);
const mode=args.shift()||"example";
function readJson(path){return JSON.parse(readFileSync(path,"utf8"))}
function cutoff(s){const n=Number(s);if(!Number.isSafeInteger(n)||n<0)throw Error("Invalid cutoff");return n}
if(mode==="example")console.log(JSON.stringify(report(registration,events,cutoff(args[0]??"30")),null,2));
else if(mode==="report"){
 if(args.length!==3)throw Error("Usage: report REGISTRATION.json EVENTS.json CUTOFF");
 console.log(JSON.stringify(report(readJson(args[0]),readJson(args[1]),cutoff(args[2])),null,2));
}else if(mode==="verify"){
 const snapshots=Object.fromEntries([12,20,30].map(t=>[String(t),report(registration,events,t)]));
 const expected=readJson(new URL("./example-snapshots.json",import.meta.url));
 if(JSON.stringify(snapshots)!==JSON.stringify(expected))throw Error("Snapshot mismatch");
 console.log("Three deterministic fictional snapshots match.");
}else throw Error("Expected example, report or verify");
