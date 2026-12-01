export const H=18;
export const demands=["steady","overload","uneven","surge"];
export const worlds=["favorable","mixed","adverse","drift"];
export const signals=["accurate","optimistic","pessimistic","sparse"];
export const authorities=["full","pilot-limited","revocation"];
export const funds=["stable","thin","shock"];
export const staffing=["balanced","asymmetric","thin"];
export const lags=[0,1,3];
export const ages=[3,6,9];
export const policies=["current","pilot-only","fast","cautious","responsive","delayed"];
export const capacities={"balanced":[8,8],"asymmetric":[6,10],"thin":[6,6]};
export const START=3;
export const SCALE=4;
export const STOP=2;
export const INITIAL=6;
export const countFields=["starts","scales","stops","authorityStops","monitorStops","financeStops","adverseScaleStarts","adversePilotPeriods","adverseScalePeriods","pilotPeriods","scalePeriods","reportCount","spend"];
export const summaryFields=["context","world","policy","arrived0","arrived1","done0","done1","open0","open1","area0","area1","peak0","peak1","cash","pending","starts","scales","stops","authorityStops","monitorStops","financeStops","adverseScaleStarts","adversePilotPeriods","adverseScalePeriods","pilotPeriods","scalePeriods","reportCount","spend","deltaDone0","deltaDone1","deltaArea0","deltaArea1"];
export const traceFields=["context","world","policy","tick","cashBefore","inflow","authority0","authority1","before0","before1","mode0","mode1","retired0","retired1","operating","reserve","cash","arrivals0","arrivals1","capacity0","capacity1","served0","served1","open0","open1","done0","done1","actions","received","generated"];
export const robustFields=["context","policy","minDeltaDone0","minDeltaDone1","minDeltaTotal","maxDeltaArea0","maxDeltaArea1","maxAdverseScalePeriods","maxSpend","maxRollbackCount","preserveBoth","strictTotalGain"];

export function* contexts(demand=null){for(const d of demands){if(demand!==null&&d!==demand)continue;for(const s of signals)for(const a of authorities)for(const f of funds)for(const c of staffing)for(const l of lags)for(const age of ages)yield {d,s,a,f,c,l,age,id:[d,s,a,f,c,l,age].join("/")};}}

export function config(c,w,p){return {...c,w,p,id:c.id+"/"+w+"/"+p};}

export function valid(q){return demands.includes(q.d)&&worlds.includes(q.w)&&signals.includes(q.s)&&authorities.includes(q.a)&&funds.includes(q.f)&&staffing.includes(q.c)&&lags.includes(q.l)&&ages.includes(q.age)&&policies.includes(q.p);}

export function demandAt(d,t){switch(d){case "steady":return [6,6];case "overload":return [9,9];case "uneven":return [10,4];case "surge":return t>=5&&t<11?[12,8]:[6,6];default:throw Error("bad demand");}}

export function inflowAt(f,t){return f==="thin"?3:f==="shock"&&t>=6&&t<12?0:6;}

export function authorityAt(a,t,h){return a==="pilot-limited"&&h===1?1:a==="revocation"&&h===0&&t>=9?0:2;}

export function latent(w,t,h){return w==="adverse"||(w==="mixed"&&h===1)||(w==="drift"&&t>=(h===0?8:12))?-1:1;}

export function measurement(s,truth,t,h){if(s==="sparse"&&(t+h)%2===1)return null;if((t+h)%3!==0&&((s==="optimistic"&&truth===-1)||(s==="pessimistic"&&truth===1)))return -truth;return truth;}

export function commitment(m){return m.reduce((a,v)=>a+v+(v>0?STOP:0),0);}

export function recent(reports,t,h,phase,age){return reports.filter(r=>r.h===h&&r.phase===phase&&r.deliver<=t&&r.source<t&&t-r.source<=age);}

export function gate(p,t,h,reports,age){if(p==="current"||p==="pilot-only")return false;const n=p==="fast"?1:2,rs=recent(reports,t,h,1,age).slice(-n);return rs.length===n&&rs.every(r=>r.sign===1);}

export function optionalStop(p,t,h,mode,reports,age){if(p==="current"||p==="fast"||mode===0)return false;const n=p==="responsive"?1:2,rs=recent(reports,t,h,mode,age).slice(-n);return rs.length===n&&rs.every(r=>r.sign===-1);}

export function decide(p,t,previous,retiredBefore,availableCash,permissions,reports,age){
 // No latent world, future cash, future permissions or future demand input.
 const modes=previous.slice(),retired=retiredBefore.slice(),actions=[];let cash=availableCash;
 const change=(h,to,reason,cost)=>{actions.push({h,from:modes[h],to,reason,cost});modes[h]=to;cash-=cost;if(to===0)retired[h]=true;};
 for(let h=0;h<2;h++)if(modes[h]>permissions[h])change(h,0,"authority",STOP);
 for(let h=0;h<2;h++)if(optionalStop(p,t,h,modes[h],reports,age))change(h,0,"monitor",STOP);
 for(let h=1;h>=0&&cash<commitment(modes);h--)if(modes[h]>0)change(h,0,"finance",STOP);
 if(cash<commitment(modes))throw Error("unfunded reserve");
 for(let h=0;h<2;h++){
 const from=modes[h];let to=from,cost=0,reason="";
 if(from===0&&!retired[h]&&permissions[h]>=1&&p!=="current"&&(p!=="delayed"||t>=4)){to=1;cost=START;reason="pilot";}
 else if(from===1&&permissions[h]>=2&&gate(p,t,h,reports,age)){to=2;cost=SCALE;reason="scale";}
 if(to===from)continue;
 const next=modes.slice();next[h]=to;if(cash-cost>=commitment(next))change(h,to,reason,cost);
 }
 const operating=modes.reduce((a,v)=>a+v,0),reserve=modes.filter(v=>v>0).length*STOP;cash-=operating;
 if(cash<reserve)throw Error("rollback reserve lost");return {modes,retired,actions,operating,reserve,cash};
}

export function emptyCounts(){return Object.fromEntries(countFields.map(k=>[k,0]));}

export function run(q){
 if(!valid(q))throw Error("bad configuration");
 let cash=INITIAL,modes=[0,0],retired=[false,false],open=[0,0],done=[0,0],arrived=[0,0],area=[0,0],peak=[0,0],reports=[],visible=[],rows=[];const counts=emptyCounts();
 for(let t=0;t<H;t++){
 const cashBefore=cash,inflow=inflowAt(q.f,t),permissions=[authorityAt(q.a,t,0),authorityAt(q.a,t,1)],delivered=reports.filter(r=>r.deliver===t);visible.push(...delivered);
 const pre=modes.slice(),beforeRetired=retired.slice(),d=decide(q.p,t,modes,retired,cash+inflow,permissions,visible,q.age);modes=d.modes;retired=d.retired;cash=d.cash;
 for(const a of d.actions){counts.spend+=a.cost;if(a.to===1)counts.starts++;else if(a.to===2){counts.scales++;counts.adverseScaleStarts+=+(latent(q.w,t,a.h)<0);}else{counts.stops++;counts[a.reason+"Stops"]++;}}
 counts.spend+=d.operating;
 const arrivals=demandAt(q.d,t),cap=[],served=[],generated=[];
 for(let h=0;h<2;h++){
 const truth=latent(q.w,t,h),mode=modes[h],delta=mode===0?0:mode===1?2*truth-1:4*truth-1;
 cap[h]=Math.max(0,capacities[q.c][h]+delta);arrived[h]+=arrivals[h];open[h]+=arrivals[h];served[h]=Math.min(cap[h],open[h]);open[h]-=served[h];done[h]+=served[h];area[h]+=open[h];peak[h]=Math.max(peak[h],open[h]);
 if(mode===1){counts.pilotPeriods++;counts.adversePilotPeriods+=+(truth<0);}if(mode===2){counts.scalePeriods++;counts.adverseScalePeriods+=+(truth<0);}
 if(mode>0){const sign=measurement(q.s,truth,t,h);if(sign!==null){const r={h,phase:mode,source:t,deliver:t+1+q.l,sign};reports.push(r);generated.push(r);counts.reportCount++;}}
 }
 rows.push({t,cashBefore,inflow,permissions,pre,beforeRetired,modes:modes.slice(),retired:retired.slice(),actions:d.actions,operating:d.operating,reserve:d.reserve,cash,arrivals,cap,served,open:open.slice(),done:done.slice(),delivered,generated});
 }
 return {rows,arrived,done,open,area,peak,cash,counts,pending:reports.filter(r=>r.deliver>=H).length};
}

export function verify(q,x){
 let n=0;const ck=(b,m)=>{n++;if(!b)throw Error(q.id+": "+m);};let cash=INITIAL,m=[0,0],retired=[false,false],open=[0,0],done=[0,0],arrived=[0,0],area=[0,0],peak=[0,0];const history=[],seen=new Set(),counts=emptyCounts();
 const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]),eqReport=(a,b)=>a.h===b.h&&a.phase===b.phase&&a.source===b.source&&a.deliver===b.deliver&&a.sign===b.sign;
 ck(x.rows.length===H,"horizon");
 for(let t=0;t<H;t++){
 const r=x.rows[t],permission=[0,1].map(h=>q.a==="pilot-limited"&&h===1?1:q.a==="revocation"&&h===0&&t>=9?0:2),add=q.f==="thin"?3:q.f==="shock"&&t>=6&&t<12?0:6;
 ck(r.t===t&&r.cashBefore===cash&&r.inflow===add,"cash and time");ck(same(r.pre,m)&&same(r.beforeRetired,retired)&&same(r.permissions,permission),"prior state and authority");cash+=add;
 const expectedDelivery=history.filter(e=>e.deliver===t);ck(r.delivered.length===expectedDelivery.length&&r.delivered.every((a,i)=>eqReport(a,expectedDelivery[i])),"delayed visibility");
 const fresh=(h,phase)=>history.filter(e=>e.deliver<=t&&e.source<t&&e.h===h&&e.phase===phase&&t-e.source<=q.age).sort((a,b)=>a.source-b.source);
 for(const a of r.actions){
 ck(a.h===0||a.h===1,"service");ck(m[a.h]===a.from&&a.to!==a.from,"state transition");
 if(a.to===1){ck(a.from===0&&!retired[a.h]&&permission[a.h]>=1&&a.reason==="pilot"&&a.cost===START&&q.p!=="current"&&(q.p!=="delayed"||t>=4),"pilot eligibility");counts.starts++;}
 else if(a.to===2){const rs=fresh(a.h,1),need=q.p==="fast"?1:2;ck(a.from===1&&permission[a.h]===2&&q.p!=="pilot-only"&&q.p!=="current"&&a.cost===SCALE&&a.reason==="scale","scale eligibility");ck(rs.length>=need&&rs.slice(-need).every(z=>z.sign===1),"local evidence available before scale");counts.scales++;counts.adverseScaleStarts+=+(q.w==="adverse"||(q.w==="mixed"&&a.h===1)||(q.w==="drift"&&t>=(a.h===0?8:12)));}
 else{ck(a.to===0&&a.from>0&&a.cost===STOP,"rollback transition");retired[a.h]=true;counts.stops++;
 if(a.reason==="authority")ck(a.from>permission[a.h],"authorization withdrawal");
 else if(a.reason==="monitor"){const rs=fresh(a.h,a.from),need=q.p==="responsive"?1:2;ck(q.p!=="fast"&&q.p!=="current"&&rs.length>=need&&rs.slice(-need).every(z=>z.sign===-1),"monitor signal");}
 else if(a.reason==="finance")ck(cash<m.reduce((a,v)=>a+(v===0?0:v===1?3:4),0),"finance stop only when commitments exceed cash");else throw Error("unknown rollback reason");counts[a.reason+"Stops"]++;}
 cash-=a.cost;counts.spend+=a.cost;m[a.h]=a.to;ck(cash>=2*m.filter(v=>v>0).length,"reserve after transition");if(a.to>0)ck(cash>=m.reduce((a,v)=>a+(v===0?0:v===1?3:4),0),"new commitment funded");
 }
 const op=m.reduce((a,v)=>a+v,0),reserve=2*m.filter(v=>v>0).length;cash-=op;counts.spend+=op;
 ck(r.operating===op&&r.reserve===reserve&&r.cash===cash&&cash>=reserve,"operating and reserve accounting");ck(same(r.modes,m)&&same(r.retired,retired)&&m.every((v,h)=>v<=permission[h]),"end state authorized");
 if(q.p==="current")ck(m.every(v=>v===0)&&r.actions.length===0,"current comparator");if(q.p==="pilot-only")ck(m.every(v=>v<=1),"pilot only");
 const expectedArrivals=q.d==="steady"?[6,6]:q.d==="overload"?[9,9]:q.d==="uneven"?[10,4]:t>=5&&t<11?[12,8]:[6,6];ck(same(r.arrivals,expectedArrivals),"arrivals");const expectedGenerated=[];
 for(let h=0;h<2;h++){
 const negative=q.w==="adverse"||(q.w==="mixed"&&h===1)||(q.w==="drift"&&t>=(h===0?8:12)),truth=negative?-1:1,delta=m[h]===0?0:m[h]===1?(negative?-3:1):(negative?-5:3),cap=Math.max(0,capacities[q.c][h]+delta);
 arrived[h]+=expectedArrivals[h];const available=open[h]+expectedArrivals[h],served=Math.min(available,cap);done[h]+=served;open[h]=available-served;area[h]+=open[h];peak[h]=Math.max(peak[h],open[h]);ck(r.cap[h]===cap&&r.served[h]===served,"work capacity");ck(r.open[h]===open[h]&&r.done[h]===done[h]&&arrived[h]===open[h]+done[h],"work conservation");
 if(m[h]===1){counts.pilotPeriods++;counts.adversePilotPeriods+=+negative;}if(m[h]===2){counts.scalePeriods++;counts.adverseScalePeriods+=+negative;}if(m[h]===0||q.s==="sparse"&&(t+h)%2===1)continue;
 const sign=q.s==="optimistic"&&negative&&(t+h)%3!==0?1:q.s==="pessimistic"&&!negative&&(t+h)%3!==0?-1:truth;expectedGenerated.push({h,phase:m[h],source:t,deliver:t+q.l+1,sign});
 }
 ck(r.generated.length===expectedGenerated.length&&r.generated.every((a,i)=>eqReport(a,expectedGenerated[i])),"independent signal reconstruction");
 for(const e of r.generated){const key=e.h+"/"+e.source;ck(!seen.has(key)&&e.deliver>e.source,"unique past-only report");seen.add(key);history.push(e);counts.reportCount++;}
 }
 ck(same(x.arrived,arrived)&&same(x.done,done)&&same(x.open,open)&&same(x.area,area)&&same(x.peak,peak)&&x.cash===cash,"final totals");ck(countFields.every(k=>x.counts[k]===counts[k]),"event totals");ck(x.pending===history.filter(e=>e.deliver>=H).length,"pending reports");return n;
}

export function metrics(c,w,p,x,b){return [c.id,w,p,...x.arrived,...x.done,...x.open,...x.area,...x.peak,x.cash,x.pending,...countFields.map(k=>x.counts[k]),x.done[0]-b.done[0],x.done[1]-b.done[1],x.area[0]-b.area[0],x.area[1]-b.area[1]];}

export function traceRow(c,w,p,r){const encode=e=>[e.h,e.phase,e.source,e.deliver,e.sign].join(":");return [c.id,w,p,r.t,r.cashBefore,r.inflow,...r.permissions,...r.pre,...r.modes,...r.retired.map(Number),r.operating,r.reserve,r.cash,...r.arrivals,...r.cap,...r.served,...r.open,...r.done,r.actions.map(a=>[a.h,a.from,a.to,a.reason,a.cost].join(":")).join("|"),r.delivered.map(encode).join("|"),r.generated.map(encode).join("|")];}

export function robustRow(c,p,rr){const d0=Math.min(...rr.map(r=>r.d0)),d1=Math.min(...rr.map(r=>r.d1)),total=Math.min(...rr.map(r=>r.d0+r.d1));return [c.id,p,d0,d1,total,Math.max(...rr.map(r=>r.a0)),Math.max(...rr.map(r=>r.a1)),Math.max(...rr.map(r=>r.adverse)),Math.max(...rr.map(r=>r.spend)),Math.max(...rr.map(r=>r.stops)),+(d0>=0&&d1>=0),+(total>0)];}

export function csv(header,rows){return [header.join(","),...rows.map(r=>r.join(","))].join("\n")+"\n";}

export function aggregateAdd(m,w,p,s,x,b){
 const key=[w,p,s].join("/"),v=m.get(key)||{world:w,policy:p,signal:s,runs:0,periods:0,preserve:0,bothStrict:0,adverseScaleRuns:0,adverseScalePeriods:0,starts:0,scales:0,stops:0,spend:0,done0:0,done1:0,delta0:0,delta1:0,areaDelta0:0,areaDelta1:0};
 v.runs++;v.periods+=H;const d0=x.done[0]-b.done[0],d1=x.done[1]-b.done[1];v.preserve+=+(d0>=0&&d1>=0);v.bothStrict+=+(d0>0&&d1>0);v.adverseScaleRuns+=+(x.counts.adverseScalePeriods>0);v.adverseScalePeriods+=x.counts.adverseScalePeriods;for(const k of ["starts","scales","stops","spend"])v[k]+=x.counts[k];v.done0+=x.done[0];v.done1+=x.done[1];v.delta0+=d0;v.delta1+=d1;v.areaDelta0+=x.area[0]-b.area[0];v.areaDelta1+=x.area[1]-b.area[1];m.set(key,v);
}

export function partition(d,{onSummary=null,onTrace=null}={}){
 const robust=[],selected=[],aggregate=new Map();let checks=0,runs=0,periods=0,nctx=0;
 for(const c of contexts(d)){nctx++;const rr=new Map(policies.slice(1).map(p=>[p,[]]));const keep=c.s==="optimistic"&&c.a==="revocation"&&c.f==="shock"&&c.c==="balanced"&&c.l===1&&c.age===6;
 for(const w of worlds){const q0=config(c,w,"current"),b=run(q0);checks+=verify(q0,b);
 for(const p of policies){const q=config(c,w,p),x=p==="current"?b:run(q);if(p!=="current")checks+=verify(q,x);runs++;periods+=x.rows.length;aggregateAdd(aggregate,w,p,c.s,x,b);
 if(p!=="current")rr.get(p).push({d0:x.done[0]-b.done[0],d1:x.done[1]-b.done[1],a0:x.area[0]-b.area[0],a1:x.area[1]-b.area[1],adverse:x.counts.adverseScalePeriods,spend:x.counts.spend,stops:x.counts.stops});
 if(onSummary)onSummary(metrics(c,w,p,x,b));if(keep||onTrace)for(const r of x.rows){const line=traceRow(c,w,p,r);if(keep)selected.push(line);if(onTrace)onTrace(line);}
 }}
 for(const p of policies.slice(1))robust.push(robustRow(c,p,rr.get(p)));
 }
 if(nctx!==972||runs!==23328||periods!==419904||robust.length!==4860||selected.length!==432)throw Error("partition cardinality "+[nctx,runs,periods,robust.length,selected.length].join("/"));
 const ag=[...aggregate.values()],fields=Object.keys(ag[0]);return {runs,periods,checks,robust,aggregate:ag,robustCsv:csv(robustFields,robust),selectedCsv:csv(traceFields,selected),aggregateCsv:csv(fields,ag.map(v=>fields.map(k=>v[k])))};
}

export function selfTest(){
 let n=0;const ck=(b,m)=>{n++;if(!b)throw Error(m);};const c={d:"steady",s:"accurate",a:"full",f:"stable",c:"balanced",l:3,age:6,id:"fixture"};
 const f=run(config(c,"favorable","fast")),bad=run(config(c,"adverse","fast"));for(let t=0;t<=3;t++){ck(JSON.stringify(f.rows[t].actions)===JSON.stringify(bad.rows[t].actions),"unseen future cannot change decisions");ck(f.rows[t].cash===bad.rows[t].cash,"unseen future cannot change funds");}
 ck(f.rows.some(r=>r.actions.some(a=>a.to===2)),"favorable local pilot permits scale");ck(!bad.rows.some(r=>r.actions.some(a=>a.to===2)),"accurate adverse evidence blocks scale");
 const revoked=run(config({...c,a:"revocation",l:0},"favorable","fast"));ck(revoked.rows.slice(9).every(r=>r.modes[0]===0),"revocation retires first service");
 const limited=run(config({...c,a:"pilot-limited",l:0},"favorable","fast"));ck(limited.rows.every(r=>r.modes[1]<=1),"external limit cannot be bypassed");
 const shock=run(config({...c,f:"shock",l:0},"favorable","fast"));ck(shock.rows.every(r=>r.cash>=r.reserve),"funded rollback reserve");ck(shock.counts.financeStops>0,"funding shock triggers rollback");
 const optimistic=run(config({...c,s:"optimistic",l:0},"adverse","fast"));ck(optimistic.counts.adverseScaleStarts>0,"misleading evidence can permit adverse expansion");
 const sparse=run(config({...c,s:"sparse",l:3},"favorable","cautious"));ck(sparse.rows.every(r=>r.generated.every(e=>(e.source+e.h)%2===0)),"sparse measurement");
 const response=run(config({...c,l:0},"drift","responsive"));ck(response.counts.monitorStops>0,"responds to observed drift");
 const synthetic=[{h:0,phase:1,source:0,deliver:1,sign:1},{h:1,phase:1,source:1,deliver:2,sign:1}];
 ck(!gate("cautious",2,0,synthetic,6),"foreign pilot is not local evidence");ck(!gate("fast",8,0,synthetic,6),"old report expires");ck(gate("fast",8,0,synthetic,9),"longer window changes eligibility");ck(!gate("fast",0,0,synthetic,6),"undelivered report cannot gate");ck(!gate("fast",2,0,[{h:0,phase:2,source:0,deliver:1,sign:1}],6),"scaled report does not replace pilot");
 ck(run(config({...c,age:3,l:3},"favorable","fast")).counts.scales===0,"all reports arrive after freshness window");
 n+=verify(config(c,"favorable","fast"),f);let rejected=false;try{run({...config(c,"favorable","fast"),l:-1});}catch{rejected=true;}ck(rejected,"bad lag rejected");return n;
}
