export const H=100;
export const demands=["steady","sustained","burst","uneven"];
export const loads=["low","medium","high"];
export const outages=["none","short","prolonged"];
export const scopes=["local","reciprocal"];
export const policies=["oldest","ordinary-first","alternating"];
export const effects=["favorable","mixed","adverse"];
export const portfolios={"current":{"staff":false,"reform":false,"assist":false},"staff":{"staff":true,"reform":false,"assist":false},"reform":{"staff":false,"reform":true,"assist":false},"assist":{"staff":false,"reform":false,"assist":true},"combined":{"staff":false,"reform":true,"assist":true},"combined-staff":{"staff":true,"reform":true,"assist":true}};
export const effectParameters={"favorable":{"ordinary":2,"review":1,"verify":1,"reworkEvery":0,"overhead":1},"mixed":{"ordinary":2,"review":1,"verify":2,"reworkEvery":4,"overhead":1},"adverse":{"ordinary":3,"review":2,"verify":2,"reworkEvery":2,"overhead":2}};
export const portfolioNames=["current","staff","reform","assist","combined","combined-staff"];
export const stages=["O","R","V","W","A"];
export const groupFields=["arrived","eligible","timely","late","overdueOpen","completed","open","censored","conditionalWait"];
export const resourceFields=["spent","overhead","extraCapacity","alternateEvents","verificationEvents","reworkEvents","peakOpen"];
export const traceFields=["tick","arrivedO","arrivedC","doneO","doneC","openO","openR","openV","openW","openA","overdueO","overdueC","eventsO","eventsR","eventsV","eventsW","eventsA","used0","used1","gross0","gross1","overhead0","overhead1","extra0","extra1","alternateEvents"];
export const summaryFields=["O0_arrived","O0_eligible","O0_timely","O0_late","O0_overdueOpen","O0_completed","O0_open","O0_censored","O0_conditionalWait","O1_arrived","O1_eligible","O1_timely","O1_late","O1_overdueOpen","O1_completed","O1_open","O1_censored","O1_conditionalWait","C0_arrived","C0_eligible","C0_timely","C0_late","C0_overdueOpen","C0_completed","C0_open","C0_censored","C0_conditionalWait","C1_arrived","C1_eligible","C1_timely","C1_late","C1_overdueOpen","C1_completed","C1_open","C1_censored","C1_conditionalWait","spent","overhead","extraCapacity","alternateEvents","verificationEvents","reworkEvents","peakOpen"];
export const robustFields=["context","portfolio","minDeltaO0","minDeltaO1","minDeltaC0","minDeltaC1","minDeltaOrdinary","minDeltaCorrection","maxExtraCapacity","maxOverhead","weakGroupPreservation","strictCorrectionGain"];

export function* configs(){for(const d of demands)for(const l of loads)for(const o of outages)for(const s of scopes)for(const p of policies)for(const f of effects)for(const i of portfolioNames)yield {d,l,o,s,p,f,i,id:[d,l,o,s,p,f,i].join("/")};}

export function ordinary(d,t){switch(d){case "steady":return [2,2];case "sustained":return [4,4];case "burst":return t>=25&&t<50?[6,4]:[2,2];case "uneven":return [5,1+(t%2)];default:throw Error("unknown demand");}}

export function corrections(l,t){switch(l){case "low":return [+(t%2===0),+(t%2===1)];case "medium":return [1,1];case "high":return [2+ +(t%5===0),2+ +(t%5===0)];default:throw Error("unknown correction load");}}

export function available(q,t,s){
 const outage=s===0&&((q.o==="short"&&t>=20&&t<30)||(q.o==="prolonged"&&t>=20&&t<60));
 if(outage)return {gross:0,overhead:0,net:0,extra:0};
 const p=portfolios[q.i],e=effectParameters[q.f];
 const extra=p.staff&&t>=15?4:0,gross=10+extra;
 const overhead=t<12?((+p.reform)+(+p.assist))*e.overhead:0;
 return {gross,overhead,net:gross-overhead,extra};
}

export function fixture(q){
 const p=portfolios[q.i],e=effectParameters[q.f],jobs=[];
 for(let t=0;t<H;t++){
 const os=ordinary(q.d,t),cs=corrections(q.l,t);
 for(let h=0;h<2;h++)for(const [kind,n] of [["O",os[h]],["C",cs[h]]])for(let k=0;k<n;k++){
 const eligible=(t+h+k)%2===0;
 let plan;
 if(kind==="O")plan=[["O",p.reform&&eligible?e.ordinary:3]];
 else if(p.assist&&eligible){
 plan=[["R",e.review],["V",e.verify]];
 if(e.reworkEvery>0&&(t+2*h+k)%e.reworkEvery===0)plan.push(["W",2]);
 plan.push(["A",2]);
 }else plan=[["R",3],["A",2]];
 jobs.push({id:jobs.length,kind,home:h,t,k,eligible,due:t+(kind==="O"?3+3*(k%2):4+4*(k%2)),plan,next:0,done:null});
 }
 }
 return jobs;
}

export function priority(q,t,a,b){
 if(a.kind!==b.kind&&q.p!=="oldest"){
 const first=q.p==="ordinary-first"||t%2===0?"O":"C";
 return a.kind===first?-1:1;
 }
 return a.t-b.t||a.id-b.id;
}

export function run(q){
 if(!demands.includes(q.d)||!loads.includes(q.l)||!outages.includes(q.o)||!scopes.includes(q.s)||!policies.includes(q.p)||!effects.includes(q.f)||!Object.hasOwn(portfolios,q.i))throw Error("invalid configuration");
 const jobs=fixture(q),events=[],trace=[];
 let pointer=0,active=[],arr=[0,0],done=[0,0],alt=0,spentTotal=0,overheadTotal=0,extraTotal=0,peak=0,verification=0,rework=0;
 for(let t=0;t<H;t++){
 while(pointer<jobs.length&&jobs[pointer].t===t){const j=jobs[pointer++];active.push(j);arr[j.kind==="O"?0:1]++;}
 const cap=[available(q,t,0),available(q,t,1)],remaining=cap.map(x=>x.net),used=[0,0],counts=Array(5).fill(0);
 for(const j of active.slice().sort((a,b)=>priority(q,t,a,b))){
 const [stage,cost]=j.plan[j.next];
 const service=[j.home,1-j.home].find(s=>remaining[s]>=cost&&(s===j.home||(j.kind==="C"&&q.s==="reciprocal")));
 if(service===undefined)continue;
 remaining[service]-=cost;used[service]+=cost;counts[stages.indexOf(stage)]++;
 events.push({id:j.id,index:j.next,stage,cost,t,service});j.next++;
 if(service!==j.home)alt++;
 if(stage==="V")verification++;if(stage==="W")rework++;
 if(j.next===j.plan.length){j.done=t;done[j.kind==="O"?0:1]++;}
 }
 active=active.filter(j=>j.done===null);
 let overdue=[0,0],openStage=Array(5).fill(0);
 for(const j of active){openStage[stages.indexOf(j.plan[j.next][0])]++;if(j.due<=t)overdue[j.kind==="O"?0:1]++;}
 const spent=used[0]+used[1],overhead=cap[0].overhead+cap[1].overhead,extra=cap[0].extra+cap[1].extra;
 spentTotal+=spent;overheadTotal+=overhead;extraTotal+=extra;peak=Math.max(peak,active.length);
 trace.push([t,...arr,...done,...openStage,...overdue,...counts,...used,...cap.map(x=>x.gross),...cap.map(x=>x.overhead),...cap.map(x=>x.extra),alt]);
 }
 const groups=[];
 for(const kind of ["O","C"])for(const home of [0,1]){
 const j=jobs.filter(x=>x.kind===kind&&x.home===home),eligible=j.filter(x=>x.due<H),complete=j.filter(x=>x.done!==null);
 groups.push([j.length,eligible.length,eligible.filter(x=>x.done!==null&&x.done<=x.due).length,eligible.filter(x=>x.done!==null&&x.done>x.due).length,eligible.filter(x=>x.done===null).length,complete.length,j.length-complete.length,j.length-eligible.length,complete.reduce((a,x)=>a+x.done-x.t,0)]);
 }
 return {jobs,events,trace,groups,resources:[spentTotal,overheadTotal,extraTotal,alt,verification,rework,peak]};
}

export function verify(q,x){
 let n=0;const ck=(b,m)=>{n++;if(!b)throw Error(q.id+": "+m);};const {jobs,events,trace,groups,resources}=x;
 const ledger=new Map(),eventRows=Array.from({length:H},()=>({stage:Array(5).fill(0),used:[0,0],alt:0}));
 const arrivals=Array.from({length:H},()=>[0,0]),completions=Array.from({length:H},()=>[0,0]),due=Array.from({length:H},()=>[0,0]),timelyDue=Array.from({length:H},()=>[0,0]),late=Array.from({length:H},()=>[0,0]);
 const changes=Array.from({length:H},()=>Array(5).fill(0));const p=portfolios[q.i],e=effectParameters[q.f];
 for(const j of jobs){
 const k=j.kind==="O"?0:1;
 arrivals[j.t][k]++;if(j.due<H)due[j.due][k]++;
 const eligible=(j.t+j.home+j.k)%2===0;
 ck(j.eligible===eligible,"eligibility");ck(j.due===j.t+(j.kind==="O"?3+3*(j.k%2):4+4*(j.k%2)),"window");
 const assisted=j.kind==="C"&&p.assist&&eligible;
 const expected=j.kind==="O"?["O"]:assisted?["R","V",...(e.reworkEvery>0&&(j.t+2*j.home+j.k)%e.reworkEvery===0?["W"]:[]),"A"]:["R","A"];
 const costs=expected.map(s=>s==="O"?(p.reform&&eligible?e.ordinary:3):s==="R"?(assisted?e.review:3):s==="V"?e.verify:2);
 ck(j.plan.length===expected.length&&j.plan.every((a,i)=>a[0]===expected[i]&&a[1]===costs[i]),"independent stage sequence and cost");
 changes[j.t][stages.indexOf(expected[0])]++;
 }
 for(const v of events){
 const j=jobs[v.id],prior=ledger.get(v.id)||[];
 ck(!!j&&v.index===prior.length,"unique contiguous event sequence");
 ck(v.t>=j.t&&v.t<H&&(!prior.length||v.t>prior[prior.length-1].t),"strict temporal sequence");
 ck(v.stage===j.plan[v.index][0]&&v.cost===j.plan[v.index][1],"stage and cost");
 ck(v.service===j.home||(j.kind==="C"&&q.s==="reciprocal"),"scope");
 prior.push(v);ledger.set(v.id,prior);
 const er=eventRows[v.t];er.stage[stages.indexOf(v.stage)]++;er.used[v.service]+=v.cost;er.alt+=+(v.service!==j.home);
 changes[v.t][stages.indexOf(v.stage)]--;
 if(v.index+1<j.plan.length)changes[v.t][stages.indexOf(j.plan[v.index+1][0])]++;
 else{const k=j.kind==="O"?0:1;completions[v.t][k]++;if(v.t>j.due)late[v.t][k]++;else if(j.due<H)timelyDue[j.due][k]++;}
 }
 for(const j of jobs){const a=ledger.get(j.id)||[];ck(j.next===a.length,"progress index");ck(j.done===(a.length===j.plan.length?a[a.length-1].t:null),"completion");}
 let arr=[0,0],done=[0,0],dueCum=[0,0],good=[0,0],lateCum=[0,0],open=Array(5).fill(0),spent=0,over=0,extra=0,alt=0,vs=0,ws=0,peak=0;
 for(let t=0;t<H;t++){
 const r=trace[t],er=eventRows[t],os=ordinary(q.d,t),cs=corrections(q.l,t);
 ck(arrivals[t][0]===os[0]+os[1]&&arrivals[t][1]===cs[0]+cs[1],"demand");
 for(let i=0;i<2;i++){arr[i]+=arrivals[t][i];done[i]+=completions[t][i];dueCum[i]+=due[t][i];good[i]+=timelyDue[t][i];lateCum[i]+=late[t][i];}
 for(let i=0;i<5;i++){open[i]+=changes[t][i];ck(open[i]>=0&&r[5+i]===open[i],"stage stock");ck(r[12+i]===er.stage[i],"stage event count");}
 ck(r[0]===t&&r[1]===arr[0]&&r[2]===arr[1]&&r[3]===done[0]&&r[4]===done[1],"cumulative trace");
 ck(open[0]===arr[0]-done[0]&&open.slice(1).reduce((a,b)=>a+b,0)===arr[1]-done[1],"class conservation");
 ck(r[10]===dueCum[0]-good[0]-lateCum[0]&&r[11]===dueCum[1]-good[1]-lateCum[1],"overdue stock");
 for(let s=0;s<2;s++){
 const outage=s===0&&((q.o==="short"&&t>=20&&t<30)||(q.o==="prolonged"&&t>=20&&t<60));
 const ex=outage?0:p.staff&&t>=15?4:0,gr=outage?0:10+ex,oh=outage||t>=12?0:(Number(p.reform)+Number(p.assist))*e.overhead;
 ck(r[17+s]===er.used[s]&&r[19+s]===gr&&r[21+s]===oh&&r[23+s]===ex,"resource trace");
 ck(er.used[s]+oh<=gr,"capacity with overhead");spent+=er.used[s];over+=oh;extra+=ex;
 }
 alt+=er.alt;vs+=er.stage[2];ws+=er.stage[3];peak=Math.max(peak,open.reduce((a,b)=>a+b,0));ck(r[25]===alt,"alternate event count");
 }
 for(let i=0;i<4;i++){
 const kind=i<2?"O":"C",h=i%2,j=jobs.filter(a=>a.kind===kind&&a.home===h),eligible=j.filter(a=>a.due<H),complete=j.filter(a=>a.done!==null),g=groups[i];
 ck(g[0]===j.length&&g[1]===eligible.length,"group denominators");ck(g[1]===g[2]+g[3]+g[4]&&g[0]===g[5]+g[6]&&g[0]===g[1]+g[7],"group partitions");
 ck(g[2]===eligible.filter(a=>a.done!==null&&a.done<=a.due).length&&g[3]===eligible.filter(a=>a.done!==null&&a.done>a.due).length,"group timing");
 ck(g[5]===complete.length&&g[8]===complete.reduce((a,b)=>a+b.done-b.t,0),"group completion and wait");
 }
 ck(resources.every((v,i)=>v===[spent,over,extra,alt,vs,ws,peak][i]),"resource totals");
 return n;
}

export function summary(q,x){return {id:q.id,groups:x.groups,resources:x.resources};}

export function flatten(x){return [x.id,...x.groups.flat(),...x.resources].join(",");}

export function robust(rows){
 const by=new Map(rows.map(r=>[r.id,r])),out=[];
 for(const r of rows){
 const parts=r.id.split("/");
 if(parts[5]!=="favorable"||parts[6]==="current")continue;
 const ctx=parts.slice(0,5).join("/"),i=parts[6],delta=[],extras=[],over=[];
 for(const f of effects){
 const a=by.get(ctx+"/"+f+"/"+i),b=by.get(ctx+"/"+f+"/current");
 if(!a||!b)throw Error("missing matched run");
 delta.push(a.groups.map((g,k)=>g[2]-b.groups[k][2]));extras.push(a.resources[2]);over.push(a.resources[1]);
 }
 const mins=[0,1,2,3].map(k=>Math.min(...delta.map(d=>d[k])));
 const mo=Math.min(...delta.map(d=>d[0]+d[1])),mc=Math.min(...delta.map(d=>d[2]+d[3]));
 out.push([ctx,i,...mins,mo,mc,Math.max(...extras),Math.max(...over),Number(mins.every(x=>x>=0)),Number(mc>0)]);
 }
 return out;
}

export function csv(header,rows){return [header.join(","),...rows.map(r=>r.join(","))].join("\n")+"\n";}

export function partition(d,{fullTrace=false}={}){
 const rows=[],selected=[],trace=[];let checks=0,count=0;
 for(const q of configs()){
 if(q.d!==d)continue;const x=run(q);checks+=verify(q,x);count++;rows.push(summary(q,x));
 const keep=q.l==="high"&&q.o==="prolonged"&&q.s==="reciprocal"&&q.p==="oldest";
 if(keep||fullTrace)for(const r of x.trace)(fullTrace?trace:selected).push([q.id,...r]);
 }
 return {rows,checks,count,summaryCsv:["config,"+summaryFields.join(","),...rows.map(flatten)].join("\n")+"\n",selectedCsv:csv(["config",...traceFields],fullTrace?trace:selected)};
}

export function invariants(rows,screen){
 let n=0;const ck=(b,m)=>{n++;if(!b)throw Error(m);};
 const by=new Map(rows.map(r=>[r.id,r]));
 ck(rows.length===3888&&by.size===rows.length,"grid cardinality");
 ck(screen.length===1080,"screen cardinality");
 for(const r of rows){
 const parts=r.id.split("/"),ctx=parts.slice(0,5).join("/"),f=parts[5],i=parts[6],b=by.get(ctx+"/"+f+"/current");
 ck(r.groups.every((g,k)=>g[0]===b.groups[k][0]&&g[1]===b.groups[k][1]),"matched arrival denominator");
 if(i==="current"||i==="staff"){
 const ref=by.get(ctx+"/favorable/"+i);ck(JSON.stringify(r.groups)===JSON.stringify(ref.groups)&&JSON.stringify(r.resources)===JSON.stringify(ref.resources),"irrelevant effect invariance");
 ck(r.resources[1]===0&&r.resources[4]===0&&r.resources[5]===0,"no hidden reform or assistance");
 }
 if(i==="reform")ck(r.resources[4]===0&&r.resources[5]===0,"no verification without assistance");
 if(parts[3]==="local")ck(r.resources[3]===0,"local no alternate");
 if(i!=="staff"&&i!=="combined-staff")ck(r.resources[2]===0,"no extra staffing");
 }
 return n;
}
