// Synthetic closed-cohort occupancy accounting; no actual clinical estimates.
function check(x,m){if(!x)throw Error(m)}

function nn(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0}

function frac(x){return nn(x)&&x<=1}

function near(a,b){return Math.abs(a-b)<1e-8*Math.max(1,Math.abs(a),Math.abs(b))}

function transition(row,m){
 // Rows: remain capable, limited function, high support, death. Off-diagonals independently scaled.
 const n=row.length,out=Array(n).fill(0);
 for(let j=0;j<n;j++)if(j!==m.from)out[j]=row[j]*m.factors[j];
 const total=out.reduce((a,b)=>a+b,0);check(total<=1+1e-12,"infeasible competing transitions");
 out[m.from]=Math.max(0,1-total);return out;
}

function validate(c,s){
 check(Number.isSafeInteger(c.years)&&c.years>0&&c.years<=200,"invalid horizon");
 check(Array.isArray(c.initial)&&c.initial.length===4&&c.initial.every(nn)&&c.initial[3]===0&&c.initial.reduce((a,b)=>a+b,0)>0,"initial cohort");
 check(Array.isArray(c.matrix)&&c.matrix.length===4&&c.matrix.every(r=>Array.isArray(r)&&r.length===4&&r.every(frac)&&near(r.reduce((a,b)=>a+b,0),1)),"invalid matrix");
 check(c.matrix[3].join(",")==="0,0,0,1","death must be absorbing");
 check(c.cost.length===4&&c.cost.every(nn)&&c.cost[3]===0,"state costs");
 check(c.support.length===4&&c.support.every(nn)&&c.support[3]===0,"support weights");
 check([s.decline,s.recovery,s.mortality,s.program_cost,s.support_multiplier].every(nn)&&frac(s.coverage)&&frac(s.persistence),"invalid scenario");
 check(Number.isSafeInteger(s.start)&&s.start>=1,"invalid start");
 check(typeof s.id==="string"&&s.id.length>0,"invalid id");
}

function matrixAt(c,s,t){
 const exposure=t<s.start?0:s.coverage*Math.pow(s.persistence,t-s.start);
 const blend=v=>1+exposure*(v-1);
 const matrix=c.matrix.map((row,i)=>{
  if(i===3)return [...row];
  return transition(row,{from:i,factors:row.map((_,j)=>j===3?blend(s.mortality):j>i?blend(s.decline):j<i?blend(s.recovery):1)});
 });
 return {matrix,exposure};
}

function run(c,s){
 validate(c,s);let v=[...c.initial],life=0,capable=0,limited=0,high=0,support=0,cost=0,checks=0;
 const total=v.reduce((a,b)=>a+b,0),rows=[];
 const ck=(x,m)=>{check(x,m);checks++};
 for(let year=1;year<=c.years;year++){
  const {matrix,exposure}=matrixAt(c,s,year);
  const next=Array(4).fill(0);
  for(let i=0;i<4;i++){ck(matrix[i].every(frac)&&near(matrix[i].reduce((a,b)=>a+b,0),1),"stochastic row");for(let j=0;j<4;j++)next[j]+=v[i]*matrix[i][j]}
  ck(next.every(nn),"nonnegative");
  ck(near(next.reduce((a,b)=>a+b,0),total),"closed cohort");
  ck(next[3]+1e-8>=v[3],"death absorbing");
  // Half-cycle approximation for occupancy; not exact within-year event times.
  const occ=v.map((x,i)=>(x+next[i])/2);
  const alive=occ[0]+occ[1]+occ[2];
  const stateCost=occ.reduce((a,x,i)=>a+x*c.cost[i],0);
  const resource=occ.reduce((a,x,i)=>a+x*c.support[i],0)*(1+exposure*(s.support_multiplier-1));
  const programCost=alive*exposure*s.program_cost;
  life+=alive;capable+=occ[0];limited+=occ[1];high+=occ[2];support+=resource;cost+=stateCost+programCost;
  ck(near(life,capable+limited+high),"occupancy partition");
  ck(nn(cost)&&nn(support),"resource bounds");
  rows.push({scenario:s.id,year,exposure,opening_capable:v[0],opening_limited:v[1],opening_high_support:v[2],opening_dead:v[3],closing_capable:next[0],closing_limited:next[1],closing_high_support:next[2],closing_dead:next[3],deaths:next[3]-v[3],capable_years:occ[0],limited_years:occ[1],high_support_years:occ[2],alive_years:alive,resource_units:resource,state_cost:stateCost,program_cost:programCost,cumulative_alive_years:life,cumulative_capable_years:capable,cumulative_limited_years:limited,cumulative_high_support_years:high,cumulative_resource_units:support,cumulative_cost:cost});
  v=next;
 }
 return {rows,checks};
}

function summarize(rows){
 const z=rows.at(-1),n=rows[0].opening_capable+rows[0].opening_limited+rows[0].opening_high_support;
 return {scenario:z.scenario,years:z.year,initial:n,survivors:z.closing_capable+z.closing_limited+z.closing_high_support,alive_years_per_initial:z.cumulative_alive_years/n,capable_years_per_initial:z.cumulative_capable_years/n,limited_years_per_initial:z.cumulative_limited_years/n,high_support_years_per_initial:z.cumulative_high_support_years/n,support_years_per_initial:(z.cumulative_limited_years+z.cumulative_high_support_years)/n,capable_share_of_alive:z.cumulative_capable_years/z.cumulative_alive_years,resource_per_initial:z.cumulative_resource_units/n,cost_per_initial:z.cumulative_cost/n};
}

function sensitivity(c){
 const b=c.scenarios[0],rows=[];let checks=0;
 for(const decline of [.55,.7,.85,1])for(const recovery of [1,1.3,1.6])for(const mortality of [.6,.8,1])for(const coverage of [.25,.5,.75,1])for(const persistence of [.85,.95,1]){
  const s={...b,id:"grid",decline,recovery,mortality,coverage,persistence,program_cost:1.2};
  const r=run(c,s),z=summarize(r.rows);checks+=r.checks;
  delete z.scenario;
  rows.push({decline,recovery,mortality,coverage,persistence,...z});
 }return {rows,checks};
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>r[k]===null?"":typeof r[k]==="number"?Number(r[k].toFixed(8)).toString():String(r[k])).join(",")).join("\n")+"\n"}

function verify(c){
 let n=0;const ck=(x,m)=>{check(x,m);n++};const b=c.scenarios[0];
 for(const s of c.scenarios){const r=run(c,s),z=summarize(r.rows);ck(r.rows.length===c.years,"length");ck(z.survivors<=z.initial+1e-8,"survivors");ck(near(z.alive_years_per_initial,z.capable_years_per_initial+z.support_years_per_initial),"summary partition");ck(z.capable_share_of_alive>=0&&z.capable_share_of_alive<=1,"share");ck(z.alive_years_per_initial<=c.years+1e-8,"time horizon");}
 const baseline=summarize(run(c,b).rows);
 const noExposure=summarize(run(c,{...b,coverage:0,decline:0,recovery:2,mortality:0,program_cost:50}).rows);
 for(const k of Object.keys(baseline))if(k!=="scenario")ck(near(baseline[k],noExposure[k]),"zero exposure "+k);
 const identity={...c,matrix:[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]]};
 const i=summarize(run(identity,b).rows);ck(i.alive_years_per_initial===c.years,"no transitions");ck(near(i.capable_years_per_initial,c.years*c.initial[0]/i.initial),"identity capable");
 const death={...c,matrix:[[0,0,0,1],[0,0,0,1],[0,0,0,1],[0,0,0,1]]};
 const d=summarize(run(death,b).rows);ck(d.survivors===0&&d.alive_years_per_initial===.5,"death half cycle");
 const delayed=summarize(run(c,{...b,decline:.5,start:c.years+1,coverage:1}).rows);ck(near(delayed.alive_years_per_initial,baseline.alive_years_per_initial),"delayed exposure");
 const lowMort=summarize(run(c,{...b,mortality:.5,coverage:1,persistence:1}).rows);ck(lowMort.alive_years_per_initial>=baseline.alive_years_per_initial,"mortality reduction survival");
 let bad=false;try{run(c,{...b,coverage:2})}catch(e){bad=true}ck(bad,"invalid coverage");
 bad=false;try{run(c,{...b,coverage:1,recovery:100})}catch(e){bad=true}ck(bad,"infeasible probability");
 bad=false;try{run({...c,matrix:c.matrix.map((r,i)=>i===3?[1,0,0,0]:r)},b)}catch(e){bad=true}ck(bad,"nonabsorbing death");
 return n;
}
export {matrixAt,run,summarize,sensitivity,csv,verify};
