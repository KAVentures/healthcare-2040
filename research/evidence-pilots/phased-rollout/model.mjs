// Synthetic cluster-period expectation model; not a statistical inference engine.
function gridRows(s,shape){
 const out=[];
 for(const secular of [-.04,-.02,0,.02,.04])for(const spill of [0,.01,.03,.06])for(const missing of ["complete","balanced","differential"])for(const uptake of [.5,.8,1])for(const trend of [-.03,0,.03])for(const volume of ["equal","early","late"])out.push({sequences:s,shape,secular,spill,missing,uptake,trend,volume});
 return out;
}

function evaluate(p){
 const n=p.sequences*2,T=p.sequences+1,rows=[];
 const clamp=x=>Math.max(0,Math.min(1,x));
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 for(let i=0;i<n;i++)for(let t=0;t<T;t++){
  const seq=Math.floor(i/2)+1,age=Math.max(0,t-seq+1),z=+(age>0),frac=t/(T-1),stagger=Math.min(t,p.sequences)/p.sequences;
  const offset=(i-(n-1)/2)/Math.max(1,n-1),vol=p.volume==="equal"?100:p.volume==="early"?140-80*(seq-1)/Math.max(1,p.sequences-1):60+80*(seq-1)/Math.max(1,p.sequences-1);
  const effect=age===0?0:p.shape==="constant"?.05:p.shape==="ramp"?.05*age/p.sequences:p.shape==="delayed"?(age>=2?.07:0):.08/age;
  const direct=p.uptake*effect,base=.55+.08*offset+p.secular*frac+p.trend*offset*frac,oracle=clamp(base+direct),actual=clamp(oracle+(1-z)*p.spill*stagger);
  const ms=p.missing==="complete"?0:p.missing==="balanced"?.10:z?.18:.04;
  const mf=p.missing==="complete"?0:p.missing==="balanced"?.10:z?.04:.18;
  const success=vol*actual*(1-ms),failure=vol*(1-actual)*(1-mf),observed=success/(success+failure);
  rows.push({i,t,z,direct,oracle,actual,observed,vol,success,failure,age});
 }
 const treated=rows.filter(x=>x.z),control=rows.filter(x=>!x.z),target=avg(treated.map(x=>x.direct));
 const zm=avg(rows.map(x=>x.z)),zi=Array.from({length:n},(_,i)=>avg(rows.filter(x=>x.i===i).map(x=>x.z))),zt=Array.from({length:T},(_,t)=>avg(rows.filter(x=>x.t===t).map(x=>x.z)));
 const residual=rows.map(x=>x.z-zi[x.i]-zt[x.t]+zm),den=residual.reduce((a,x,i)=>a+x*rows[i].z,0);
 const fe=k=>rows.reduce((a,x,i)=>a+residual[i]*x[k],0)/den;
 const sum=(a,k)=>a.reduce((v,x)=>v+x[k],0);
 const group=a=>{const eligible=sum(a,"vol"),success=sum(a,"success"),failure=sum(a,"failure");return {eligible,obs:success/(success+failure),lo:success/eligible,hi:1-failure/eligible}};
 const a=group(treated),c=group(control);let concurrent=[],supported=0;
 for(let t=0;t<T;t++){const at=treated.filter(x=>x.t===t),ct=control.filter(x=>x.t===t);if(at.length&&ct.length){concurrent.push(group(at).obs-group(ct).obs);supported+=at.length;}}
 const oracleFE=fe("oracle"),actualFE=fe("actual"),observedFE=fe("observed");
 const weights=Array.from({length:p.sequences},(_,j)=>rows.reduce((v,x,i)=>v+(x.age===j+1?residual[i]:0),0)/den);
 return {target,oracleFE,actualFE,observedFE,crudeObserved:a.obs-c.obs,concurrentObserved:avg(concurrent),lower:a.lo-c.hi,upper:a.hi-c.lo,support:supported/treated.length,weightSum:weights.reduce((a,b)=>a+b,0),minWeight:Math.min(...weights),timingBias:oracleFE-target,spilloverShift:actualFE-oracleFE,missingShift:observedFE-actualFE};
}

export {gridRows,evaluate};
