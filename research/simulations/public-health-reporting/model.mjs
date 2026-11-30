function check(x,m){if(!x)throw Error(m)}

function frac(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0&&x<=1}

function near(a,b){return Math.abs(a-b)<1e-8*Math.max(1,Math.abs(a),Math.abs(b))}

function curve(c){check(Array.isArray(c)&&c.length>=2&&c.every(frac)&&c.at(-1)===1,"invalid completeness");check(c.every((x,i)=>i===0||x>=c[i-1]),"nonmonotone completeness");return c}

function at(c,age){return c[Math.min(age,c.length-1)]}

function target(t,s){
 // Generic administrative event volumes, not an epidemic or pathogen model.
 const seasonal=100+18*Math.sin(t*2*Math.PI/26);
 const change=t>=s.change?1+s.volume_change:1;
 return seasonal*change;
}

function validate(s){
 check(Number.isSafeInteger(s.periods)&&s.periods>=10&&s.periods<=300,"periods");
 check(Number.isSafeInteger(s.change)&&s.change>=1,"change");
 check(Number.isFinite(s.volume_change)&&s.volume_change>=-1,"volume change");
 check([s.ascertain_before,s.ascertain_after,s.assumed_ascertain].every(frac)&&s.assumed_ascertain>0,"ascertainment");
 for(const c of [s.delay_before,s.delay_after,s.assumed_delay])curve(c);
}

function run(s){
 validate(s);const rows=[];let checks=0;const ck=(x,m)=>{check(x,m);checks++};
 for(let t=1;t<=s.periods;t++){
  const volume=target(t,s),a=t>=s.change?s.ascertain_after:s.ascertain_before,delay=t>=s.change?s.delay_after:s.delay_before,mature=volume*a;
  for(let age=0;age<Math.max(delay.length,s.assumed_delay.length);age++){
   if(t+age>s.periods)continue;
   const observed=mature*at(delay,age),assumed=at(s.assumed_delay,age);
   const reportEstimate=assumed>0?observed/assumed:null,volumeEstimate=reportEstimate===null?null:reportEstimate/s.assumed_ascertain;
   ck(observed<=mature+1e-8,"observed bound");ck(volume>=mature-1e-8,"ascertain bound");
   if(age>=delay.length-1)ck(near(observed,mature),"mature equality");
   if(reportEstimate!==null)ck(near(reportEstimate*assumed,observed),"inverse accounting");
   rows.push({scenario:s.id,reference_period:t,publication_period:t+age,age,volume,actual_ascertainment:a,mature_reports:mature,observed_reports:observed,actual_completeness:at(delay,age),assumed_completeness:assumed,estimated_mature_reports:reportEstimate,estimated_volume:volumeEstimate,report_error:reportEstimate===null?null:reportEstimate-mature,volume_error:volumeEstimate===null?null:volumeEstimate-volume,raw_error:observed-mature});
  }
 }
 return {rows,checks}
}

function summarize(rows){
 const groups=new Map();
 for(const r of rows){const key=r.age;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r)}
 return [...groups].map(([age,rs])=>{
  const usable=rs.filter(r=>r.report_error!==null),avg=(x,k)=>x.length?x.reduce((n,r)=>n+Math.abs(r[k]),0)/x.length:null;
  return {scenario:rs[0].scenario,age,observations:rs.length,estimable:usable.length,raw_report_mae:avg(rs,"raw_error"),adjusted_report_mae:avg(usable,"report_error"),estimated_volume_mae:avg(usable,"volume_error"),report_bias:usable.length?usable.reduce((n,r)=>n+r.report_error,0)/usable.length:null}
 })
}

function grid(base){
 const rows=[];let checks=0;
 const curves=[[.15,.45,.75,1],[.35,.65,.9,1],[.65,.85,.96,1]];
 for(const before of [.4,.7,.9])for(const after of [.3,.6,.9])for(const delay_before of curves)for(const delay_after of curves)for(const assumed_delay of curves)for(const volume_change of [-.2,0,.2]){
  const s={...base,id:"grid",ascertain_before:before,ascertain_after:after,delay_before,delay_after,assumed_delay,volume_change,assumed_ascertain:before};
  const r=run(s);checks+=r.checks;
  for(const z of summarize(r.rows)){delete z.scenario;rows.push({before,after,delay_before:delay_before[0],delay_after:delay_after[0],assumed_delay:assumed_delay[0],volume_change,...z})}
 }
 return {rows,checks}
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>r[k]===null?"":typeof r[k]==="number"?Number(r[k].toFixed(8)).toString():String(r[k])).join(",")).join("\n")+"\n"}

function verify(b){
 let n=0;const ck=(x,m)=>{check(x,m);n++};
 const perfect={...b,ascertain_before:.7,ascertain_after:.7,assumed_ascertain:.7,delay_before:b.assumed_delay,delay_after:b.assumed_delay};
 for(const r of run(perfect).rows){ck(near(r.report_error,0),"correct report assumptions");ck(near(r.volume_error,0),"correct ascertainment assumptions")}
 const zero={...b,ascertain_before:0,ascertain_after:0};ck(run(zero).rows.every(r=>r.observed_reports===0),"zero observation");
 const noDelay={...b,delay_before:[1,1],delay_after:[1,1],assumed_delay:[1,1]};ck(run(noDelay).rows.every(r=>near(r.raw_error,0)),"immediate reporting");
 const unknown={...b,assumed_delay:[0,.5,1]};ck(run(unknown).rows.filter(r=>r.age===0).every(r=>r.estimated_mature_reports===null),"undefined inverse");
 let rejected=false;try{run({...b,delay_after:[.5,.4,1]})}catch(e){rejected=true}ck(rejected,"invalid delay");
 for(const r of run(b).rows)ck(r.publication_period<=b.periods,"vintage cutoff");
 return n;
}
export {run,summarize,grid,csv,verify};
