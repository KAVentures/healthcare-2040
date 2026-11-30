export const demands=["steady","sustained","burst","uneven"];
export const capacityNames=["balanced","thin","asymmetric","expanded"];
export const capacities={"balanced":[4,4],"thin":[3,3],"asymmetric":[2,6],"expanded":[6,6]};
export const policies=["oldest","ordinary-first","correction-first"];
export const scopes=["local","reciprocal","one-way"];
export const outages=["none","short","prolonged"];
export const loads=["low","high"];
export const H=100;
export const traceFields="tick,arrivedO,arrivedC,openO,openR,openA,completedO,completedC,overdueO,overdueC,lateO,lateC,o0,o1,r0,r1,a0,a1,cap0,cap1,alt";
export const classFields=["arrived","eligible","timely","late","overdueOpen","completed","open","conditionalWaitSum","notFullyObserved"];
export const summaryFields="O_arrived,O_eligible,O_timely,O_late,O_overdueOpen,O_completed,O_open,O_conditionalWaitSum,O_notFullyObserved,C_arrived,C_eligible,C_timely,C_late,C_overdueOpen,C_completed,C_open,C_conditionalWaitSum,C_notFullyObserved,alt,peakOpen,baseline_O_timely,baseline_O_completed,baseline_O_open,ordinaryTimelyDifference,ordinaryCompletedDifference";
export function* configs(){for(const d of demands)for(const l of loads)for(const c of capacityNames)for(const p of policies)for(const s of scopes)for(const o of outages)yield {d,l,c,p,s,o,id:[d,l,c,p,s,o].join("/")};}

export function arrivalCounts(d,t){
 switch(d){
 case "steady":return [2,2];
 case "sustained":return [4,4];
 case "burst":return t>=25&&t<50?[6,4]:[2,2];
 case "uneven":return [5,1+(t%2)];
 default:throw Error("unknown demand");
 }
}

export function staff(c,o,t){
 const a=capacities[c].slice();
 if(o==="short"&&t>=20&&t<30)a[0]=0;
 if(o==="prolonged"&&t>=20&&t<60)a[0]=0;
 return a;
}

export function makeJobs(q,baseline=false){
 const jobs=[];
 for(let t=0;t<H;t++){
 const ordinary=arrivalCounts(q.d,t);
 for(let home=0;home<2;home++){
 for(let k=0;k<ordinary[home];k++)jobs.push({id:jobs.length,kind:"O",home,t,due:t+(k%2?6:3),r:null,a:null});
 if(!baseline){const n=q.l==="high"?2+(t%5===0?1:0):+(t%2===home);
 for(let k=0;k<n;k++)jobs.push({id:jobs.length,kind:"C",home,t,due:t+(k%2?8:4),r:null,a:null});}
 }
 }
 return jobs;
}

export function permitted(j,service,scope){
 return j.home===service||(j.kind==="C"&&(scope==="reciprocal"||(scope==="one-way"&&j.home===0&&service===1)));
}

export function priority(p,a,b){
 if(p!=="oldest"&&a.kind!==b.kind)return p==="ordinary-first"?(a.kind==="O"?-1:1):(a.kind==="C"?-1:1);
 return a.t-b.t||a.id-b.id;
}

export function run(q,baseline=false){
 if(!demands.includes(q.d)||!loads.includes(q.l)||!capacityNames.includes(q.c)||!policies.includes(q.p)||!scopes.includes(q.s)||!outages.includes(q.o))throw Error("bad configuration");
 const jobs=makeJobs(q,baseline),events=[],trace=[];
 let pointer=0,active=[],ao=0,ac=0,co=0,cc=0,alt=0,lateO=0,lateC=0;
 for(let t=0;t<H;t++){
 while(pointer<jobs.length&&jobs[pointer].t===t){const j=jobs[pointer++];active.push(j);if(j.kind==="O")ao++;else ac++;}
 const limits=staff(q.c,q.o,t),used=[0,0],work=[0,0,0,0,0,0];
 // One work unit per job per tick; correction action requires a previous tick's review.
 const ready=active.slice().sort((a,b)=>priority(q.p,a,b));
 for(const j of ready){
 const stage=j.kind==="O"?"O":j.r===null?"R":"A";
 if(stage==="A"&&j.r>=t)continue;
 const service=[j.home,1-j.home].find(s=>used[s]<limits[s]&&permitted(j,s,q.s));
 if(service===undefined)continue;
 used[service]++;work[2*["O","R","A"].indexOf(stage)+service]++;
 events.push({id:j.id,stage,t,service});
 if(service!==j.home)alt++;
 if(stage==="R"){j.r=t;}else{j.a=t;if(j.kind==="O"){co++;lateO+=+(t>j.due);}else{cc++;lateC+=+(t>j.due);}}
 }
 active=active.filter(j=>j.a===null);
 let oo=0,wr=0,wa=0,overO=0,overC=0;
 for(const j of active){if(j.kind==="O"){oo++;overO+=+(j.due<=t);}else{if(j.r===null)wr++;else wa++;overC+=+(j.due<=t);}}
 trace.push([t,ao,ac,oo,wr,wa,co,cc,overO,overC,lateO,lateC,...work,...limits,alt]);
 }
 const summary=[];
 for(const kind of ["O","C"]){
 const all=jobs.filter(j=>j.kind===kind),eligible=all.filter(j=>j.due<H),done=all.filter(j=>j.a!==null);
 summary.push(all.length,eligible.length,eligible.filter(j=>j.a!==null&&j.a<=j.due).length,eligible.filter(j=>j.a!==null&&j.a>j.due).length,eligible.filter(j=>j.a===null).length,done.length,all.length-done.length,done.reduce((a,j)=>a+j.a-j.t,0),all.length-eligible.length);
 }
 summary.push(alt,Math.max(...trace.map(r=>r[3]+r[4]+r[5])));
 return {jobs,events,trace,summary};
}

export function verify(q,x,baseline=false){
 let checks=0;const ck=(b,m)=>{checks++;if(!b)throw Error(q.id+": "+m);};
 const {jobs,events,trace,summary}=x;const pairs=new Map(),eventRows=Array.from({length:H},()=>Array(6).fill(0));
 const arrivals=Array.from({length:H},()=>[0,0]),reviews=Array(H).fill(0),completions=Array.from({length:H},()=>[0,0]),due=Array.from({length:H},()=>[0,0]),ontime=Array.from({length:H},()=>[0,0]),late=Array.from({length:H},()=>[0,0]),alts=Array(H).fill(0);
 for(const j of jobs){const k=j.kind==="O"?0:1;arrivals[j.t][k]++;if(j.due<H)due[j.due][k]++;}
 for(const e of events){
 const j=jobs[e.id],key=e.id+":"+e.stage;
 ck(!!j&&!pairs.has(key),"unique stage");pairs.set(key,e);
 ck(e.t>=j.t&&e.t<H,"arrival and cutoff");ck((j.kind==="O"&&e.stage==="O")||(j.kind==="C"&&["R","A"].includes(e.stage)),"stage kind");
 ck(e.service===j.home||(j.kind==="C"&&(q.s==="reciprocal"||(q.s==="one-way"&&j.home===0&&e.service===1))),"authorized route");
 eventRows[e.t][2*["O","R","A"].indexOf(e.stage)+e.service]++;
 if(e.service!==j.home)alts[e.t]++;
 if(e.stage==="R")reviews[e.t]++;else{const k=j.kind==="O"?0:1;completions[e.t][k]++;if(e.t>j.due)late[e.t][k]++;else if(j.due<H)ontime[j.due][k]++;}
 }
 for(const j of jobs){const r=pairs.get(j.id+":R"),a=pairs.get(j.id+":"+(j.kind==="O"?"O":"A"));
 ck((r?.t??null)===j.r&&(a?.t??null)===j.a,"ledger timestamps");
 ck(j.kind==="O"?!r:(!a||!!r&&r.t<a.t),"stage precedence");
 }
 let ao=0,ac=0,ro=0,co=0,cc=0,do_=0,dc=0,goodO=0,goodC=0,lo=0,lc=0,alt=0;
 for(let t=0;t<H;t++){
 const r=trace[t],expected=arrivalCounts(q.d,t),limit=staff(q.c,q.o,t);
 const expC=baseline?0:q.l==="high"?4+2*+(t%5===0):1;
 ck(arrivals[t][0]===expected[0]+expected[1]&&arrivals[t][1]===expC,"arrival oracle");
 ao+=arrivals[t][0];ac+=arrivals[t][1];ro+=reviews[t];co+=completions[t][0];cc+=completions[t][1];do_+=due[t][0];dc+=due[t][1];goodO+=ontime[t][0];goodC+=ontime[t][1];lo+=late[t][0];lc+=late[t][1];alt+=alts[t];
 ck(r[0]===t&&r[1]===ao&&r[2]===ac,"arrival trace");ck(r[3]===ao-co&&r[4]===ac-ro&&r[5]===ro-cc,"stock reconstruction");
 ck(r[6]===co&&r[7]===cc,"completion reconstruction");ck(r[8]===do_-goodO-lo&&r[9]===dc-goodC-lc,"overdue reconstruction");ck(r[10]===lo&&r[11]===lc,"late reconstruction");
 ck(r[3]>=0&&r[4]>=0&&r[5]>=0&&r[8]>=0&&r[9]>=0,"nonnegative stocks");
 for(let i=0;i<6;i++)ck(r[12+i]===eventRows[t][i],"stage service flow");
 for(let s=0;s<2;s++){ck(r[18+s]===limit[s],"staff trace");ck(eventRows[t][s]+eventRows[t][2+s]+eventRows[t][4+s]<=limit[s],"shared staff capacity");}
 ck(r[20]===alt,"fallback total");
 }
 for(const [k,kind] of ["O","C"].entries()){const off=k*9,all=jobs.filter(j=>j.kind===kind),eligible=all.filter(j=>j.due<H),complete=all.filter(j=>j.a!==null);
 ck(summary[off]===all.length&&summary[off+1]===eligible.length,"summary denominators");
 ck(summary[off+1]===summary[off+2]+summary[off+3]+summary[off+4],"eligible partition");
 ck(summary[off]===summary[off+5]+summary[off+6],"all arrival partition");
 ck(summary[off]===summary[off+1]+summary[off+8],"censored partition");
 ck(summary[off+5]===complete.length&&summary[off+7]===complete.reduce((a,j)=>a+j.a-j.t,0),"completion wait");
 ck(summary[off+2]===eligible.filter(j=>j.a!==null&&j.a<=j.due).length,"timely oracle");
 }
 ck(summary[18]===alt,"summary fallback");ck(summary[19]===Math.max(...trace.map(r=>r[3]+r[4]+r[5])),"peak backlog");
 if(baseline)ck(ac===0&&ro===0&&cc===0&&alt===0,"ordinary-only comparator");
 return checks;
}

export function baselineMap(){const m=new Map();let checks=0;
 for(const d of demands)for(const c of capacityNames)for(const o of outages){const q={d,l:"low",c,p:"oldest",s:"local",o,id:[d,c,o].join("/")};const x=run(q,true);checks+=verify(q,x,true);m.set(q.id,x.summary);}
 return {m,checks};
}

export function partition(d,l,bm){const trace=["config,"+traceFields],summary=["config,"+summaryFields];const metrics=[];let checks=0;
 for(const q of configs()){if(q.d!==d||q.l!==l)continue;
 const x=run(q);checks+=verify(q,x);
 const b=bm.get([q.d,q.c,q.o].join("/"));if(!b)throw Error("missing comparator");
 const s=[...x.summary,b[2],b[5],b[6],x.summary[2]-b[2],x.summary[5]-b[5]];
 for(const r of x.trace)trace.push([q.id,...r].join(","));
 summary.push([q.id,...s].join(","));metrics.push({id:q.id,s});
 }
 if(metrics.length!==108)throw Error("partition size");
 return {trace:trace.join("\n")+"\n",summary:summary.join("\n")+"\n",metrics,checks};
}

export function baselineCsv(bm){const a=["config,"+summaryFields.split(",").slice(0,20).join(",")];for(const [id,s] of bm)a.push([id,...s].join(","));return a.join("\n")+"\n";}
