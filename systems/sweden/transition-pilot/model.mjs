export const resources=["ward","outpatient","municipal","review","transport"];
export const actors=["region","municipality","patient"];
export const stages=["identified","drafted","reviewed","ready","accepted","departed","served","verified"];
export function requireThat(x,msg){if(!x)throw new Error(msg)}

export function nat(x){return Number.isSafeInteger(x)&&x>=0}

export function config(c){
 requireThat(c&&c.synthetic===true,"fictional configuration required");
 requireThat(nat(c.periods)&&c.periods>0&&c.periods<=1000,"invalid horizon");
 requireThat(nat(c.arrivals)&&c.arrivals<=1000,"invalid arrivals");
 for(const k of resources)requireThat(nat(c.capacity[k])&&nat(c.ordinary[k]),"invalid resource "+k);
 for(const k of ["missingEvery","correctionEvery","declineEvery","outageEvery","recordDelay","caseMixOffset"])requireThat(nat(c[k]),"invalid "+k);
 for(const k of ["draftCost","reviewCost","receivingCost","wardCost","transportCost","patientCost","fixedCost","transferPerServed"])requireThat(nat(c[k]),"invalid "+k);
 requireThat(["ordinary","strengthened","candidate","combined"].includes(c.arm),"invalid arm");
 return c;
}

export function makeCase(id,t,c){
 const n=id+c.caseMixOffset;
 return {id,opened:t,stage:"identified",revision:1,reviewedRevision:null,ready:false,accepted:false,departure:null,service:null,verified:null,recorded:null,
 missing:c.missingEvery>0&&n%c.missingEvery===0,needsCorrection:c.correctionEvery>0&&n%c.correctionEvery===0,declined:c.declineEvery>0&&n%c.declineEvery===0,
 corrected:false,withdrawn:false,events:[]};
}

export function tick(s,t){
 const c=s.config, cap={...c.capacity}, ordinary={}, used={}, uncovered={};
 for(const k of resources){ordinary[k]=Math.min(cap[k],c.ordinary[k]);cap[k]-=ordinary[k];uncovered[k]=c.ordinary[k]-ordinary[k];used[k]=0}
 const outage=c.outageEvery>0&&(t+1)%c.outageEvery===0&&(c.arm==="candidate"||c.arm==="combined");
 const spend=(k,n)=>{if(cap[k]<n)return false;cap[k]-=n;used[k]+=n;return true};
 const advance=(x,stage)=>{x.stage=stage;x.events.push({time:t,stage,revision:x.revision});};
 const costs={region:0,municipality:0,patient:0}, transfers={region:0,municipality:0,patient:0};
 for(let i=0;i<c.arrivals;i++)s.cases.push(makeCase(++s.seq,t,c));
 // One transition per case per period; ward occupation accounted independently.
 for(const x of s.cases){
  if(x.departure===null&&!x.declined){
   if(spend("ward",1)){costs.region+=c.wardCost}
   else s.wardUncovered++;
  }
  if(x.declined){if(x.stage!=="declined")advance(x,"declined");continue}
  if(x.stage==="verified")continue;
  if(x.stage==="identified"){
   if(x.missing){if(!spend("review",1))continue;x.missing=false;costs.region+=c.reviewCost;continue}
   if(outage)continue;
   if(!spend("outpatient",1))continue;
   costs.region+=c.draftCost;advance(x,"drafted");continue;
  }
  if(x.stage==="drafted"){
   if(!spend("review",1))continue;
   costs.region+=c.reviewCost;x.reviewedRevision=x.revision;advance(x,"reviewed");continue;
  }
  if(x.stage==="reviewed"){
   if(x.needsCorrection&&!x.corrected){
    x.corrected=true;x.revision++;x.reviewedRevision=null;x.ready=false;x.accepted=false;advance(x,"identified");continue;
   }
   if(!spend("outpatient",1))continue;
   x.ready=true;advance(x,"ready");continue;
  }
  if(x.stage==="ready"){
   if(!spend("municipal",1))continue;
   costs.municipality+=c.receivingCost;x.accepted=true;advance(x,"accepted");continue;
  }
  if(x.stage==="accepted"){
   if(!x.ready||x.reviewedRevision!==x.revision||!x.accepted)throw Error("broken transition chain");
   if(!spend("transport",1))continue;
   costs.region+=c.transportCost;costs.patient+=c.patientCost;x.departure=t;advance(x,"departed");continue;
  }
  if(x.stage==="departed"){
   if(!spend("municipal",1))continue;
   costs.municipality+=c.receivingCost;x.service=t;
   transfers.region-=c.transferPerServed;transfers.municipality+=c.transferPerServed;
   advance(x,"served");continue;
  }
  if(x.stage==="served"){
   if(!spend("review",1))continue;
   costs.region+=c.reviewCost;x.verified=t;x.recorded=t+c.recordDelay;advance(x,"verified");continue;
  }
 }
 if(t===0)costs.region+=c.fixedCost;
 for(const k of actors){s.costs[k]+=costs[k];s.transfers[k]+=transfers[k]}
 for(const k of resources)requireThat(cap[k]+ordinary[k]+used[k]===c.capacity[k],"resource balance");
 requireThat(actors.reduce((a,k)=>a+transfers[k],0)===0,"transfer balance");
 const row={time:t,ordinary,used,remaining:cap,uncovered, costs,transfers,outage,cohort:s.cases.length,wardUncovered:s.wardUncovered,departed:s.cases.filter(x=>x.departure!==null).length,served:s.cases.filter(x=>x.service!==null).length,recorded:s.cases.filter(x=>x.recorded!==null&&x.recorded<=t).length};
 s.periods.push(row);
}

export function simulate(c){
 config(c);const s={config:c,seq:0,cases:[],periods:[],wardUncovered:0,costs:Object.fromEntries(actors.map(x=>[x,0])),transfers:Object.fromEntries(actors.map(x=>[x,0]))};
 for(let t=0;t<c.periods;t++)tick(s,t);
 return s;
}

export function report(s,cutoff,horizon){
 requireThat(nat(cutoff)&&cutoff<s.config.periods&&nat(horizon),"invalid cutoff/horizon");
 const cases=s.cases.filter(x=>x.opened<=cutoff);
 let mature=0,recorded=0,served=0,departed=0,declined=0,lateRecorded=0,pending=0,unknown=0;
 for(const x of cases){
  if(x.opened+horizon>cutoff){pending++;continue}
  mature++;
  if(x.declined){declined++;continue}
  const due=x.opened+horizon;
  if(x.departure!==null&&x.departure<=due)departed++;
  if(x.service!==null&&x.service<=due)served++;
  if(x.verified!==null&&x.verified<=due&&x.recorded<=cutoff)recorded++;
  else {unknown++;if(x.verified!==null&&x.verified<=due&&x.recorded>cutoff)lateRecorded++}
 }
 const periods=s.periods.filter(x=>x.time<=cutoff);
 const costs=Object.fromEntries(actors.map(k=>[k,periods.reduce((sum,p)=>sum+p.costs[k],0)]));
 const transfers=Object.fromEntries(actors.map(k=>[k,periods.reduce((sum,p)=>sum+p.transfers[k],0)]));
 const netCash=Object.fromEntries(actors.map(k=>[k,costs[k]-transfers[k]]));
 const joint=actors.reduce((a,k)=>a+costs[k],0);
 requireThat(joint===actors.reduce((a,k)=>a+netCash[k],0),"cash conservation");
 return {cutoff,horizon,eligible:cases.length,mature,pending,departed,served,recorded,declined,unknown,lateRecorded,recordedFraction:mature?recorded/mature:null,conditionalCompletionBounds:mature?[recorded/mature,1]:null,costs,transfers,netCash,joint,uncoveredOrdinary:Object.fromEntries(resources.map(k=>[k,periods.reduce((a,p)=>a+p.uncovered[k],0)])),wardUncovered:periods.at(-1)?.wardUncovered??0};
}

export function compare(a,b){
 requireThat(a.cutoff===b.cutoff&&a.horizon===b.horizon&&a.eligible===b.eligible&&a.mature===b.mature,"unmatched comparison");
 return {recordedDifference:a.recordedFraction===null||b.recordedFraction===null?null:b.recordedFraction-a.recordedFraction,jointDifference:b.joint-a.joint,netCashDifference:Object.fromEntries(actors.map(k=>[k,b.netCash[k]-a.netCash[k]])),wardUncoveredDifference:b.wardUncovered-a.wardUncovered,ordinaryDifference:Object.fromEntries(resources.map(k=>[k,b.uncoveredOrdinary[k]-a.uncoveredOrdinary[k]]))};
}

export function grid(){
 const out=[];
 for(const arrivals of [1,2,4])for(const municipal of [2,4,8])for(const review of [2,4,8])for(const missingEvery of [0,3])for(const correctionEvery of [0,4])for(const outageEvery of [0,5])for(const recordDelay of [0,3])for(const declineEvery of [0,7]){
  const base={synthetic:true,periods:20,arrivals,capacity:{ward:12,outpatient:8,municipal,review,transport:4},ordinary:{ward:2,outpatient:2,municipal:1,review:1,transport:1},missingEvery,correctionEvery,declineEvery,outageEvery,recordDelay,caseMixOffset:0,draftCost:2,reviewCost:3,receivingCost:4,wardCost:5,transportCost:2,patientCost:1,fixedCost:0,transferPerServed:0,arm:"ordinary"};
  const reports={};
  for(const arm of ["ordinary","strengthened","candidate","combined"]){
   const c={...base,arm,capacity:{...base.capacity},ordinary:{...base.ordinary}};
   if(arm==="strengthened"||arm==="combined"){c.capacity.municipal+=2;c.fixedCost+=30}
   if(arm==="candidate"||arm==="combined"){c.capacity.outpatient+=2;c.draftCost=1;c.fixedCost+=20}
   const run=simulate(c);reports[arm]=report(run,19,10);
  }
  out.push({context:{arrivals,municipal,review,missingEvery,correctionEvery,outageEvery,recordDelay,declineEvery},reports,comparisons:Object.fromEntries(["strengthened","candidate","combined"].map(k=>[k,compare(reports.ordinary,reports[k])]))});
 }
 return out;
}
