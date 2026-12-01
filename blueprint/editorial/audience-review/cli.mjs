import {readFileSync} from "node:fs";
import {summarize,validateBank} from "./model.mjs";
import {plan,records} from "./fixture.mjs";
const json=p=>JSON.parse(readFileSync(p,"utf8"));
const bank=json(new URL("./scenarios.json",import.meta.url));
const args=process.argv.slice(2),mode=args.shift()||"example";
if(mode==="example")console.log(JSON.stringify(summarize(bank,plan,records),null,2));
else if(mode==="verify"){
 const actual=summarize(bank,plan,records);
 const expected=json(new URL("./example-report.json",import.meta.url));
 if(JSON.stringify(actual)!==JSON.stringify(expected))throw Error("Fictional report mismatch");
 console.log("Exact fictional report reproduced.");
}else if(mode==="report"){
 if(args.length!==2)throw Error("Usage: report PLAN.json CODED_RECORDS.json");
 console.log(JSON.stringify(summarize(bank,json(args[0]),json(args[1])),null,2));
}else if(mode==="prompt"){
 if(args.length!==1||!["public","professional","policy"].includes(args[0]))throw Error("Usage: prompt public|professional|policy");
 const a=args[0];validateBank(bank);
 for(const s of bank.scenarios)console.log(s.id+" — "+s.title+"\n\n"+s.vignette+"\n\n"+s.questions[a]+"\n");
}else throw Error("Expected example, verify, report or prompt");
