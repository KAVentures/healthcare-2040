function check(x,m){if(!x)throw Error(m)}

function nn(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0}

function frac(x){return nn(x)&&x<=1}

function near(a,b){return Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(a),Math.abs(b))}

function validate(c,s){
 check(Number.isSafeInteger(c.periods)&&c.periods>0&&c.periods<=1000,"horizon");
 check(c.arrivals.length===2&&c.arrivals.every(nn),"arrivals");
 check([c.preparation,c.room,c.team,c.device,c.recovery,c.fallback,c.recovery_time,c.room_time,c.team_time,c.device_time,c.fallback_time].every(x=>nn(x)&&x>0),"resources");
 check([s.prep,s.room,s.team,s.device,s.recovery,s.fallback,s.duration,s.demand].every(nn)&&s.duration>0,"multipliers");
 check([s.robot_share,s.interruption,s.outage_availability,s.outage_fallback].every(frac),"fractions");
 check(Number.isSafeInteger(s.outage_start)&&Number.isSafeInteger(s.outage_end)&&s.outage_start>=1&&s.outage_start<=s.outage_end,"event");
}

function run(c,s){
 validate(c,s);
 let prep=[0,0],ready=[0,0],recover=[0,0],interrupted=[0,0],totalArrivals=[0,0],totalComplete=[0,0],rows=[],checks=0;
 const ck=(x,m)=>{check(x,m);checks++};
 const sum=a=>a.reduce((n,x)=>n+x,0),stock=()=>sum(prep)+sum(ready)+sum(recover)+sum(interrupted);
 const take=(a,cap)=>{const n=sum(a),r=n?Math.min(n,cap)/n:0;return a.map(x=>x*r)};
 for(let t=1;t<=c.periods;t++){
  const opening=stock(),outage=t>=s.outage_start&&t<=s.outage_end;
  const room=c.room*s.room,team=c.team*s.team,device=c.device*s.device*(outage?s.outage_availability:1);
  const recoveryCap=c.recovery*s.recovery/c.recovery_time;
  const fallbackCap=c.fallback*s.fallback*(outage?s.outage_fallback:1)/c.fallback_time;
  const exits=take(recover,recoveryCap);for(let i=0;i<2;i++)recover[i]-=exits[i];
  // Abstract interruption-reconciliation work occupies separate declared resources.
  // This is not intraoperative rescue or a clinical priority algorithm.
  const resolved=take(interrupted,fallbackCap);
  for(let i=0;i<2;i++){interrupted[i]-=resolved[i];recover[i]+=resolved[i]}
  const conventionalTime=c.room_time,robotTime=c.room_time*s.duration;
  const meanRoom=(1-s.robot_share)*conventionalTime+s.robot_share*robotTime;
  const meanTeam=c.team_time*((1-s.robot_share)+s.robot_share*s.duration);
  const deviceLimit=s.robot_share>0?device/(c.device_time*s.robot_share*s.duration):Infinity;
  const maxStarts=Math.min(room/meanRoom,team/meanTeam,deviceLimit);
  const started=take(ready,maxStarts);
  const interruptedNow=started.map(x=>x*s.robot_share*s.interruption);
  for(let i=0;i<2;i++){ready[i]-=started[i];interrupted[i]+=interruptedNow[i];recover[i]+=started[i]-interruptedNow[i]}
  const prepared=take(prep,c.preparation*s.prep);
  const arrivals=c.arrivals.map(x=>x*s.demand);
  for(let i=0;i<2;i++){prep[i]+=arrivals[i]-prepared[i];ready[i]+=prepared[i];totalArrivals[i]+=arrivals[i];totalComplete[i]+=exits[i];
   ck(near(totalArrivals[i],totalComplete[i]+prep[i]+ready[i]+recover[i]+interrupted[i]),"group conservation")}
  ck(sum(started)*meanRoom<=room+1e-8,"room");
  ck(sum(started)*meanTeam<=team+1e-8,"team");
  ck(sum(started)*s.robot_share*c.device_time*s.duration<=device+1e-8,"device");
  ck(sum(exits)<=recoveryCap+1e-8,"recovery");
  ck(sum(resolved)<=fallbackCap+1e-8,"fallback");
  ck([prep,ready,recover,interrupted].flat().every(x=>x>=-1e-8),"stock");
  ck(near(opening+sum(arrivals)-sum(exits),stock()),"period balance");
  rows.push({scenario:s.id,period:t,outage,arrivals:sum(arrivals),prepared:sum(prepared),started:sum(started),interrupted:sum(interruptedNow),reconciled:sum(resolved),completed:sum(exits),completed_A:exits[0],completed_B:exits[1],prep_queue:sum(prep),ready_queue:sum(ready),recovery_queue:sum(recover),interruption_queue:sum(interrupted),closing:stock(),room_used:sum(started)*meanRoom,team_used:sum(started)*meanTeam,device_used:sum(started)*s.robot_share*c.device_time*s.duration,cumulative_arrivals:sum(totalArrivals),cumulative_completed:sum(totalComplete)});
 }
 return {rows,checks}
}

function summary(r){const z=r.rows.at(-1),sum=k=>r.rows.reduce((a,x)=>a+x[k],0);return {scenario:z.scenario,arrivals:z.cumulative_arrivals,started:sum("started"),completed:z.cumulative_completed,interruptions:sum("interrupted"),reconciled:sum("reconciled"),closing:z.closing,prep_queue:z.prep_queue,ready_queue:z.ready_queue,recovery_queue:z.recovery_queue,interruption_queue:z.interruption_queue,room_used:sum("room_used"),team_used:sum("team_used"),device_used:sum("device_used"),completed_A:sum("completed_A"),completed_B:sum("completed_B")}}

function grid(c){const b=c.scenarios[0],rows=[];let checks=0;for(const robot_share of [0,.25,.5,.75,1])for(const duration of [.65,.8,1,1.2])for(const room of [1,1.5])for(const team of [1,1.5])for(const recovery of [1,1.5,2])for(const interruption of [0,.05,.15])for(const device of [1,2]){
 const s={...b,id:"grid",robot_share,duration,room,team,recovery,interruption,device},r=run(c,s),z=summary(r);checks+=r.checks;delete z.scenario;rows.push({robot_share,duration,room,team,recovery,interruption,device,...z})
 }return {rows,checks}}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>typeof r[k]==="number"?Number(r[k].toFixed(8)).toString():String(r[k])).join(",")).join("\n")+"\n"}

function verify(c){let n=0;const ck=(x,m)=>{check(x,m);n++};for(const s of c.scenarios){const r=run(c,s),z=summary(r);ck(r.rows.length===c.periods,"horizon");ck(near(z.arrivals,z.completed+z.closing),"balance");ck(near(z.completed,z.completed_A+z.completed_B),"group balance");ck(near(z.interruptions,z.reconciled+z.interruption_queue),"interruption balance");ck(z.completed<=z.started+1e-8,"completion bound")}
 const b=c.scenarios[0];ck(summary(run(c,{...b,recovery:0})).completed===0,"zero recovery");ck(summary(run(c,{...b,robot_share:1,device:0})).started===0,"no device");ck(summary(run(c,{...b,demand:0})).closing===0,"zero demand");ck(summary(run(c,{...b,robot_share:0,interruption:1})).interruptions===0,"no robotic exposure");
 const q=summary(run(c,{...b,robot_share:1,interruption:1,fallback:0}));ck(q.completed===0&&near(q.interruptions,q.interruption_queue),"no resolution");
 let rejected=false;try{run(c,{...b,robot_share:2})}catch(e){rejected=true}ck(rejected,"invalid fraction");return n}
export {run,summary,grid,csv,verify};
