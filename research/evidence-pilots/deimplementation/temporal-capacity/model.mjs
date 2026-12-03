const COST=[[1,1,0],[2,1,1],[1,2,1]];

function valid(p){
  if(!p||!Number.isInteger(p.days)||p.days<1||p.days>365||!Array.isArray(p.capacity)||p.capacity.length!==3||p.capacity.some(x=>!Number.isInteger(x)||x<0))throw Error("capacity");
  for(const k of ["ordinary","recovery","audit","burst","outage","deadline","tail","phase","pattern"])if(!Number.isInteger(p[k])||p[k]<0)throw Error(k);
  if(p.deadline<1||p.pattern>2||p.phase>2)throw Error("bounds");
}

function simulate(p,policy,trace=false){
  valid(p);if(!["audit-first","ordinary-first","protected","adaptive"].includes(policy))throw Error("policy");
  const queues=[[],[],[]],head=[0,0,0],arrivals=[0,0,0],done=[0,0,0],late=[0,0,0],expiredOpen=[0,0,0],maxOpen=[0,0,0],used=[0,0,0];let unused=0,stoppedDays=0,blockedDays=0;const daily=[];
  const horizon=p.days+p.tail;
  for(let day=0;day<horizon;day++){
    const c=p.capacity.slice();
    const start=1+p.phase*2;
    if(day>=start&&day<start+p.outage){
      if(p.pattern===0)c[0]=Math.max(0,c[0]-p.burst);
      if(p.pattern===1)c[1]=Math.max(0,c[1]-p.burst);
      if(p.pattern===2){c[0]=Math.max(0,c[0]-p.burst);c[2]=Math.max(0,c[2]-p.burst);}
    }
    const add=(k,n)=>{for(let i=0;i<n;i++)queues[k].push(day);arrivals[k]+=n;};
    if(day<p.days){add(0,p.ordinary+(day%5===p.phase?p.burst:0));add(1,p.recovery+(day===start?p.burst:0));add(2,p.audit);}
    const open=k=>queues[k].length-head[k];
    const can=k=>COST[k].every((v,j)=>v<=c[j]);
    const serve=(k,cap=Infinity)=>{let n=0;while(open(k)&&can(k)&&n<cap){const a=queues[k][head[k]++];for(let j=0;j<3;j++){c[j]-=COST[k][j];used[j]+=COST[k][j];}done[k]++;if(day-a>=p.deadline)late[k]++;n++;}return n;};
    const oldRecovery=open(1);
    if(policy==="audit-first"){serve(2);serve(0);serve(1);}
    else if(policy==="ordinary-first"){serve(0);serve(2);serve(1);}
    else {
      serve(0);serve(1);
      if(open(0)||open(1)){if(open(2))stoppedDays++;}
      else if(policy==="adaptive"&&(oldRecovery>0||day>=start&&day<start+p.outage)){if(open(2))stoppedDays++;}
      else serve(2,policy==="adaptive"?Math.max(1,p.audit):Infinity);
    }
    if(open(0)||open(1))blockedDays++;
    for(let k=0;k<3;k++)maxOpen[k]=Math.max(maxOpen[k],open(k));
    unused+=c.reduce((x,y)=>x+y,0);
    if(trace)daily.push({day,remaining:c.slice(),ordinary:open(0),recovery:open(1),audit:open(2),done:done.slice(),late:late.slice()});
  }
  const open=queues.map((q,k)=>q.length-head[k]);
  for(let k=0;k<3;k++){for(let i=head[k];i<queues[k].length;i++)if(horizon-queues[k][i]>=p.deadline)expiredOpen[k]++;if(arrivals[k]!==done[k]+open[k])throw Error("conservation");}
  return {arrivals,done,open,late,expiredOpen,maxOpen,used,unused,stoppedDays,blockedDays,daily,clinicalClear:open[0]===0&&open[1]===0&&late[0]===0&&late[1]===0,auditClear:open[2]===0&&late[2]===0};
}

function grid(){
  const stats={contexts:0,evaluations:0,byPolicy:{},matched:{protectedBetterClinical:0,adaptiveBetterClinical:0,protectedAuditTradeoff:0},conservationChecks:0},sample=[];
  const modes=["audit-first","ordinary-first","protected","adaptive"];
  for(const m of modes)stats.byPolicy[m]={rows:0,clinicalClear:0,auditClear:0,jointClear:0,ordinaryLate:0,recoveryLate:0,auditLate:0,ordinaryOpen:0,recoveryOpen:0,auditOpen:0,stoppedDays:0,blockedDays:0};
  for(const capacity of [[8,8,4],[12,10,6],[14,14,8],[18,16,10]])
  for(const ordinary of [2,4,6,8])
  for(const recovery of [0,1,2])
  for(const audit of [1,2,3])
  for(const burst of [0,2,4])
  for(const outage of [0,2,4])
  for(const deadline of [1,2,4])
  for(const tail of [0,3])
  for(const phase of [0,1,2])
  for(const pattern of [0,1,2]){
    const p={days:10,capacity,ordinary,recovery,audit,burst,outage,deadline,tail,phase,pattern};
    const x=modes.map(m=>simulate(p,m));
    stats.contexts++;
    for(let j=0;j<x.length;j++){
      const v=x[j],q=stats.byPolicy[modes[j]];
      q.rows++;stats.evaluations++;stats.conservationChecks+=3;
      if(v.clinicalClear)q.clinicalClear++;
      if(v.auditClear)q.auditClear++;
      if(v.clinicalClear&&v.auditClear)q.jointClear++;
      q.ordinaryLate+=v.late[0];q.recoveryLate+=v.late[1];q.auditLate+=v.late[2];
      q.ordinaryOpen+=v.open[0];q.recoveryOpen+=v.open[1];q.auditOpen+=v.open[2];q.stoppedDays+=v.stoppedDays;q.blockedDays+=v.blockedDays;
    }
    if(x[2].clinicalClear&&!x[0].clinicalClear)stats.matched.protectedBetterClinical++;
    if(x[3].clinicalClear&&!x[0].clinicalClear)stats.matched.adaptiveBetterClinical++;
    if(x[2].clinicalClear&&!x[0].clinicalClear&&!x[2].auditClear)stats.matched.protectedAuditTradeoff++;
    if(capacity[0]===12&&ordinary===4&&recovery===1&&audit===2&&burst===4&&outage===2&&phase===1&&pattern===2&&tail===3&&deadline===2)sample.push({p,results:modes.map((m,i)=>({policy:m,...x[i]}))});
  }
  return {stats,sample};
}

function audit(){
  let checks=0;
  for(const a of [0,1,2])for(const b of [0,1,2])for(const c of [0,1,2])for(const tail of [0,1,2])for(const policy of ["audit-first","ordinary-first","protected","adaptive"]){
    const p={days:3,capacity:[a,b,c],ordinary:1,recovery:1,audit:1,burst:0,outage:0,deadline:1,tail,phase:0,pattern:0};
    const x=simulate(p,policy,true);
    for(let k=0;k<3;k++){if(x.arrivals[k]!==x.done[k]+x.open[k]||x.late[k]>x.done[k]||x.expiredOpen[k]>x.open[k])throw Error("counts");checks+=3;}
    if(x.daily.some(d=>d.remaining.some(z=>z<0)))throw Error("negative resource");checks++;
  }
  const p={days:2,capacity:[100,100,100],ordinary:2,recovery:1,audit:1,burst:0,outage:0,deadline:1,tail:0,phase:0,pattern:0};
  if(!simulate(p,"protected").clinicalClear||!simulate(p,"protected").auditClear)throw Error("adequate capacity");checks++;
  return checks;
}

export {simulate,grid,audit};
