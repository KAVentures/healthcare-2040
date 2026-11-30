export function evaluate(p,architecture){
 const {demand=100,identity=.02,records=.03,network=.04,primary=.06,secondary=.08,local=.04,manual=.02,shared=.03,fallbackCapacity=40,secondaryCapacity=80}=p;
 const rates={identity,records,network,primary,secondary,local,manual,shared};
 const checks={n:0};function ck(x,m){checks.n++;if(!x)throw Error(m);}
 ck(Number.isFinite(demand)&&demand>=0,"demand");ck([fallbackCapacity,secondaryCapacity].every(x=>Number.isFinite(x)&&x>=0),"capacity");
 for(const v of Object.values(rates))ck(Number.isFinite(v)&&v>=0&&v<=1,"probability");
 const archs=["single","two_shared","two_separate","local_cache","hybrid_manual"];
 ck(archs.includes(architecture),"architecture");
 const keys=Object.keys(rates),rows=[];
 const routeTotals={primary:0,secondary:0,local:0,manual:0};
 for(let mask=0;mask<2**keys.length;mask++){
  const down=Object.fromEntries(keys.map((k,i)=>[k,!!(mask&(1<<i))]));
  const weight=keys.reduce((w,k)=>w*(down[k]?rates[k]:1-rates[k]),1);
  // Shared records and identity are stipulated dependencies for both cloud routes.
  // Local and manual routes have explicitly assumed independent authorized data/identity alternatives.
  const baseOk=!down.identity&&!down.records&&!down.network;
  const capacities={
   primary:baseOk&&!down.primary&&!down.shared?demand:0,
   secondary:["two_shared","two_separate","local_cache","hybrid_manual"].includes(architecture)&&baseOk&&!down.secondary&&(architecture!=="two_shared"||!down.shared)?secondaryCapacity:0,
   local:["local_cache","hybrid_manual"].includes(architecture)&&!down.local?fallbackCapacity:0,
   manual:architecture==="hybrid_manual"&&!down.manual?fallbackCapacity:0
  };
  let remaining=demand;const used={};for(const k of Object.keys(capacities)){used[k]=Math.min(remaining,capacities[k]);remaining-=used[k];routeTotals[k]+=weight*used[k];}
  const served=demand-remaining;
  ck(remaining>=-1e-10&&served<=demand+1e-10,"capacity bounds");ck(Math.abs(Object.values(used).reduce((a,b)=>a+b,0)-served)<1e-8,"assignment");
  rows.push({mask,weight,down:keys.filter(k=>down[k]).join("+")||"none",served,unserved:remaining,...used});
 }
 const mean=k=>rows.reduce((s,r)=>s+r.weight*r[k],0);
 const totalProbability=mean("weight"); // sum probabilities below, not mean of weights
 const mass=rows.reduce((s,r)=>s+r.weight,0);
 const full=rows.filter(r=>r.unserved<=1e-9).reduce((s,r)=>s+r.weight,0);
 const zero=rows.filter(r=>r.served<=1e-9).reduce((s,r)=>s+r.weight,0);
 const expectedUnserved=mean("unserved"),expectedServed=mean("served");
 ck(Math.abs(mass-1)<1e-9,"probability normalization");ck(Math.abs(expectedServed+expectedUnserved-demand)<1e-8*Math.max(1,demand),"expected conservation");
 ck(Math.abs(Object.values(routeTotals).reduce((a,b)=>a+b,0)-expectedServed)<1e-8*Math.max(1,demand),"route expectations");
 const threshold=demand*.2;const severe=rows.filter(r=>r.unserved>threshold+1e-9).reduce((s,r)=>s+r.weight,0);
 return {summary:{architecture,demand,expectedServed,expectedUnserved,fullProbability:full,zeroProbability:zero,severeShortfallProbability:severe,...Object.fromEntries(Object.entries(routeTotals).map(([k,v])=>[k+"Expected",v]))},rows,checks:checks.n};
}

export function architectures(){return ["single","two_shared","two_separate","local_cache","hybrid_manual"];}

export function principal(){return [
["base",{}],["common_shock",{shared:.25}],["identity_failure",{identity:1}],["records_failure",{records:1}],["network_failure",{network:1}],["provider_failure",{primary:1}],["fallback_small",{fallbackCapacity:10}],["fallback_large",{fallbackCapacity:100}],["demand_surge",{demand:160}],["all_healthy",{identity:0,records:0,network:0,primary:0,secondary:0,local:0,manual:0,shared:0}],["all_failed",{identity:1,records:1,network:1,primary:1,secondary:1,local:1,manual:1,shared:1}],["zero_demand",{demand:0}]
].map(([id,p])=>({id,p}));}

export function grid(){const out=[];for(const identity of [.005,.03,.1])for(const records of [.005,.03,.1])for(const network of [.01,.05,.15])for(const shared of [0,.03,.15])for(const primary of [.02,.1])for(const fallbackCapacity of [20,50,100])for(const demand of [100,150])out.push({id:`grid-${out.length+1}`,p:{identity,records,network,shared,primary,fallbackCapacity,demand}});return out;}

export function verify(){
 let n=0;const ck=(x,m)=>{n++;if(!x)throw Error(m)},close=(a,b)=>Math.abs(a-b)<1e-8;
 const a=evaluate({},"single"),b=evaluate({},"two_shared"),c=evaluate({},"two_separate");
 const singleAnalytic=100*(1-.02)*(1-.03)*(1-.04)*(1-.06)*(1-.03);ck(close(a.summary.expectedServed,singleAnalytic),"single analytic");
 ck(b.summary.expectedServed>=a.summary.expectedServed,"optional route");
 ck(c.summary.expectedServed>=b.summary.expectedServed,"remove common dependency");
 ck(evaluate({identity:1},"two_separate").summary.expectedServed===0,"shared identity bound");
 ck(evaluate({identity:1},"hybrid_manual").summary.expectedServed>0,"independent fallback");
 ck(evaluate({demand:0},"hybrid_manual").summary.expectedUnserved===0,"zero demand");
 for(const {p} of principal()){
 const r=architectures().map(k=>evaluate(p,k).summary);
 for(let i=1;i<r.length;i++)ck(r[i].expectedServed+1e-8>=r[i-1].expectedServed,"optional capacity monotonic");
 }
 for(const p of [{identity:-1},{demand:-1},{fallbackCapacity:NaN},{shared:2}]){let caught=false;try{evaluate(p,"single")}catch{caught=true}ck(caught,"invalid input");}
 return n;
}

export function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>typeof r[k]==="number"?String(Math.round(r[k]*1e10)/1e10):String(r[k])).join(",")).join("\n")+"\n";}
