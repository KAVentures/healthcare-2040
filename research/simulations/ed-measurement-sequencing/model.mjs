// Fictional aggregate hospital pathways and robust measurement-before-investment policies.
// No patient-level triage, clinical recommendation, or empirical parameter calibration.
import {writeFileSync} from "node:fs";
const actions=[{"name":"AI-assessment","cost":2},{"name":"ordinary-redesign","cost":2},{"name":"staffed-beds","cost":3},{"name":"community-capacity","cost":3},{"name":"discharge-coordination","cost":2}];
function check(v,m){if(!v)throw Error(m)}

function cost(mask){return actions.reduce((s,a,i)=>s+((mask>>i)&1)*a.cost,0)}

function scenario(id){
 return {id,surge:!!(id&1),bedTight:!!(id&2),communityTight:!!(id&4),aiReliable:!!(id&8),groupMix:!!(id&16)};
}

function distribute(q,capacity,offset){
 const taken=q.map(()=>0);let remaining=capacity;
 while(remaining>0){
  let moved=false;
  for(let k=0;k<q.length&&remaining>0;k++){
   const j=(k+offset)%q.length;
   if(q[j]>taken[j]){taken[j]++;remaining--;moved=true;}
  }
  if(!moved)break;
 }
 for(let i=0;i<q.length;i++)q[i]-=taken[i];
 return taken;
}

function sum(v){return v.reduce((a,b)=>a+b,0)}

function group(v,g){return sum(v.slice(3*g,3*g+3))}

function plus(a,b){return a.map((v,i)=>v+b[i])}

function simulate(s,mask,delay=0,horizon=28){
 const zeros=()=>Array(6).fill(0);
 let waiting=zeros(),boarding=zeros(),active=[zeros(),zeros()],ready=zeros(),arrived=zeros(),exited=zeros(),stocks=[0,0],assessmentExposure=[0,0],boardingExposure=[0,0],readyExposure=[0,0];
 let maxOccupancy=0,assessmentCount=0,transfers=0,checks=0,uncoveredDays=0,trace=[];
 for(let day=0;day<horizon;day++){
  const m=day>=delay?mask:0,weekend=(day%7===5||day%7===6);
  const a=!!(m&1),red=!!(m&2),beds=!!(m&4),comm=!!(m&8),dc=!!(m&16);
  const daily=[9+(s.surge&&day%7<4?3:0),4+(s.surge?1:0),3+(s.groupMix?0:1),7+(s.surge&&day%7<4?3:0),3+(s.groupMix?2:0),3+(s.groupMix?2:0)];
  waiting=plus(waiting,daily);arrived=plus(arrived,daily);
  ready=plus(ready,active.shift());active.push(zeros());
  const direct=[ready[1],ready[4]],community=[ready[2],ready[5]];
  const directCap=(weekend?5:7)+(dc?3:0),communityCap=(s.communityTight?3:6)-(weekend?1:0)+(comm?4:0)+(dc?1:0);
  const dx=distribute(direct,directCap,day%2),cx=distribute(community,communityCap,day%2);
  for(let g=0;g<2;g++){
   ready[g*3+1]=direct[g];ready[g*3+2]=community[g];
   exited[g*3+1]+=dx[g];exited[g*3+2]+=cx[g];
  }
  const cap=(s.bedTight?27:39)+(beds?10:0);
  const occupancy=()=>sum(ready)+active.reduce((r,x)=>r+sum(x),0);
  let free=Math.max(0,cap-occupancy());
  const movedOld=distribute(boarding,free,day%6);
  active[1]=plus(active[1],movedOld);transfers+=sum(movedOld);
  // Boarders compete for a stipulated assessment resource: this is a toy coupling, not measured staffing.
  const assessmentCap=Math.max(0,34-(weekend?4:0)+(red?5:0)+(a?(s.aiReliable?8:-3):0)-Math.floor(sum(boarding)/5));
  const assessed=distribute(waiting,assessmentCap,day%6);assessmentCount+=sum(assessed);
  for(let j=0;j<6;j++){
   if(j%3===0)exited[j]+=assessed[j];else boarding[j]+=assessed[j];
  }
  free=Math.max(0,cap-occupancy());
  const movedNew=distribute(boarding,free,day%6);active[1]=plus(active[1],movedNew);transfers+=sum(movedNew);
  check(occupancy()<=cap,"bed limit");maxOccupancy=Math.max(maxOccupancy,occupancy());
  if(sum(waiting)+sum(boarding)+sum(ready)>0)uncoveredDays++;
  const activeAll=plus(active[0],active[1]);
  for(let j=0;j<6;j++){
   check(arrived[j]===exited[j]+waiting[j]+boarding[j]+ready[j]+activeAll[j],"class conservation");
   check([waiting[j],boarding[j],ready[j],activeAll[j],exited[j]].every(v=>Number.isSafeInteger(v)&&v>=0),"nonnegative integer");
   checks+=2;
  }
  for(let g=0;g<2;g++){
   assessmentExposure[g]+=group(waiting,g);boardingExposure[g]+=group(boarding,g);readyExposure[g]+=group(ready,g);
   stocks[g]+=group(waiting,g)+group(boarding,g)+group(ready,g)+group(activeAll,g);
  }
  trace.push({day,arrived:sum(arrived),exited:sum(exited),waiting:sum(waiting),boarding:sum(boarding),ready:sum(ready),active:sum(activeAll),occupancy:occupancy(),capacity:cap});
 }
 const terminal=[0,1].map(g=>group(waiting,g)+group(boarding,g)+group(ready,g)+group(active[0],g)+group(active[1],g));
 return {mask,delay,cost:cost(mask),arrivals:[group(arrived,0),group(arrived,1)],completed:[group(exited,0),group(exited,1)],stocks,assessmentExposure,boardingExposure,readyExposure,terminal,maxOccupancy,assessmentCount,transfers,uncoveredDays,checks,trace};
}

function loss(r,terminalWeight,boardingWeight){
 return sum(r.stocks)+terminalWeight*sum(r.terminal)+(boardingWeight-1)*sum(r.boardingExposure);
}

function gate(r,b,tol){
 return [0,1].every(g=>r.completed[g]>=b.completed[g]-tol&&r.stocks[g]<=b.stocks[g]+tol*28);
}

function signals(s,kind,noise){
 let truth=kind==="beds"?Number(s.bedTight):kind==="community"?Number(s.communityTight):kind==="ai"?Number(s.aiReliable):kind==="joint"?Number(s.bedTight)*2+Number(s.communityTight):0;
 if(kind==="none")return [0];
 if(noise==="perfect")return [truth];
 if(noise==="uninformative")return kind==="joint"?[0,1,2,3]:[0,1];
 // Adjacent bit ambiguity occurs in prespecified scenario subsets, not a probability.
 if(kind==="joint"){
  const out=[truth];if(s.surge)out.push(truth^2);if(s.groupMix)out.push(truth^1);return [...new Set(out)];
 }
 return (s.surge&&s.groupMix)?[truth,truth^1]:[truth];
}

function choosePolicy(data,design){
 const {budget,delay,measureCost,kind,noise,tol,terminalWeight,boardingWeight}=design;
 const scenarios=data.map(x=>x.s);
 // Clairvoyant comparison is immediate, no measurement cost, but obeys the same per-scenario gates.
 const oracle=data.map(({rows,baseline})=>Math.min(...rows[0].filter(r=>r.cost<=budget&&gate(r,baseline,tol)).map(r=>loss(r,terminalWeight,boardingWeight))));
 const cells=new Map();
 for(let i=0;i<scenarios.length;i++)for(const y of signals(scenarios[i],kind,noise)){
  if(!cells.has(y))cells.set(y,[]);cells.get(y).push(i);
 }
 let worst=0,absolute=0,policy=[],evaluations=0,gateReject=0;
 for(const [y,ids] of [...cells.entries()].sort((a,b)=>a[0]-b[0])){
  let best=null;
  for(let mask=0;mask<32;mask++){
   if(cost(mask)+measureCost>budget)continue;
   const rs=ids.map(i=>data[i].rows[delay][mask]);evaluations++;
   if(!rs.every((r,j)=>gate(r,data[ids[j]].baseline,tol))){gateReject++;continue;}
   const l=rs.map(r=>loss(r,terminalWeight,boardingWeight)),reg=Math.max(...l.map((v,j)=>v-oracle[ids[j]])),abs=Math.max(...l);
   const v={signal:y,mask,reg,abs,n:ids.length};
   if(!best||reg<best.reg||(reg===best.reg&&(abs<best.abs||(abs===best.abs&&(cost(mask)<cost(best.mask)||(cost(mask)===cost(best.mask)&&mask<best.mask))))))best=v;
  }
  if(!best)return {feasible:false,evaluations,gateReject};
  policy.push(best);worst=Math.max(worst,best.reg);absolute=Math.max(absolute,best.abs);
 }
 // Independent direct policy evaluation over all scenario-signal edges.
 let verified=-Infinity,verifiedAbs=0,edges=0;
 for(let i=0;i<scenarios.length;i++)for(const y of signals(scenarios[i],kind,noise)){
  const p=policy.find(p=>p.signal===y),r=data[i].rows[delay][p.mask];
  check(gate(r,data[i].baseline,tol)&&r.cost+measureCost<=budget,"branch feasibility");
  verified=Math.max(verified,loss(r,terminalWeight,boardingWeight)-oracle[i]);
  verifiedAbs=Math.max(verifiedAbs,loss(r,terminalWeight,boardingWeight));edges++;
 }
 check(worst===Math.max(0,verified)&&absolute===verifiedAbs,"direct policy evaluation");
 return {feasible:true,worst,absolute,policy,evaluations,gateReject,edges,oracle};
}

function referencePolicy(data,design){
 // Independent enumeration for binary signals; direct Cartesian product of feasible policies.
 const {kind,noise,budget,measureCost,delay,tol,terminalWeight,boardingWeight}=design;
 check(kind!=="joint","reference scope");
 const ids=[...new Set(data.flatMap(v=>signals(v.s,kind,noise)))].sort();
 const avail=Array.from({length:32},(_,i)=>i).filter(i=>cost(i)+measureCost<=budget);
 const oracle=data.map(x=>Math.min(...x.rows[0].filter(r=>r.cost<=budget&&gate(r,x.baseline,tol)).map(r=>loss(r,terminalWeight,boardingWeight))));
 let best=Infinity,policies=0;
 function visit(p){
  if(p.length<ids.length){for(const a of avail)visit([...p,a]);return;}
  policies++;let regret=0;
  for(let i=0;i<data.length;i++)for(const y of signals(data[i].s,kind,noise)){
   const r=data[i].rows[delay][p[ids.indexOf(y)]];
   if(!gate(r,data[i].baseline,tol))return;
   regret=Math.max(regret,loss(r,terminalWeight,boardingWeight)-oracle[i]);
  }
  best=Math.min(best,regret);
 }
 visit([]);return {best,policies};
}

function run(){
 const data=[],rows=[],comparisons=[],total={simulations:0,dailyChecks:0,scenarioDays:0,decisions:0,policyEvaluations:0,gateRejected:0,policyEdges:0,referenceChecks:0,referencePolicies:0,measurementBetter:0,measurementEqual:0,measurementWorse:0,freePerfectBetter:0,uninformativeEqual:0,noiseMonotone:0};
 for(let id=0;id<32;id++){
  const s=scenario(id),byDelay={};
  for(const d of [0,3,7]){byDelay[d]=[];for(let mask=0;mask<32;mask++){
   const r=simulate(s,mask,d);byDelay[d].push(r);total.simulations++;total.dailyChecks+=r.checks;total.scenarioDays+=28;
   rows.push([id,Number(s.surge),Number(s.bedTight),Number(s.communityTight),Number(s.aiReliable),Number(s.groupMix),mask,d,r.cost,...r.arrivals,...r.completed,...r.stocks,...r.assessmentExposure,...r.boardingExposure,...r.readyExposure,...r.terminal,r.maxOccupancy,r.assessmentCount,r.transfers,r.uncoveredDays].join(","));
  }}
  const baseline=byDelay[0][0];for(const d of [3,7])check(JSON.stringify(byDelay[d][0].trace)===JSON.stringify(baseline.trace),"baseline timing invariance");
  data.push({s,rows:byDelay,baseline});
 }
 const by={};let example=null;
 for(const budget of [3,5,7,9])for(const tol of [0,2])for(const terminalWeight of [0,5])for(const boardingWeight of [1,3]){
  const common={budget,tol,terminalWeight,boardingWeight};
  const staticD={...common,kind:"none",noise:"perfect",delay:0,measureCost:0},staticR=choosePolicy(data,staticD);
  check(staticR.feasible,"baseline feasible");
  for(const kind of ["beds","community","ai","joint"])for(const delay of [0,3,7])for(const measureCost of [0,1,2]){
   if(measureCost>budget)continue;
   const results={};
   for(const noise of ["perfect","partial","uninformative"]){
    const design={...common,kind,noise,delay,measureCost},r=choosePolicy(data,design);check(r.feasible,"baseline feasible");results[noise]=r;
    total.decisions++;total.policyEvaluations+=r.evaluations;total.gateRejected+=r.gateReject;total.policyEdges+=r.edges;
    if(r.worst<staticR.worst)total.measurementBetter++;else if(r.worst===staticR.worst)total.measurementEqual++;else total.measurementWorse++;
    if(delay===0&&measureCost===0&&noise==="perfect"&&r.worst<staticR.worst)total.freePerfectBetter++;
    if(delay===0&&measureCost===0&&noise==="uninformative"){check(r.worst===staticR.worst,"uninformative");total.uninformativeEqual++;}
    if(kind!=="joint"&&budget===3&&tol===0&&terminalWeight===5&&boardingWeight===3&&measureCost===1&&delay===3){
     const oracle=referencePolicy(data,design);check(oracle.best===r.worst,"policy oracle");total.referenceChecks++;total.referencePolicies+=oracle.policies;
    }
    const key=kind+":"+noise+":"+delay+":"+measureCost;const z=by[key]??{n:0,better:0,equal:0,worse:0,maxGain:0,maxLoss:0};z.n++;
    const gain=staticR.worst-r.worst;if(gain>0)z.better++;else if(gain===0)z.equal++;else z.worse++;
    z.maxGain=Math.max(z.maxGain,gain);z.maxLoss=Math.max(z.maxLoss,-gain);by[key]=z;
    comparisons.push([budget,tol,terminalWeight,boardingWeight,kind,noise,delay,measureCost,staticR.worst,r.worst,gain,r.absolute,r.policy.map(p=>p.signal+":"+p.mask).join("|"),r.edges].join(","));
    if(kind==="joint"&&noise==="partial"&&delay===3&&measureCost===1&&gain>0&&(!example||gain>example.gain))example={design,staticWorst:staticR.worst,measurementWorst:r.worst,gain,policy:r.policy};
   }
   check(results.perfect.worst<=results.partial.worst&&results.partial.worst<=results.uninformative.worst,"information set monotonicity");total.noiseMonotone++;
  }
 }
 return {total,by,example,rows,comparisons};
}
const result=run();
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify({total:result.total,by:result.by,example:result.example},null,2)+"\n");
writeFileSync(new URL("./pathway-results.csv",import.meta.url),"scenario,surge,bed_tight,community_tight,ai_reliable,group_mix,mask,delay,cost,arrivals_a,arrivals_b,completed_a,completed_b,stock_exposure_a,stock_exposure_b,assessment_exposure_a,assessment_exposure_b,boarding_exposure_a,boarding_exposure_b,ready_exposure_a,ready_exposure_b,terminal_a,terminal_b,max_occupancy,assessment_count,transfers,uncovered_days\n"+result.rows.join("\n")+"\n");
writeFileSync(new URL("./policy-results.csv",import.meta.url),"budget,gate_tolerance,terminal_weight,boarding_weight,measurement,noise,delay,measurement_cost,static_worst_regret,measurement_worst_regret,gain,measurement_worst_loss,signal_policy,scenario_signal_edges\n"+result.comparisons.join("\n")+"\n");
console.log(JSON.stringify(result.total,null,2));
