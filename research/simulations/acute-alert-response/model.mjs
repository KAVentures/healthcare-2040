function check(x,m){if(!x)throw Error(m)}

function nn(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0}

function frac(x){return nn(x)&&x<=1}

function near(a,b){return Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(a),Math.abs(b))}

function validate(c,s){
 check(Number.isSafeInteger(c.periods)&&c.periods>0&&c.periods<=1000,"horizon");
 check(Number.isSafeInteger(c.window)&&c.window>=2&&c.window<=c.periods,"window");
 check([c.episodes,c.nonepisodes,c.review,c.receive].every(nn),"baseline inputs");
 check([s.coverage,s.detection,s.false_notice,s.representative_retained,s.duplicate_retained,s.false_receiving,s.outage_review,s.outage_receive].every(frac),"fractions");
 check([s.repeats,s.review,s.receive,s.surge].every(nn),"multipliers");
 check(Number.isSafeInteger(s.event_start)&&Number.isSafeInteger(s.event_end)&&s.event_start>=1&&s.event_end>=s.event_start,"event interval");
 check(typeof s.id==="string"&&s.id.length>0,"id");
}

function run(c,s){
 validate(c,s);
 const cohorts=[],rows=[];let checks=0;
 const ck=(x,m)=>{check(x,m);checks++};
 const sum=(a,k)=>a.reduce((n,x)=>n+x[k],0);
 // FIFO across synthetic arrival cohorts, proportional within cohort. Not clinical prioritization.
 function service(cap,keys,handle){
  let used=0;
  for(const x of cohorts){
   if(cap<=0)break;
   const total=keys.reduce((a,k)=>a+x[k],0);
   if(total<=0)continue;
   const q=Math.min(cap,total),r=q/total;
   const amounts=keys.map(k=>x[k]*r);
   keys.forEach((k,i)=>x[k]-=amounts[i]);
   cap-=q;used+=q;handle(x,amounts);
  }
  return used;
 }
 let totals={true:0,negative:0,missing:0,missed:0,group_loss:0,rep:0,duplicate:0,false_notice:0,reviewed_rep:0,reviewed_dup:0,reviewed_false:0,received_true:0,received_false:0};
 for(let t=1;t<=c.periods;t++){
  const event=t>=s.event_start&&t<=s.event_end;
  const receiveCap=c.receive*s.receive*(event?s.outage_receive:1),reviewCap=c.review*s.review*(event?s.outage_review:1);
  let trueDone=0,falseDone=0,repReviewed=0,dupReviewed=0,falseReviewed=0;
  // Receiving service runs before review; new transfers cannot finish in the same period.
  const receiveUsed=service(receiveCap,["receiving_true","receiving_false"],(x,[a,b])=>{
   x.completed_true+=a;x.completed_false+=b;
   if(t-x.period<=c.window)x.timely_true+=a;
   trueDone+=a;falseDone+=b;
  });
  const reviewUsed=service(reviewCap,["review_rep","review_duplicate","review_false"],(x,[a,b,d])=>{
   x.reviewed_rep+=a;x.reviewed_duplicate+=b;x.reviewed_false+=d;
   x.receiving_true+=a;x.receiving_false+=d*s.false_receiving;
   repReviewed+=a;dupReviewed+=b;falseReviewed+=d;
  });
  const episodes=c.episodes*(event?s.surge:1),negative=c.nonepisodes*(event?s.surge:1),missing=episodes*(1-s.coverage);
  const detected=episodes*s.coverage*s.detection,missed=episodes*s.coverage-detected;
  const rep=detected*s.representative_retained,groupLoss=detected-rep;
  // Repeated notices are assumed to arise from originally detected episodes, including lost representatives.
  const rawRepeat=detected*s.repeats,dup=rawRepeat*s.duplicate_retained,falseNotice=negative*s.coverage*s.false_notice;
  const x={period:t,reference_episodes:episodes,reference_negative:negative,missing,missed,group_loss:groupLoss,raw_detected:detected,raw_repeats:rawRepeat,removed_repeats:rawRepeat-dup,representatives:rep,duplicate_notices:dup,false_notices:falseNotice,review_rep:rep,review_duplicate:dup,review_false:falseNotice,reviewed_rep:0,reviewed_duplicate:0,reviewed_false:0,receiving_true:0,receiving_false:0,completed_true:0,completed_false:0,timely_true:0};
  cohorts.push(x);
  totals.true+=episodes;totals.negative+=negative;totals.missing+=missing;totals.missed+=missed;totals.group_loss+=groupLoss;totals.rep+=rep;totals.duplicate+=dup;totals.false_notice+=falseNotice;totals.reviewed_rep+=repReviewed;totals.reviewed_dup+=dupReviewed;totals.reviewed_false+=falseReviewed;totals.received_true+=trueDone;totals.received_false+=falseDone;
  const reviewStock=sum(cohorts,"review_rep")+sum(cohorts,"review_duplicate")+sum(cohorts,"review_false"),receiveStock=sum(cohorts,"receiving_true")+sum(cohorts,"receiving_false");
  ck(near(totals.true,totals.missing+totals.missed+totals.group_loss+totals.rep),"reference partition");
  ck(near(totals.rep,totals.reviewed_rep+sum(cohorts,"review_rep")),"representative review conservation");
  ck(near(totals.duplicate,totals.reviewed_dup+sum(cohorts,"review_duplicate")),"repeat conservation");
  ck(near(totals.false_notice,totals.reviewed_false+sum(cohorts,"review_false")),"false notice conservation");
  ck(near(totals.reviewed_rep,totals.received_true+sum(cohorts,"receiving_true")),"true receiving conservation");
  ck(near(totals.reviewed_false*s.false_receiving,totals.received_false+sum(cohorts,"receiving_false")),"false receiving conservation");
  ck(reviewUsed<=reviewCap+1e-8&&receiveUsed<=receiveCap+1e-8,"capacity");
  ck(reviewStock>=-1e-8&&receiveStock>=-1e-8,"nonnegative stock");
  rows.push({scenario:s.id,period:t,event,reference_episodes:episodes,missing,missed,group_loss:groupLoss,raw_detected:detected,raw_repeats:rawRepeat,representatives:rep,duplicate_notices:dup,false_notices:falseNotice,review_used:reviewUsed,receive_used:receiveUsed,reviewed_representatives:repReviewed,reviewed_repeats:dupReviewed,reviewed_false:falseReviewed,completed_true:trueDone,completed_false:falseDone,review_stock:reviewStock,receiving_stock:receiveStock,cumulative_reference:totals.true,cumulative_completed_true:totals.received_true,cumulative_completed_false:totals.received_false});
 }
 const matured=cohorts.filter(x=>x.period+c.window<=c.periods),censored=cohorts.filter(x=>x.period+c.window>c.periods);
 for(const x of cohorts){
  ck(near(x.reference_episodes,x.missing+x.missed+x.group_loss+x.review_rep+x.receiving_true+x.completed_true),"cohort identity");
  ck(x.timely_true<=x.completed_true+1e-8,"timely subset");
 }
 const matureRef=sum(matured,"reference_episodes"),matureTimely=sum(matured,"timely_true");
 const summary={scenario:s.id,reference:totals.true,unobserved:totals.missing,undetected:totals.missed,group_loss:totals.group_loss,retained_representatives:totals.rep,repeat_notices:totals.duplicate,false_notices:totals.false_notice,total_notices:totals.rep+totals.duplicate+totals.false_notice,reviewed_representatives:totals.reviewed_rep,reviewed_repeats:totals.reviewed_dup,reviewed_false:totals.reviewed_false,completed_true:totals.received_true,completed_false:totals.received_false,review_stock:rows.at(-1).review_stock,receiving_stock:rows.at(-1).receiving_stock,mature_reference:matureRef,mature_timely:matureTimely,mature_timely_fraction:matureRef?matureTimely/matureRef:null,censored_reference:sum(censored,"reference_episodes")};
 return {rows,cohorts:cohorts.map(x=>({scenario:s.id,...x,window_observable:x.period+c.window<=c.periods})),summary,checks};
}

function grid(c){
 const b=c.scenarios[0],rows=[];let checks=0;
 for(const coverage of [.5,.8,1])for(const detection of [.6,.8,.95])for(const false_notice of [.01,.05,.1])for(const repeats of [0,2,5])for(const duplicate_retained of [.1,1])for(const representative_retained of [.9,1])for(const review of [.75,1,1.5])for(const receive of [1,1.5]){
  const s={...b,id:"grid",coverage,detection,false_notice,repeats,duplicate_retained,representative_retained,review,receive};
  const r=run(c,s),z={...r.summary};delete z.scenario;
  checks+=r.checks;
  rows.push({coverage,detection,false_notice,repeats,duplicate_retained,representative_retained,review,receive,...z});
 }
 return {rows,checks};
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(x=>keys.map(k=>x[k]===null?"":typeof x[k]==="number"?Number(x[k].toFixed(8)).toString():String(x[k])).join(",")).join("\n")+"\n"}

function verify(c){
 let n=0;const ck=(x,m)=>{check(x,m);n++};const b=c.scenarios[0];
 for(const s of c.scenarios){const r=run(c,s),z=r.summary;ck(r.rows.length===c.periods,"row count");ck(r.cohorts.length===c.periods,"cohort count");ck(z.mature_reference+z.censored_reference===z.reference||near(z.mature_reference+z.censored_reference,z.reference),"right censor partition");ck(z.completed_true<=z.retained_representatives+1e-8,"completion upper");ck(z.mature_timely<=z.mature_reference+1e-8,"timely upper")}
 const zero=run(c,{...b,coverage:0}).summary;ck(zero.completed_true===0&&zero.unobserved===zero.reference,"zero coverage");
 ck(run(c,{...b,review:0}).summary.completed_true===0,"zero review");
 ck(run(c,{...b,receive:0}).summary.completed_true===0,"zero receive");
 ck(run(c,{...b,detection:0}).summary.retained_representatives===0,"zero detection");
 ck(run(c,{...b,representative_retained:0}).summary.completed_true===0,"all representatives lost");
 ck(run(c,{...b,repeats:0}).summary.repeat_notices===0,"no repeats");
 ck(run(c,{...b,false_notice:0}).summary.completed_false===0,"no false notices");
 ck(run(c,{...b,false_receiving:0}).summary.completed_false===0,"no false receiving");
 const abundant={...b,review:100,receive:100},r=run(c,abundant);
 ck(near(r.summary.mature_timely,r.cohorts.filter(x=>x.window_observable).reduce((a,x)=>a+x.representatives,0)),"unconstrained mature response");
 let bad=false;try{run(c,{...b,coverage:1.1})}catch(e){bad=true}ck(bad,"invalid fractions");return n;
}
export {run,grid,csv,verify};
