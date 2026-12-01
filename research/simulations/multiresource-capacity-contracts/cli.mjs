import {readFileSync} from "node:fs";
import {POLICIES,run,compare,grid,comparisonCsv} from "./model.mjs";
const mode=process.argv[2]||"summary";
const stress={horizon:48,incident:6,cohort:36,duration:18,lag:3,load:3,shock:"correlated",permission:"revoked",support:1,dependency:"shared"};
const counterexample={horizon:48,incident:6,cohort:18,duration:10,lag:1,load:2,shock:"loss",permission:"steady",support:1,dependency:"independent"};
function show(c){
  const base=run(c,"local-only");
  const local=run(c,"local-incremental");
  return POLICIES.map(p=>{
    const result=run(c,p.id);
    return {result,baseline:compare(base,result),
      equalPurchasedUnits:p.id.startsWith("remote-incremental")?compare(local,result):null};
  });
}
if(mode==="summary")console.log(JSON.stringify(grid().summary,null,2));
else if(mode==="verify"){
  const {summary,rows}=grid();
  const actual=JSON.stringify(summary,null,2)+"\n";
  const expected=readFileSync(new URL("./summary.json",import.meta.url),"utf8");
  if(actual!==expected)throw Error("Summary mismatch");
  for(const shock of ["none","surge","loss","correlated"]){
    const csv=comparisonCsv(rows.filter(r=>r.shock===shock));
    if(csv!==readFileSync(new URL("./comparisons-"+shock+".csv",import.meta.url),"utf8"))
      throw Error("CSV mismatch: "+shock);
  }
  console.log("Verified "+summary.runs+" runs, "+summary.matchedComparisons+" comparison rows, "+
    summary.checks+" in-model checks and "+summary.guardedInvariantChecks+" separate guarded invariance comparisons.");
}else if(mode==="stress")console.log(JSON.stringify(show(stress),null,2));
else if(mode==="counterexample")console.log(JSON.stringify({coupled:show(counterexample),uncoupled:show({...counterexample,support:0})},null,2));
else if(mode==="case"){
  const policy=process.argv[3]||"remote-incremental-reserve";
  const config=process.argv[4]?JSON.parse(process.argv[4]):stress;
  const result=run(config,policy,true);
  console.log(JSON.stringify({result,comparison:compare(run(config,"local-only"),result)},null,2));
}else throw Error("Expected summary, verify, stress, counterexample or case");
