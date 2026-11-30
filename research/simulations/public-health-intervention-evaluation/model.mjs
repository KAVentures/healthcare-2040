// Deterministic fictional causal and measurement contrast accounting.
function check(x,m){if(!x)throw Error(m)}

function frac(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0&&x<=1}

function near(a,b){return Math.abs(a-b)<1e-10}

function mean(x){check(x.length>0,"empty mean");return x.reduce((n,v)=>n+v,0)/x.length}

function measured(p,sensitivity,falsePositive){
 check([p,sensitivity,falsePositive].every(frac),"invalid measurement");
 return sensitivity*p+falsePositive*(1-p);
}

function inverse(q,sensitivity,falsePositive){
 check([q,sensitivity,falsePositive].every(frac),"invalid inverse input");
 if(sensitivity<=falsePositive)return null;
 const x=(q-falsePositive)/(sensitivity-falsePositive);
 return x>=-1e-10&&x<=1+1e-10?Math.max(0,Math.min(1,x)):null;
}

function did(rows,key){
 const cell=(group,post)=>mean(rows.filter(r=>r.group===group&&r.post===post).map(r=>r[key]));
 return cell("treated",true)-cell("treated",false)-cell("control",true)+cell("control",false);
}

function run(c,s){
 check(Number.isSafeInteger(c.periods)&&c.periods>=8&&c.periods<=1000,"horizon");
 check(Number.isSafeInteger(c.start)&&c.start>=3&&c.start<c.periods-1,"interruption");
 check(Number.isSafeInteger(s.ramp)&&s.ramp>=1,"ramp");
 check([c.control,c.treated,c.sensitivity,c.false_positive,s.treated_post_sensitivity,s.control_post_sensitivity,s.treated_post_false_positive,s.control_post_false_positive].every(frac),"baseline or measurement parameters");
 check([c.trend,c.season,s.effect,s.differential_trend,s.concurrent_shock,s.control_spillover].every(x=>typeof x==="number"&&Number.isFinite(x)),"invalid effects");
 const rows=[];let checks=0;const ck=(x,m)=>{check(x,m);checks++};
 for(let t=1;t<=c.periods;t++){
  const post=t>=c.start,exposure=post?Math.min(1,(t-c.start+1)/s.ramp):0;
  const time=t-1,common=c.trend*time+c.season*Math.sin(2*Math.PI*time/12);
  for(const group of ["control","treated"]){
   const treated=group==="treated";
   // Counterfactual includes the common trend, group-specific secular trend, and concurrent shock.
   // Spillover is a separate realized change to the control group after the intervention.
   const counterfactual=(treated?c.treated:c.control)+common+(treated?s.differential_trend*time+s.concurrent_shock*(post?1:0):0);
   const treatment=treated?s.effect*exposure:0,spillover=treated?0:s.control_spillover*exposure;
   const latent=counterfactual+treatment+spillover;
   ck(frac(counterfactual)&&frac(latent),"infeasible latent probability");
   const sensitivity=post?(treated?s.treated_post_sensitivity:s.control_post_sensitivity):c.sensitivity;
   const falsePositive=post?(treated?s.treated_post_false_positive:s.control_post_false_positive):c.false_positive;
   const observed=measured(latent,sensitivity,falsePositive);
   const corrected=inverse(observed,sensitivity,falsePositive);
   ck(corrected!==null&&near(corrected,latent),"oracle inverse");
   rows.push({scenario:s.id,period:t,group,post,exposure,counterfactual,treatment,spillover,latent,sensitivity,false_positive:falsePositive,observed,oracle_corrected:corrected,measurement_error:observed-latent});
  }
 }
 const trueEffect=mean(rows.filter(r=>r.group==="treated"&&r.post).map(r=>r.treatment));
 const latentDid=did(rows,"latent"),observedDid=did(rows,"observed"),correctedDid=did(rows,"oracle_corrected"),counterfactualDid=did(rows,"counterfactual"),spilloverDid=did(rows,"spillover"),measurementDid=did(rows,"measurement_error");
 ck(near(latentDid,trueEffect+counterfactualDid+spilloverDid),"latent contrast decomposition");
 ck(near(observedDid,latentDid+measurementDid),"observed contrast decomposition");
 ck(near(correctedDid,latentDid),"oracle correction does not repair confounding");
 const treatedBefore=mean(rows.filter(r=>r.group==="treated"&&!r.post).map(r=>r.observed)),treatedAfter=mean(rows.filter(r=>r.group==="treated"&&r.post).map(r=>r.observed));
 return {rows,checks,summary:{scenario:s.id,true_effect:trueEffect,observed_before_after:treatedAfter-treatedBefore,observed_did:observedDid,latent_did:latentDid,oracle_corrected_did:correctedDid,counterfactual_trend_bias:counterfactualDid,spillover_bias:spilloverDid,measurement_bias:measurementDid,total_bias:observedDid-trueEffect,sign_reversal:trueEffect*observedDid < -1e-12}};
}

function grid(c){
 const b=c.scenarios[0],rows=[];let checks=0;
 for(const effect of [-.04,-.02,0,.02,.04])for(const treated_post_sensitivity of [.4,.6,.8,.95])for(const control_post_sensitivity of [.5,.6,.8])for(const differential_trend of [-.001,0,.001])for(const concurrent_shock of [-.02,0,.02])for(const control_spillover of [-.01,0,.01]){
  const s={...b,id:"grid",effect,treated_post_sensitivity,control_post_sensitivity,differential_trend,concurrent_shock,control_spillover};
  const r=run(c,s);checks+=r.checks;
  const {scenario,...z}=r.summary;
  rows.push({effect,treated_post_sensitivity,control_post_sensitivity,differential_trend,concurrent_shock,control_spillover,...z});
 }
 return {rows,checks};
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>r[k]===null?"":typeof r[k]==="number"?Number(r[k].toFixed(10)).toString():String(r[k])).join(",")).join("\n")+"\n"}

function verify(c){
 let n=0;const ck=(x,m)=>{check(x,m);n++};
 for(let i=0;i<=10;i++)for(let j=1;j<=10;j++)for(let k=0;k<j;k++){
  const p=i/10,s=j/10,f=k/10;
  ck(near(inverse(measured(p,s,f),s,f),p),"measurement inversion");
 }
 ck(inverse(.3,.4,.4)===null,"non-identifying measurement");
 ck(inverse(.9,.6,.1)===null,"infeasible observed result");
 for(const s of c.scenarios){const r=run(c,s),z=r.summary;ck(r.rows.length===2*c.periods,"row count");ck(near(z.total_bias,z.counterfactual_trend_bias+z.spillover_bias+z.measurement_bias),"bias identity");ck(near(z.oracle_corrected_did,z.latent_did),"oracle identity")}
 const b=c.scenarios[0],perfect=run({...c,sensitivity:1,false_positive:0},{...b,treated_post_sensitivity:1,control_post_sensitivity:1,treated_post_false_positive:0,control_post_false_positive:0}).summary;
 ck(near(perfect.observed_did,perfect.true_effect),"perfect measurement and parallel trends");
 ck(near(run(c,b).summary.latent_did,b.effect),"parallel trends");
 const reversal=run(c,{...b,effect:-.02,treated_post_sensitivity:.95}).summary;
 ck(reversal.sign_reversal,"measurement sign reversal example");
 const shock=run(c,{...b,concurrent_shock:.02}).summary;
 ck(near(shock.latent_did-shock.true_effect,.02),"concurrent shock bias");
 const spill=run(c,{...b,control_spillover:-.01}).summary;
 ck(near(spill.latent_did-spill.true_effect,.01),"control spillover bias");
 const ramp=run(c,{...b,ramp:4}).summary;
 ck(Math.abs(ramp.true_effect)<Math.abs(b.effect),"partial ramp");
 let rejected=false;try{run(c,{...b,treated_post_sensitivity:1.1})}catch(e){rejected=true}ck(rejected,"invalid fraction");
 return n;
}
export {measured,inverse,did,run,grid,csv,verify};
