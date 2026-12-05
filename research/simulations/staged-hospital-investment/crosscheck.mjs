// Cross-check committed staged tables against the prior pathway model.
import {readFileSync,writeFileSync} from "node:fs";
function parse(s){
 const [header,...lines]=s.trim().split("\n"),keys=header.split(",");
 return lines.map(line=>{const values=line.split(",");if(values.length!==keys.length)throw Error("CSV width");return Object.fromEntries(keys.map((k,i)=>[k,values[i]]))});
}
function diagnose(old,staged,policies){
 const a=parse(old),b=staged.flatMap(parse),p=parse(policies);
 const index=new Map(a.map(r=>[[r.scenario,r.mask,r.delay].join(":"),r]));
 const matchFields=[["cost","cost"],["arrivals_a","arrivals_a"],["arrivals_b","arrivals_b"],["completed_a","completed_a"],["completed_b","completed_b"],["stock_exposure_a","stock_a"],["stock_exposure_b","stock_b"],["assessment_exposure_a","assessment_a"],["assessment_exposure_b","assessment_b"],["boarding_exposure_a","boarding_a"],["boarding_exposure_b","boarding_b"],["ready_exposure_a","ready_a"],["ready_exposure_b","ready_b"],["terminal_a","terminal_a"],["terminal_b","terminal_b"],["max_occupancy","max_occupancy"],["assessment_count","assessment_count"],["transfers","transfers"]];
 let schedules=0,fieldChecks=0,wait=0,staticCount=0;
 for(const r of b){
  if(r.early_mask!=="0"&&r.early_mask!==r.final_mask)continue;
  const delay=r.early_mask===r.final_mask?"0":r.delay;
  const prev=index.get([r.scenario,r.final_mask,delay].join(":"));if(!prev)throw Error("missing predecessor row");
  for(const [x,y] of matchFields){if(prev[x]!==r[y])throw Error("prior mismatch "+x);fieldChecks++}
  schedules++;if(delay==="0")staticCount++;else wait++;
 }
 const key=(r,prefix=r.prefix_gate)=>[r.budget,r.tolerance,r.terminal_weight,r.boarding_weight,r.delay,prefix,r.measurement_cost,r.measurement,r.noise].join(":");
 const m=new Map(p.map(r=>[key(r),r]));if(m.size!==p.length)throw Error("duplicate policy key");
 const totals={pairs:0,gateChangedStageRegret:0,gateChangedWaitRegret:0,gateChangedImmediateRegret:0,gateChangedEarlyMask:0,gateChangedBranches:0,stageRegretHigher:0,stageRegretLower:0,stageRegretEqual:0,netPositiveWithout:0,netPositiveWith:0,netPositiveBoth:0,netPositiveLost:0,netPositiveGained:0,zeroCostStagedBetterWait:0};
 const groups={};
 for(const r of p){
  if(r.prefix_gate!=="0")continue;
  const q=m.get(key(r,"1"));if(!q)throw Error("missing prefix pairing");
  totals.pairs++;
  const rStage=+r.measured_stage_regret,qStage=+q.measured_stage_regret;
  if(rStage!==qStage)totals.gateChangedStageRegret++;
  if(+r.wait_regret!==+q.wait_regret)totals.gateChangedWaitRegret++;
  if(+r.immediate_regret!==+q.immediate_regret)totals.gateChangedImmediateRegret++;
  if(r.early_mask!==q.early_mask)totals.gateChangedEarlyMask++;
  if(r.measured_branches!==q.measured_branches)totals.gateChangedBranches++;
  if(qStage>rStage)totals.stageRegretHigher++;else if(qStage<rStage)totals.stageRegretLower++;else totals.stageRegretEqual++;
  const a=+r.net_advantage>0,b=+q.net_advantage>0;
  if(a)totals.netPositiveWithout++;if(b)totals.netPositiveWith++;if(a&&b)totals.netPositiveBoth++;if(a&&!b)totals.netPositiveLost++;if(!a&&b)totals.netPositiveGained++;
  if(r.measurement_cost==="0"&&rStage<+r.wait_regret)totals.zeroCostStagedBetterWait++;
  const g=groups[r.delay]??{pairs:0,stageChanged:0,earlyChanged:0,netLost:0,netGained:0};
  g.pairs++;if(rStage!==qStage)g.stageChanged++;if(r.early_mask!==q.early_mask)g.earlyChanged++;if(a&&!b)g.netLost++;if(!a&&b)g.netGained++;groups[r.delay]=g;
 }
 return {predecessor:{schedules,staticCount,wait,fieldChecks},prefix:totals,byDelay:groups};
}
const read=p=>readFileSync(new URL(p,import.meta.url),"utf8");
const out=diagnose(read("../ed-measurement-sequencing/pathway-results.csv"),[read("./pathway-delay-3.csv"),read("./pathway-delay-7.csv")],read("./policy-results.csv"));
writeFileSync(new URL("./crosscheck-summary.json",import.meta.url),JSON.stringify(out,null,2)+"\n");
console.log(JSON.stringify(out,null,2));
