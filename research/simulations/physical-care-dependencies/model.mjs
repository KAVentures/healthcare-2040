function check(x,m){if(!x)throw Error(m)}

function frac(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0&&x<=1}

function near(a,b){return Math.abs(a-b)<1e-10}

function compute(s){
 check([s.shared_outage,s.primary_private_failure,s.alternative_private_failure,s.alternative_capacity,s.shared_reach].every(frac),"invalid fractions");
 // Conditional on the common state, the two private failure indicators are independent.
 // A shared event disables the primary and disables the alternative with stipulated probability.
 const states=[];
 for(const common of [0,1])for(const commonAlt of [0,1])for(const pf of [0,1])for(const af of [0,1]){
  const mass=(common?s.shared_outage:1-s.shared_outage)*(commonAlt?s.shared_reach:1-s.shared_reach)*(pf?s.primary_private_failure:1-s.primary_private_failure)*(af?s.alternative_private_failure:1-s.alternative_private_failure);
  const primary=!(common||pf),alternative=!(af||(common&&commonAlt));
  const delivered=primary?1:alternative?s.alternative_capacity:0;
  states.push({mass,primary,alternative,delivered})
 }
 const expectation=fn=>states.reduce((n,x)=>n+x.mass*fn(x),0);
 const primary_available=expectation(x=>+x.primary),alternative_available=expectation(x=>+x.alternative);
 const joint_unavailable=expectation(x=>+(!x.primary&&!x.alternative));
 const primary_unavailable=1-primary_available;
 const fallback_contribution=expectation(x=>x.primary?0:x.delivered);
 const effective_delivery=expectation(x=>x.delivered);
 check(near(expectation(()=>1),1),"state mass");
 check(near(effective_delivery,primary_available+fallback_contribution),"delivery partition");
 check(effective_delivery<=1+1e-10&&effective_delivery>=0,"delivery range");
 return {...s,primary_available,alternative_available,joint_unavailable,independence_joint_unavailable:primary_unavailable*(1-alternative_available),fallback_contribution,effective_delivery,unresolved:1-effective_delivery};
}

function grid(){
 const rows=[];
 for(const shared_outage of [0,.01,.03,.05,.1])for(const primary_private_failure of [.01,.03,.05,.1])for(const alternative_private_failure of [.01,.05,.1])for(const alternative_capacity of [0,.25,.5,.75,1])for(const shared_reach of [0,.5,1])rows.push(compute({shared_outage,primary_private_failure,alternative_private_failure,alternative_capacity,shared_reach}));
 return rows;
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>typeof r[k]==="number"?Number(r[k].toFixed(10)).toString():String(r[k])).join(",")).join("\n")+"\n"}

function verify(){
 let n=0;const ck=(x,m)=>{check(x,m);n++};
 const b={shared_outage:.05,primary_private_failure:.03,alternative_private_failure:.05,alternative_capacity:.5,shared_reach:1};
 const r=compute(b);
 ck(near(r.primary_available,(1-b.shared_outage)*(1-b.primary_private_failure)),"primary marginal");
 ck(near(r.joint_unavailable,b.shared_outage+(1-b.shared_outage)*b.primary_private_failure*b.alternative_private_failure),"shared joint failure");
 ck(near(compute({...b,alternative_capacity:0}).effective_delivery,r.primary_available),"zero alternate capacity");
 ck(near(compute({...b,shared_outage:0}).joint_unavailable,b.primary_private_failure*b.alternative_private_failure),"private independence");
 ck(near(compute({...b,shared_reach:0}).joint_unavailable,(1-r.primary_available)*b.alternative_private_failure),"separate dependency");
 const rows=grid();for(const z of rows){
 ck(z.joint_unavailable>=Math.max(0,1-z.primary_available-z.alternative_available)-1e-10,"joint lower bound");
 ck(z.joint_unavailable<=Math.min(1-z.primary_available,1-z.alternative_available)+1e-10,"joint upper bound");
 ck(z.effective_delivery>=z.primary_available-1e-10,"fallback cannot reduce proxy");
 ck(z.effective_delivery<=1-z.joint_unavailable+1e-10,"joint outage ceiling");
 ck(near(z.unresolved,1-z.effective_delivery),"unresolved identity");
 }
 let rejected=false;try{compute({...b,shared_outage:2})}catch(e){rejected=true}ck(rejected,"invalid fraction");return n;
}
export {compute,grid,csv,verify};
