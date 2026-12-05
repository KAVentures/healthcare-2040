// Synthetic decision-dependent observation laboratory. No patient data.
import {readFileSync,writeFileSync} from "node:fs";
const pathHeader="scenario,early_mask,final_mask,delay,cost,arrivals_a,arrivals_b,completed_a,completed_b,stock_a,stock_b,assessment_a,assessment_b,boarding_a,boarding_b,ready_a,ready_b,terminal_a,terminal_b,prefix_completed_a,prefix_completed_b,prefix_stock_a,prefix_stock_b,max_occupancy,assessment_count,transfers";
const policyHeader="delay,budget,tolerance,terminal_weight,boarding_weight,prefix_gate,measurement_cost,signal,noise,immediate,blind,frozen_predicted,actual_optimum,union_optimum,frozen_on_actual_regret,frozen_on_actual_uncovered_edges,frozen_on_actual_gate_violations,frozen_early,actual_early,union_early,frozen_branches,actual_branches,union_branches,actual_edges,union_edges,changed_signal_edges";
const costs=[2,2,3,3,2];
function need(v,m){if(!v)throw Error(m)}

function cost(mask){return costs.reduce((s,c,i)=>s+c*((mask>>i)&1),0)}

function pairs(){const p=[];for(let e=0;e<32;e++)for(let f=0;f<32;f++)if((e&f)===e)p.push({e,f,cost:cost(f)});return p}

function readTable(csv,delay,p){
 const [header,...lines]=csv.trim().split(/\r?\n/);need(header===pathHeader,"unexpected pathway header");need(lines.length===32*p.length,"pathway row count");
 const ix=new Map(p.map((q,j)=>[q.e+":"+q.f,j])),data=Array.from({length:32},()=>Array(p.length).fill(null)),prefix=Array.from({length:32},()=>Array(32).fill(null));
 let rowChecks=0,prefixChecks=0;
 for(const line of lines){
  const cells=line.split(",");need(cells.length===26&&cells.every(v=>/^(0|[1-9]\d*)$/.test(v)),"invalid pathway cell");
  const a=cells.map(Number);need(a.every(Number.isSafeInteger),"unsafe integer");
  const [s,e,f,d,c,aa,ab,ca,cb,sa,sb,xa,xb,ba,bb,ra,rb,ta,tb,pca,pcb,psa,psb,occupancy,assess,transfers]=a;
  const j=ix.get(e+":"+f);need(s>=0&&s<32&&j!==undefined&&d===delay&&c===p[j].cost&&!data[s][j],"invalid row key");
  need(aa===ca+ta&&ab===cb+tb,"terminal conservation");
  need(pca<=ca&&pcb<=cb&&psa<=sa&&psb<=sb,"prefix monotonicity");
  need(xa+ba+ra<=sa&&xb+bb+rb<=sb,"exposure components");
  need(occupancy<=((s&2)?27:39)+((f&4)?10:0),"bed capacity");
  rowChecks+=5;
  const r={completed:[ca,cb],stocks:[sa,sb],boarding:[ba,bb],terminal:[ta,tb],prefix:{completed:[pca,pcb],stocks:[psa,psb]}};
  data[s][j]=r;
  const v=prefix[s][e];if(v){need(JSON.stringify(v)===JSON.stringify(r.prefix),"future-action leakage");prefixChecks++;}else prefix[s][e]=r.prefix;
 }
 need(data.every(row=>row.every(Boolean))&&prefix.every(row=>row.every(Boolean)),"missing data");
 return {data,prefix,rowChecks,prefixChecks};
}

function signalLabel(v,d,kind){
 const stock=v.stocks[0]+v.stocks[1],completed=v.completed[0]+v.completed[1];
 // Thresholds are deliberately stipulated toy counts, not calibrated clinical cutoffs.
 if(kind==="stock")return stock<30*d?0:stock<50*d?1:2;
 if(kind==="completion")return completed<20*d?0:completed<27*d?1:2;
 if(kind==="joint")return Number(stock>=35*d)*2+Number(completed>=25*d);
 throw Error("unknown signal");
}

function possible(label,s,kind,noise){
 const set=new Set([label]);
 if(noise!=="exact"){
  if(kind==="joint"){set.add(label^1);set.add(label^2);}
  else{if(label>0)set.add(label-1);if(label<2)set.add(label+1);}
 }
 if(noise==="universal-missing"||(noise==="selective-missing"&&(s&1)&&(s&16)))set.add(9);
 return [...set].sort((a,b)=>a-b);
}

function makeCells(labels,d,kind,noise,mechanism){
 return Array.from({length:32},(_,e)=>{
  const cells=new Map();
  for(let s=0;s<32;s++){
   const actual=possible(signalLabel(labels[s][e],d,kind),s,kind,noise),frozen=possible(signalLabel(labels[s][0],d,kind),s,kind,noise);
   const ys=mechanism==="actual"?actual:mechanism==="frozen"?frozen:[...new Set([...actual,...frozen])];
   for(const y of ys){if(!cells.has(y))cells.set(y,[]);cells.get(y).push(s);}
  }
  return [...cells].sort((a,b)=>a[0]-b[0]);
 });
}

function makeBlind(){return Array.from({length:32},()=>[[0,Array.from({length:32},(_,s)=>s)]])}

function prep(table,p,D){
 const {budget,tol,t,b,delay,prefixGate}=D;
 const vals=p.map((q,j)=>table.data.map(rs=>{
  const r=rs[j],base=rs[0];
  const ok=[0,1].every(g=>r.completed[g]>=base.completed[g]-tol&&r.stocks[g]<=base.stocks[g]+28*tol&&(!prefixGate||(r.prefix.completed[g]>=base.prefix.completed[g]-tol&&r.prefix.stocks[g]<=base.prefix.stocks[g]+delay*tol)));
  return {ok,loss:r.stocks[0]+r.stocks[1]+t*(r.terminal[0]+r.terminal[1])+(b-1)*(r.boarding[0]+r.boarding[1])};
 }));
 const oracle=Array.from({length:32},(_,s)=>Math.min(...p.map((q,j)=>q.cost<=budget&&vals[j][s].ok?vals[j][s].loss:Infinity)));
 need(oracle.every(Number.isFinite),"oracle empty");
 const grouped=Array.from({length:32},()=>[]);p.forEach((q,j)=>{if(q.cost<=budget)grouped[q.e].push(j)});
 return {p,vals,oracle,grouped,budget};
}

function evaluate(P,policy,cells,m){
 let regret=0,absolute=0,edges=0,uncovered=0,violations=0;
 const branches=new Map(policy.branches.map(x=>[x.y,x.j]));
 for(const [y,ids] of cells[policy.e]){
  const j=branches.get(y);
  for(const s of ids){
   edges++;
   if(j===undefined){uncovered++;continue;}
   const q=P.p[j],v=P.vals[j][s];
   need(q.e===policy.e&&(q.e&q.f)===q.e&&q.cost+m<=P.budget,"branch cost or early commitment");
   if(!v.ok)violations++;
   regret=Math.max(regret,v.loss-P.oracle[s]);absolute=Math.max(absolute,v.loss);
  }
 }
 return {regret,absolute,edges,uncovered,violations,feasible:!uncovered&&!violations};
}

function optimize(P,cells,m,mode="stage"){
 let best=null,evals=0,rejections=0;
 for(let e=0;e<32;e++){
  const branches=[];let worst=0,abs=0,maxCost=0,feasible=true;
  for(const [y,ids] of cells[e]){
   let chosen=null;
   for(const j of P.grouped[e]){
    const q=P.p[j];if(q.cost+m>P.budget||(mode==="immediate"&&q.e!==q.f))continue;
    evals++;let r=0,a=0,ok=true;
    for(const s of ids){const v=P.vals[j][s];if(!v.ok){ok=false;break;}r=Math.max(r,v.loss-P.oracle[s]);a=Math.max(a,v.loss);}
    if(!ok){rejections++;continue;}
    const v={y,j,f:q.f,cost:q.cost+m,r,a};
    if(!chosen||r<chosen.r||(r===chosen.r&&(a<chosen.a||(a===chosen.a&&(v.cost<chosen.cost||(v.cost===chosen.cost&&v.f<chosen.f))))))chosen=v;
   }
   if(!chosen){feasible=false;break;}
   branches.push(chosen);worst=Math.max(worst,chosen.r);abs=Math.max(abs,chosen.a);maxCost=Math.max(maxCost,chosen.cost);
  }
  if(!feasible)continue;
  const v={e,branches,worst,abs,maxCost};
  if(!best||worst<best.worst||(worst===best.worst&&(abs<best.abs||(abs===best.abs&&(maxCost<best.maxCost||(maxCost===best.maxCost&&e<best.e))))))best=v;
 }
 need(best,"no feasible policy");
 const checked=evaluate(P,best,cells,m);
 need(checked.feasible&&checked.regret===best.worst&&checked.absolute===best.abs,"direct policy verification");
 return {...best,evals,rejections,edges:checked.edges};
}

function enumerate(P,cells,m){
 // Cartesian enumeration of complete policies, independently of cellwise minima.
 let best=Infinity,policies=0;
 for(let e=0;e<32;e++){
  const choices=P.grouped[e].filter(j=>P.p[j].cost+m<=P.budget);
  if(!choices.length)continue;
  const cs=cells[e];
  function visit(path){
   if(path.length<cs.length){for(const j of choices)visit([...path,j]);return;}
   policies++;let worst=0;
   for(let c=0;c<cs.length;c++)for(const s of cs[c][1]){
    const v=P.vals[path[c]][s];if(!v.ok)return;worst=Math.max(worst,v.loss-P.oracle[s]);
   }
   best=Math.min(best,worst);
  }
  visit([]);
 }
 return {best,policies};
}

function encodeBranches(p){return p.branches.map(x=>x.y+":"+x.f).join("|")}

function run(tables){
 const p=pairs();need(p.length===243,"schedule count");
 const total={pathwayRows:0,pathwayAssertions:0,prefixInvariance:0,staticInvariance:0,designs:0,optimizerCalls:0,candidateEvaluations:0,candidateRejections:0,verifiedEdges:0,structuralChecks:0,nestingChecks:0,referenceSettings:0,referencePolicies:0,frozenUncoveredDesigns:0,frozenGateViolationDesigns:0,frozenInfeasibleDesigns:0,frozenUncoveredEdges:0,frozenGateViolationEdges:0,frozenFeasibleRegretWorseThanPredicted:0,frozenFeasibleRegretWorseThanActual:0,actualBeatsBlind:0,actualBeatsImmediate:0,unionBeatsBlind:0,unionPricePositive:0,unionAvoidsNaiveFailure:0,universalMissingChecks:0,changedObservationDesigns:0,changedObservationScenarioMasks:0,changedObservationEdges:0};
 const by={},examples={},rows=[];let first=null;
 function account(x){total.optimizerCalls++;total.candidateEvaluations+=x.evals;total.candidateRejections+=x.rejections;total.verifiedEdges+=x.edges;}
 for(const delay of [1,3,7,14]){
  const T=readTable(tables[delay],delay,p);
  total.pathwayRows+=32*p.length;total.pathwayAssertions+=T.rowChecks;total.prefixInvariance+=T.prefixChecks;
  if(first){for(let j=0;j<p.length;j++)if(p[j].e===p[j].f)for(let s=0;s<32;s++){const {prefix,...r}=T.data[s][j],{prefix:oldPrefix,...old}=first[s][j];need(JSON.stringify(r)===JSON.stringify(old),"static invariance");total.staticInvariance++;}}
  else first=T.data;
  const blindCells=makeBlind(),cache=new Map();
  for(const kind of ["stock","completion","joint"]){
   for(let s=0;s<32;s++)for(let e=0;e<32;e++)if(signalLabel(T.prefix[s][e],delay,kind)!==signalLabel(T.prefix[s][0],delay,kind))total.changedObservationScenarioMasks++;
   for(const noise of ["exact","adjacent","selective-missing","universal-missing"]){
    const actual=makeCells(T.prefix,delay,kind,noise,"actual"),frozen=makeCells(T.prefix,delay,kind,noise,"frozen"),union=makeCells(T.prefix,delay,kind,noise,"union");
    for(let e=0;e<32;e++){
     const U=new Map(union[e].map(([y,ids])=>[y,new Set(ids)]));
     for(const cs of [actual[e],frozen[e]])for(const [y,ids] of cs)for(const s of ids){need(U.get(y)?.has(s),"union coverage");total.structuralChecks++;}
     need(actual[e].reduce((n,[,ids])=>n+ids.length,0)>=32,"observation completeness");total.structuralChecks++;
    }
    cache.set(kind+":"+noise,{actual,frozen,union});
   }
  }
  for(const budget of [3,5,7,9])for(const tol of [0,2])for(const t of [0,5])for(const b of [1,3])for(const prefixGate of [false,true]){
   const D={budget,tol,t,b,delay,prefixGate},P=prep(T,p,D),imm=optimize(P,blindCells,0,"immediate");account(imm);
   for(const m of [0,1,2]){
    const blind=optimize(P,blindCells,m);account(blind);
    for(const kind of ["stock","completion","joint"]){
     let prev=null;
     for(const noise of ["exact","adjacent","selective-missing","universal-missing"]){
      const {actual,frozen,union}=cache.get(kind+":"+noise);
      const A=optimize(P,actual,m),F=optimize(P,frozen,m),U=optimize(P,union,m);[A,F,U].forEach(account);
      need(A.worst<=U.worst&&F.worst<=U.worst&&U.worst<=blind.worst,"union bounds");total.nestingChecks+=3;
      if(m===0){need(blind.worst<=imm.worst,"free stage includes immediate");total.nestingChecks++;}
      if(prev){need(A.worst>=prev.A&&F.worst>=prev.F&&U.worst>=prev.U,"noise nesting");total.nestingChecks+=3;}
      prev={A:A.worst,F:F.worst,U:U.worst};
      if(noise==="universal-missing"){need(A.worst===blind.worst&&F.worst===blind.worst&&U.worst===blind.worst,"universal missing equality");total.universalMissingChecks+=3;}
      const deployed=evaluate(P,F,actual,m),safe=evaluate(P,U,actual,m);
      need(safe.feasible&&safe.regret<=U.worst,"union policy actual validity");total.nestingChecks+=2;
      if(deployed.feasible){need(deployed.regret>=A.worst,"actual optimum");total.nestingChecks++;}
      const frozenSet=new Map(frozen[F.e].map(([y,ids])=>[y,new Set(ids)]));
      let changed=0;for(const [y,ids] of actual[F.e])for(const s of ids)if(!frozenSet.get(y)?.has(s))changed++;
      total.designs++;
      if(changed){total.changedObservationDesigns++;total.changedObservationEdges+=changed;}
      if(deployed.uncovered){total.frozenUncoveredDesigns++;total.frozenUncoveredEdges+=deployed.uncovered;}
      if(deployed.violations){total.frozenGateViolationDesigns++;total.frozenGateViolationEdges+=deployed.violations;}
      if(!deployed.feasible){total.frozenInfeasibleDesigns++;total.unionAvoidsNaiveFailure++;}
      if(deployed.feasible&&deployed.regret>F.worst)total.frozenFeasibleRegretWorseThanPredicted++;
      if(deployed.feasible&&deployed.regret>A.worst)total.frozenFeasibleRegretWorseThanActual++;
      if(A.worst<blind.worst)total.actualBeatsBlind++;
      if(A.worst<imm.worst)total.actualBeatsImmediate++;
      if(U.worst<blind.worst)total.unionBeatsBlind++;
      if(U.worst>A.worst)total.unionPricePositive++;
      if(budget===3&&tol===0&&t===5&&b===3&&prefixGate&&m===1&&noise==="exact"){
       for(const [cs,x] of [[actual,A],[union,U]]){const r=enumerate(P,cs,m);need(r.best===x.worst,"whole-policy oracle");total.referenceSettings++;total.referencePolicies+=r.policies;}
      }
      const k=kind+":"+noise,z=by[k]??{n:0,changed:0,uncovered:0,gateViolation:0,infeasible:0,actualBetterBlind:0,unionBetterBlind:0,unionPrice:0,actualBetterImmediate:0,maxUnionPrice:0};
      z.n++;if(changed)z.changed++;if(deployed.uncovered)z.uncovered++;if(deployed.violations)z.gateViolation++;if(!deployed.feasible)z.infeasible++;if(A.worst<blind.worst)z.actualBetterBlind++;if(U.worst<blind.worst)z.unionBetterBlind++;if(U.worst>A.worst)z.unionPrice++;if(A.worst<imm.worst)z.actualBetterImmediate++;z.maxUnionPrice=Math.max(z.maxUnionPrice,U.worst-A.worst);by[k]=z;
      const rec={...D,m,kind,noise,immediate:imm.worst,blind:blind.worst,frozen:F.worst,actual:A.worst,union:U.worst,deployed,changed,early:[F.e,A.e,U.e],branches:[encodeBranches(F),encodeBranches(A),encodeBranches(U)]};
      if(deployed.violations&&(!examples.gateFailure||deployed.violations>examples.gateFailure.deployed.violations))examples.gateFailure=rec;
      if(deployed.uncovered&&(!examples.uncovered||deployed.uncovered>examples.uncovered.deployed.uncovered))examples.uncovered=rec;
      if(!examples.unionPrice||U.worst-A.worst>examples.unionPrice.union-examples.unionPrice.actual)examples.unionPrice=rec;
      if(!examples.bestInformation||blind.worst-A.worst>examples.bestInformation.blind-examples.bestInformation.actual)examples.bestInformation=rec;
      rows.push([delay,budget,tol,t,b,Number(prefixGate),m,kind,noise,imm.worst,blind.worst,F.worst,A.worst,U.worst,deployed.feasible?deployed.regret:"",deployed.uncovered,deployed.violations,F.e,A.e,U.e,encodeBranches(F),encodeBranches(A),encodeBranches(U),A.edges,U.edges,changed].join(","));
     }
    }
   }
  }
 }
 return {total,by,examples,rows};
}
const tables={};
for(const d of [1,3,7,14])tables[d]=readFileSync(new URL("../staged-hospital-investment/pathway-delay-"+d+".csv",import.meta.url),"utf8");
const R=run(tables);
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify({total:R.total,by:R.by,examples:R.examples},null,2)+"\n");
writeFileSync(new URL("./policy-results.csv",import.meta.url),policyHeader+"\n"+R.rows.join("\n")+"\n");
console.log(JSON.stringify(R.total,null,2));
