// Synthetic resource accounting, not clinical or drug-development guidance.
function ck(x,m){if(!x)throw Error(m)}

function nn(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0}

function frac(x){return nn(x)&&x<=1}

function close(a,b){return Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(a),Math.abs(b))}

function validate(c,s){
 ck(Number.isSafeInteger(c.periods)&&c.periods>0&&c.periods<=1000,"horizon");
 ck(Array.isArray(c.stages)&&c.stages.length===5&&c.stages.map(x=>x.id).join(",")==="validation,early_study,confirmatory,review,translation","stage contract");
 ck(nn(c.arrivals)&&nn(c.intake_cost)&&nn(s.intake_multiplier)&&nn(s.intake_cost_multiplier),"intake");
 ck(s.capacity.length===5&&s.concurrent.length===5&&s.cost.length===5&&s.pass.length===5,"scenario lengths");
 ck([...s.capacity,...s.concurrent,...s.cost].every(nn)&&s.pass.every(frac),"scenario values");
 ck(Number.isSafeInteger(s.disruption.start)&&Number.isSafeInteger(s.disruption.end)&&s.disruption.start>=1&&s.disruption.end>=s.disruption.start&&s.disruption.stage>=0&&s.disruption.stage<5&&Number.isSafeInteger(s.disruption.stage)&&frac(s.disruption.multiplier),"disruption");
 for(let i=0;i<5;i++){const x=c.stages[i];ck(nn(x.capacity)&&nn(x.concurrent)&&nn(x.cost)&&Number.isSafeInteger(x.lag)&&x.lag>=1&&x.lag<=100,"stage parameters");}
}

function run(c,s){
 validate(c,s);
 const n=c.stages.length,q=Array(n).fill(0),work=Array.from({length:n},()=>[]),rows=[];let totalIn=0,totalFail=0,totalOut=0,totalCost=0,checks=0;
 const check=(x,m)=>{ck(x,m);checks++};
 const sum=a=>a.reduce((x,y)=>x+y,0),active=i=>work[i].reduce((x,y)=>x+y.amount,0),stock=()=>sum(q)+sum(work.map((_,i)=>active(i)));
 for(let t=1;t<=c.periods;t++){
  const opening=stock(),failed=Array(n).fill(0),passed=Array(n).fill(0),matured=Array(n).fill(0),starts=Array(n).fill(0),cost=Array(n).fill(0),capacity=Array(n).fill(0);
  // Complete already-started work before allocating the new period's capacity.
  for(let i=0;i<n;i++){
   matured[i]=work[i].filter(w=>w.due<=t).reduce((a,w)=>a+w.amount,0);
   work[i]=work[i].filter(w=>w.due>t);
   passed[i]=matured[i]*s.pass[i];failed[i]=matured[i]-passed[i];
  }
  for(let i=0;i<n-1;i++)q[i+1]+=passed[i];
  const out=passed[n-1],fail=sum(failed);
  const event=t>=s.disruption.start&&t<=s.disruption.end;
  // A disruption changes starts, not the declared completion times of existing work.
  for(let i=n-1;i>=0;i--){
   const d=c.stages[i];
   capacity[i]=d.capacity*s.capacity[i]*(event&&i===s.disruption.stage?s.disruption.multiplier:1);
   const free=Math.max(0,d.concurrent*s.concurrent[i]-active(i));
   starts[i]=Math.min(q[i],capacity[i],free);
   q[i]-=starts[i];
   if(starts[i]>0)work[i].push({amount:starts[i],due:t+d.lag});
   cost[i]=starts[i]*d.cost*s.cost[i];
   check(starts[i]<=capacity[i]+1e-8,"start capacity");
   check(active(i)<=d.concurrent*s.concurrent[i]+1e-8,"concurrency cap");
   check(q[i]>=-1e-9&&active(i)>=0,"nonnegative");
   check(close(matured[i],passed[i]+failed[i]),"stage balance");
  }
  const input=c.arrivals*s.intake_multiplier,periodCost=sum(cost)+input*c.intake_cost*s.intake_cost_multiplier;
  q[0]+=input;totalIn+=input;totalFail+=fail;totalOut+=out;totalCost+=periodCost;
  const closing=stock();
  check(close(opening+input-fail-out,closing),"period conservation");
  check(close(totalIn,totalFail+totalOut+closing),"cumulative conservation");
  check(totalCost>=0&&Number.isFinite(totalCost),"cost");
  rows.push({scenario:s.id,period:t,intake:input,failed:fail,translated:out,closing,queued:sum(q),active:sum(work.map((_,i)=>active(i))),cumulative_intake:totalIn,cumulative_failed:totalFail,cumulative_translated:totalOut,cumulative_cost:totalCost,validation_queue:q[0],early_queue:q[1],confirmatory_queue:q[2],review_queue:q[3],translation_queue:q[4],validation_started:starts[0],early_started:starts[1],confirmatory_started:starts[2],review_started:starts[3],translation_started:starts[4]});
 }
 return {rows,checks};
}

function summarize(rows){
 const z=rows.at(-1),sum=k=>rows.reduce((a,r)=>a+r[k],0);
 return {scenario:z.scenario,intake:z.cumulative_intake,failed:z.cumulative_failed,translated:z.cumulative_translated,closing:z.closing,cost:z.cumulative_cost,cost_per_translation:z.cumulative_translated?z.cumulative_cost/z.cumulative_translated:null,peak_queue:Math.max(...rows.map(r=>r.queued)),validation_queue:z.validation_queue,early_queue:z.early_queue,confirmatory_queue:z.confirmatory_queue,review_queue:z.review_queue,translation_queue:z.translation_queue,validation_started:sum("validation_started"),confirmatory_started:sum("confirmatory_started")};
}

function ceiling(c,s){
 validate(c,s);
 let prefix=1;const bounds=[];
 // Stationary necessary throughput bounds, excluding temporary disruptions.
 for(let i=0;i<c.stages.length;i++){
  const d=c.stages[i],service=Math.min(d.capacity*s.capacity[i],d.concurrent*s.concurrent[i]/d.lag);
  const downstream=s.pass.slice(i).reduce((a,b)=>a*b,1);
  bounds.push({stage:d.id,service,output_ceiling:service*downstream});
  prefix*=s.pass[i];
 }
 return {intake_ceiling:c.arrivals*s.intake_multiplier*prefix,stage_bounds:bounds,output_ceiling:Math.min(c.arrivals*s.intake_multiplier*prefix,...bounds.map(x=>x.output_ceiling))};
}

function sensitivity(c){
 const b=c.scenarios.find(s=>s.id==="ordinary"),rows=[];let checks=0;
 for(const intake of [1,2,4,8])for(const validation of [1,2,3,4])for(const clinical of [1,2,3])for(const translation of [1,2,3])for(const quality of [.25,.35,.45,.55]){
  const scale=[validation,clinical,clinical,clinical,translation],s={...b,id:"grid",intake_multiplier:intake,intake_cost_multiplier:1/intake,capacity:scale,concurrent:scale,pass:[quality,...b.pass.slice(1)]};
  const r=run(c,s),z=summarize(r.rows);checks+=r.checks;
  rows.push({intake,validation,clinical,translation,validation_pass:quality,translated:z.translated,closing:z.closing,cost:z.cost,cost_per_translation:z.cost_per_translation,peak_queue:z.peak_queue,validation_queue:z.validation_queue,confirmatory_queue:z.confirmatory_queue,translation_queue:z.translation_queue,stationary_ceiling:ceiling(c,s).output_ceiling});
 }
 return {rows,checks};
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>r[k]===null?"":typeof r[k]==="number"?Number(r[k].toFixed(6)).toString():String(r[k])).join(",")).join("\n")+"\n"}

function verify(c){
 let n=0;const check=(x,m)=>{ck(x,m);n++};const b=c.scenarios[0];
 for(const s of c.scenarios){const r=run(c,s),z=summarize(r.rows);check(r.rows.length===c.periods,"row count");check(close(z.intake,z.failed+z.translated+z.closing),"summary balance");check(z.translated>=0,"output");check(z.cost>=0,"cost");check(ceiling(c,s).output_ceiling>=0,"bound");}
 const zero=run(c,{...b,intake_multiplier:0}).rows;check(zero.every(r=>r.closing===0&&r.cumulative_cost===0),"zero arrivals");
 const closed=run(c,{...b,capacity:[0,1,1,1,1]}).rows;check(closed.every(r=>r.cumulative_translated===0),"closed first stage");
 const fail=run(c,{...b,pass:[0,...b.pass.slice(1)]}).rows;check(fail.every(r=>r.cumulative_translated===0),"all first-stage failures");
 const noOut=run(c,{...b,capacity:[1,1,1,1,0]}).rows;check(noOut.every(r=>r.cumulative_translated===0),"closed final stage");
 const unity={...b,pass:[1,1,1,1,1],intake_multiplier:.01},u=run(c,unity).rows;check(u.every(r=>r.failed===0),"no failure");
 const earliest=1+c.stages.reduce((a,d)=>a+d.lag,0)+1;check(u.filter(r=>r.period<earliest).every(r=>r.translated===0),"minimum delay");check(u.some(r=>r.translated>0),"eventual completion");
 let rejected=false;try{run(c,{...b,pass:[2,1,1,1,1]})}catch(e){rejected=true}check(rejected,"invalid fraction");
 rejected=false;try{run(c,{...b,capacity:[1,1]})}catch(e){rejected=true}check(rejected,"invalid length");
 return n;
}
export {run,summarize,ceiling,sensitivity,csv,verify};
