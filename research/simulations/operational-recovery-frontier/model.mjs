export const H=64;
export const T=12;
export const START=4;
export const STOP=2;
export const OPERATE=1;
export const demands=["steady","surge","uneven","overload"];
export const durations=[6,18,36];
export const delays=[0,3,9];
export const dependencies=["independent","local-shared","regional-shared"];
export const manualCaps=[2,4,6];
export const handoffs=[4,12,24];
export const staffs=[4,6,9];
export const opening=[0,8,20];
export const funding=[0,8,24];
export const policies=["no-fallback","ordinary-first","handoff-first","alternating"];
export const siteFields=["arr","assigned","oc","hc","o","h","a","areaO","areaH","peakO","peakH","cash","starts","stops","spend","manualPeriods","manualWork","primaryWork","restore","ordinaryAtRestore"];
export const summaryFields=["config","site0_arr","site0_assigned","site0_oc","site0_hc","site0_o","site0_h","site0_a","site0_areaO","site0_areaH","site0_peakO","site0_peakH","site0_cash","site0_starts","site0_stops","site0_spend","site0_manualPeriods","site0_manualWork","site0_primaryWork","site0_restore","site0_ordinaryAtRestore","site1_arr","site1_assigned","site1_oc","site1_hc","site1_o","site1_h","site1_a","site1_areaO","site1_areaH","site1_peakO","site1_peakH","site1_cash","site1_starts","site1_stops","site1_spend","site1_manualPeriods","site1_manualWork","site1_primaryWork","site1_restore","site1_ordinaryAtRestore"];
export const traceFields=["config","tick","site","newOrdinary","newHandoff","primaryReady","manualDependencyReady","manualActive","sharedStaff","availableWork","start","stop","stopReason","operating","cash","reserve","ordinaryCompleted","reconciled","handoffCompleted","workSpent","openOrdinary","openReconcile","openHandoffAction","cumulativeOrdinary","cumulativeHandoff","areaOrdinary","areaHandoff","restoreTick"];
export const comparisonFields=["context","policy","deltaOrdinary0","deltaOrdinary1","deltaHandoff0","deltaHandoff1","deltaOrdinaryArea0","deltaOrdinaryArea1","deltaHandoffArea0","deltaHandoffArea1","baselineRestore0","baselineRestore1","restore0","restore1","spend0","spend1","manualPeriods0","manualPeriods1","preserveAllCompletion","strictAnyCompletion","restoreBothAffected","baselineRestoreBothAffected"];

export function* contexts(demand=null){for(const d of demands){if(demand!==null&&d!==demand)continue;for(const u of durations)for(const l of delays)for(const dep of dependencies)for(const m of manualCaps)for(const h of handoffs)for(const s of staffs)for(const b of opening)for(const f of funding)yield {d,u,l,dep,m,h,s,b,f,id:[d,u,l,dep,m,h,s,b,f].join("/")};}}

export function config(c,p){return {...c,p,id:c.id+"/"+p};}

export function valid(q){return demands.includes(q.d)&&durations.includes(q.u)&&delays.includes(q.l)&&dependencies.includes(q.dep)&&manualCaps.includes(q.m)&&handoffs.includes(q.h)&&staffs.includes(q.s)&&opening.includes(q.b)&&funding.includes(q.f)&&policies.includes(q.p);}

export function arrivals(d,t,i){if(d==="steady")return 4;if(d==="overload")return 8;if(d==="uneven")return i===0?8:3;return t>=T&&t<T+18?8:4;}

export function affected(q,i){return i===0||q.dep==="regional-shared";}

export function ready(q,t,i){return !affected(q,i)||t<T||t>=T+q.u;}

export function fallbackReady(q,t,i){return affected(q,i)&&t>=T+q.l&&t<T+q.u&&(q.dep==="independent"||t>=T+Math.ceil(q.u/2));}

export function allocation(p,t,o,h,a,cap){
 const order=p==="handoff-first"||(p==="alternating"&&t%2===1)?[1,2,0]:[0,2,1];
 const stocks=[o,h,a],costs=[1,2,1],flow=[0,0,0];let rem=cap;
 for(const k of order){const n=Math.min(stocks[k],Math.floor(rem/costs[k]));flow[k]=n;rem-=n*costs[k];}
 return flow;
}

export function initial(q,i){return {o:q.b,h:0,a:0,oc:0,hc:0,arr:q.b,assigned:0,cash:q.f,active:false,retired:false,starts:0,stops:0,spend:0,manualPeriods:0,manualWork:0,primaryWork:0,areaO:0,areaH:0,peakO:q.b,peakH:0,restore:-1,ordinaryAtRestore:-1};}

export function run(q,onRow=null){
 if(!valid(q))throw Error("bad configuration");const states=[initial(q,0),initial(q,1)];let checks=0;
 const ck=(ok,msg)=>{checks++;if(!ok)throw Error(q.id+": "+msg);};
 for(let t=0;t<H;t++)for(let i=0;i<2;i++){
 const x=states[i],oldO=x.o,oldH=x.h,oldA=x.a,oldCash=x.cash,wasActive=x.active,wasRetired=x.retired;
 const newO=arrivals(q.d,t,i),newH=t===T&&affected(q,i)?q.h:0,primary=ready(q,t,i),canManual=fallbackReady(q,t,i),staff=q.s+i;
 x.o+=newO;x.h+=newH;x.arr+=newO;x.assigned+=newH;
 let start=0,stop=0,op=0,reason=0;
 if(x.active&&(primary||!canManual||x.cash<OPERATE+STOP)){x.cash-=STOP;x.active=false;x.retired=true;stop=1;reason=primary?1:!canManual?2:3;}
 if(!primary&&q.p!=="no-fallback"&&canManual&&!x.active&&!x.retired&&x.cash>=START+OPERATE+STOP){x.cash-=START;x.active=true;start=1;}
 if(x.active){x.cash-=OPERATE;op=1;}
 const manual=!primary&&x.active&&canManual,cap=primary?staff:manual?Math.min(staff,q.m):0;
 const [oc,review,hc]=allocation(q.p,t,x.o,x.h,x.a,cap),spent=oc+2*review+hc;
 x.o-=oc;x.h-=review;x.a+=review-hc;x.oc+=oc;x.hc+=hc;
 x.starts+=start;x.stops+=stop;x.spend+=start*START+stop*STOP+op;
 if(manual){x.manualPeriods++;x.manualWork+=spent;}if(primary)x.primaryWork+=spent;
 x.areaO+=x.o;x.areaH+=x.h+x.a;x.peakO=Math.max(x.peakO,x.o);x.peakH=Math.max(x.peakH,x.h+x.a);
 if(affected(q,i)&&t>=T&&primary&&x.h+x.a===0&&x.restore===-1){x.restore=t;x.ordinaryAtRestore=x.o;}
 // Reconstruct independent reference using inputs and pre-tick stocks.
 const refAffected=i===0||q.dep==="regional-shared",refPrimary=!refAffected||t<12||t>=12+q.u;
 const refManual=refAffected&&t>=12+q.l&&t<12+q.u&&(q.dep==="independent"||2*(t-12)>=q.u);
 ck(primary===refPrimary&&canManual===refManual,"independent availability");
 const shouldStop=wasActive&&(refPrimary||!refManual||oldCash<3),afterStop=oldCash-(shouldStop?2:0);
 const shouldStart=!refPrimary&&q.p!=="no-fallback"&&refManual&&!wasActive&&!wasRetired&&afterStop>=7;
 const refActive=(wasActive&&!shouldStop)||shouldStart;
 ck(start===+shouldStart&&stop===+shouldStop&&x.active===refActive&&x.retired===(wasRetired||shouldStop),"transition oracle");
 ck(x.cash===oldCash-4*start-2*stop-op&&op===+refActive&&x.cash>=2*+refActive,"cash and reserve");
 ck(x.spend+x.cash===q.f&&x.starts-x.stops===+x.active&&x.starts<=1,"funding and lifecycle");
 const refCap=refPrimary?q.s+i:refActive&&refManual?Math.min(q.s+i,q.m):0;
 ck(cap===refCap&&spent<=refCap&&(!manual||!primary&&canManual),"route and shared staff");
 // Independently recompute greedy allocation by repeatedly consuming a unit of a stage.
 const refStock=[oldO+newO,oldH+newH,oldA],refFlow=[0,0,0],refCost=[1,2,1];
 const refOrder=q.p==="handoff-first"||q.p==="alternating"&&t%2===1?[1,2,0]:[0,2,1];let budget=refCap;
 for(const k of refOrder)while(refStock[k]>0&&budget>=refCost[k]){refStock[k]--;refFlow[k]++;budget-=refCost[k];}
 ck(oc===refFlow[0]&&review===refFlow[1]&&hc===refFlow[2],"allocation oracle");
 ck(x.o===refStock[0]&&x.h===refStock[1]&&x.a===refStock[2]+review&&hc<=oldA,"stock and next-tick handoff");
 ck(x.arr===x.o+x.oc&&x.assigned===x.h+x.a+x.hc&&x.o>=0&&x.h>=0&&x.a>=0,"conservation");
 ck(x.restore===-1||x.restore>=T+q.u,"restoration cannot precede primary readiness");
 if(onRow)onRow([q.id,t,i,newO,newH,+primary,+canManual,+manual,staff,cap,start,stop,reason,op,x.cash,x.active?STOP:0,oc,review,hc,spent,x.o,x.h,x.a,x.oc,x.hc,x.areaO,x.areaH,x.restore]);
 }
 for(const x of states){ck(!x.active&&x.cash>=0,"all fallback retired by horizon");ck(x.assigned===x.h+x.a+x.hc,"terminal affected denominator");}
 return {states,checks};
}

export function summary(q,x){return [q.id,...x.states.flatMap(s=>siteFields.map(k=>s[k]))];}

export function compare(c,p,x,b){
 const dif=k=>x.states.map((s,i)=>s[k]-b.states[i][k]),o=dif("oc"),h=dif("hc"),oa=dif("areaO"),ha=dif("areaH");
 return [c.id,p,...o,...h,...oa,...ha,...b.states.map(s=>s.restore),...x.states.map(s=>s.restore),...x.states.map(s=>s.spend),...x.states.map(s=>s.manualPeriods),+([...o,...h].every(v=>v>=0)),+([...o,...h].some(v=>v>0)),+x.states.every((s,i)=>!affected(c,i)||s.restore!==-1),+b.states.every((s,i)=>!affected(c,i)||s.restore!==-1)];
}

export function csv(header,rows){return [header.join(","),...rows.map(r=>r.join(","))].join("\n")+"\n";}

export function aggregateAdd(m,c,p,r){
 const key=[c.dep,c.u,c.f,p].join("/"),v=m.get(key)||{dependency:c.dep,duration:c.u,funding:c.f,policy:p,contexts:0,preserve:0,strictPreserve:0,ordinaryLoss:0,handoffGain:0,ordinaryAreaIncrease:0,restoreBoth:0,baselineRestoreBoth:0,spend:0,manualPeriods:0};
 v.contexts++;v.preserve+=r[18];v.strictPreserve+=r[18]*r[19];v.ordinaryLoss+=+(r[2]<0||r[3]<0);v.handoffGain+=+(r[4]+r[5]>0);v.ordinaryAreaIncrease+=+(r[6]>0||r[7]>0);v.restoreBoth+=r[20];v.baselineRestoreBoth+=r[21];v.spend+=r[14]+r[15];v.manualPeriods+=r[16]+r[17];m.set(key,v);
}

export function partition(d,{onSummary=null,onTrace=null}={}){
 let checks=0,nctx=0,runs=0,periods=0;const comparisons=[],selected=[],ag=new Map();
 for(const c of contexts(d)){
 nctx++;const keep=c.u===36&&c.l===3&&c.dep==="regional-shared"&&c.m===4&&c.h===12&&c.s===6&&c.b===8;
 const q0=config(c,"no-fallback"),b=run(q0,keep||onTrace?(r)=>{if(keep)selected.push(r);if(onTrace)onTrace(r);}:null);checks+=b.checks;runs++;periods+=H;if(onSummary)onSummary(summary(q0,b));
 for(const p of policies.slice(1)){const q=config(c,p),x=run(q,keep||onTrace?(r)=>{if(keep)selected.push(r);if(onTrace)onTrace(r);}:null);checks+=x.checks;runs++;periods+=H;
 const r=compare(c,p,x,b);comparisons.push(r);aggregateAdd(ag,c,p,r);if(onSummary)onSummary(summary(q,x));
 if(c.f===0&&p==="ordinary-first"){checks++;if(JSON.stringify(x.states)!==JSON.stringify(b.states))throw Error("zero funding matched invariance");}
 }
 }
 if(nctx!==6561||runs!==26244||periods!==1679616||comparisons.length!==19683||selected.length!==1536)throw Error("partition size "+[nctx,runs,periods,comparisons.length,selected.length].join("/"));
 const aggregate=[...ag.values()],fields=Object.keys(aggregate[0]);return {checks,runs,periods,comparisons,aggregate,comparisonCsv:csv(comparisonFields,comparisons),selectedCsv:csv(traceFields,selected),aggregateCsv:csv(fields,aggregate.map(v=>fields.map(k=>v[k])))};
}

export function selfTest(){
 let n=0;const ck=(b,m)=>{n++;if(!b)throw Error(m);};
 const c={d:"steady",u:18,l:0,dep:"independent",m:6,h:12,s:6,b:0,f:24,id:"named"};
 const b=run(config(c,"no-fallback")),x=run(config(c,"handoff-first")),z=run(config({...c,f:0},"ordinary-first")),b0=run(config({...c,f:0},"no-fallback"));
 ck(b.states.every(s=>s.manualPeriods===0&&s.spend===0),"no-fallback baseline");ck(x.states[0].manualPeriods>0&&x.states[1].manualPeriods===0,"local independent route");ck(JSON.stringify(z.states)===JSON.stringify(b0.states),"zero funds cannot open route");
 const shared=run(config({...c,dep:"regional-shared",l:0},"handoff-first"));
 ck(shared.states.every(s=>s.assigned===12&&s.manualPeriods<=9),"regional dependency restricts fallback");
 const delayed=run(config({...c,u:6,l:9},"handoff-first"));ck(delayed.states.every(s=>s.starts===0),"activation after restoration impossible");
 const thin=run(config({...c,f:8},"ordinary-first"));ck(thin.states[0].manualPeriods===2&&thin.states[0].spend===8&&thin.states[0].cash===0,"funded two-period fallback and retirement");
 ck(x.states[0].restore>=T+c.u&&x.states[0].restore!==-1,"restored primary plus cleared handoff");
 const a=allocation("handoff-first",T,0,1,0,3);ck(a[1]===1&&a[2]===0,"reconciliation does not create same-period action");
 let rejected=false;try{run(config({...c,f:-1},"ordinary-first"));}catch{rejected=true;}ck(rejected,"bad funding rejected");
 for(const y of [b,x,z,b0,shared,delayed,thin])n+=y.checks;
 return n;
}
