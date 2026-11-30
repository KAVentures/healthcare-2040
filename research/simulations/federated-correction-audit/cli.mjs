import {profiles,scopes,exportGrid,selfTest} from "./model.mjs";
import {readFileSync} from "node:fs";
const cmd=process.argv[2]??"summary";
if(cmd==="test"){console.log(selfTest());}
else if(cmd==="verify"){
 let count=0;const results=[];
 for(const p of profiles)for(const s of scopes){const g=exportGrid(p,s);results.push({profile:p.id,scope:s.id,...g.totals});for(const [kind,expected] of [["cases",g.cases],["receivers",g.details]]){const url=new URL(`./data/${p.id}--${s.id}-${kind}.csv`,import.meta.url);if(readFileSync(url,"utf8")!==expected)throw Error(`mismatch: ${url}`);count++;}}
 const keys=Object.keys(results[0]);const summary=[keys.join(","),...results.map(t=>keys.map(k=>t[k]).join(","))].join("\n")+"\n";if(readFileSync(new URL("./summary.csv",import.meta.url),"utf8")!==summary)throw Error("summary mismatch");
 console.log(`Verified ${count} datasets and summary`);
}else if(cmd==="summary"){for(const p of profiles)for(const s of scopes)console.log(JSON.stringify({profile:p.id,scope:s.id,...exportGrid(p,s).totals}));}
else if(["cases","receivers"].includes(cmd)){const p=profiles.find(x=>x.id===process.argv[3]),s=scopes.find(x=>x.id===process.argv[4]);if(!p||!s)throw Error("provide profile and scope");const g=exportGrid(p,s);process.stdout.write(cmd==="cases"?g.cases:g.details);}
else throw Error("commands: summary, test, verify, cases PROFILE SCOPE, receivers PROFILE SCOPE");
