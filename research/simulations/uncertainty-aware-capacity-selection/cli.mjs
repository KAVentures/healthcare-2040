import {readFileSync} from "node:fs";
import {TIERS,FAMILIES,RULES,generateBank,evaluateBank,selectionCsv,evaluationCsv} from "./model.mjs";
import {sensitivity,sensitivityCsv} from "./sensitivity.mjs";
const mode=process.argv[2]||"summary";
if(!["summary","sensitivity","selections","evaluations","verify"].includes(mode))throw Error("Expected summary, sensitivity, selections, evaluations or verify");
const {bank,runs,periods,assertions}=generateBank();
const result=evaluateBank(bank);
const summary={...result.summary,serviceRuns:runs,servicePeriods:periods,serviceAssertions:assertions};
const arg=process.argv[3];
function checkFile(path,content){
 const expected=readFileSync(new URL("./"+path,import.meta.url),"utf8");
 if(expected!==content)throw Error("Artifact differs: "+path);
}
if(mode==="summary")console.log(JSON.stringify(summary,null,2));
else if(mode==="selections")process.stdout.write(selectionCsv(result.selections));
else if(mode==="evaluations"){
 if(arg&&!FAMILIES.some(f=>f.id===arg))throw Error("Unknown fold family");
 process.stdout.write(evaluationCsv(arg?result.evaluations.filter(x=>x.family===arg):result.evaluations));
}else{
 const s=sensitivity(bank);
 if(mode==="sensitivity")console.log(JSON.stringify(s.summary,null,2));
 else{
  checkFile("summary.json",JSON.stringify(summary,null,2)+"\n");
  checkFile("selections.csv",selectionCsv(result.selections));
  checkFile("sensitivity-summary.json",JSON.stringify(s.summary,null,2)+"\n");
  for(const f of FAMILIES)checkFile("sensitivity-"+f.id+".csv",sensitivityCsv(s.rows.filter(x=>x.family===f.id)));
  console.log("Verified "+summary.serviceRuns+" service runs, "+summary.evaluations+" held-out evaluations, "+s.summary.evaluations+" sensitivity evaluations and all committed output artifacts.");
 }
}
