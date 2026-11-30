function check(x,m){if(!x)throw Error(m)}

function nn(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0}

function near(a,b){return Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(a),Math.abs(b))}

function series(s){
 check(Number.isSafeInteger(s.seed)&&s.seed>=1&&s.seed<2147483647,"seed");
 check([s.level,s.amplitude,s.noise,s.step,s.trend].every(nn),"scenario values");
 let seed=s.seed;const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 return Array.from({length:156},(_,t)=>Math.max(0,Math.round(s.level+s.amplitude*Math.sin(2*Math.PI*t/26)+s.trend*t+(t>=78?s.step:0)+s.noise*(2*rand()-1))));
}

function point(y,origin,h,lag,method){
 const end=origin-lag,target=origin+h;check(end>=30&&end<y.length&&h>=1&&lag>=0,"cutoff");
 const recent=y[end],seasonalIndex=target-26;check(seasonalIndex<=end&&seasonalIndex>=0,"seasonal availability");
 const seasonal=y[seasonalIndex],trend=recent+(recent-y[end-4])*(h+lag)/4;
 if(method==="recent")return recent;
 if(method==="seasonal")return seasonal;
 if(method==="trend")return Math.max(0,trend);
 if(method==="ensemble")return Math.max(0,(recent+seasonal+Math.max(0,trend))/3);
 throw Error("unknown method");
}

function quantile(a,p){check(a.length>0&&p>=0&&p<=1,"quantile");const x=[...a].sort((a,b)=>a-b),k=(x.length-1)*p,i=Math.floor(k);return x[i]+(x[Math.min(i+1,x.length-1)]-x[i])*(k-i)}

function forecast(y,origin,h,lag,method){
 const center=point(y,origin,h,lag,method),end=origin-lag,errors=[];
 // Only residuals whose targets were observable at the decision cutoff.
 for(let o=Math.max(32+lag,origin-48);o+h<=end;o++)errors.push(y[o+h]-point(y,o,h,lag,method));
 if(errors.length<12)return null;
 const q={};for(const p of [.025,.1,.25,.5,.75,.9,.975])q[p]=Math.max(0,center+quantile(errors,p));
 return {center,median:q[.5],q,training_count:errors.length};
}

function score(y,fc){
 const ae=Math.abs(y-fc.median),terms=[];
 for(const a of [.5,.2,.05]){
  const l=fc.q[a===.05?.025:a===.2?.1:.25],u=fc.q[a===.05?.975:a===.2?.9:.75];
  check(l<=u,"crossed interval");
  const is=u-l+2/a*Math.max(0,l-y)+2/a*Math.max(0,y-u);
  terms.push({a,l,u,is,covered:y>=l&&y<=u});
 }
 return {mae:ae,wis:(.5*ae+terms.reduce((n,x)=>n+x.a/2*x.is,0))/3.5,cover50:+terms[0].covered,cover80:+terms[1].covered,cover95:+terms[2].covered,width80:terms[1].u-terms[1].l};
}

function evaluate(s,lag,h,method){
 const y=series(s),rows=[];
 for(let origin=64;origin+h<y.length;origin++){
  const fc=forecast(y,origin,h,lag,method);if(!fc)continue;const actual=y[origin+h];
  rows.push({scenario:s.id,lag,horizon:h,method,origin,target:origin+h,last_available:origin-lag,actual,median:fc.median,lower80:fc.q[.1],upper80:fc.q[.9],training_count:fc.training_count,...score(actual,fc)});
 }
 return rows;
}

function summarize(rows){
 check(rows.length>0,"empty scores");const r=rows[0],mean=k=>rows.reduce((n,x)=>n+x[k],0)/rows.length;
 return {scenario:r.scenario,lag:r.lag,horizon:r.horizon,method:r.method,n:rows.length,mae:mean("mae"),wis:mean("wis"),cover50:mean("cover50"),cover80:mean("cover80"),cover95:mean("cover95"),width80:mean("width80")};
}

function planning(s,lag,lead,method,policy,cap,reserveMax,shortCost,reserveCost){
 check(Number.isSafeInteger(lead)&&lead>=1&&lead<=8,"lead");
 check([cap,reserveMax,shortCost,reserveCost].every(nn),"resources");
 const y=series(s),rows=[];
 for(let target=72;target<y.length;target++){
  const origin=target-lead,fc=forecast(y,origin,lead,lag,method);
  if(!fc)continue;
  const planned=policy==="none"?0:policy==="fixed"?reserveMax/2:Math.min(reserveMax,Math.max(0,(policy==="upper"?fc.q[.9]:fc.median)-cap));
  const demand=y[target],used=Math.min(planned,Math.max(0,demand-cap)),unmet=Math.max(0,demand-cap-planned),unused=planned-used;
  check(near(demand,Math.min(demand,cap)+used+unmet),"demand balance");
  check(near(planned,used+unused),"reserve balance");
  rows.push({scenario:s.id,lag,lead,method,policy,base_capacity:cap,reserve_max:reserveMax,target,origin,last_available:origin-lag,demand,planned,used,unused,unmet,cost:shortCost*unmet+reserveCost*planned});
 }
 return rows;
}

function planSummary(rows){check(rows.length>0,"empty planning");const r=rows[0],sum=k=>rows.reduce((n,x)=>n+x[k],0);return {scenario:r.scenario,lag:r.lag,lead:r.lead,method:r.method,policy:r.policy,base_capacity:r.base_capacity,reserve_max:r.reserve_max,n:rows.length,demand:sum("demand"),planned:sum("planned"),used:sum("used"),unused:sum("unused"),unmet:sum("unmet"),cost:sum("cost")}}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>typeof r[k]==="number"?Number(r[k].toFixed(8)).toString():String(r[k])).join(",")).join("\n")+"\n"}

function experiments(c){
 const summaries=[],details=[],plans=[],planDetails=[];
 for(const s of c.scenarios)for(const lag of c.lags)for(const h of c.horizons)for(const m of c.methods){
  const r=evaluate(s,lag,h,m);summaries.push(summarize(r));
  if(["stable","regime_shift"].includes(s.id)&&lag===1)details.push(...r);
 }
 for(const s of c.scenarios)for(const lag of c.lags)for(const lead of c.horizons)for(const policy of ["none","fixed","median","upper"])for(const cap of [100,120])for(const reserveMax of [20,40]){
  const rows=planning(s,lag,lead,"ensemble",policy,cap,reserveMax,4,1);plans.push(planSummary(rows));
  if(s.id==="regime_shift"&&lag===1&&lead===4&&cap===100&&reserveMax===40)planDetails.push(...rows);
 }
 return {summaries,details,plans,planDetails}
}

function verify(c){
 let n=0;const ck=(x,m)=>{check(x,m);n++};
 for(const s of c.scenarios){
  const y=series(s);ck(JSON.stringify(y)===JSON.stringify(series(s)),"deterministic series");
  for(const lag of c.lags)for(const h of c.horizons)for(const method of c.methods){
   const f=forecast(y,80,h,lag,method),z=[...y];for(let j=81-lag;j<z.length;j++)z[j]+=10000;
   ck(JSON.stringify(f)===JSON.stringify(forecast(z,80,h,lag,method)),"future noninterference");
   ck(Object.values(f.q).length===7,"quantile count");
   const q=[.025,.1,.25,.5,.75,.9,.975].map(p=>f.q[p]);ck(q.every((x,i)=>i===0||x>=q[i-1]),"ordered quantiles");
   for(const r of evaluate(s,lag,h,method)){ck(r.wis>=0&&r.mae>=0,"scores");ck(r.last_available<r.target,"available input cutoff")}
  }
 }
 const z={median:10,q:{".025":10,".1":10,".25":10,".5":10,".75":10,".9":10,".975":10}};
 // Use actual numerical property keys (JavaScript canonical strings).
 z.q=Object.fromEntries([.025,.1,.25,.5,.75,.9,.975].map(p=>[p,10]));
 ck(score(10,z).wis===0,"perfect degenerate prediction");ck(near(score(15,z).wis,5),"point forecast reduces to absolute error");
 const s=c.scenarios[0];ck(planning(s,1,4,"ensemble","none",100,40,4,1).every(r=>r.planned===0),"no reserve");
 ck(planning(s,1,4,"ensemble","upper",100,0,4,1).every(r=>r.planned===0),"zero reserve max");
 ck(planning(s,1,4,"ensemble","upper",1000,40,4,1).every(r=>r.unmet===0),"ample base");
 for(const p of ["none","fixed","median","upper"])for(const r of planning(s,1,4,"ensemble",p,100,40,4,1)){ck(r.planned<=40&&r.used<=r.planned+1e-8,"capacity");ck(near(r.planned,r.used+r.unused),"reserve identity")}
 return n;
}
export {series,forecast,score,evaluate,summarize,planning,planSummary,csv,experiments,verify};
