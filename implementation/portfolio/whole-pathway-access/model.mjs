// Synthetic two-stage FIFO process. No clinical priority, allocation or actual outcomes.
function experiment(){
 const ck=(v,m)=>{if(!v)throw Error(m)};
 const sum=a=>a.reduce((s,n)=>s+n,0);
 const H=4;
 const profiles=Array.from({length:16},(_,i)=>Array.from({length:H},(_,t)=>(i>>t)&1?2:0));
 // Same period transfer permitted, arrival before stage 1, stage 1 before stage 2.
 function run(a,p,q){
  let x=[],y=[],done=[],all=[],rows=[],area=0,frontArea=0;
  for(let t=0;t<H;t++){
   for(let j=0;j<a[t];j++){const z={id:all.length,arrival:t,first:null,finish:null};all.push(z);x.push(z);}
   const moved=x.splice(0,p[t]);for(const z of moved){z.first=t;y.push(z);}
   const ended=y.splice(0,q[t]);for(const z of ended){z.finish=t;done.push(z);}
   area+=x.length+y.length;frontArea+=x.length;
   rows.push({t,arrived:all.length,first:all.length-x.length,done:done.length,front:x.length,downstream:y.length});
  }
  const elapsed=sum(all.map(z=>z.finish===null?H-z.arrival:z.finish-z.arrival));
  const frontElapsed=sum(all.map(z=>z.first===null?H-z.arrival:z.first-z.arrival));
  ck(elapsed===area&&frontElapsed===frontArea,"finite area identity");
  return {rows,completed:done.length,area,frontArea,meanCompleted:done.length?sum(done.map(z=>z.finish-z.arrival))/done.length:null,unresolved:all.length-done.length};
 }
 function reference(a,p,q){
  let A=0,P=0,D=0,area=0,frontArea=0,rows=[];
  for(let t=0;t<H;t++){A+=a[t];P=Math.min(A,P+p[t]);D=Math.min(P,D+q[t]);area+=A-D;frontArea+=A-P;rows.push({t,arrived:A,first:P,done:D,front:A-P,downstream:P-D});}
  return {rows,completed:D,area,frontArea,unresolved:A-D};
 }
 const tally={contexts:0,policyEvaluations:0,referenceChecks:0,areaIdentities:0,monotonicityChecks:0,frontImprovesNoCompletionGain:0,frontImprovesNoWholeWaitGain:0,downstreamStockIncreases:0,coordinatedStrictCompletionGainOverFront:0,coordinatedStrictAreaGainOverFront:0,completedMeanFallsWithWorseFullArea:0,sameTotalCapacityReversalChecks:0,sameTotalCapacityDifferentCompletion:0,sameTotalCapacityDifferentArea:0};
 const examples={};
 for(const a of profiles)for(const p of profiles)for(const q of profiles){
  tally.contexts++;
  const plus=v=>v.map(n=>n+1),rev=v=>v.slice().reverse();
  const variants=[[p,q],[plus(p),q],[p,plus(q)],[plus(p),plus(q)],[rev(p),rev(q)]];
  const R=variants.map(([u,v])=>{
   const r=run(a,u,v),z=reference(a,u,v);
   ck(JSON.stringify(r.rows)===JSON.stringify(z.rows)&&r.area===z.area&&r.frontArea===z.frontArea,"aggregate recurrence");
   tally.policyEvaluations++;tally.referenceChecks++;tally.areaIdentities+=2;
   return r;
  });
  const [base,front,down,both,reverse]=R;
  for(const [u,v] of [[base,front],[base,down],[front,both],[down,both]])for(let t=0;t<H;t++){
   ck(v.rows[t].done>=u.rows[t].done,"departure monotonicity");
   tally.monotonicityChecks++;
  }
  if(front.frontArea<base.frontArea&&front.completed===base.completed){tally.frontImprovesNoCompletionGain++;examples.front??={a,p,q,base,front};}
  if(front.frontArea<base.frontArea&&front.area===base.area){tally.frontImprovesNoWholeWaitGain++;examples.noWaitGain??={a,p,q,base,front};}
  if(front.rows.some((z,t)=>z.downstream>base.rows[t].downstream))tally.downstreamStockIncreases++;
  if(both.completed>front.completed)tally.coordinatedStrictCompletionGainOverFront++;
  if(both.area<front.area)tally.coordinatedStrictAreaGainOverFront++;
  if(reverse.meanCompleted!==null&&base.meanCompleted!==null&&reverse.meanCompleted<base.meanCompleted&&reverse.area>base.area){tally.completedMeanFallsWithWorseFullArea++;examples.selection??={a,p,q,base,reverse};}
  ck(sum(p)===sum(rev(p))&&sum(q)===sum(rev(q)),"same capacity");tally.sameTotalCapacityReversalChecks++;
  if(reverse.completed!==base.completed){tally.sameTotalCapacityDifferentCompletion++;examples.timing??={a,p,q,base,reverse};}
  if(reverse.area!==base.area)tally.sameTotalCapacityDifferentArea++;
 }
 // No exclusion permitted in the process model. Separate reporting illustration: identical clinical history, different labels.
 const accounting={eligible:100,verifiedCompleted:60,verifiedAppropriateNonAction:10,verifiedUnresolved:20,unknown:10,adminClosedAmongUnresolved:15};
 ck(accounting.verifiedCompleted+accounting.verifiedAppropriateNonAction+accounting.verifiedUnresolved+accounting.unknown===accounting.eligible,"denominator");
 return {status:"synthetic discrete FIFO tandem, no clinical allocation advice",tally,examples,accounting};
}
console.log(JSON.stringify(experiment(),null,2));
