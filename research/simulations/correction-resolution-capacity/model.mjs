export const demands={"steady":[2,2,2,2,2,2,2,2,2,2,2,2],"burst":[1,1,1,9,9,1,1,1,1,1,1,1],"late":[1,1,1,1,1,1,1,1,1,8,8,8],"alternating":[5,0,5,0,5,0,5,0,5,0,5,0]};
export const capacities={"balanced":[[2,2],[2,2]],"review-limited":[[1,1],[3,3]],"action-limited":[[3,3],[1,1]],"asymmetric":[[1,3],[1,3]],"complementary":[[3,1],[1,3]]};
export const policies=["arrival","due","weight"];
export const scopes=["local","reciprocal","one-way"];
export const outages=["none","outage"];
export const delays=[0,1,3,6,30];
export const H=30;
export const traceFields="tick,arrived,openReview,openAction,completed,overdueOpen,lateCompleted,r0,r1,a0,a1,rc0,rc1,ac0,ac1,altReview,altAction";
export const summaryFields="jobs,eligible,timely,weightedEligible,weightedTimely,completed,openReview,openAction,lateCompleted,overdueOpen,altReview,altAction,totalWait,peakOpen";
export function* configs(){for(const d of Object.keys(demands))for(const c of Object.keys(capacities))for(const p of policies)for(const s of scopes)for(const o of outages)for(const l of delays)yield {d,c,p,s,o,l,id:[d,c,p,s,o,l].join("/")};}

export function run(q){
 if(!Object.hasOwn(demands,q.d)||!Object.hasOwn(capacities,q.c)||!policies.includes(q.p)||!scopes.includes(q.s)||!outages.includes(q.o)||!delays.includes(q.l))throw Error("bad configuration");
 const jobs=[],trace=[],events=[];let altR=0,altA=0;
 demands[q.d].forEach((n,t)=>{for(let k=0;k<n;k++)jobs.push({id:jobs.length,t,home:(t+k)%2,due:t+[2,4,7][(t+2*k)%3],weight:[1,2,4][(2*t+k)%3],r:null,a:null});});
 const sort=(a,b)=>(q.p==="weight"?b.weight-a.weight:0)||(q.p!=="arrival"?a.due-b.due:0)||a.t-b.t||a.id-b.id;
 for(let t=0;t<H;t++){
 const cap=capacities[q.c].map(a=>a.slice());
 if(q.o==="outage"&&t>=5&&t<11){cap[0][0]=0;cap[1][0]=0;}
 const used=[[0,0],[0,0]];
 for(const st of [1,0]){
 const ready=jobs.filter(j=>j.t<=t&&(st===0?j.r===null:j.r!==null&&j.r<t&&j.a===null)).sort(sort);
 for(const j of ready){
 const s=[j.home,1-j.home].find(s=>used[st][s]<cap[st][s]&&(s===j.home||(t-j.t>=q.l&&(q.s==="reciprocal"||(q.s==="one-way"&&j.home===0&&s===1)))));
 if(s===undefined)continue;used[st][s]++;j[st===0?"r":"a"]=t;events.push({id:j.id,st,t,s});if(s!==j.home){if(st===0)altR++;else altA++;}
 }
 }
 const arrived=jobs.filter(j=>j.t<=t),completed=arrived.filter(j=>j.a!==null);
 trace.push([t,arrived.length,arrived.filter(j=>j.r===null).length,arrived.filter(j=>j.r!==null&&j.a===null).length,completed.length,arrived.filter(j=>j.a===null&&j.due<=t).length,completed.filter(j=>j.a>j.due).length,...used.flat(),...cap.flat(),altR,altA]);
 }
 const eligible=jobs.filter(j=>j.due<H),timely=eligible.filter(j=>j.a!==null&&j.a<=j.due),complete=jobs.filter(j=>j.a!==null);
 const summary=[jobs.length,eligible.length,timely.length,eligible.reduce((a,j)=>a+j.weight,0),timely.reduce((a,j)=>a+j.weight,0),complete.length,jobs.filter(j=>j.r===null).length,jobs.filter(j=>j.r!==null&&j.a===null).length,complete.filter(j=>j.a>j.due).length,eligible.filter(j=>j.a===null).length,altR,altA,complete.reduce((a,j)=>a+j.a-j.t,0),Math.max(...trace.map(r=>r[2]+r[3]))];
 return {jobs,trace,events,summary};
}

export function verify(q,x){
 let n=0;const ck=(b,m)=>{n++;if(!b)throw Error(q.id+": "+m);};const {jobs,trace,events,summary}=x;const pairs=new Map();
 for(const e of events){const j=jobs[e.id],k=e.id+":"+e.st;ck(!pairs.has(k),"duplicate work");pairs.set(k,e);ck(e.t>=j.t&&e.t<H,"arrival ordering");ck(e.s===j.home||(e.t-j.t>=q.l&&(q.s==="reciprocal"||(q.s==="one-way"&&j.home===0&&e.s===1))),"scope");}
 for(const j of jobs){const r=pairs.get(j.id+":0"),a=pairs.get(j.id+":1");ck((r?.t??null)===j.r&&(a?.t??null)===j.a,"ledger");ck(!a||(!!r&&r.t<a.t),"stage precedence");}
 for(const row of trace){const t=row[0],arr=jobs.filter(j=>j.t<=t),rv=arr.filter(j=>(pairs.get(j.id+":0")?.t??Infinity)<=t),ac=arr.filter(j=>(pairs.get(j.id+":1")?.t??Infinity)<=t);
 ck(row[1]===arr.length,"arrivals");ck(row[2]===arr.length-rv.length,"review stock");ck(row[3]===rv.length-ac.length,"action stock");ck(row[4]===ac.length,"complete stock");ck(row[1]===row[2]+row[3]+row[4],"conservation");ck(row[5]===arr.filter(j=>j.due<=t&&(pairs.get(j.id+":1")?.t??Infinity)>t).length,"overdue");ck(row[6]===ac.filter(j=>pairs.get(j.id+":1").t>j.due).length,"late");
 for(let st=0;st<2;st++)for(let s=0;s<2;s++){const actual=events.filter(e=>e.t===t&&e.st===st&&e.s===s).length,limit=q.o==="outage"&&t>=5&&t<11&&s===0?0:capacities[q.c][st][s];ck(actual===row[7+2*st+s],"flow");ck(limit===row[11+2*st+s],"capacity trace");ck(actual<=limit,"capacity");}
 }
 ck(summary[0]===summary[5]+summary[6]+summary[7],"final conservation");ck(summary[1]===summary[2]+summary[8]+summary[9],"deadline partition");ck(summary[4]<=summary[3],"weight");ck(summary[10]===events.filter(e=>e.st===0&&e.s!==jobs[e.id].home).length,"alternate review");ck(summary[11]===events.filter(e=>e.st===1&&e.s!==jobs[e.id].home).length,"alternate action");return n;
}

export function partition(d){const tr=["config,"+traceFields],su=["config,"+summaryFields];let checks=0;const results=[];for(const q of configs()){if(q.d!==d)continue;const x=run(q);checks+=verify(q,x);for(const r of x.trace)tr.push([q.id,...r].join(","));su.push([q.id,...x.summary].join(","));results.push({id:q.id,summary:x.summary});}if(!results.length)throw Error("unknown partition");return {trace:tr.join("\n")+"\n",summary:su.join("\n")+"\n",checks,results};}
