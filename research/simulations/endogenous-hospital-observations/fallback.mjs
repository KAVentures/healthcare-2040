// Independent paired fallback and threshold sensitivity analysis.
import {readFileSync,writeFileSync} from "node:fs";
function assert(x,m){if(!x)throw Error(m)}

function parse(csv){
 const [h,...lines]=csv.trim().split(/\r?\n/),keys=h.split(",");
 return lines.map(l=>{const a=l.split(",");assert(a.length===keys.length,"csv fields");return Object.fromEntries(keys.map((k,i)=>[k,a[i]]))});
}

function table(csv){
 const groups=Array.from({length:32},()=>new Map()),prefix=Array.from({length:32},()=>new Map()),schedules=new Map();
 for(const r of parse(csv)){
  const s=+r.scenario,e=+r.early_mask,f=+r.final_mask,k=e+":"+f;
  assert(!groups[s].has(k),"duplicate schedule");
  const v={completion:[+r.completed_a,+r.completed_b],stock:[+r.stock_a,+r.stock_b],boarding:+r.boarding_a+ +r.boarding_b,terminal:+r.terminal_a+ +r.terminal_b,prefixCompletion:[+r.prefix_completed_a,+r.prefix_completed_b],prefixStock:[+r.prefix_stock_a,+r.prefix_stock_b]};
  groups[s].set(k,v);prefix[s].set(e,v);
  schedules.set(k,{k,e,f,cost:+r.cost});
 }
 assert(groups.every(x=>x.size===243)&&schedules.size===243&&prefix.every(x=>x.size===32),"table completeness");
 return {groups,prefix,schedules:[...schedules.values()]};
}

function designKey(r){return [r.delay,r.budget,r.tolerance,r.terminal_weight,r.boarding_weight,r.prefix_gate,r.measurement_cost].join(":")}

function prepare(T,r){
 const budget=+r.budget,m=+r.measurement_cost,tol=+r.tolerance,t=+r.terminal_weight,b=+r.boarding_weight,d=+r.delay,pg=+r.prefix_gate;
 const metrics=new Map(),oracle=Array(32).fill(Infinity);
 for(const q of T.schedules){
  const v=T.groups.map(g=>{
   const x=g.get(q.k),base=g.get("0:0"),ok=[0,1].every(i=>x.completion[i]>=base.completion[i]-tol&&x.stock[i]<=base.stock[i]+28*tol&&(!pg||(x.prefixCompletion[i]>=base.prefixCompletion[i]-tol&&x.prefixStock[i]<=base.prefixStock[i]+d*tol)));
   return {ok,loss:x.stock[0]+x.stock[1]+t*x.terminal+(b-1)*x.boarding};
  });
  if(q.cost<=budget)for(let s=0;s<32;s++)if(v[s].ok)oracle[s]=Math.min(oracle[s],v[s].loss);
  metrics.set(q.k,v);
 }
 assert(oracle.every(Number.isFinite),"oracle");
 const choices=Array.from({length:32},()=>[]);
 for(const q of T.schedules)if(q.cost+m<=budget)choices[q.e].push(q);
 return {T,choices,oracle,metrics,d};
}

function label(v,d,kind,shift=0){
 const X=v.prefixStock[0]+v.prefixStock[1],C=v.prefixCompletion[0]+v.prefixCompletion[1];
 if(kind==="stock")return X<(30+shift)*d?0:X<(50+shift)*d?1:2;
 if(kind==="completion")return C<(20+shift)*d?0:C<(27+shift)*d?1:2;
 if(kind==="joint")return Number(X>=(35+shift)*d)*2+Number(C>=(25+shift)*d);
 if(kind==="full")return [...v.prefixCompletion,...v.prefixStock].join(":");
 throw Error("kind");
}

function possible(y,s,kind,noise){
 const values=new Set([y]);
 if(noise!=="exact"){
  if(kind==="joint"){values.add(y^1);values.add(y^2);}
  else{if(y>0)values.add(y-1);if(y<2)values.add(y+1);}
 }
 if(noise==="universal-missing"||(noise==="selective-missing"&&(s&1)&&(s&16)))values.add(9);
 return [...values];
}

function cells(T,d,kind,shifts,noise="exact",frozen=false){
 return Array.from({length:32},(_,e)=>{
  const out=new Map();
  for(let s=0;s<32;s++)for(const y of new Set(shifts.flatMap(h=>possible(label(T.prefix[s].get(frozen?0:e),d,kind,h),s,kind,noise)))){
   if(!out.has(y))out.set(y,[]);out.get(y).push(s);
  }
  return out;
 });
}

function score(P,e,f,ids){
 const q=P.choices[e].find(x=>x.f===f);
 assert(q,"invalid branch");
 const v=P.metrics.get(q.k);
 let regret=0,bad=0;
 for(const s of ids){if(!v[s].ok)bad++;regret=Math.max(regret,v[s].loss-P.oracle[s]);}
 return {regret,bad};
}

function bestFor(P,e,ids){
 let best=null;
 for(const q of P.choices[e]){
  const a=score(P,e,q.f,ids);
  if(!a.bad&&(!best||a.regret<best.regret||(a.regret===best.regret&&(q.cost<best.cost||(q.cost===best.cost&&q.f<best.f)))))best={f:q.f,cost:q.cost,regret:a.regret};
 }
 return best;
}

function fixed(P,e,C){
 let worst=0,branches=new Map();
 for(const [y,ids] of C){
  const x=bestFor(P,e,ids);if(!x)return null;
  worst=Math.max(worst,x.regret);branches.set(y,x.f);
 }
 return {worst,branches,e};
}

function optimize(P,C){
 let best=null;
 for(let e=0;e<32;e++){
  const x=fixed(P,e,C[e]);if(x&&(!best||x.worst<best.worst))best=x;
 }
 assert(best,"no feasible policy");return best;
}

function evaluate(P,e,branches,C,fallback=null){
 let missing=0,bad=0,regret=0,edges=0,fallbackEdges=0;
 for(const [y,ids] of C){
  edges+=ids.length;let f=branches.get(y);
  if(f===undefined&&fallback!==null){f=fallback;fallbackEdges+=ids.length;}
  if(f===undefined){missing+=ids.length;continue;}
  const x=score(P,e,f,ids);bad+=x.bad;regret=Math.max(regret,x.regret);
 }
 return {missing,bad,regret,edges,fallbackEdges,ok:!missing&&!bad};
}

function run(pathways,policyCsv){
 const pol=parse(policyCsv),totals={rows:0,originalComparisons:0,originalMissingDesigns:0,defaultAvailableForMissing:0,defaultRepairs:0,defaultRepairWorseThanUnion:0,defaultRepairEqualUnion:0,defaultRepairBetterThanUnion:0,defaultRepairWorseThanActual:0,defaultFallbackEdges:0,constantExtensionRepairs:0,fixedEarlyUnionFeasible:0,fixedEarlyUnionInfeasible:0,fixedEarlyUnionPricePositive:0,fixedEarlyUnionRepairs:0,thresholdDesigns:0,thresholdComparisons:0,exactFullBetterBlind:0,exactFullBetterImmediate:0,thresholdFamilyBetterBlind:0,thresholdUncertaintyBetterBlind:0,thresholdPricePositive:0,thresholdSpreadPositive:0,fullStrictlyBetterThanEveryBin:0,thresholdRows:0};
 const all=Array.from({length:32},(_,s)=>s),fallbackRows=[],thresholdRows=[],examples={},by={};
 assert(pol.length===9216,"policy corpus size");
 const seen=new Set();
 for(const d of [1,3,7,14]){
  const T=table(pathways[d]),obs=new Map(),threshold=new Map();
  for(const kind of ["stock","completion","joint"]){
   for(const noise of ["exact","adjacent","selective-missing","universal-missing"]){
    const A=cells(T,d,kind,[0],noise),F=cells(T,d,kind,[0],noise,true);
    const U=A.map((c,e)=>{const u=new Map([...c].map(([y,v])=>[y,[...v]]));for(const [y,ids] of F[e])u.set(y,[...new Set([...(u.get(y)??[]),...ids])]);return u;});
    obs.set(kind+":"+noise,{A,U});
   }
   threshold.set(kind,{separate:[-5,0,5].map(h=>cells(T,d,kind,[h])),union:cells(T,d,kind,[-5,0,5])});
  }
  const full=cells(T,d,"full",[0]),matches=pol.filter(r=>+r.delay===d),groups=new Map();
  for(const r of matches){const k=designKey(r);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r);}
  for(const [key,rs] of groups){
   assert(rs.length===12,"matched profile count");
   const P=prepare(T,rs[0]),blind=+rs[0].blind,immediate=+rs[0].immediate;
   const independentBlind=optimize(P,Array.from({length:32},()=>new Map([[0,all]])));
   assert(independentBlind.worst===blind,"blind reference");
   const complete=optimize(P,full);
   assert(complete.worst<=blind,"full observation bound");totals.thresholdDesigns++;totals.thresholdComparisons++;
   if(complete.worst<blind)totals.exactFullBetterBlind++;
   if(complete.worst<immediate)totals.exactFullBetterImmediate++;
   for(const kind of ["stock","completion","joint"]){
    const th=threshold.get(kind),sep=th.separate.map(c=>optimize(P,c)),U=optimize(P,th.union);
    const lo=Math.min(...sep.map(v=>v.worst)),hi=Math.max(...sep.map(v=>v.worst));
    assert(complete.worst<=lo&&hi<=U.worst&&U.worst<=blind,"threshold nesting");
    const reference=rs.find(r=>r.signal===kind&&r.noise==="exact");
    assert(sep[1].worst===+reference.actual_optimum,"zero shift reference");totals.thresholdComparisons+=4;
    if(lo<blind)totals.thresholdFamilyBetterBlind++;
    if(U.worst<blind)totals.thresholdUncertaintyBetterBlind++;
    if(U.worst>lo)totals.thresholdPricePositive++;
    if(hi>lo)totals.thresholdSpreadPositive++;
    if(complete.worst<lo)totals.fullStrictlyBetterThanEveryBin++;
    const rec={key,kind,blind,immediate,full:complete.worst,minus5:sep[0].worst,original:sep[1].worst,plus5:sep[2].worst,union:U.worst,lo,hi};
    if(!examples.thresholdPrice||U.worst-lo>examples.thresholdPrice.union-examples.thresholdPrice.lo)examples.thresholdPrice=rec;
    if(!examples.fullInformation||blind-complete.worst>examples.fullInformation.blind-examples.fullInformation.full)examples.fullInformation=rec;
    thresholdRows.push([key,kind,blind,immediate,complete.worst,...sep.map(x=>x.worst),U.worst].join(","));totals.thresholdRows++;
   }
   for(const r of rs){
    const unique=key+":"+r.signal+":"+r.noise;assert(!seen.has(unique),"duplicate policy");seen.add(unique);
    assert(+r.blind===blind&&+r.immediate===immediate,"comparator mismatch");
    const e=+r.frozen_early,branches=new Map(r.frozen_branches.split("|").map(x=>x.split(":").map(Number))),{A,U}=obs.get(r.signal+":"+r.noise);
    const original=evaluate(P,e,branches,A[e]);
    assert(original.missing===+r.frozen_on_actual_uncovered_edges&&original.bad===+r.frozen_on_actual_gate_violations&&(original.ok?original.regret===+r.frozen_on_actual_regret:r.frozen_on_actual_regret===""),"original evaluation mismatch");
    totals.rows++;totals.originalComparisons++;
    const def=bestFor(P,e,all),repaired=def?evaluate(P,e,branches,A[e],def.f):null;
    const fixedUnion=fixed(P,e,U[e]);
    if(fixedUnion){
     totals.fixedEarlyUnionFeasible++;assert(fixedUnion.worst>=+r.union_optimum,"fixed union lower than global");totals.originalComparisons++;
     if(fixedUnion.worst>+r.union_optimum)totals.fixedEarlyUnionPricePositive++;
    }else totals.fixedEarlyUnionInfeasible++;
    if(original.missing){
     totals.originalMissingDesigns++;
     if(def)totals.defaultAvailableForMissing++;
     if(repaired?.ok){
      totals.defaultRepairs++;totals.defaultFallbackEdges+=repaired.fallbackEdges;
      assert(repaired.regret>=+r.actual_optimum,"repair below actual optimum");
      if(repaired.regret>+r.union_optimum)totals.defaultRepairWorseThanUnion++;else if(repaired.regret===+r.union_optimum)totals.defaultRepairEqualUnion++;else totals.defaultRepairBetterThanUnion++;
      if(repaired.regret>+r.actual_optimum)totals.defaultRepairWorseThanActual++;
     }
     const distinct=[...new Set(branches.values())];
     if(distinct.length===1&&evaluate(P,e,branches,A[e],distinct[0]).ok)totals.constantExtensionRepairs++;
     if(fixedUnion)totals.fixedEarlyUnionRepairs++;
     const rec={key,kind:r.signal,noise:r.noise,early:e,original,defaultFinal:def?.f??null,repaired,actual:+r.actual_optimum,union:+r.union_optimum,fixedUnion:fixedUnion?.worst??null};
     if(!examples.largestMissing||original.missing>examples.largestMissing.original.missing)examples.largestMissing=rec;
     if(repaired?.ok&&(!examples.repairPrice||repaired.regret-rec.actual>examples.repairPrice.repaired.regret-examples.repairPrice.actual))examples.repairPrice=rec;
    }
    const k=r.signal+":"+r.noise,v=by[k]??{rows:0,missing:0,defaultRepairs:0,constantRepairs:0,fixedUnionRepairs:0};
    v.rows++;if(original.missing){v.missing++;if(repaired?.ok)v.defaultRepairs++;if(new Set(branches.values()).size===1&&evaluate(P,e,branches,A[e],branches.values().next().value).ok)v.constantRepairs++;if(fixedUnion)v.fixedUnionRepairs++;}by[k]=v;
    fallbackRows.push([key,r.signal,r.noise,e,original.missing,original.bad,def?.f??"",repaired?.ok?repaired.regret:"",fixedUnion?.worst??"",r.actual_optimum,r.union_optimum].join(","));
   }
  }
 }
 assert(seen.size===pol.length,"corpus coverage");
 return {totals,by,examples,fallbackRows,thresholdRows};
}
const pathways={};
for(const d of [1,3,7,14])pathways[d]=readFileSync(new URL("../staged-hospital-investment/pathway-delay-"+d+".csv",import.meta.url),"utf8");
const policy=readFileSync(new URL("./policy-results.csv",import.meta.url),"utf8");
const R=run(pathways,policy);
writeFileSync(new URL("./fallback-summary.json",import.meta.url),JSON.stringify({totals:R.totals,by:R.by,examples:R.examples},null,2)+"\n");
writeFileSync(new URL("./fallback-results.csv",import.meta.url),"design_key,signal,noise,frozen_early,original_missing_edges,original_gate_violations,blind_default_final,repaired_actual_regret,fixed_early_union_regret,actual_optimum,union_optimum\n"+R.fallbackRows.join("\n")+"\n");
writeFileSync(new URL("./threshold-results.csv",import.meta.url),"design_key,signal,blind,immediate,full_exact,threshold_minus5,threshold_original,threshold_plus5,threshold_union\n"+R.thresholdRows.join("\n")+"\n");
console.log(JSON.stringify(R.totals,null,2));
