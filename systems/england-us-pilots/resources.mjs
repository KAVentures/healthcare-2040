export const roles=["origin","review","receiver","service","adjudication"];
export const arms=["ordinary","simplified","candidate","combined"];
export function must(x,m){if(!x)throw Error(m)}

export function nat(v){return Number.isSafeInteger(v)&&v>=0}

export function validate(c){
 must(c&&c.synthetic===true&&["england","us"].includes(c.country)&&arms.includes(c.arm),"fictional configuration required");
 must(nat(c.periods)&&c.periods>0&&c.periods<=200&&nat(c.arrivals)&&c.arrivals<=50,"invalid time/arrivals");
 for(const k of roles){
  must(nat(c.capacity[k])&&nat(c.ordinary[k])&&nat(c.unitCost[k]),"invalid resource");
 }
 for(const k of ["missingEvery","negativeEvery","appealEvery","declineEvery","outageEvery","recordLag","fixedCost","transferPerService","originWork"])must(nat(c[k]),"invalid parameter "+k);
 must(c.originWork>0&&c.originWork<=100,"invalid origin workload");
 return c;
}

export function makeCase(i,t,c){
 return {id:i,opened:t,stage:"prepare",missing:c.missingEvery>0&&i%c.missingEvery===0,negative:c.negativeEvery>0&&i%c.negativeEvery===0,appeal:c.appealEvery>0&&i%c.appealEvery===0,declined:c.declineEvery>0&&i%c.declineEvery===0,corrected:false,appealed:false,decision:null,receipt:null,action:null,service:null,adjudication:null,recorded:null,events:[]};
}

export function run(c){
 validate(c);
 const cases=[],periods=[];
 let seq=0;
 for(let t=0;t<c.periods;t++){
  for(let n=0;n<c.arrivals;n++)cases.push(makeCase(++seq,t,c));
  const remain={...c.capacity},ordinary={},uncovered={},used=Object.fromEntries(roles.map(k=>[k,0])),cost={origin:0,receiver:0,patient:0},transfer={origin:0,receiver:0,patient:0};
  for(const k of roles){
   ordinary[k]=Math.min(remain[k],c.ordinary[k]);
   uncovered[k]=c.ordinary[k]-ordinary[k];
   remain[k]-=ordinary[k];
  }
  const outage=["candidate","combined"].includes(c.arm)&&c.outageEvery>0&&(t+1)%c.outageEvery===0;
  function spend(k,n=1){
   if(remain[k]<n)return false;
   remain[k]-=n;used[k]+=n;
   const actor=["origin","review","adjudication"].includes(k)?"origin":"receiver";
   cost[actor]+=c.unitCost[k]*n;
   return true;
  }
  const advance=(x,s)=>{x.stage=s;x.events.push({time:t,stage:s});};
  // This is an invented FIFO-like stage scan, not clinical prioritization.
  // Each case takes at most one transition per period.
  for(const x of cases){
   if(x.declined){if(x.stage!=="declined")advance(x,"declined");continue}
   if(x.stage==="verified"||x.stage==="negative")continue;
   if(x.stage==="prepare"){
    if(outage||!spend("origin",c.originWork))continue;
    advance(x,"review");continue;
   }
   if(x.stage==="review"){
    if(!spend("review"))continue;
    if(x.missing&&!x.corrected){
     x.corrected=true;advance(x,"prepare");continue;
    }
    advance(x,"submit");continue;
   }
   if(x.stage==="submit"){
    if(!spend("origin"))continue;
    x.receipt=t;advance(x,"decision");continue;
   }
   if(x.stage==="decision"){
    if(!spend("receiver"))continue;
    x.decision=t;
    if(x.negative){
     if(c.country==="us"&&x.appeal&&!x.appealed){advance(x,"appeal");continue}
     advance(x,"alternative-review");continue;
    }
    advance(x,"action");continue;
   }
   if(x.stage==="appeal"){
    if(!spend("origin"))continue;
    x.appealed=true;advance(x,"appeal-review");continue;
   }
   if(x.stage==="appeal-review"){
    if(!spend("receiver"))continue;
    // Invented favorable reversal conditional on this scenario, not an actual rate.
    advance(x,"action");continue;
   }
   if(x.stage==="alternative-review"){
    if(!spend("review"))continue;
    // The scenario marks no recorded appropriate alternative delivered.
    advance(x,"negative-review");continue;
   }
   if(x.stage==="negative-review"){
    if(!spend("adjudication"))continue;
    x.adjudication=t;x.recorded=t+c.recordLag;advance(x,"negative");continue;
   }
   if(x.stage==="action"){
    if(!spend("origin"))continue;
    x.action=t;advance(x,"service");continue;
   }
   if(x.stage==="service"){
    if(!spend("service"))continue;
    x.service=t;cost.patient+=1;transfer.origin-=c.transferPerService;transfer.receiver+=c.transferPerService;
    advance(x,"verify");continue;
   }
   if(x.stage==="verify"){
    if(!spend("adjudication"))continue;
    x.adjudication=t;x.recorded=t+c.recordLag;advance(x,"verified");continue;
   }
   throw Error("unknown stage");
  }
  if(t===0)cost.origin+=c.fixedCost;
  for(const k of roles)must(remain[k]+ordinary[k]+used[k]===c.capacity[k],"resource conservation");
  must(Object.values(transfer).reduce((a,b)=>a+b,0)===0,"transfer conservation");
  periods.push({time:t,ordinary,uncovered,used,remaining:remain,cost,transfer,outage,cohort:cases.length});
 }
 return {config:c,cases,periods};
}

export function summary(s,t,h){
 must(nat(t)&&t<s.config.periods&&nat(h),"invalid horizon");
 const roster=s.cases.filter(x=>x.opened<=t),mature=roster.filter(x=>x.opened+h<=t);
 const occurred=(x,k)=>x[k]!==null&&x[k]<=x.opened+h;
 let received=0,decision=0,action=0,service=0,complete=0,negative=0,declined=0,late=0;
 for(const x of mature){
  received+=Number(occurred(x,"receipt"));decision+=Number(occurred(x,"decision"));action+=Number(occurred(x,"action"));service+=Number(occurred(x,"service"));
  declined+=Number(x.declined);
  if(occurred(x,"adjudication")){
   if(x.recorded>t)late++;
   else if(x.events.some(e=>e.stage==="verified"&&e.time<=x.opened+h))complete++;
   else if(x.events.some(e=>e.stage==="negative"&&e.time<=x.opened+h))negative++;
  }
 }
 const unknown=mature.length-complete-negative;
 const p=s.periods.filter(x=>x.time<=t),actors=["origin","receiver","patient"];
 const cost=Object.fromEntries(actors.map(k=>[k,p.reduce((a,x)=>a+x.cost[k],0)]));
 const transfer=Object.fromEntries(actors.map(k=>[k,p.reduce((a,x)=>a+x.transfer[k],0)]));
 const cash=Object.fromEntries(actors.map(k=>[k,cost[k]-transfer[k]]));
 const joint=Object.values(cost).reduce((a,b)=>a+b,0);
 must(joint===Object.values(cash).reduce((a,b)=>a+b,0),"joint balance");
 return {country:s.config.country,arm:s.config.arm,cutoff:t,horizon:h,eligible:roster.length,mature:mature.length,pending:roster.length-mature.length,received,decision,action,service,complete,negative,unknown,declined,late,recordedFraction:mature.length?complete/mature.length:null,logicalRange:mature.length?[complete/mature.length,(complete+unknown)/mature.length]:null,cost,transfer,cash,joint,uncoveredOrdinary:Object.fromEntries(roles.map(k=>[k,p.reduce((a,x)=>a+x.uncovered[k],0)]))};
}

export function contrast(a,b){
 must(a.country===b.country&&a.cutoff===b.cutoff&&a.horizon===b.horizon&&a.eligible===b.eligible&&a.mature===b.mature,"unmatched comparison");
 return {recordedDifference:a.recordedFraction===null||b.recordedFraction===null?null:b.recordedFraction-a.recordedFraction,jointDifference:b.joint-a.joint,cashDifference:Object.fromEntries(Object.keys(a.cash).map(k=>[k,b.cash[k]-a.cash[k]])),uncoveredOrdinaryDifference:Object.fromEntries(roles.map(k=>[k,b.uncoveredOrdinary[k]-a.uncoveredOrdinary[k]]))};
}

export function resourceGrid(){
 const out=[];
 for(const country of ["england","us"])for(const arrivals of [1,3])for(const receiver of [2,5])for(const service of [2,5])for(const review of [2,4])for(const missingEvery of [0,3])for(const negativeEvery of [0,4])for(const outageEvery of [0,5])for(const recordLag of [0,3])for(const declineEvery of [0,7]){
  const base={synthetic:true,country,periods:18,arrivals,capacity:{origin:9,review,receiver,service,adjudication:4},ordinary:{origin:1,review:1,receiver:1,service:1,adjudication:1},unitCost:{origin:2,review:3,receiver:4,service:6,adjudication:3},missingEvery,negativeEvery,appealEvery:2,declineEvery,outageEvery,recordLag,fixedCost:0,transferPerService:0,originWork:3,arm:"ordinary"};
  const reports={};
  for(const arm of arms){
   const c={...base,arm,capacity:{...base.capacity}};
   if(arm==="simplified"||arm==="combined"){c.originWork=2;c.capacity.receiver+=1;c.fixedCost+=12}
   if(arm==="candidate"||arm==="combined"){c.originWork=1;c.fixedCost+=20}
   if(arm==="combined"){c.capacity.service+=2;c.fixedCost+=24}
   reports[arm]=summary(run(c),17,10);
  }
  out.push({context:{country,arrivals,receiver,service,review,missingEvery,negativeEvery,outageEvery,recordLag,declineEvery},reports,contrasts:Object.fromEntries(arms.slice(1).map(k=>[k,contrast(reports.ordinary,reports[k])]))});
 }
 return out;
}
