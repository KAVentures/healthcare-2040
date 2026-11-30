function check(x,m){if(!x)throw Error(m)}

function frac(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0&&x<=1}

function nn(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0}

function near(a,b){return Math.abs(a-b)<1e-8*Math.max(1,Math.abs(a),Math.abs(b))}

function run(c,s){
 check(Number.isSafeInteger(c.periods)&&c.periods>0&&c.periods<=1000,"horizon");
 check(c.groups.length===2&&c.groups.every(g=>nn(g.arrivals)&&frac(g.eligible)&&frac(g.access)),"groups");
 check([s.acquisition,s.interpretation,s.receiving,s.cost].every(nn)&&frac(s.yield)&&frac(s.coverage)&&frac(s.false_positive),"scenario");
 const stages=["acquire","interpret","receive"],q=stages.map(()=>[0,0]),totals={arrivals:0,eligible:0,completed:0,alternative:0,nonactionable:0,unavailable:0,cost:0},rows=[];
 let checks=0;const ck=(x,m)=>{check(x,m);checks++},sum=a=>a.reduce((n,x)=>n+x,0),stock=()=>q.reduce((n,x)=>n+sum(x),0);
 for(let t=1;t<=c.periods;t++){
  const opening=stock(),exit=[0,0],nonactionable=[0,0],alternative=[0,0],unavailable=[0,0],arrivals=[0,0],eligible=[0,0],served={};
  // Later-stage work first; each transfer is eligible at the next period.
  const capacities=[c.capacity[0]*s.acquisition,c.capacity[1]*s.interpretation,c.capacity[2]*s.receiving];
  for(let k=2;k>=0;k--){
   const n=sum(q[k]),r=n?Math.min(n,capacities[k])/n:0,take=q[k].map(x=>x*r);served[stages[k]]=sum(take);
   for(let i=0;i<2;i++){
    q[k][i]-=take[i];
    if(k===2)exit[i]+=take[i];
    else if(k===1){const moving=take[i]*s.yield;q[k+1][i]+=moving;nonactionable[i]+=take[i]-moving;}
    else q[k+1][i]+=take[i];
   }
   ck(served[stages[k]]<=capacities[k]+1e-8,"capacity");
  }
  for(let i=0;i<2;i++){
   const g=c.groups[i];arrivals[i]=g.arrivals;eligible[i]=g.arrivals*g.eligible;
   alternative[i]=arrivals[i]-eligible[i];
   const accepted=eligible[i]*g.access*s.coverage;
   unavailable[i]=eligible[i]-accepted;q[0][i]+=accepted;
  }
  totals.arrivals+=sum(arrivals);totals.eligible+=sum(eligible);totals.completed+=sum(exit);totals.alternative+=sum(alternative);totals.nonactionable+=sum(nonactionable);totals.unavailable+=sum(unavailable);
  const cost=s.cost*(served.acquire*c.cost[0]+served.interpret*c.cost[1]+served.receive*c.cost[2]);totals.cost+=cost;
  const closing=stock();
  ck(near(opening+sum(arrivals),closing+sum(exit)+sum(nonactionable)+sum(alternative)+sum(unavailable)),"period conservation");
  ck(near(totals.arrivals,closing+totals.completed+totals.alternative+totals.nonactionable+totals.unavailable),"cumulative conservation");
  ck(q.every(a=>a.every(x=>x>=-1e-8)),"stock");
  // A stipulated fraction of completed receiving work is inappropriate. This is bookkeeping, not a reference estimate.
  const inappropriate=sum(exit)*s.false_positive;
  rows.push({scenario:s.id,period:t,arrivals:sum(arrivals),eligible:sum(eligible),unavailable:sum(unavailable),ordinary_route:sum(alternative),nonactionable:sum(nonactionable),receiving_completed:sum(exit),stipulated_inappropriate:inappropriate,stipulated_appropriate:sum(exit)-inappropriate,completed_A:exit[0],completed_B:exit[1],acquire_queue:sum(q[0]),interpret_queue:sum(q[1]),receive_queue:sum(q[2]),closing,cumulative_arrivals:totals.arrivals,cumulative_eligible:totals.eligible,cumulative_completed:totals.completed,cumulative_unavailable:totals.unavailable,cumulative_nonactionable:totals.nonactionable,cumulative_ordinary_route:totals.alternative,cumulative_cost:totals.cost});
 }
 return {rows,checks};
}

function summary(r){const z=r.rows.at(-1),sum=k=>r.rows.reduce((a,x)=>a+x[k],0);return {scenario:z.scenario,arrivals:z.cumulative_arrivals,eligible:z.cumulative_eligible,completed:z.cumulative_completed,appropriate_proxy:sum("stipulated_appropriate"),inappropriate_proxy:sum("stipulated_inappropriate"),unavailable:z.cumulative_unavailable,nonactionable:z.cumulative_nonactionable,ordinary_route:z.cumulative_ordinary_route,closing:z.closing,receive_queue:z.receive_queue,cost:z.cumulative_cost,completed_A:sum("completed_A"),completed_B:sum("completed_B")}}

function grid(c){const b=c.scenarios[0],rows=[];let checks=0;for(const acquisition of [1,2,3])for(const interpretation of [1,2,3])for(const receiving of [1,2,3])for(const coverage of [.5,.75,1])for(const yield_ of [.3,.5,.7])for(const false_positive of [.05,.2]){
 const s={...b,id:"grid",acquisition,interpretation,receiving,coverage,yield:yield_,false_positive},r=run(c,s),z=summary(r);checks+=r.checks;delete z.scenario;rows.push({acquisition,interpretation,receiving,coverage,yield:yield_,false_positive,...z})
 }return {rows,checks}}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>typeof r[k]==="number"?Number(r[k].toFixed(8)).toString():String(r[k])).join(",")).join("\n")+"\n"}

function verify(c){let n=0;const ck=(x,m)=>{check(x,m);n++};for(const s of c.scenarios){const r=run(c,s),z=summary(r);ck(r.rows.length===c.periods,"horizon");ck(near(z.arrivals,z.completed+z.closing+z.unavailable+z.nonactionable+z.ordinary_route),"balance");ck(near(z.completed,z.appropriate_proxy+z.inappropriate_proxy),"proxy partition");ck(near(z.completed,z.completed_A+z.completed_B),"group partition")}
 const b=c.scenarios[0];ck(summary(run(c,{...b,coverage:0})).completed===0,"zero coverage");ck(summary(run(c,{...b,receiving:0})).completed===0,"zero receiving");ck(summary(run(c,{...b,yield:0})).completed===0,"zero yield");ck(summary(run(c,{...b,false_positive:1})).appropriate_proxy===0,"zero appropriate proxy");
 let rejected=false;try{run(c,{...b,yield:1.2})}catch(e){rejected=true}ck(rejected,"invalid fraction");return n}
export {run,summary,grid,csv,verify};
