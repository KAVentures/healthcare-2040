// Synthetic multi-period commitment with contingent receipt. No real financial advice.
function experiment(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 // All financial amounts are integer fictional units. No borrowing or transfers.
 // At time 0 pay preparation p or full irreversible initial cost i.
 // At time 1 appropriation g and realized cash saving s become available.
 // A staged package can proceed (pay c) or terminate (pay k); no obligation is ignored.
 function evaluate(d,mode,actions){
  const first=mode==="commit"?d.i:mode==="stage"?d.p:0;
  if(first>d.open)return null;
  const rows=d.savings.map((s,j)=>{
   const available=d.open-first+d.g+s;
   const act=mode==="commit"?1:mode==="stage"?actions[j]:0;
   const cost=mode==="none"?0:mode==="commit"?d.m:act?d.c:d.k;
   return {s,available,act,cost,balance:available-cost};
  });
  return {first,rows,feasible:rows.every(r=>r.balance>=0),completions:rows.reduce((n,r)=>n+r.act,0)};
 }
 const tally={contexts:0,nominalCommitPass:0,robustCommitPass:0,nominalFalsePass:0,stageSafeSome:0,stageSafeAll:0,stageRescuesSome:0,stageRescuesAll:0,stageUnfundedEvenWithTermination:0,actionChecks:0,referenceChecks:0,dominanceChecks:0,noUpfrontCash:0};
 const examples={};
 for(const open of [0,2,4,6])for(const g of [0,2,4])for(const i of [1,3,5])for(const m of [2,4,6])for(const p of [1,2])for(const c of [2,4,6])for(const k of [0,2,4])for(const high of [2,4,6]){
  const d={open,g,i,m,p,c,k,savings:[0,high/2,high]};tally.contexts++;
  const committed=evaluate(d,"commit",[]);
  const robust=!!committed?.feasible,nominal=!!committed&&committed.rows[2].balance>=0;
  tally.robustCommitPass+=+robust;tally.nominalCommitPass+=+nominal;
  ck(!robust||nominal,"support includes forecast");
  if(nominal&&!robust){tally.nominalFalsePass++;examples.forecast??={d,committed};}
  const policies=[];
  for(let mask=0;mask<8;mask++){
   const actions=[0,1,2].map(j=>(mask>>j)&1);
   const v=evaluate(d,"stage",actions);tally.actionChecks++;
   if(v?.feasible)policies.push({actions,...v});
  }
  const max=policies.length?Math.max(...policies.map(x=>x.completions)):-1;
  // Because scenarios are observed before the second action, each may be decided independently.
  const remaining=d.savings.map(s=>open-p+g+s);
  const ref=open<p||remaining.some(a=>a<Math.min(c,k))?-1:remaining.filter(a=>a>=c).length;
  ck(max===ref,"separable direct reference");tally.referenceChecks++;
  tally.stageSafeSome+=+(max>0);tally.stageSafeAll+=+(max===3);
  if(max>0&&!robust){tally.stageRescuesSome++;examples.stage??={d,committed,stage:policies.find(x=>x.completions===max)};}
  if(max===3&&!robust)tally.stageRescuesAll++;
  if(max<0){tally.stageUnfundedEvenWithTermination++;if(open>=p)examples.exit??={d,remaining};}
  if(open<p)tally.noUpfrontCash++;
  // Holding cash and not selecting the investment is always financially feasible under this toy accounting.
  ck(evaluate(d,"none",[]).feasible,"retain");tally.dominanceChecks++;
 }
 return {status:"synthetic cash timing and staged obligations; no real cost or benefit estimate",tally,examples};
}
console.log(JSON.stringify(experiment(),null,2));
