// Synthetic reference audit; no clinical decisions.
function check(x,msg){if(!x)throw Error(msg)}

function rate(a,b){return b?a/b:null}

function ratioBounds(a0,a1,b0,b1){
  check([a0,a1,b0,b1].every(x=>Number.isFinite(x)&&x>=0)&&a0<=a1&&b0<=b1,"invalid intervals");
  if(a1+b1===0)return {lower:null,upper:null,may_be_undefined:true};
  return {lower:a0+b1? a0/(a0+b1):1,upper:a1+b0?a1/(a1+b0):0,may_be_undefined:a0+b0===0};
}

function auditStrata(rows){
  check(Array.isArray(rows)&&rows.length===2,"two strata required");
  const map=new Map();
  for(const s of rows){
    check(["flagged","unflagged"].includes(s.stratum)&&!map.has(s.stratum),"invalid stratum");
    const counts=[s.population,s.sample,s.positive,s.negative,s.unknown];
    check(counts.every(x=>Number.isSafeInteger(x)&&x>=0),"invalid counts");
    check(s.sample<=s.population&&s.positive+s.negative+s.unknown===s.sample,"inconsistent counts");
    const unobserved=s.population-s.sample,lo=s.positive,hi=s.positive+s.unknown+unobserved;
    const projected=s.population===0?{low:0,high:0}:s.sample===0?null:{low:s.population*s.positive/s.sample,high:s.population*(s.positive+s.unknown)/s.sample};
    // SRSWOR variance of an expanded binary count, conditional on fixed observed category.
    const variance=k=>s.population===s.sample?0:s.sample<2?null:s.population*s.population*(1-s.sample/s.population)*(k/s.sample)*(1-k/s.sample)/(s.sample-1);
    map.set(s.stratum,{...s,unobserved,logical_positive_range:[lo,hi],projected,
      variance_confirmed_positive:variance(s.positive),variance_positive_or_unknown:variance(s.positive+s.unknown)});
  }
  const a=map.get("flagged"),b=map.get("unflagged");
  const [a0,a1]=a.logical_positive_range,[b0,b1]=b.logical_positive_range;
  const logical={precision:{lower:rate(a0,a.population),upper:rate(a1,a.population)},sensitivity:ratioBounds(a0,a1,b0,b1),
    total_positive:{lower:a0+b0,upper:a1+b1}};
  const projected=a.projected&&b.projected?{precision:{lower:rate(a.projected.low,a.population),upper:rate(a.projected.high,a.population)},sensitivity:ratioBounds(a.projected.low,a.projected.high,b.projected.low,b.projected.high),
    total_positive:{lower:a.projected.low+b.projected.low,upper:a.projected.high+b.projected.high}}:null;
  return {notice:"Synthetic reference-adjudication accounting; projected ranges are not confidence intervals.",strata:[a,b],logical,projected};
}

function verify(){
 let n=0;const ck=(x,msg)=>{check(x,msg);n++};
 const row=(stratum,population,sample,positive,negative,unknown)=>({stratum,population,sample,positive,negative,unknown});
 const a=auditStrata([row("flagged",100,20,10,8,2),row("unflagged",900,90,9,80,1)]);
 ck(a.logical.precision.lower===.1&&a.logical.precision.upper===.92,"finite population bounds");
 ck(a.projected.precision.lower===.5&&a.projected.precision.upper===.6,"projected precision");
 ck(a.projected.sensitivity.lower===50/(50+100)&&a.projected.sensitivity.upper===60/(60+90),"projected sensitivity");
 ck(auditStrata([row("flagged",100,20,10,10,0),row("unflagged",900,0,0,0,0)]).projected===null,"unflagged sample needed");
 ck(ratioBounds(0,0,0,0).lower===null,"undefined sensitivity");ck(ratioBounds(0,3,0,0).lower===1,"only flagged positives");ck(ratioBounds(0,0,0,3).upper===0,"only unflagged positives");
 const census=auditStrata([row("flagged",10,10,5,5,0),row("unflagged",20,20,2,18,0)]);
 ck(census.logical.sensitivity.lower===5/7&&census.logical.sensitivity.upper===5/7,"census");
 ck(census.strata.every(x=>x.variance_confirmed_positive===0),"census variance");
 for(let a0=0;a0<=3;a0++)for(let a1=a0;a1<=4;a1++)for(let b0=0;b0<=3;b0++)for(let b1=b0;b1<=4;b1++){
   const possible=[];for(let x=a0;x<=a1;x++)for(let y=b0;y<=b1;y++)if(x+y>0)possible.push(x/(x+y));
   const b=ratioBounds(a0,a1,b0,b1);
   ck(possible.length?Math.abs(b.lower-Math.min(...possible))<1e-12&&Math.abs(b.upper-Math.max(...possible))<1e-12:b.lower===null&&b.upper===null,"enumerated sharp range");
 }
 let rejected=false;try{auditStrata([row("flagged",10,11,5,6,0),row("unflagged",0,0,0,0,0)])}catch(e){rejected=true}ck(rejected,"bad sample");
 return n;
}

function sensitivity(){
 const rows=[];
 for(const sampleFlag of [10,25,50,100])for(const sampleOther of [25,75,150,300])for(const pOther of [.01,.05,.15])for(const unknownRate of [0,.10]){
  const mk=(stratum,population,sample,p)=>{const positive=Math.round(sample*p),unknown=Math.min(sample-positive,Math.round(sample*unknownRate));return {stratum,population,sample,positive,unknown,negative:sample-positive-unknown}};
  const result=auditStrata([mk("flagged",100,sampleFlag,.60),mk("unflagged",900,sampleOther,pOther)]);
  rows.push({sample_flagged:sampleFlag,sample_unflagged:sampleOther,assumed_unflagged_positive:pOther,assumed_unknown:unknownRate,
    logical_sensitivity_lower:result.logical.sensitivity.lower,logical_sensitivity_upper:result.logical.sensitivity.upper,
    projected_sensitivity_lower:result.projected.sensitivity.lower,projected_sensitivity_upper:result.projected.sensitivity.upper,
    projected_precision_lower:result.projected.precision.lower,projected_precision_upper:result.projected.precision.upper});
 }return rows;
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>r[k]===null?"":r[k].toFixed(8)).join(",")).join("\n")+"\n"}
export {auditStrata,ratioBounds,verify,sensitivity,csv};
