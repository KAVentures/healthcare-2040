// Stress audit of shared/incorrect backup observations; no empirical data.
import {writeFileSync} from "node:fs";
import {actions,check,cost,scenario,simulate,loss,gate,schedules,cmp,regimes,truth,relation,tree,prepared,leaves,alternatives,threshold,restrict,optimize,run} from './core.mjs';

const cases=[
 ["universal-independent","universal-shared"],
 ["selective-independent","selective-shared"],
 ["universal-independent","universal-erasure-corrupt"],
 ["selective-independent","selective-erasure-corrupt"],
 ["coarse-complement","coarse-corrupt"],
 ["selective-error-independent","selective-error-corrupt"]
];
function expanded(s,name){
 if(regimes.includes(name))return relation(s,name);
 if(name==="coarse-corrupt"){
  const a=Number(s.bedTight),b=Number(s.communityTight);
  return s.surge||s.groupMix?[[a,b],[a,b^1],[a,4]]:[[a,b]];
 }
 const orig=name==="universal-erasure-corrupt"?"universal-independent":name==="selective-erasure-corrupt"?"selective-independent":"selective-error-independent";
 const pairs=relation(s,orig),all=new Set(pairs.map(([y,z])=>y+":"+z));
 for(const [y] of pairs)if(y===4||(name==="selective-error-corrupt"&&(s.surge||s.groupMix))){
  for(let z=0;z<5;z++)all.add(y+":"+z);
 }
 return [...all].map(x=>x.split(":").map(Number));
}
function makeTree(ss,name){
 const m=new Map();
 ss.forEach((s,i)=>expanded(s,name).forEach(([y,z])=>{
  if(!m.has(y))m.set(y,new Map());
  const a=m.get(y);if(!a.has(z))a.set(z,new Set());a.get(z).add(i);
 }));
 return [...m].sort((a,b)=>a[0]-b[0]).map(([y,zs])=>{
  const second=[...zs].sort((a,b)=>a[0]-b[0]).map(([z,ids])=>({z,ids:[...ids].sort((a,b)=>a-b)}));
  return {y,second,ids:[...new Set(second.flatMap(x=>x.ids))].sort((a,b)=>a-b)};
 });
}
function robustRepair(P,nodes,e,oldModes,baseFee,queryFee,S){
 // First-stage modes fixed, terminal masks all revisable. Independent full
 // threshold reoptimization for fixed early portfolio and fixed modes.
 let alts=nodes.map(n=>alternatives(P,e,n,baseFee,queryFee,[oldModes.get(n.y)],S)[0]);
 if(alts.some(x=>!x))return null;
 const key=[];
 for(const c of ["R","A","C"]){
  const k=Math.max(...alts.map(x=>threshold(x,c)));
  alts=alts.map(x=>restrict(x,c,k));
  check(alts.every(x=>x.ls.every(l=>l.length)),"repair threshold");key.push(k);
 }
 const plans=alts.map(x=>({mode:x.mode,chosen:x.ls.map(l=>l[0])}));
 return {key,plans};
}
function evaluate(P,train,test,policy,baseFee,queryFee,S){
 const learned=new Map(train.map((n,k)=>[n.y,{node:n,plan:policy.picked[k]}]));
 const all=[...new Set(test.flatMap(n=>n.ids))].sort((a,b)=>a-b);
 const index=new Map(P.grouped[policy.e].map(j=>[P.p[j].final,j]));
 const sameEarlyBackup=[...leaves(P,policy.e,1,baseFee+queryFee,all,S)].sort((a,b)=>cmp([a.R,a.A,a.C,a.f],[b.R,b.A,b.C,b.f]))[0];
 const counts={edges:0,unknownLabels:0,unknownEdges:0,blockedEdges:0,knownGateViolations:0,gateViolations:0,R:0,A:0,C:0};
 for(const n of test){
  const learnedNode=learned.get(n.y);check(learnedNode,"first projection unchanged");
  const {node,plan}=learnedNode,mode=plan.mode;
  const old=mode===2?new Map(node.second.map((z,k)=>[z.z,plan.chosen[k].f])):new Map([[0,plan.chosen[0].f]]);
  const dest=mode===2?n.second:[{z:0,ids:n.ids}],at=mode===0?0:1,fee=baseFee+(mode===2?queryFee:0);
  for(const z of dest){
   const known=old.has(z.z);if(!known)counts.unknownLabels++;
   const j=known?index.get(old.get(z.z)):sameEarlyBackup?.j;
   for(const i of z.ids){
    counts.edges++;if(!known)counts.unknownEdges++;
    if(j===undefined){counts.blockedEdges++;continue;}
    const v=P.vals[at][j][i],q=P.p[j];
    check(q.early===policy.e&&q.cost+fee<=P.budget,"frozen resource");
    if(!v.ok){counts.gateViolations++;if(known)counts.knownGateViolations++;}
    counts.R=Math.max(counts.R,v.loss-P.oracle[i]);counts.A=Math.max(counts.A,v.loss);counts.C=Math.max(counts.C,q.cost+fee);
   }
  }
 }
 check(counts.knownGateViolations===counts.gateViolations,"fallback gate");
 const modes=new Map(train.map((n,k)=>[n.y,policy.picked[k].mode]));
 const repaired=robustRepair(P,test,policy.e,modes,baseFee,queryFee,S);
 if(repaired){
  let R=0,A=0,C=0;
  test.forEach((n,k)=>{
   const a=repaired.plans[k];check(a.mode===modes.get(n.y),"fixed first mode");
   const at=a.mode===0?0:1,fee=baseFee+(a.mode===2?queryFee:0);
   const dest=a.mode===2?n.second:[{ids:n.ids}];
   dest.forEach((z,l)=>{
    const j=a.chosen[l].j,q=P.p[j];check(q.early===policy.e&&q.cost+fee<=P.budget,"repair budget");
    C=Math.max(C,q.cost+fee);
    z.ids.forEach(i=>{const v=P.vals[at][j][i];check(v.ok,"repair gate");R=Math.max(R,v.loss-P.oracle[i]);A=Math.max(A,v.loss);S.repairEdges++;});
   });
  });
  check(cmp([R,A,C],repaired.key)===0,"repair direct key");
 }
 return {...counts,valid:!counts.blockedEdges&&!counts.gateViolations,repair:repaired?.key??null};
}
function runStress(){
 const p=schedules(),ss=Array.from({length:32},(_,i)=>scenario(i));
 const trees=Object.fromEntries([...new Set(cases.flat())].map(n=>[n,makeTree(ss,n)]));
 const S={simulations:0,days:0,pathChecks:0,candidates:0,candidateEdges:0,rejected:0,cacheHits:0,thresholdPasses:0,optimizations:0,directEdges:0,repairEdges:0,channelChecks:0,projectionChecks:0,designs:0,rows:0,edges:0,unknownEdges:0,blockedEdges:0,gateViolations:0,valid:0,invalid:0,repairable:0,notRepairable:0,relationChecks:0};
 for(const [a,b] of cases){
  for(const s of ss){
   const x=expanded(s,a),y=expanded(s,b).map(t=>t.join(":"));
   check(x.every(t=>y.includes(t.join(":"))),"expanded relation contains original");S.channelChecks++;
  }
  check(cmp(trees[a].map(n=>n.y),trees[b].map(n=>n.y))===0,"first labels");
  for(let k=0;k<trees[a].length;k++){check(cmp(trees[a][k].ids,trees[b][k].ids)===0,"first cells");S.projectionChecks++;}
 }
 const data={};for(const d of [1,3,7,14,4,6,10,17]){
  const rows=ss.map(s=>p.map(q=>simulate(s,q.early,q.final,d)));data[d]=rows;
  S.simulations+=ss.length*p.length;S.days+=ss.length*p.length*28;
  for(const row of rows)for(const v of row)S.pathChecks+=v.checks;
 }
 const by=Object.fromEntries(cases.map(([a,b])=>[a+"__"+b,{rows:0,queried:0,unknown:0,blocked:0,violated:0,valid:0,validSuboptimal:0,repairable:0,repairSuboptimal:0,validMaxPenalty:0,repairMaxPenalty:0,maxGateEdges:0}]));
 const rows={},examples={};
 for(const delay of [1,3,7,14]){
  rows[delay]=[];
  for(const lag of [0,3])for(const budget of [3,5,7,9,12])for(const tol of [0,2])for(const prefix of [false,true])for(const [t,boardingWeight] of [[1,1],[5,3]]){
   const P=prepared(data[delay],data[delay+lag],p,{budget,tol,prefix,t,b:boardingWeight,delay,lag},S);
   for(const baseFee of [0,1])for(const queryFee of [0,1,2]){
    S.designs++;
    const fits=Object.fromEntries(Object.entries(trees).map(([name,n])=>[name,optimize(P,n,baseFee,queryFee,[0,1,2],S)]));
    for(const [a,b] of cases){
     const key=a+"__"+b,q=by[key],old=fits[a],opt=fits[b],f=evaluate(P,trees[a],trees[b],old,baseFee,queryFee,S);
     q.rows++;S.rows++;q.queried+=Number(old.queryBranches>0);q.unknown+=Number(f.unknownLabels>0);q.blocked+=Number(f.blockedEdges>0);q.violated+=Number(f.gateViolations>0);
     S.edges+=f.edges;S.unknownEdges+=f.unknownEdges;S.blockedEdges+=f.blockedEdges;S.gateViolations+=f.gateViolations;
     q.maxGateEdges=Math.max(q.maxGateEdges,f.gateViolations);
     check(cmp(old.key.slice(0,3),opt.key.slice(0,3))<=0,"nested expanded optimum");S.relationChecks++;
     if(f.valid){
      S.valid++;q.valid++;const k=[f.R,f.A,f.C];
      check(cmp(k,opt.key.slice(0,3))>=0,"valid frozen vs optimum");S.relationChecks++;
      const delta=f.R-opt.key[0];q.validSuboptimal+=Number(delta>0);q.validMaxPenalty=Math.max(q.validMaxPenalty,delta);
     }else S.invalid++;
     if(f.repair){
      S.repairable++;q.repairable++;
      check(cmp(f.repair,opt.key.slice(0,3))>=0,"fixed repair vs global optimum");S.relationChecks++;
      if(f.valid){check(cmp(f.repair,[f.R,f.A,f.C])<=0,"fixed repair no worse than valid frozen");S.relationChecks++;}
      const delta=f.repair[0]-opt.key[0];q.repairSuboptimal+=Number(delta>0);q.repairMaxPenalty=Math.max(q.repairMaxPenalty,delta);
     }else{S.notRepairable++;check(!f.valid,"valid frozen implies repair exists");S.relationChecks++;}
     const severity=f.gateViolations+f.blockedEdges,penalty=f.valid?f.R-opt.key[0]:null;
     if(!examples[key]||severity>examples[key].severity||(severity===examples[key].severity&&(penalty??0)>(examples[key].penalty??0)))examples[key]={severity,penalty,delay,lag,budget,tol,prefix,t,boardingWeight,baseFee,queryFee,oldRegret:old.key[0],newRegret:opt.key[0],oldModes:old.picked.map(x=>x.mode),frozen:f};
     rows[delay].push([delay,lag,budget,tol,Number(prefix),t,boardingWeight,baseFee,queryFee,a,b,old.key[0],opt.key[0],old.queryBranches,f.unknownLabels,f.unknownEdges,f.blockedEdges,f.gateViolations,f.edges,Number(f.valid),f.valid?f.R:"",f.repair?f.repair[0]:"",f.repair?f.repair[0]-opt.key[0]:""].join(","));
    }
   }
  }
 }
 return {S,by,examples,rows,trees};
}

const r=runStress();const header="delay,verification_lag,budget,tolerance,prefix_gate,terminal_weight,boarding_weight,base_fee,query_fee,training,expanded,training_regret,expanded_optimal_regret,query_branches,unknown_labels,unknown_edges,blocked_edges,gate_violations,frozen_edges,valid,frozen_regret,fixed_modes_repair_regret,fixed_modes_penalty";
writeFileSync(new URL("./stress-summary.json",import.meta.url),JSON.stringify({stats:r.S,by:r.by,examples:r.examples},null,2)+"\n");
writeFileSync(new URL("./stress-trees.json",import.meta.url),JSON.stringify(r.trees,null,2)+"\n");
for(const [d,rows] of Object.entries(r.rows))writeFileSync(new URL("./stress-delay-"+d+".csv",import.meta.url),header+"\n"+rows.join("\n")+"\n");
console.log(JSON.stringify(r.S,null,2));
