// Aggregate synthetic finite-population accounting only.
function check(x,m){if(!x)throw Error(m)}

function integer(x){return Number.isSafeInteger(x)&&x>=0}

function frac(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0&&x<=1}

function near(a,b){return Math.abs(a-b)<1e-10}

function validate(g){
 check(typeof g.id==="string"&&g.id.length>0,"group identity");
 check([g.N,g.observed,g.positive].every(integer)&&g.N>0&&g.positive<=g.observed&&g.observed<=g.N,"inconsistent counts");
 check(frac(g.missing_low)&&frac(g.missing_high)&&g.missing_low<=g.missing_high,"invalid missing-outcome bounds");
}

function group(g){
 validate(g);
 const missing=g.N-g.observed;
 // Bounds are assumptions on integer missing positive counts, not a sampling interval.
 const lo=Math.ceil(g.missing_low*missing-1e-10),hi=Math.floor(g.missing_high*missing+1e-10);
 check(lo<=hi,"infeasible integer missing-outcome interval");
 return {...g,missing,missing_positive_lower:lo,missing_positive_upper:hi,lower:(g.positive+lo)/g.N,upper:(g.positive+hi)/g.N,observed_rate:g.observed?g.positive/g.observed:null,coverage:g.observed/g.N};
}

function aggregate(groups){
 check(Array.isArray(groups)&&groups.length>0&&new Set(groups.map(g=>g.id)).size===groups.length,"invalid group set");
 const rows=groups.map(group),sum=k=>rows.reduce((n,r)=>n+r[k],0),N=sum("N"),observed=sum("observed"),positive=sum("positive");
 const lower=(positive+sum("missing_positive_lower"))/N,upper=(positive+sum("missing_positive_upper"))/N;
 const weighted=rows.every(r=>r.observed>0)?rows.reduce((n,r)=>n+r.N*r.observed_rate,0)/N:null;
 return {N,observed,positive,coverage:observed/N,pooled_observed_rate:observed?positive/observed:null,standardized_observed_rate:weighted,lower,upper,width:upper-lower,groups:rows};
}

function contrast(a,b){
 const x=aggregate(a),y=aggregate(b);
 return {lower:x.lower-y.upper,upper:x.upper-y.lower,pooled_difference:x.pooled_observed_rate===null||y.pooled_observed_rate===null?null:x.pooled_observed_rate-y.pooled_observed_rate,standardized_difference:x.standardized_observed_rate===null||y.standardized_observed_rate===null?null:x.standardized_observed_rate-y.standardized_observed_rate};
}

function createGroup(id,N,observed_share,observed_positive,missing_low=0,missing_high=1){
 const observed=Math.round(N*observed_share),positive=Math.round(observed*observed_positive);
 return {id,N,observed,positive,missing_low,missing_high};
}

function grid(){
 const rows=[];
 for(const weightA of [.2,.5,.8])for(const coverageA of [.25,.5,.75,1])for(const coverageB of [.25,.5,.75,1])for(const rateA of [.1,.2,.4])for(const rateB of [.1,.2,.4])for(const assumption of ["none","restricted"]){
  const n=Math.round(2000*weightA),a=createGroup("A",n,coverageA,rateA,assumption==="none"?0:.05,assumption==="none"?1:.5),b=createGroup("B",2000-n,coverageB,rateB,assumption==="none"?0:.05,assumption==="none"?1:.5);
  const {groups,...result}=aggregate([a,b]);
  rows.push({weightA,coverageA,coverageB,rateA,rateB,assumption,...result});
 }
 return rows;
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>r[k]===null?"":typeof r[k]==="number"?Number(r[k].toFixed(10)).toString():String(r[k])).join(",")).join("\n")+"\n"}

function verify(){
 let n=0;const ck=(x,m)=>{check(x,m);n++};
 for(let N=1;N<=18;N++)for(let observed=0;observed<=N;observed++)for(let positive=0;positive<=observed;positive++){
  const g={id:"X",N,observed,positive,missing_low:0,missing_high:1},z=group(g);
  const feasible=Array.from({length:N-observed+1},(_,i)=>(positive+i)/N);
  ck(near(z.lower,Math.min(...feasible))&&near(z.upper,Math.max(...feasible)),"sharp endpoints");
  ck(near(z.upper-z.lower,1-z.coverage),"width identity");
  ck(z.observed_rate===null?observed===0:z.observed_rate>=z.lower-1e-10&&z.observed_rate<=z.upper+1e-10,"observed rate feasible");
 }
 for(let N=1;N<=12;N++)for(let observed=0;observed<=N;observed++)for(let positive=0;positive<=observed;positive++){
  const missing=N-observed,lo=Math.floor(missing/4),hi=Math.ceil(missing/2);
  const g={id:"X",N,observed,positive,missing_low:missing?lo/missing:0,missing_high:missing?hi/missing:1},z=group(g);
  ck(z.missing_positive_lower===lo&&z.missing_positive_upper===hi,"restricted integer endpoints");
 }
 const groups=[createGroup("A",100,.5,.2),createGroup("B",100,1,.4)],z=aggregate(groups);
 ck(near(z.lower,.25)&&near(z.upper,.5),"aggregate example");
 ck(near(z.standardized_observed_rate,.3),"standardized example");
 ck(near(z.pooled_observed_rate,1/3),"pooled example");
 ck(JSON.stringify(aggregate([...groups].reverse()).groups.map(x=>x.id))!==JSON.stringify(z.groups.map(x=>x.id))&&near(aggregate([...groups].reverse()).lower,z.lower),"order invariant aggregate");
 ck(aggregate([createGroup("A",100,0,0),createGroup("B",100,1,.4)]).standardized_observed_rate===null,"unobserved stratum undefined");
 const c=contrast(groups,groups);ck(near(c.lower,-z.width)&&near(c.upper,z.width),"contrast bounds");
 for(const r of grid()){
  ck(r.lower<=r.upper&&r.lower>=0&&r.upper<=1,"grid range");
  if(r.assumption==="none")ck(near(r.width,1-r.coverage),"aggregate width");
 }
 let rejected=0;for(const g of [{id:"X",N:2,observed:3,positive:1,missing_low:0,missing_high:1},{id:"X",N:10,observed:9,positive:0,missing_low:.2,missing_high:.4},{id:"X",N:5,observed:2,positive:3,missing_low:0,missing_high:1}]){try{group(g)}catch(e){rejected++}}
 ck(rejected===3,"invalid input rejection");
 return n;
}
export {group,aggregate,contrast,createGroup,grid,csv,verify};
