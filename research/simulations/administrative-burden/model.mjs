export function model(p){
 const roles=[{id:"clinician",manual:12,review:3,exception:10,setup:60,cost:120,capacity:700},{id:"nurse",manual:4,review:1,exception:4,setup:30,cost:65,capacity:400},{id:"admin",manual:8,review:2,exception:8,setup:90,cost:40,capacity:700},{id:"coder",manual:5,review:2,exception:6,setup:45,cost:50,capacity:400},{id:"payer",manual:3,review:1,exception:5,setup:30,cost:55,capacity:300},{id:"patient",manual:6,review:1,exception:8,setup:0,cost:20,capacity:null}];
 const {volume=100,remove=0,adopt=0,automation=0,error=0,shift=0,cash=0,fee=1,fixed=30,transfer=0}=p;
 const rates=[remove,adopt,automation,error,shift,cash];let checks=0;
 const check=(v,m)=>{checks++;if(!v)throw Error(m)};
 check(Number.isFinite(volume)&&volume>=0,"volume");check(rates.every(x=>Number.isFinite(x)&&x>=0&&x<=1),"rate");check([fee,fixed].every(x=>Number.isFinite(x)&&x>=0)&&Number.isFinite(transfer),"cost");
 const remaining=volume*(1-remove),uses=remaining*adopt;
 // Shift is an explicitly stipulated transfer of review work from clinician to admin, not removed labor.
 const moved=uses*roles[0].review*shift;
 const rows=roles.map(r=>{
  const baseline=volume*r.manual,removed=volume*remove*r.manual;
  const gross=uses*r.manual*automation,review=uses*r.review,exception=uses*error*r.exception,setup=uses>0?r.setup:0;
  const shiftIn=r.id==="admin"?moved:0,shiftOut=r.id==="clinician"?moved:0;
  const candidate=baseline-removed-gross+review+exception+setup+shiftIn-shiftOut;
  const saved=baseline-candidate;
  const opportunity=saved*r.cost/60;
  // Only professional positive minutes are potentially cash-realizable; added paid minutes assumed paid at full rate.
  const cashLabor=r.id==="patient"?0:(saved>=0?saved*cash:saved)*r.cost/60;
  check(candidate>=-1e-8,"negative work");
  check(Math.abs(baseline-candidate-saved)<1e-8,"role conservation");
  return {role:r.id,baseline,removed,gross,review,exception,setup,shiftIn,shiftOut,candidate,saved,opportunity,cashLabor,capacity:r.capacity,baselineOverload:r.capacity===null?null:Math.max(0,baseline-r.capacity),candidateOverload:r.capacity===null?null:Math.max(0,candidate-r.capacity)};
 });
 const sum=k=>rows.reduce((a,r)=>a+(r[k]??0),0);
 const tech=uses>0?fixed+uses*fee:0;
 const paidOpportunity=rows.filter(r=>r.role!=="patient").reduce((a,r)=>a+r.opportunity,0);
 const cashLabor=sum("cashLabor");
 const providerCash=rows.filter(r=>["clinician","nurse","admin","coder"].includes(r.role)).reduce((a,r)=>a+r.cashLabor,0)-tech+transfer;
 const payerCash=rows.find(r=>r.role==="payer").cashLabor-transfer;
 const netCash=cashLabor-tech,netOpportunity=sum("opportunity")-tech;
 check(Math.abs(sum("shiftIn")-sum("shiftOut"))<1e-8,"shift conservation");
 check(Math.abs(sum("saved")-(sum("removed")+sum("gross")-sum("review")-sum("exception")-sum("setup")))<1e-7,"work reconciliation");
 check(Math.abs(providerCash+payerCash-netCash)<1e-7,"transfer cancellation");
 check(Math.abs(sum("opportunity")-paidOpportunity-rows.find(r=>r.role==="patient").opportunity)<1e-7,"perspective");
 return {rows,checks,summary:{volume,remaining,uses,baseline:sum("baseline"),candidate:sum("candidate"),saved:sum("saved"),removed:sum("removed"),gross:sum("gross"),review:sum("review"),exception:sum("exception"),setup:sum("setup"),shifted:moved,tech,paidOpportunity,patientOpportunity:rows.find(r=>r.role==="patient").opportunity,netOpportunity,cashLabor,providerCash,payerCash,netCash,baselineOverload:sum("baselineOverload"),candidateOverload:sum("candidateOverload")}};
}

export function principal(){return [
["manual",{}],["simplification_only",{remove:.25}],["automation_only",{adopt:.75,automation:.5,error:.05}],["high_rework",{adopt:.75,automation:.5,error:.35}],["burden_shift",{adopt:.75,automation:.5,error:.05,shift:1}],["combined",{remove:.25,adopt:.75,automation:.5,error:.05,cash:.25}],["cash_conversion",{remove:.25,adopt:.75,automation:.5,error:.05,cash:1}],["payment_transfer",{remove:.25,adopt:.75,automation:.5,error:.05,cash:.25,transfer:300}],["low_uptake",{adopt:.1,automation:.5,error:.05}],["demand_pressure",{volume:140,remove:.25,adopt:.75,automation:.5,error:.05,cash:.25}],["zero_volume",{volume:0,adopt:1,automation:1}],["no_automation_but_review",{adopt:1,automation:0,error:.1}]
].map(([id,p])=>({id,p}));}

export function grid(){let out=[];for(const remove of [0,.15,.3])for(const adopt of [.25,.5,.75,1])for(const automation of [.25,.5,.75])for(const error of [0,.1,.3,.5])for(const shift of [0,.5,1])for(const cash of [0,.5])out.push({id:`grid-${out.length+1}`,p:{remove,adopt,automation,error,shift,cash}});return out;}

export function verify(){
 let checks=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m)};
 const close=(a,b)=>Math.abs(a-b)<1e-7;
 const base=model({});ck(base.summary.saved===0,"manual");ck(base.summary.netCash===0,"manual cash");
 const simplified=model({remove:.25});ck(close(simplified.summary.saved,base.summary.baseline*.25),"simplification");
 const zero=model({volume:0,adopt:1,automation:1});ck(zero.summary.candidate===0&&zero.summary.tech===0,"zero volume");
 const p={adopt:.75,automation:.5,error:.05};
 const a=model(p),b=model({...p,shift:1}),c=model({...p,transfer:500});
 ck(close(a.summary.saved,b.summary.saved),"shift not saving");
 ck(b.rows.find(r=>r.role==="admin").candidate>a.rows.find(r=>r.role==="admin").candidate,"admin burden");
 ck(close(a.summary.netCash,c.summary.netCash),"transfer neutrality");
 ck(close(c.summary.providerCash-a.summary.providerCash,500),"provider receipt");
 ck(close(c.summary.payerCash-a.summary.payerCash,-500),"payer payment");
 ck(model({...p,error:.5}).summary.saved<a.summary.saved,"rework");
 ck(model({...p,cash:1}).summary.netCash>=a.summary.netCash,"cash realization");
 for(const bad of [{volume:-1},{remove:2},{fee:-1},{error:NaN},{transfer:Infinity}]){let caught=false;try{model(bad)}catch{caught=true}ck(caught,"invalid input");}
 for(const {p} of grid()){const r=model(p);ck(close(r.summary.providerCash+r.summary.payerCash,r.summary.netCash),"grid cash");ck(r.rows.length===6,"roles");}
 return checks;
}

export function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>r[k]===null?"":typeof r[k]==="number"?String(Math.round(r[k]*1e8)/1e8):String(r[k])).join(",")).join("\n")+"\n";}
