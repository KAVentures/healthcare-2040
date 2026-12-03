// Synthetic time-accounting and resource ledger. Integer minutes and
// abstract currency units only. No staff schedule, billing or real payment.
import {need,nat,sum} from "./model.mjs";
const token=x=>typeof x==="string"&&/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,80}$/.test(x);
const distinct=x=>new Set(x).size===x.length;
const categories=["ordinary-care","drafting","review","correction","coding","authorization","appeal","receiving","patient-burden","support"];
const roles=["clinician","coder","administrator","receiving","patient","support"];
const exact=(x,keys)=>need(x&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===keys.slice().sort().join("|"),"unexpected fields");
export function validateTimeRoster(shifts,events){
 need(Array.isArray(shifts)&&Array.isArray(events),"roster and observations required");
 need(distinct(shifts.map(x=>x.id))&&distinct(events.map(x=>x.id)),"duplicate identity");
 const index=new Map();
 for(const x of shifts){
  exact(x,["synthetic","id","actor","role","configuration","start","end","recorded"]);
  need(x.synthetic===true&&["id","actor","configuration"].every(k=>token(x[k]))&&roles.includes(x.role)&&nat(x.start)&&nat(x.end)&&x.end>x.start&&nat(x.recorded)&&x.recorded<=x.start,"invalid shift");
  index.set(x.id,x);
 }
 // Overlapping roster windows for one person would double-count time.
 const byActor=new Map();
 for(const x of shifts){if(!byActor.has(x.actor))byActor.set(x.actor,[]);byActor.get(x.actor).push(x)}
 for(const xs of byActor.values()){
  xs.sort((a,b)=>a.start-b.start);
  for(let i=1;i<xs.length;i++)need(xs[i-1].end<=xs[i].start,"overlapping roster");
 }
 for(const x of events){
  exact(x,["synthetic","id","shift","category","start","end","recorded","kind"]);
  const s=index.get(x.shift);
  need(x.synthetic===true&&token(x.id)&&s&&categories.includes(x.category)&&["active","passive","unobserved"].includes(x.kind),"invalid event");
  need(nat(x.start)&&nat(x.end)&&x.start>=s.start&&x.end<=s.end&&x.end>x.start&&nat(x.recorded)&&x.recorded>=x.end,"invalid event chronology");
 }
 return index;
}
// Partition elapsed time once per actor. Conflicting active categories
// occupy an ambiguous bucket; never allocate the same minute twice.
// Passive windows do not prove active work or rest.
export function accountShift(shift,events,cutoff){
 need(nat(cutoff),"invalid cutoff");
 validateTimeRoster([shift],events);
 if(shift.recorded>cutoff||shift.start>=cutoff)return null;
 const end=Math.min(shift.end,cutoff);
 const known=events.filter(x=>x.recorded<=cutoff);
 const boundaries=[...new Set([shift.start,end,...known.flatMap(x=>[x.start,x.end])])].sort((a,b)=>a-b);
 const byCategory=Object.fromEntries(categories.map(k=>[k,0]));
 let ambiguous=0,passiveOnly=0,unobserved=0,unknown=0,observedOverlap=0,explicitUnobservedConflict=0;
 const segments=[];
 for(let i=1;i<boundaries.length;i++){
  const start=boundaries[i-1],stop=boundaries[i],minutes=stop-start;
  if(start>=end||stop<=shift.start)continue;
  const covering=known.filter(e=>e.start<=start&&e.end>=stop);
  const active=covering.filter(e=>e.kind==="active");
  const activeCategories=[...new Set(active.map(e=>e.category))];
  const declaredMissing=covering.some(e=>e.kind==="unobserved");
  if(active.length>1)observedOverlap+=minutes;
  let kind,category=null;
  if(declaredMissing&&active.length){kind="ambiguous";ambiguous+=minutes;explicitUnobservedConflict+=minutes}
  else if(activeCategories.length>1){kind="ambiguous";ambiguous+=minutes}
  else if(activeCategories.length===1){kind="active";category=activeCategories[0];byCategory[category]+=minutes}
  else if(declaredMissing){kind="unobserved";unobserved+=minutes}
  else if(covering.some(e=>e.kind==="passive")){kind="passive-only";passiveOnly+=minutes}
  else{kind="unknown";unknown+=minutes}
  segments.push({start,end:stop,minutes,kind,category});
 }
 const active=sum(Object.values(byCategory));
 need(active+ambiguous+passiveOnly+unobserved+unknown===end-shift.start,"time conservation");
 return {id:shift.id,role:shift.role,configuration:shift.configuration,elapsed:end-shift.start,scheduled:shift.end-shift.start,active,byCategory,ambiguous,passiveOnly,unobserved,unknown,observedOverlap,explicitUnobservedConflict,segments,
 // Bounds describe declared measurement coverage, not true workload if
 // observations are themselves incorrect. Passive windows are unresolved.
 activeRange:[active,active+ambiguous+passiveOnly+unobserved+unknown],
 clinicalAuthorization:false};
}
export function timeReport(shifts,events,cutoff){
 validateTimeRoster(shifts,events);
 const rows=shifts.map(s=>accountShift(s,events.filter(e=>e.shift===s.id),cutoff)).filter(Boolean);
 const groups=new Map();
 for(const row of rows){
  const key=JSON.stringify([row.configuration,row.role]);
  if(!groups.has(key))groups.set(key,{configuration:row.configuration,role:row.role,shifts:0,elapsed:0,active:0,ambiguous:0,passiveOnly:0,unobserved:0,unknown:0,byCategory:Object.fromEntries(categories.map(k=>[k,0]))});
  const g=groups.get(key);g.shifts++;
  for(const k of ["elapsed","active","ambiguous","passiveOnly","unobserved","unknown"])g[k]+=row[k];
  for(const k of categories)g.byCategory[k]+=row.byCategory[k];
 }
 return {synthetic:true,cutoff,rows,groups:[...groups.values()],clinicalAuthorization:false};
}
// A single transfer has two opposite ledger entries. An expense to an
// external actor stays visible outside the declared perimeter; the
// reconciliation is not an economic opportunity-cost calculation.
export function reconcileCash(actors,transactions,cutoff){
 need(Array.isArray(actors)&&actors.every(token)&&distinct(actors)&&nat(cutoff),"invalid perimeter");
 need(Array.isArray(transactions)&&distinct(transactions.map(x=>x.id)),"invalid transactions");
 const inside=new Set(actors),ledger=Object.fromEntries(actors.map(a=>[a,{inflow:0,outflow:0,net:0}]));
 let externalInflow=0,externalOutflow=0,internalTransfers=0,ignored=0;
 for(const x of transactions){
  exact(x,["synthetic","id","payer","receiver","amount","recorded","kind"]);
  need(x.synthetic===true&&["id","payer","receiver"].every(k=>token(x[k]))&&x.payer!==x.receiver&&nat(x.amount)&&nat(x.recorded)&&["payment","refund","expense","funding"].includes(x.kind),"invalid payment");
  if(x.recorded>cutoff)continue;
  const from=inside.has(x.payer),to=inside.has(x.receiver);
  if(!from&&!to){ignored++;continue}
  if(from){ledger[x.payer].outflow+=x.amount;ledger[x.payer].net-=x.amount}
  if(to){ledger[x.receiver].inflow+=x.amount;ledger[x.receiver].net+=x.amount}
  if(from&&to)internalTransfers+=x.amount;
  else if(from)externalOutflow+=x.amount;
  else externalInflow+=x.amount;
 }
 const net=sum(Object.values(ledger).map(x=>x.net));
 need(net===externalInflow-externalOutflow,"cash conservation");
 return {synthetic:true,cutoff,ledger,internalTransfers,externalInflow,externalOutflow,net,ignored,
  actualEconomicValue:null,actualCashSaving:null,clinicalAuthorization:false};
}
export function timeFixture(){
 const shift=(id,actor,role)=>({synthetic:true,id,actor,role,configuration:"fictional-v1",start:0,end:60,recorded:0});
 const shifts=[shift("s1","actor-a","clinician"),shift("s2","actor-b","coder"),shift("s3","actor-c","patient")];
 const event=(id,shift,category,start,end,kind="active",recorded=end)=>({synthetic:true,id,shift,category,start,end,recorded,kind});
 const events=[event("a","s1","drafting",0,15),event("b","s1","drafting",10,20),event("c","s1","review",15,30),event("d","s1","ordinary-care",30,45),event("e","s1","support",40,50,"passive"),event("f","s1","support",45,50,"unobserved"),event("g","s1","correction",50,60,"active",70),event("h","s2","coding",0,20),event("i","s2","review",20,40),event("j","s2","support",35,45,"unobserved"),event("k","s3","patient-burden",0,30),event("l","s3","patient-burden",30,60,"passive")];
 const tx=(id,payer,receiver,amount,recorded,kind)=>({synthetic:true,id,payer,receiver,amount,recorded,kind});
 const transactions=[tx("p1","provider","payer",30,10,"refund"),tx("p2","payer","provider",100,20,"payment"),tx("p3","provider","vendor",25,30,"expense"),tx("p4","government","provider",10,40,"funding"),tx("p5","provider","vendor",5,70,"expense")];
 return {shifts,events,actors:["provider","payer"],transactions};
}
