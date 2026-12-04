const TYPES=["accept","depart","arrive","cancel","interrupt","complete","reconcile"];

function eventModel(){
  return {state:"origin",attempt:0,owner:"origin",destination:null,completed:false,seen:new Map(),rejected:0,duplicates:0,conflicts:0};
}

function signature(e){return JSON.stringify([e.type,e.attempt,e.destination??null,e.evidence??false]);}

function apply(s,e){
  if(!e||typeof e.id!=="string"||!e.id||!TYPES.includes(e.type)||!Number.isSafeInteger(e.attempt)||e.attempt<0)throw Error("invalid event");
  const sig=signature(e);
  if(s.seen.has(e.id)){
    if(s.seen.get(e.id)===sig){s.duplicates++;return "duplicate";}
    s.conflicts++;return "conflict";
  }
  s.seen.set(e.id,sig);
  const reject=()=>{s.rejected++;return "rejected";};
  if(s.completed)return reject();
  if(e.type==="accept"){
    if(s.state!=="origin"||e.attempt!==s.attempt+1||!["A","B"].includes(e.destination))return reject();
    s.attempt=e.attempt;s.destination=e.destination;s.state="accepted";return "applied";
  }
  if(e.attempt!==s.attempt)return reject();
  if(e.type==="depart"&&s.state==="accepted"){s.state="transit";s.owner="transport";return "applied";}
  if(e.type==="arrive"&&s.state==="transit"&&e.destination===s.destination){s.state="receiver";s.owner=s.destination;return "applied";}
  if(e.type==="cancel"&&s.state==="accepted"){s.state="origin";s.destination=null;return "applied";}
  if(e.type==="interrupt"&&s.state==="transit"){s.state="reconciliation";return "applied";}
  if(e.type==="reconcile"&&s.state==="reconciliation"&&e.evidence===true){
    s.state="origin";s.owner="origin";s.destination=null;return "applied";
  }
  if(e.type==="complete"&&e.evidence===true&&(s.state==="origin"||s.state==="receiver")){
    if(s.state==="receiver"&&e.destination!==s.destination)return reject();
    if(s.state==="origin"&&e.destination!=null)return reject();
    s.state="completed";s.completed=true;return "applied";
  }
  return reject();
}

function checkState(s){
  if(s.completed!==(s.state==="completed"))throw Error("terminal mismatch");
  if(["origin","accepted"].includes(s.state)&&s.owner!=="origin")throw Error("origin owner");
  if(["transit","reconciliation"].includes(s.state)&&s.owner!=="transport")throw Error("transport owner");
  if(s.state==="receiver"&&s.owner!==s.destination)throw Error("receiver owner");
}

function permutationAudit(){
  const traces=[
    [{type:"accept",attempt:1,destination:"A"},{type:"depart",attempt:1},{type:"arrive",attempt:1,destination:"A"},{type:"complete",attempt:1,destination:"A",evidence:true},{type:"cancel",attempt:1},{type:"accept",attempt:2,destination:"B"},{type:"complete",attempt:2,destination:"B",evidence:true}],
    [{type:"accept",attempt:1,destination:"A"},{type:"depart",attempt:1},{type:"interrupt",attempt:1},{type:"reconcile",attempt:1,evidence:true},{type:"accept",attempt:2,destination:"B"},{type:"depart",attempt:2},{type:"arrive",attempt:2,destination:"B"},{type:"complete",attempt:2,destination:"B",evidence:true}],
    [{type:"accept",attempt:1,destination:"A"},{type:"cancel",attempt:1},{type:"accept",attempt:2,destination:"B"},{type:"depart",attempt:2},{type:"arrive",attempt:2,destination:"B"},{type:"complete",attempt:2,destination:"B",evidence:false},{type:"complete",attempt:2,destination:"B",evidence:true}]
  ];
  let sequences=0,transitions=0,completed=0,rejected=0,duplicates=0,conflicts=0;
  for(const trace of traces){
    const events=trace.map((e,i)=>({...e,id:"e"+i}));
    function go(prefix,remaining){
      if(remaining.length){
        for(let i=0;i<remaining.length;i++)go([...prefix,remaining[i]],remaining.filter((_,j)=>i!==j));
        return;
      }
      const s=eventModel();
      let completions=0;
      for(const e of prefix){
        const result=apply(s,e);if(result==="applied"&&e.type==="complete")completions++;
        checkState(s);transitions++;
        if(apply(s,e)!=="duplicate")throw Error("duplicate replay");
        checkState(s);transitions++;
        const bad={...e,evidence:!e.evidence};
        if(apply(s,bad)!=="conflict")throw Error("id conflict");
        checkState(s);transitions++;
      }
      if(completions>1||s.completed!==(completions===1))throw Error("completion count");
      sequences++;completed+=s.completed?1:0;rejected+=s.rejected;duplicates+=s.duplicates;conflicts+=s.conflicts;
    }
    go([],events);
  }
  return {sequences,transitions,completed,rejected,duplicates,conflicts};
}

function validate(p){
  for(const k of ["days","tail","ordinary","recovery","audit","surge","loss","outage","transport","travel","cancel","interrupt","reconcile","access","reserve","window"])if(!Number.isSafeInteger(p[k])||p[k]<0)throw Error(k);
  if(!Array.isArray(p.capacity)||p.capacity.length!==3||p.capacity.some(x=>!Number.isSafeInteger(x)||x<0))throw Error("capacity");
  if(p.days<1||p.days+p.tail>30||p.travel<1||p.window<1||p.access>1)throw Error("range");
}

function runCase(p,mode,trace=false){
  validate(p);
  if(!["local","single","alternate","protected-alternate"].includes(mode))throw Error("mode");
  const q=[[],[],[]],waiting=[],transit=[],hold=[],jobs=[];
  const stats={created:0,completed:0,late:0,open:0,clinicalCreated:0,clinicalCompleted:0,clinicalLate:0,clinicalOpen:0,
    receiverLate:0,receiverOpen:0,accessLate:0,accessOpen:0,accepted:0,departed:0,arrived:0,cancelled:0,interrupted:0,reconciled:0,transferredComplete:0,blocked:0,duplicateCompletion:0,openAccepted:0,openTransit:0,openReconciliation:0};
  const daily=[];
  const H=p.days+p.tail;
  let id=0;
  function enqueue(j,site){j.state="queue";j.site=site;q[site].push(j);}
  function add(site,k,day,n){
    for(let i=0;i<n;i++){
      const access=(i+day+k+site)%3===0;
      const j={id:id++,origin:site,site,kind:k,access,born:day,due:day+(k===1?p.window:p.window+2),attempt:0,destination:null,state:"queue",transferred:false,ready:0};
      q[site].push(j);jobs.push(j);stats.created++;if(k!==2)stats.clinicalCreated++;
    }
  }
  const eligible=(j,d)=>!(d===1&&p.access&&j.access);
  function close(j,day){
    if(j.state==="complete"){stats.duplicateCompletion++;throw Error("duplicate completion");}
    j.state="complete";stats.completed++;
    const late=day>=j.due;if(late)stats.late++;
    if(j.kind!==2){stats.clinicalCompleted++;if(late){stats.clinicalLate++;if(j.origin!==0)stats.receiverLate++;if(j.access)stats.accessLate++;}}
    if(j.transferred)stats.transferredComplete++;
  }
  const byPriority=(a,b)=>(a.kind===2?1:0)-(b.kind===2?1:0)||a.due-b.due||a.id-b.id;
  for(let day=0;day<H;day++){
    const c=p.capacity.slice();
    if(day>=1&&day<1+p.outage){c[0]=Math.max(0,c[0]-p.loss);c[1]=Math.max(0,c[1]-p.loss);}
    // The alternate service retains separate capacity but may still face its own local workload.
    for(let i=hold.length-1;i>=0;i--){
      const j=hold[i];if(j.ready>day)continue;
      hold.splice(i,1);stats.reconciled++;j.destination=null;enqueue(j,0);
    }
    for(let i=transit.length-1;i>=0;i--){
      const j=transit[i];if(j.ready!==day)continue;
      transit.splice(i,1);
      const failed=p.interrupt>0&&(j.id+j.attempt*3)%p.interrupt===0;
      if(failed){
        stats.interrupted++;j.state="reconciliation";j.ready=day+p.reconcile+1;hold.push(j);
      }else{
        stats.arrived++;j.transferred=true;enqueue(j,j.destination);
      }
    }
    for(let i=waiting.length-1;i>=0;i--){
      const j=waiting[i];if(j.ready!==day)continue;
      waiting.splice(i,1);
      const cancelled=p.cancel>0&&(j.id+j.attempt)%p.cancel===0;
      if(cancelled){
        stats.cancelled++;j.destination=null;enqueue(j,0);
      }else{
        stats.departed++;j.state="transit";j.ready=day+p.travel;transit.push(j);
      }
    }
    if(day<p.days)for(let site=0;site<3;site++){
      add(site,0,day,p.ordinary+(site===0&&day===1?p.surge:0));
      add(site,1,day,site===0?p.recovery:Math.floor(p.recovery/2));
      add(site,2,day,p.audit);
    }
    for(let site=0;site<3;site++){
      q[site].sort(byPriority);
      const keep=[];
      for(const j of q[site]){
        const cost=1+(j.kind===1?1:0)+(j.access?1:0);
        const clinicalPending=keep.some(x=>x.kind!==2);
        if(c[site]<cost||j.kind===2&&clinicalPending){keep.push(j);continue;}
        c[site]-=cost;close(j,day);
      }
      q[site]=keep;
    }
    if(mode!=="local"){
      let slots=p.transport;
      const keep=[];
      for(const j of q[0]){
        if(j.kind!==1||j.attempt>=2||slots===0||day+1+p.travel>=H){keep.push(j);continue;}
        const candidates=mode==="single"?[1]:j.attempt===0?[1,2]:[2,1];
        let dest=null;
        for(const d of candidates){
          if(!eligible(j,d))continue;
          if(mode==="protected-alternate"){
            const cost=2+(j.access?1:0);
            // Nominal backlog and accepted claims, not knowledge of future realized capacity.
            const claims=[...waiting,...transit].filter(x=>x.destination===d).reduce((a,x)=>a+2+(x.access?1:0),0);
            const pending=q[d].filter(x=>x.kind!==2).reduce((a,x)=>a+1+(x.kind===1?1:0)+(x.access?1:0),0);
            if(p.capacity[d]-p.reserve-claims-pending<cost)continue;
            if(day+1+p.travel>=j.due)continue;
          }
          dest=d;break;
        }
        if(dest===null){stats.blocked++;keep.push(j);continue;}
        j.attempt++;j.destination=dest;j.state="accepted";j.ready=day+1;waiting.push(j);stats.accepted++;slots--;
      }
      q[0]=keep;
    }
    if(c.some(x=>x<0))throw Error("capacity");
    if(trace)daily.push({day,queued:q.map(x=>x.length),accepted:waiting.length,transit:transit.length,reconciliation:hold.length,capacity:c});
  }
  const remaining=[...q.flat(),...waiting,...transit,...hold];
  if(new Set(remaining.map(x=>x.id)).size!==remaining.length)throw Error("duplicate ownership");
  for(const j of remaining){
    if(j.state==="complete")throw Error("terminal still queued");
    stats.open++;if(j.kind!==2){stats.clinicalOpen++;if(j.origin!==0)stats.receiverOpen++;if(j.access)stats.accessOpen++;}
  }
  stats.openAccepted=waiting.length;stats.openTransit=transit.length;stats.openReconciliation=hold.length;
  if(stats.created!==stats.completed+stats.open||stats.clinicalCreated!==stats.clinicalCompleted+stats.clinicalOpen)throw Error("obligation conservation");
  if(stats.accepted!==stats.departed+stats.cancelled+waiting.length)throw Error("acceptance conservation");
  if(stats.departed!==stats.arrived+stats.interrupted+transit.length)throw Error("departure conservation");
  if(stats.interrupted!==stats.reconciled+hold.length)throw Error("reconciliation conservation");
  if(stats.transferredComplete>stats.arrived)throw Error("completion without arrival");
  stats.clinicalClear=stats.clinicalLate===0&&stats.clinicalOpen===0;
  return {stats,daily};
}

function grid(){
  const modes=["local","single","alternate","protected-alternate"];
  const agg=Object.fromEntries(modes.map(m=>[m,{rows:0,clinicalClear:0,clinicalLate:0,clinicalOpen:0,receiverLate:0,receiverOpen:0,accessOpen:0,accepted:0,cancelled:0,interrupted:0,reconciled:0,transferredComplete:0,openReconciliation:0}]));
  let contexts=0,evaluations=0,checks=0,alternateOnly=0,receiverWorse=0;const examples=[];
  for(const capacity of [[3,5,7],[5,7,9],[7,5,9],[9,9,9]])
  for(const ordinary of [1,2,3])
  for(const recovery of [1,2])
  for(const audit of [0,1])
  for(const surge of [0,2])
  for(const loss of [0,3])
  for(const outage of [0,2,4])
  for(const transport of [0,1,2])
  for(const travel of [1,2])
  for(const cancel of [0,3])
  for(const interrupt of [0,4])
  for(const reconcile of [0,2])
  for(const access of [0,1])
  for(const reserve of [0,2])
  for(const window of [2,4]){
    const p={days:4,tail:3,capacity,ordinary,recovery,audit,surge,loss,outage,transport,travel,cancel,interrupt,reconcile,access,reserve,window};
    // Avoid duplicated no-transport combinations; retain all distinct local stress settings.
    if(transport===0&&(travel!==1||cancel!==0||interrupt!==0||reconcile!==0||access!==0||reserve!==0))continue;
    if(outage===0&&loss!==0)continue;
    const out=modes.map(m=>runCase(p,m).stats);
    contexts++;
    for(let i=0;i<modes.length;i++){
      const q=agg[modes[i]],x=out[i];q.rows++;evaluations++;checks+=6;
      if(x.clinicalClear)q.clinicalClear++;
      for(const k of Object.keys(q))if(k!=="rows"&&k!=="clinicalClear")q[k]+=x[k];
    }
    if(out[2].clinicalClear&&!out[1].clinicalClear)alternateOnly++;
    if(out[3].receiverLate+out[3].receiverOpen>out[0].receiverLate+out[0].receiverOpen)receiverWorse++;
    if(capacity[0]===3&&ordinary===2&&recovery===2&&audit===1&&surge===2&&loss===3&&outage===2&&transport===2&&travel===1&&cancel===3&&interrupt===4&&reconcile===2&&access===1&&reserve===2&&window===4)examples.push({p,out});
  }
  return {contexts,evaluations,checks,alternateOnly,receiverWorse,byMode:agg,examples};
}

function focused(){
  let checks=0;
  for(const mode of ["local","single","alternate","protected-alternate"])
  for(const capacity of [[0,0,0],[0,20,20],[20,20,20]])
  for(const cancel of [0,1])
  for(const interrupt of [0,1])
  for(const transport of [0,2]){
    const p={days:2,tail:4,capacity,ordinary:1,recovery:1,audit:0,surge:0,loss:0,outage:0,transport,travel:1,cancel,interrupt,reconcile:0,access:0,reserve:0,window:4};
    const x=runCase(p,mode,true);
    if((mode==="local"||transport===0)&&x.stats.accepted!==0)throw Error("no transfer");checks++;
    if(capacity.every(z=>z===0)&&x.stats.completed!==0)throw Error("zero capacity");checks++;
    if(x.daily.some(d=>d.capacity.some(z=>z<0)))throw Error("negative");checks++;
    if(x.stats.duplicateCompletion!==0)throw Error("duplicate");checks++;
  }
  return checks;
}

export {eventModel,apply,checkState,permutationAudit,runCase,grid,focused};
