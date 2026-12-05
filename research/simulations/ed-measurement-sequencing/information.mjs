// Paired decomposition of the completed deterministic policy grid.
import {readFileSync,writeFileSync} from "node:fs";
function diagnose(csv){
 const [header,...lines]=csv.trim().split("\n"),keys=header.split(",");
 const rows=lines.map(l=>Object.fromEntries(l.split(",").map((v,i)=>[keys[i],v])));
 function key(r,kind=r.measurement,noise=r.noise,delay=r.delay,cost=r.measurement_cost){return [r.budget,r.gate_tolerance,r.terminal_weight,r.boarding_weight,kind,noise,delay,cost].join(":")}
 const index=new Map(rows.map(r=>[key(r),r]));
 if(index.size!==rows.length)throw Error("duplicate design");
 const totals={rows:0,informationPositive:0,informationZero:0,netPositive:0,netZero:0,netNegative:0,positiveInformationNegativeNet:0,partialPositiveInformation:0,partialNetPositive:0,freePerfectPositive:0,opportunityPositive:0,opportunityZero:0,opportunityNegative:0,checks:0},by={},examples={};
 const out=[];
 for(const r of rows){
  const blind=index.get(key(r,r.measurement,"uninformative"));
  const free=index.get(key(r,r.measurement,r.noise,"0","0"));
  if(!blind||!free)throw Error("missing matched row");
  const staticR=+r.static_worst_regret,measured=+r.measurement_worst_regret,blindR=+blind.measurement_worst_regret;
  const information=blindR-measured,opportunity=blindR-staticR,net=staticR-measured;
  if(information<0||net!==information-opportunity||net!==+r.gain||+blind.static_worst_regret!==staticR)throw Error("decomposition mismatch");
  totals.rows++;totals.checks+=4;
  if(information>0)totals.informationPositive++;else totals.informationZero++;
  if(net>0)totals.netPositive++;else if(net===0)totals.netZero++;else totals.netNegative++;
  if(information>0&&net<0)totals.positiveInformationNegativeNet++;
  if(opportunity>0)totals.opportunityPositive++;else if(opportunity===0)totals.opportunityZero++;else totals.opportunityNegative++;
  if(r.noise==="partial"&&information>0)totals.partialPositiveInformation++;
  if(r.noise==="partial"&&net>0)totals.partialNetPositive++;
  if(r.noise==="perfect"&&r.delay==="0"&&r.measurement_cost==="0"&&net>0)totals.freePerfectPositive++;
  const k=[r.measurement,r.noise].join(":");const s=by[k]??{rows:0,positiveInformation:0,positiveNet:0,negativeNet:0,zeroNet:0,sumInformation:0,sumOpportunity:0,sumNet:0};
  s.rows++;if(information>0)s.positiveInformation++;if(net>0)s.positiveNet++;else if(net<0)s.negativeNet++;else s.zeroNet++;s.sumInformation+=information;s.sumOpportunity+=opportunity;s.sumNet+=net;by[k]=s;
  const rec={...r,blindRegret:blindR,information,opportunity,net,freeRegret:+free.measurement_worst_regret};
  if(net>0&&(!examples.largestNetGain||net>examples.largestNetGain.net))examples.largestNetGain=rec;
  if(information>0&&net<0&&(!examples.informationButLoss||net<examples.informationButLoss.net))examples.informationButLoss=rec;
  if(opportunity<0&&(!examples.delayBudgetImprovedBlind||opportunity<examples.delayBudgetImprovedBlind.opportunity))examples.delayBudgetImprovedBlind=rec;
  out.push([r.budget,r.gate_tolerance,r.terminal_weight,r.boarding_weight,r.measurement,r.noise,r.delay,r.measurement_cost,staticR,blindR,measured,information,opportunity,net].join(","));
 }
 return {totals,by,examples,out};
}
const d=diagnose(readFileSync(new URL("./policy-results.csv",import.meta.url),"utf8"));
const {totals,by,examples}=d;
writeFileSync(new URL("./information-summary.json",import.meta.url),JSON.stringify({totals,by,examples},null,2)+"\n");
console.log(JSON.stringify({totals,by,examples},null,2));
