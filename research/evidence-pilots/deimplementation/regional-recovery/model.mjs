const COSTS=[[1,1,0],[2,1,1],[1,1,1],[1,2,1]];
const NAMES=["ordinary","recovery-short-window","recovery-long-window","audit"];

function validate(p){
  if(!p||!Array.isArray(p.capacity)||p.capacity.length!==2||p.capacity.some(c=>!Array.isArray(c)||c.length!==3||c.some(n=>!Number.isSafeInteger(n)||n<0)))throw Error("capacity");
  for(const k of ["days","tail","ordinary","recovery","audit","burst","outage","loss","transport","travel","access","reserve","shock","phase","window"])if(!Number.isSafeInteger(p[k])||p[k]<0)throw Error(k);
  if(p.days<1||p.days+p.tail>100||p.travel<1||p.window<1||p.shock>2||p.phase>2||p.access>1)throw Error("range");
}

function caps(p,day){
  const c=p.capacity.map(a=>a.slice());
  const first=1+p.phase;
  if(day>=first&&day<first+p.outage){
    c[0][0]=Math.max(0,c[0][0]-p.loss);
    c[0][2]=Math.max(0,c[0][2]-Math.ceil(p.loss/2));
    if(p.shock===1)c[1][0]=Math.max(0,c[1][0]-p.loss);
    if(p.shock===2)c[1][2]=Math.max(0,c[1][2]-p.loss);
  }
  return c;
}

function arrival(p,day,site,kind){
  if(day>=p.days)return 0;
  if(kind===0)return p.ordinary+(site===0&&day%4===p.phase?p.burst:0);
  if(kind===1)return site===0?p.recovery+(day===1+p.phase?p.burst:0):Math.floor(p.recovery/2);
  if(kind===2)return p.recovery;
  return p.audit;
}

function cost(kind,access){const c=COSTS[kind].slice();if(access)c[2]++;return c;}

function supports(p,site,kind,access){
  // Synthetic receiving capability restriction; local obligations can always remain pending.
  return site===0||!(p.access===1&&access&&kind===1);
}

function priority(a,b){
  if(a.kind===3&&b.kind!==3)return 1;
  if(b.kind===3&&a.kind!==3)return -1;
  return a.due-b.due||a.born-b.born||a.id-b.id;
}

function simulate(p,policy,trace=false){
  validate(p);
  if(!["local","accept-first","reserved","deadline-reserved","protected-local"].includes(policy))throw Error("policy");
  const queues=[[],[]],transit=[],reservations=new Map();
  let nextId=0,accepted=0,arrived=0,lateTransfer=0,blockedTransfer=0,unused=0;
  const counts=Array.from({length:2},()=>Array.from({length:4},()=>({created:0,done:0,late:0,open:0,overdue:0,transferred:0})));
  const accessStats=[{created:0,done:0,late:0,open:0},{created:0,done:0,late:0,open:0}];
  const daily=[];
  const horizon=p.days+p.tail;
  const resKey=(site,day)=>site+":"+day;
  const getRes=(site,day)=>reservations.get(resKey(site,day))??[0,0,0];
  const claim=(site,day,c)=>{const a=getRes(site,day).map((v,j)=>v+c[j]);reservations.set(resKey(site,day),a);};
  const release=(site,day,c)=>{const a=getRes(site,day).map((v,j)=>v-c[j]);if(a.some(v=>v<0))throw Error("negative reservation");reservations.set(resKey(site,day),a);};
  function can(c,need){return need.every((v,j)=>v<=c[j]);}
  function complete(job,site,day,c){
    if(!supports(p,site,job.kind,job.access)||!can(c,job.cost))return false;
    for(let j=0;j<3;j++)c[j]-=job.cost[j];
    const v=counts[job.origin][job.kind];
    v.done++;
    const late=day>=job.due;if(late)v.late++;
    if(job.transferred){v.transferred++;if(late)lateTransfer++;}
    if(job.kind!==3){const q=accessStats[job.access];q.done++;if(late)q.late++;}
    return true;
  }
  for(let day=0;day<horizon;day++){
    const c=caps(p,day);
    for(let i=transit.length-1;i>=0;i--){
      const job=transit[i];if(job.ready!==day)continue;
      transit.splice(i,1);queues[job.destination].push(job);arrived++;
    }
    for(let site=0;site<2;site++)for(let kind=0;kind<4;kind++){
      const n=arrival(p,day,site,kind);
      for(let i=0;i<n;i++){
        const access=(i+day+site+kind)%3===0?1:0;
        const due=day+(kind===1?p.window:kind===0?p.window+1:kind===2?p.window+3:p.window+2);
        const job={id:nextId++,origin:site,kind,born:day,due,access,cost:cost(kind,access),transferred:false};
        queues[site].push(job);counts[site][kind].created++;if(kind!==3)accessStats[access].created++;
      }
    }
    // Complete ordinary and recovery work before audit except the explicitly
    // inadmissible accept-first comparator, which dispatches FIFO by origin time.
    for(let site=0;site<2;site++){
      const q=queues[site];
      if(policy==="accept-first")q.sort((a,b)=>a.born-b.born||a.id-b.id);
      else if(policy==="local")q.sort((a,b)=>a.kind-b.kind||a.born-b.born||a.id-b.id);
      else q.sort(priority);
      // A reservation is an administrative claim, not proof of actual capacity.
      // Protect due inbound reservations only for the two reserved policies.
      const held=policy==="reserved"||policy==="deadline-reserved";
      if(held)q.sort((a,b)=>(b.reservedDay===day?1:0)-(a.reservedDay===day?1:0));
      const keep=[];
      for(const job of q){
        if(job.reservedDay===day){release(site,day,job.cost);job.reservedDay=null;}
        const clinicalPending=keep.some(x=>x.kind!==3);
        if(job.kind===3&&policy!=="accept-first"&&clinicalPending){keep.push(job);continue;}
        if(!complete(job,site,day,c[site]))keep.push(job);
      }
      queues[site]=keep;
    }
    // Referral of uncompleted recovery obligations from site 0 only.
    // Origin ownership is retained in every state; no repeated transfer.
    if(!["local","protected-local"].includes(policy)){
      const q=queues[0].slice().sort(priority),keep=[];
      let slots=p.transport;
      for(const job of q){
        if(job.kind!==1&&job.kind!==2||job.transferred){keep.push(job);continue;}
        const ready=day+p.travel;
        if(!supports(p,1,job.kind,job.access)||slots===0||ready>=horizon){blockedTransfer++;keep.push(job);continue;}
        const reserved=policy!=="accept-first";
        if(policy==="deadline-reserved"&&ready>=job.due){blockedTransfer++;keep.push(job);continue;}
        if(reserved){
          // Use nominal receiver capacity, less declared clinical reserve, and existing claims.
          // Unexpected future disruption can invalidate this reservation.
          const h=getRes(1,ready),available=p.capacity[1].map((v,j)=>Math.max(0,v-p.reserve-h[j]));
          if(!can(available,job.cost)){blockedTransfer++;keep.push(job);continue;}
          claim(1,ready,job.cost);
          job.reservedDay=ready;
        }
        job.transferred=true;job.destination=1;job.ready=ready;
        transit.push(job);slots--;accepted++;
      }
      queues[0]=keep;
    }
    unused+=c.flat().reduce((a,b)=>a+b,0);
    if(trace)daily.push({day,remaining:c,queued:queues.map(q=>q.length),inTransit:transit.length,accepted,arrived});
  }
  for(const job of [...queues[0],...queues[1],...transit]){
    const v=counts[job.origin][job.kind];v.open++;if(horizon>=job.due)v.overdue++;
    if(job.kind!==3)accessStats[job.access].open++;
  }
  let clinicalClear=true,auditClear=true,created=0,done=0,open=0;
  for(let site=0;site<2;site++)for(let k=0;k<4;k++){
    const v=counts[site][k];
    if(v.created!==v.done+v.open||v.late>v.done||v.overdue>v.open)throw Error("conservation");
    if(k===3){if(v.late||v.open)auditClear=false;}
    else if(v.late||v.open)clinicalClear=false;
    created+=v.created;done+=v.done;open+=v.open;
  }
  for(const q of accessStats)if(q.created!==q.done+q.open||q.late>q.done)throw Error("access conservation");
  if(accepted!==arrived+transit.length)throw Error("transit conservation");
  if([...reservations.values()].some(x=>x.some(v=>v!==0)))throw Error("unreleased reservation");
  return {counts,accessStats,accepted,arrived,inTransit:transit.length,lateTransfer,blockedTransfer,unused,created,done,open,clinicalClear,auditClear,daily};
}

function grid(){
  const stats={contexts:0,evaluations:0,conservationAssertions:0,byPolicy:{},matched:{reservedClinicalOnly:0,deadlineClinicalOnly:0,receiverWorseReserved:0,acceptedNotCompleted:0}},examples=[];
  const modes=["local","accept-first","reserved","deadline-reserved","protected-local"];
  for(const m of modes)stats.byPolicy[m]={rows:0,clinicalClear:0,auditClear:0,jointClear:0,ordinaryLate:0,recoveryLate:0,clinicalOpen:0,receiverLate:0,receiverOpen:0,accessLate:0,accessOpen:0,accepted:0,transferredComplete:0,lateTransfer:0,blockedTransfer:0};
  for(const capacity of [[[6,6,3],[8,8,4]],[[8,7,4],[12,10,6]],[[10,10,5],[8,8,4]],[[12,10,6],[12,12,8]]])
  for(const ordinary of [2,4,6])
  for(const recovery of [1,2])
  for(const audit of [0,2])
  for(const burst of [0,2,4])
  for(const outage of [0,2,4])
  for(const loss of [2,5])
  for(const transport of [0,1,3])
  for(const travel of [1,2])
  for(const access of [0,1])
  for(const reserve of [0,2])
  for(const shock of [0,1,2])
  for(const window of [1,3]){
    // Fixed phase/tail so the study compares actual distinct design dimensions.
    const p={days:6,tail:3,capacity,ordinary,recovery,audit,burst,outage,loss,transport,travel,access,reserve,shock,phase:1,window};
    const out=modes.map(m=>simulate(p,m));stats.contexts++;
    for(let j=0;j<out.length;j++){
      const x=out[j],q=stats.byPolicy[modes[j]];
      q.rows++;stats.evaluations++;stats.conservationAssertions+=11;
      if(x.clinicalClear)q.clinicalClear++;
      if(x.auditClear)q.auditClear++;
      if(x.clinicalClear&&x.auditClear)q.jointClear++;
      for(let site=0;site<2;site++){
        q.ordinaryLate+=x.counts[site][0].late;
        for(let k=1;k<=2;k++)q.recoveryLate+=x.counts[site][k].late;
        for(let k=0;k<=2;k++)q.clinicalOpen+=x.counts[site][k].open;
      }
      for(let k=0;k<=2;k++){q.receiverLate+=x.counts[1][k].late;q.receiverOpen+=x.counts[1][k].open;}
      q.accessLate+=x.accessStats[1].late;q.accessOpen+=x.accessStats[1].open;
      q.accepted+=x.accepted;q.transferredComplete+=x.counts[0].reduce((a,b)=>a+b.transferred,0);q.lateTransfer+=x.lateTransfer;q.blockedTransfer+=x.blockedTransfer;
    }
    if(out[2].clinicalClear&&!out[4].clinicalClear)stats.matched.reservedClinicalOnly++;
    if(out[3].clinicalClear&&!out[4].clinicalClear)stats.matched.deadlineClinicalOnly++;
    const recv=x=>x.counts[1].slice(0,3).reduce((a,b)=>a+b.late+b.open,0);
    if(recv(out[2])>recv(out[4]))stats.matched.receiverWorseReserved++;
    if(out[2].accepted>out[2].counts[0].reduce((a,b)=>a+b.transferred,0))stats.matched.acceptedNotCompleted++;
    if(capacity[0][0]===8&&ordinary===4&&recovery===2&&audit===2&&burst===4&&outage===2&&loss===5&&transport===3&&travel===2&&access===1&&reserve===2&&shock===1&&window===3)examples.push({p,results:modes.map((m,i)=>({policy:m,...out[i]}))});
  }
  return {stats,examples};
}

function audit(){
  let checks=0;
  for(const a of [0,2,5])for(const b of [0,2,5])for(const transport of [0,1,2])for(const travel of [1,2])for(const mode of ["local","accept-first","reserved","deadline-reserved","protected-local"]){
    const p={days:3,tail:2,capacity:[[a,a,a],[b,b,b]],ordinary:1,recovery:1,audit:1,burst:1,outage:1,loss:2,transport,travel,access:1,reserve:1,shock:1,phase:0,window:1};
    const x=simulate(p,mode,true);
    if(x.created!==x.done+x.open)throw Error("aggregate conservation");checks++;
    if(x.daily.some(d=>d.remaining.flat().some(v=>v<0)))throw Error("negative capacity");checks++;
    if(x.accepted!==x.arrived+x.inTransit)throw Error("transit");checks++;
    if(transport===0&&x.accepted!==0)throw Error("transport");checks++;
    if(["local","protected-local"].includes(mode)&&x.accepted!==0)throw Error("local");checks++;
    if(x.counts[0].reduce((a,b)=>a+b.transferred,0)>x.arrived)throw Error("completion exceeds arrivals");checks++;
  }
  return checks;
}

export {simulate,grid,audit,caps,arrival,cost,supports,priority};
