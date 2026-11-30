// Synthetic missing-outcome accounting; no causal or clinical estimates.
function check(x,m){if(!x)throw Error(m)}

function bounds(x){
 const keys=["N","D","F","G","U"];check(keys.every(k=>Number.isSafeInteger(x[k])&&x[k]>=0),"nonnegative integer counts");check(x.N>0&&x.D+x.F+x.G+x.U===x.N,"cohort balance");
 const alive=x.N-x.D,observed=x.F+x.G;
 return {cohort_lower:x.F/x.N,cohort_upper:(x.F+x.U)/x.N,survivor_lower:alive?x.F/alive:null,survivor_upper:alive?(x.F+x.U)/alive:null,observed_rate:observed?x.F/observed:null,survival:alive/x.N,observation_rate:alive?observed/alive:null};
}

function contrast(a,b){
 const x=bounds(a),y=bounds(b);
 return {lower:x.cohort_lower-y.cohort_upper,upper:x.cohort_upper-y.cohort_lower,complete_case:x.observed_rate===null||y.observed_rate===null?null:x.observed_rate-y.observed_rate,survival_difference:x.survival-y.survival};
}

function counts(N,death,missing,observedPositive){
 const D=Math.round(N*death),alive=N-D,U=Math.round(alive*missing),F=Math.round((alive-U)*observedPositive);
 return {N,D,F,G:alive-U-F,U};
}

function grid(){
 const rows=[];
 const b=counts(1000,.2,.1,.6);
 for(const death of [.1,.15,.2,.25,.3])for(const missing of [0,.05,.1,.2,.3,.4])for(const positive of [.45,.5,.55,.6,.65,.7,.75]){
  const a=counts(1000,death,missing,positive),z=contrast(a,b),q=bounds(a);
  rows.push({death,missing,observed_positive:positive,...a,...q,...z,classification:z.lower>0?"positive_bound":z.upper<0?"negative_bound":"not_signed"});
 }return rows;
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>r[k]===null?"":typeof r[k]==="number"?Number(r[k].toFixed(8)).toString():String(r[k])).join(",")).join("\n")+"\n"}

function verify(){
 let n=0;const ck=(x,m)=>{check(x,m);n++};
 for(let N=1;N<=12;N++)for(let D=0;D<=N;D++)for(let F=0;F<=N-D;F++)for(let G=0;G<=N-D-F;G++){
  const U=N-D-F-G,x={N,D,F,G,U},b=bounds(x),values=Array.from({length:U+1},(_,k)=>(F+k)/N);
  ck(Math.abs(b.cohort_lower-Math.min(...values))<1e-12,"lower endpoint");
  ck(Math.abs(b.cohort_upper-Math.max(...values))<1e-12,"upper endpoint");
  ck(b.cohort_lower<=b.cohort_upper&&b.cohort_upper<=b.survival,"survival ceiling");
  if(D===N)ck(b.survivor_lower===null&&b.survivor_upper===null,"undefined survivor rate");
  else ck(b.survivor_lower<=b.survivor_upper,"survivor ordering");
 }
 const rows=grid();for(const r of rows){ck(r.lower<=r.upper,"contrast ordering");ck(r.lower>=-1&&r.upper<=1,"contrast range")}
 const a=counts(1000,.15,.4,.7),b=counts(1000,.2,.1,.6),c=contrast(a,b);ck(c.complete_case>0&&c.lower<0&&c.upper>0,"reversal possible");
 let rejected=false;try{bounds({N:1,D:0,F:2,G:0,U:0})}catch(e){rejected=true}ck(rejected,"bad cohort");
 return n;
}
export {bounds,contrast,counts,grid,csv,verify};
