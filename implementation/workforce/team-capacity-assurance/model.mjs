// Synthetic team workload assurance. All task units mandatory.
function experiment(){
 const ck=(v,m)=>{if(!v)throw Error(m)};
 // all task units mandatory; no dropping, clinical priority or cross-shift carryover.
 // p,n,c = fictional physician, nursing, coordination units; common baseline + training reserved.
 const configs=[["conventional",false,false],["ai-only",true,false],["redistribution-only",false,true],["combined",true,true]];
 const add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,n)=>a.map(v=>v*n);
 function cost(d,ai,k){
  // type A: standard physician-owned path vs locally authorized fictional alternative
  // type B: unchanged nurse-led task with physician review
  const base=[6,6,3],training=[d.practice,2,0];
  const standard=ai?[3,1,1]:[5,1,1],alternative=ai?[1,4,2]:[2,4,2],b=ai?[1,3,1]:[1,3,1];
  return add(add(add(base,training),mul(standard,d.a-k)),add(mul(alternative,k),mul(b,d.b)));
 }
 function solve(d,ai,transfer,aggregate=false){
  const maxK=transfer?Math.min(d.a,d.qualified):0;
  let feasible=false,witness=null,choices=0;
  for(let k=0;k<=maxK;k++){
   const v=cost(d,ai,k);choices++;
   if(aggregate?v.reduce((s,n)=>s+n,0)<=d.cap.reduce((s,n)=>s+n,0):v.every((x,i)=>x<=d.cap[i])){
    feasible=true;witness={k,v};break;
   }
  }
  return {feasible,witness,choices};
 }
 const tally={shiftContexts:0,configChecks:0,candidateVisits:0,referenceChecks:0,aggregateFalsePass:0,conventionalPass:0,aiOnlyPass:0,redistributionPass:0,combinedPass:0,combinedOnly:0,combinedFailsAfterLoss:0,protectedPracticeBinds:0,aiOnlyPassCombinedFail:0,dayNightContexts:0,pooledFalsePass:0};
 const examples={};
 const shifts=[];
 for(const a of [2,4,6])for(const b of [2,4])for(const p of [20,30,40])for(const n of [16,24,32])for(const c of [8,12,16])for(const qualified of [0,2,6])for(const practice of [0,4,8]){
  const d={a,b,cap:[p,n,c],qualified,practice};tally.shiftContexts++;
  const result={};
  for(const [name,ai,transfer] of configs){
   const z=solve(d,ai,transfer),agg=solve(d,ai,transfer,true);result[name]=z.feasible;
   tally.configChecks++;tally.candidateVisits+=z.choices+agg.choices;ck(!z.feasible||agg.feasible,"aggregate relaxation");
   if(agg.feasible&&!z.feasible){tally.aggregateFalsePass++;examples.aggregate??={d,name,aggregateWitness:agg.witness};}
   // independent enumeration with explicit resource inequalities
   let ref=false;
   for(let moved=0;moved<=d.a;moved++){
    if(moved&&(!transfer||moved>d.qualified))continue;
    const P=6+d.practice+(ai?3:5)*(a-moved)+(ai?1:2)*moved+b;
    const N=8+(a-moved)+4*moved+3*b,C=3+(a-moved)+2*moved+b;
    if(P<=p&&N<=n&&C<=c)ref=true;
   }
   ck(ref===z.feasible,"independent inequalities");tally.referenceChecks++;
  }
  tally.conventionalPass+=+result.conventional;tally.aiOnlyPass+=+result["ai-only"];tally.redistributionPass+=+result["redistribution-only"];tally.combinedPass+=+result.combined;
  if(result.combined&&!result.conventional&&!result["ai-only"]&&!result["redistribution-only"]){tally.combinedOnly++;examples.synergy??={d,result,witness:solve(d,true,true).witness};}
  if(result.combined&&!result["redistribution-only"]){tally.combinedFailsAfterLoss++;examples.loss??={d,result,witness:solve(d,true,true).witness};}
  if(!result.combined&&solve({...d,practice:0},true,true).feasible){tally.protectedPracticeBinds++;examples.practice??={d,result,withoutPractice:solve({...d,practice:0},true,true).witness};}
  ck(!result["ai-only"]||result.combined,"optional redistribution");ck(!result.conventional||result["redistribution-only"],"optional redistribution");
  if(result["ai-only"]&&!result.combined)tally.aiOnlyPassCombinedFail++;
  if(a===4&&b===2&&qualified===2&&practice===4)shifts.push(d);
 }
 // Test optimistic pooled resources, with each shift's own possible transfer count,
 // against actual separate shift feasibility. No cross-shift movement in true model.
 for(const d of shifts)for(const e of shifts){
  tally.dayNightContexts++;
  const actual=solve(d,true,true).feasible&&solve(e,true,true).feasible;
  let pooled=false,pooledWitness=null;
  for(let i=0;i<=Math.min(d.a,d.qualified);i++)for(let j=0;j<=Math.min(e.a,e.qualified);j++){
   const v=add(cost(d,true,i),cost(e,true,j));if(v.every((x,k)=>x<=d.cap[k]+e.cap[k])){pooled=true;pooledWitness={i,j,v};}
  }
  ck(!actual||pooled,"pooled relaxation");if(pooled&&!actual){tally.pooledFalsePass++;examples.pooled??={day:d,night:e,dayPass:solve(d,true,true).feasible,nightPass:solve(e,true,true).feasible,pooledWitness};}
 }
 return {status:"synthetic mandatory workload, no actual clinical task authority or staffing estimate",tally,examples};
}
console.log(JSON.stringify(experiment(),null,2));
