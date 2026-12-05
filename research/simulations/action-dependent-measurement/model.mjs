// Synthetic action-dependent observation and robust transfer analysis.
import {readFileSync,writeFileSync} from "node:fs";
function need(v,m){if(!v)throw Error(m)}

function cost(mask){return [2,2,3,3,2].reduce((s,c,i)=>s+((mask>>i)&1)*c,0)}

function parse(csv,d){
 const lines=csv.trim().split("\n"),header="scenario,early_mask,final_mask,delay,cost,arrivals_a,arrivals_b,completed_a,completed_b,stock_a,stock_b,assessment_a,assessment_b,boarding_a,boarding_b,ready_a,ready_b,terminal_a,terminal_b,prefix_completed_a,prefix_completed_b,prefix_stock_a,prefix_stock_b,max_occupancy,assessment_count,transfers";
 need(lines.shift()===header,"schema");const rows=Array.from({length:32},()=>new Map()),prefix=Array.from({length:32},()=>new Map());let checks=0;
 for(const line of lines){
  const v=line.split(",").map(Number);need(v.length===26&&v.every(x=>Number.isSafeInteger(x)&&x>=0),"row");
  const [s,e,f,delay,c,aa,ab,ca,cb,sa,sb,xa,xb,ba,bb,ra,rb,ta,tb,pa,pb,qa,qb]=v;
  need(s<32&&e<32&&f<32&&(e&f)===e&&delay===d&&c===cost(f),"schedule");need(aa===ca+ta&&ab===cb+tb,"conservation");need(pa<=ca&&pb<=cb&&qa<=sa&&qb<=sb,"prefix bounds");
  const key=e*32+f;need(!rows[s].has(key),"duplicate");rows[s].set(key,{s,e,f,c,ca,cb,sa,sb,ba,bb,ta,tb,pa,pb,qa,qb});
  const p=[pa,pb,qa,qb].join(":");if(prefix[s].has(e))need(prefix[s].get(e)===p,"future leakage");else prefix[s].set(e,p);
  checks++;
 }
 for(let s=0;s<32;s++)need(rows[s].size===243&&prefix[s].size===32,"missing rows");
 return {rows,checks};
}

function masks(rows,delay,kind,threshold,noise,mode){
 const out=[];
 const full=kind==="joint"?4:2;
 function label(r){
  const stock=Number(r.qa+r.qb>=[20,30,40][threshold]*delay),completion=Number(r.pa+r.pb>=[16,20,24][threshold]*delay),imbalance=Number(Math.abs(r.qa-r.qb)>=[2,4,6][threshold]*delay);
  return kind==="stock"?stock:kind==="completion"?completion:kind==="imbalance"?imbalance:2*stock+completion;
 }
 function possibilities(s,y){
  if(noise==="blind")return Array.from({length:full+1},(_,i)=>i);
  const a=[y];
  if(noise!=="exact"){
   if(s&1)a.push(kind==="joint"?y^2:y^1);
   if(kind==="joint"&&(s&16))a.push(y^1);
   if(noise==="missing"&&(s&17))a.push(full);
  }
  return [...new Set(a)];
 }
 for(let e=0;e<32;e++){
  const cells=new Map();
  for(let s=0;s<32;s++){
   const actual=label(rows[s].get(e*32+e)),frozen=label(rows[s].get(0));
   const ys=mode==="actual"?possibilities(s,actual):mode==="frozen"?possibilities(s,frozen):[...new Set([...possibilities(s,actual),...possibilities(s,frozen)])];
   for(const y of ys)cells.set(y,((cells.get(y)||0)|(1<<s))>>>0);
  }
  out.push([...cells.entries()].sort((a,b)=>a[0]-b[0]));
 }
 return out;
}

function setup(rows,d,budget,tol,t,b,prefix){
 const grouped=Array.from({length:32},()=>[]),oracle=Array(32).fill(Infinity);
 for(let e=0;e<32;e++)for(let f=0;f<32;f++)if((e&f)===e&&cost(f)<=budget){
  const key=e*32+f,loss=[],ok=[];
  for(let s=0;s<32;s++){
   const r=rows[s].get(key),base=rows[s].get(0);
   const v=r.sa+r.sb+t*(r.ta+r.tb)+(b-1)*(r.ba+r.bb);
   const g=r.ca>=base.ca-tol&&r.cb>=base.cb-tol&&r.sa<=base.sa+28*tol&&r.sb<=base.sb+28*tol&&(!prefix||(r.pa>=base.pa-tol&&r.pb>=base.pb-tol&&r.qa<=base.qa+d*tol&&r.qb<=base.qb+d*tol));
   loss.push(v);ok.push(g);if(g)oracle[s]=Math.min(oracle[s],v);
  }
  grouped[e].push({f,c:cost(f),loss,ok});
 }
 need(oracle.every(Number.isFinite),"oracle");
 for(const a of grouped)for(const q of a)q.reg=q.loss.map((v,s)=>v-oracle[s]);
 return {grouped,oracle,budget,cache:new Map(),evaluations:0};
}

function cellBest(P,e,mask,m,immediate=false){
 const key=e+":"+mask+":"+m+":"+Number(immediate);
 if(P.cache.has(key))return P.cache.get(key);
 let best=null;
 for(const q of P.grouped[e]){
  if(q.c+m>P.budget||(immediate&&q.f!==e))continue;
  P.evaluations++;let reg=0,abs=0,ok=true;
  for(let s=0;s<32;s++)if((mask>>>s)&1){
   if(!q.ok[s]){ok=false;break;}reg=Math.max(reg,q.reg[s]);abs=Math.max(abs,q.loss[s]);
  }
  if(!ok)continue;
  if(!best||reg<best.reg||(reg===best.reg&&(abs<best.abs||(abs===best.abs&&(q.c<best.q.c||(q.c===best.q.c&&q.f<best.q.f))))))best={q,reg,abs};
 }
 P.cache.set(key,best);return best;
}

function optimize(P,cells,m,mode="stage"){
 let best=null;
 for(let e=0;e<32;e++){
  if(mode==="wait"&&e)continue;
  let worst=0,abs=0,maxCost=0;const branches=[];let ok=true;
  for(const [y,mask] of cells[e]){
   const c=cellBest(P,e,mask,m,mode==="immediate");
   if(!c){ok=false;break;}
   branches.push({y,f:c.q.f});worst=Math.max(worst,c.reg);abs=Math.max(abs,c.abs);maxCost=Math.max(maxCost,c.q.c+m);
  }
  if(!ok)continue;
  if(!best||worst<best.worst||(worst===best.worst&&(abs<best.abs||(abs===best.abs&&(maxCost<best.maxCost||(maxCost===best.maxCost&&e<best.e))))))best={e,branches,worst,abs,maxCost};
 }
 need(best,"empty policy");return best;
}

function assess(P,policy,cells,m){
 let unknown=0,violations=0,edges=0,worst=0,abs=0;
 for(const [y,mask] of cells[policy.e]){
  const branch=policy.branches.find(x=>x.y===y),q=branch?P.grouped[policy.e].find(x=>x.f===branch.f):null;
  for(let s=0;s<32;s++)if((mask>>>s)&1){
   edges++;if(!q){unknown++;continue;}
   if(!q.ok[s]||q.c+m>P.budget||(policy.e&q.f)!==policy.e)violations++;
   worst=Math.max(worst,q.reg[s]);abs=Math.max(abs,q.loss[s]);
  }
 }
 return {unknown,violations,edges,worst,abs,valid:!unknown&&!violations};
}

function brute(P,cells,m){
 let best=Infinity,policies=0;
 for(let e=0;e<32;e++){
  const options=P.grouped[e].filter(q=>q.c+m<=P.budget);
  function visit(i,chosen){
   if(i<cells[e].length){for(const q of options)visit(i+1,[...chosen,q]);return;}
   policies++;let w=0;
   for(let j=0;j<chosen.length;j++)for(let s=0;s<32;s++)if((cells[e][j][1]>>>s)&1){
    const q=chosen[j];if(!q.ok[s])return;w=Math.max(w,q.reg[s]);
   }
   best=Math.min(best,w);
  }
  visit(0,[]);
 }
 return {best,policies};
}

function analyze(rows,d,emit=()=>{}){
 const all=Array.from({length:32},()=>[[0,4294967295]]),sets=[];
 const totals={designs:0,sourceRows:0,signalChanges:0,signalComparisons:0,candidateEvaluations:0,directEdges:0,assertions:0,actualBetterImmediate:0,actualEqualImmediate:0,actualWorseImmediate:0,actualBetterBlind:0,actualBetterWait:0,unionPenalty:0,unionEqualsActual:0,frozenInvalid:0,frozenUnknown:0,frozenGateFailure:0,frozenUnknownEdges:0,frozenGateEdges:0,frozenValidWorse:0,frozenValidEqual:0,frozenClaimUnderstates:0,referenceChecks:0,referencePolicies:0,missingBetterBlind:0,missingDesigns:0},by={},examples={};
 for(const kind of ["stock","completion","imbalance","joint"])for(let threshold=0;threshold<3;threshold++)for(const noise of ["exact","flip","missing","blind"]){
  const A=masks(rows,d,kind,threshold,noise,"actual"),F=masks(rows,d,kind,threshold,noise,"frozen"),U=masks(rows,d,kind,threshold,noise,"union");
  sets.push({kind,threshold,noise,A,F,U});
  for(let e=0;e<32;e++)for(let s=0;s<32;s++){
   const labels=C=>C[e].filter(([_,mask])=>(mask>>>s)&1).map(x=>x[0]).join(":");
   totals.signalComparisons++;if(labels(A)!==labels(F))totals.signalChanges++;
  }
 }
 for(const budget of [3,5,7,9])for(const tol of [0,2])for(const t of [0,5])for(const b of [1,3])for(const prefix of [false,true]){
  const P=setup(rows,d,budget,tol,t,b,prefix),immediate=optimize(P,all,0,"immediate");
  for(const m of [0,1,2]){
   const blind=optimize(P,all,m);
   const previous=new Map();
   for(const {kind,threshold,noise,A,F,U} of sets){
    const actual=optimize(P,A,m),frozen=optimize(P,F,m),union=optimize(P,U,m),wait=optimize(P,A,m,"wait");
    const a=assess(P,actual,A,m),u=assess(P,union,A,m),uf=assess(P,union,F,m),f=assess(P,frozen,A,m),ff=assess(P,frozen,F,m);
    need(a.valid&&a.worst===actual.worst&&a.abs===actual.abs,"actual check");need(u.valid&&uf.valid&&Math.max(u.worst,uf.worst)===union.worst,"union check");need(ff.valid&&ff.worst===frozen.worst,"frozen check");
    need(actual.worst<=blind.worst&&union.worst<=blind.worst&&union.worst>=actual.worst&&union.worst>=frozen.worst&&actual.worst<=wait.worst,"inclusions");
    if(m===0)need(actual.worst<=immediate.worst,"free inclusion");
    if(noise==="blind")need(actual.worst===blind.worst&&union.worst===blind.worst&&frozen.worst===blind.worst,"blind");
    const k=kind+":"+threshold;
    if(previous.has(k))need(previous.get(k)<=actual.worst,"nested noise");
    previous.set(k,actual.worst);
    if(f.valid)need(f.worst>=actual.worst,"true optimum");
    totals.assertions+=8+Number(m===0)+Number(noise==="blind")+Number(noise!=="exact")+Number(f.valid);
    totals.designs++;totals.directEdges+=a.edges+u.edges+uf.edges+f.edges+ff.edges;
    const gain=immediate.worst-actual.worst;
    if(gain>0)totals.actualBetterImmediate++;else if(!gain)totals.actualEqualImmediate++;else totals.actualWorseImmediate++;
    if(actual.worst<blind.worst)totals.actualBetterBlind++;
    if(actual.worst<wait.worst)totals.actualBetterWait++;
    if(union.worst>actual.worst)totals.unionPenalty++;else totals.unionEqualsActual++;
    if(!f.valid)totals.frozenInvalid++;
    if(f.unknown)totals.frozenUnknown++;
    if(f.violations)totals.frozenGateFailure++;
    totals.frozenUnknownEdges+=f.unknown;totals.frozenGateEdges+=f.violations;
    if(f.valid){if(f.worst>actual.worst)totals.frozenValidWorse++;else totals.frozenValidEqual++;if(f.worst>frozen.worst)totals.frozenClaimUnderstates++;}
    if(noise==="missing"){totals.missingDesigns++;if(actual.worst<blind.worst)totals.missingBetterBlind++;}
    if(budget===3&&tol===0&&t===5&&b===3&&prefix&&m===1&&kind!=="joint"&&noise==="exact"){
     const ref=brute(P,A,m);need(ref.best===actual.worst,"whole-policy oracle");totals.referenceChecks++;totals.referencePolicies+=ref.policies;
    }
    const group=kind+":"+noise,stats=by[group]??{n:0,invalid:0,unknown:0,gateFailure:0,validWorse:0,positiveNet:0,positiveInfo:0,unionPenalty:0};
    stats.n++;stats.invalid+=Number(!f.valid);stats.unknown+=Number(f.unknown>0);stats.gateFailure+=Number(f.violations>0);stats.validWorse+=Number(f.valid&&f.worst>actual.worst);stats.positiveNet+=Number(gain>0);stats.positiveInfo+=Number(actual.worst<blind.worst);stats.unionPenalty+=Number(union.worst>actual.worst);by[group]=stats;
    const rec={d,budget,tol,t,b,prefix,m,kind,threshold,noise,immediate:immediate.worst,blind:blind.worst,wait:wait.worst,actual:actual.worst,frozen:frozen.worst,union:union.worst,frozenActual:f.valid?f.worst:null,unknown:f.unknown,violations:f.violations,actualPolicy:actual,frozenPolicy:frozen,unionPolicy:union};
    if(f.unknown&&(!examples.unknown||f.unknown>examples.unknown.unknown))examples.unknown=rec;
    if(f.violations&&(!examples.gate||f.violations>examples.gate.violations))examples.gate=rec;
    if(f.valid&&(!examples.regret||f.worst-actual.worst>examples.regret.frozenActual-examples.regret.actual))examples.regret=rec;
    if(!examples.union||union.worst-actual.worst>examples.union.union-examples.union.actual)examples.union=rec;
    if(!examples.gain||gain>examples.gain.immediate-examples.gain.actual)examples.gain=rec;
    emit([d,budget,tol,t,b,Number(prefix),m,kind,threshold,noise,immediate.worst,blind.worst,wait.worst,actual.worst,frozen.worst,union.worst,f.valid?f.worst:"",f.unknown,f.violations,actual.e,frozen.e,union.e,actual.branches.map(x=>x.y+":"+x.f).join("|"),frozen.branches.map(x=>x.y+":"+x.f).join("|"),union.branches.map(x=>x.y+":"+x.f).join("|")].join(","));
   }
  }
  totals.candidateEvaluations+=P.evaluations;
 }
 return {totals,by,examples};
}
const header="delay,budget,tolerance,terminal_weight,boarding_weight,prefix_gate,measurement_cost,indicator,threshold,noise,immediate,blind,wait,actual,frozen_predicted,union,frozen_realized_if_valid,unknown_edges,gate_violation_edges,actual_early,frozen_early,union_early,actual_branches,frozen_branches,union_branches";
const all={},totals={};
for(const d of [1,3,7,14]){
 const x=parse(readFileSync(new URL("../staged-hospital-investment/pathway-delay-"+d+".csv",import.meta.url),"utf8"),d);
 const rows=[];const r=analyze(x.rows,d,line=>rows.push(line));r.totals.sourceRows=x.checks;all[d]=r;
 for(const [k,v] of Object.entries(r.totals))totals[k]=(totals[k]||0)+v;
 if(process.argv.includes("--csv"))writeFileSync(new URL("./policies-delay-"+d+".csv",import.meta.url),header+"\n"+rows.join("\n")+"\n");
}
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify({totals,byDelay:all},null,2)+"\n");
console.log(JSON.stringify(totals,null,2));
