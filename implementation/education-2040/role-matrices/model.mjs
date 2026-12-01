// Fictional role-specific assessment accounting. No actual learner records or certification.
const ID=/^[A-Za-z0-9][A-Za-z0-9_.-]{0,95}$/;
const id=x=>typeof x==="string"&&ID.test(x);
const arr=Array.isArray;
const int=x=>Number.isSafeInteger(x)&&x>=0;
const text=x=>typeof x==="string"&&x.trim().length>0;
const unique=a=>new Set(a).size===a.length;
const check=(v,m)=>{if(!v)throw Error(m)};
const dimensions=["assisted","retained","practical","recovery"];
const ratings=["demonstrated","partial","not-demonstrated","not-assessed"];
function shape(x,keys,label){
 check(x&&typeof x==="object"&&!arr(x),label+" must be object");
 check(Object.keys(x).length===keys.length&&keys.every(k=>Object.hasOwn(x,k)),label+" field mismatch");
}
function validateMatrix(m){
 shape(m,["schema","id","notice","roles","dimensions","items"],"matrix");
 check(m.schema===1&&id(m.id)&&text(m.notice),"Matrix header");
 check(arr(m.roles)&&unique(m.roles)&&m.roles.length>0&&m.roles.every(id),"Roles");
 check(arr(m.dimensions)&&JSON.stringify(m.dimensions)===JSON.stringify(dimensions),"Dimensions");
 check(arr(m.items)&&m.items.length>0&&m.items.length<=500,"Items");
 const items=new Map();
 for(const x of m.items){
  shape(x,["id","role","title","foundation","dimensions","critical"],"item");
  check(id(x.id)&&!items.has(x.id)&&m.roles.includes(x.role),"Item identity");
  check([x.title,x.foundation,x.critical].every(text),"Item description");
  shape(x.dimensions,dimensions,"dimension descriptions");
  check(dimensions.every(k=>text(x.dimensions[k])),"Dimension objective");
  items.set(x.id,x);
 }
 check(m.roles.every(r=>m.items.some(x=>x.role===r)),"Role without items");
 return items;
}
function validatePlan(m,p){
 const items=validateMatrix(m);
 shape(p,["schema","id","matrixVersion","arms","reference","frozenAt","windows","cohort"],"plan");
 check(p.schema===1&&id(p.id)&&p.matrixVersion===m.id&&int(p.frozenAt),"Plan identity");
 check(arr(p.arms)&&p.arms.length>=2&&unique(p.arms)&&p.arms.every(id)&&p.arms.includes(p.reference),"Arms");
 shape(p.windows,dimensions,"windows");
 for(const d of dimensions){
  shape(p.windows[d],["earliest","latest"],"window");
  check(int(p.windows[d].earliest)&&int(p.windows[d].latest)&&p.windows[d].earliest<=p.windows[d].latest,"Assessment window");
 }
 check(p.windows.retained.earliest>p.windows.assisted.latest,"Delayed independent transfer must follow assisted window");
 check(arr(p.cohort)&&p.cohort.length>0&&p.cohort.length<=10000,"Cohort");
 const learners=new Map();
 for(const x of p.cohort){
  shape(x,["id","role","arm","assignedAt","items"],"learner");
  check(id(x.id)&&!learners.has(x.id)&&m.roles.includes(x.role)&&p.arms.includes(x.arm),"Learner identity");
  check(int(x.assignedAt)&&x.assignedAt>=p.frozenAt,"Assignment time");
  check(arr(x.items)&&x.items.length>0&&unique(x.items)&&x.items.every(k=>items.get(k)?.role===x.role),"Role-specific item allocation");
  for(const d of dimensions)check(Number.isSafeInteger(x.assignedAt+p.windows[d].latest),"Horizon overflow");
  learners.set(x.id,x);
 }
 return {items,learners};
}
function validateRecords(m,p,records){
 const {items,learners}=validatePlan(m,p);
 shape(records,["schema","planId","matrixVersion","observations"],"records");
 check(records.schema===1&&records.planId===p.id&&records.matrixVersion===m.id,"Record version");
 check(arr(records.observations)&&records.observations.length<=1000000,"Observation list");
 const seen=new Set(),byAssessment=new Map();
 for(const o of records.observations){
  shape(o,["id","learner","item","dimension","assessor","caseVersion","configuration","observedAt","recordedAt","rating","critical"],"observation");
  check(id(o.id)&&!seen.has(o.id),"Observation ID");seen.add(o.id);
  const learner=learners.get(o.learner);
  check(learner&&learner.items.includes(o.item)&&dimensions.includes(o.dimension),"Unplanned assessment");
  check(id(o.assessor)&&id(o.caseVersion),"Assessor/case identity");
  const w=p.windows[o.dimension];
  check(int(o.observedAt)&&int(o.recordedAt)&&o.recordedAt>=o.observedAt&&o.observedAt>=learner.assignedAt+w.earliest&&o.observedAt<=learner.assignedAt+w.latest,"Assessment timing");
  // For this toy protocol, only assisted assessment uses a declared target assistant.
  check(o.dimension==="assisted"?id(o.configuration):o.configuration===null,"Configuration boundary");
  check(ratings.includes(o.rating)&&["present","absent","not-assessed"].includes(o.critical),"Rating code");
  check(!(o.rating==="demonstrated"&&o.critical==="present"),"Inconsistent critical concern");
  const key=[o.learner,o.item,o.dimension].join("|");
  if(!byAssessment.has(key))byAssessment.set(key,new Map());
  const group=byAssessment.get(key);
  check(!group.has(o.assessor)&&group.size<4,"Duplicate or excess assessor");
  const first=group.values().next().value;
  if(first)check(first.caseVersion===o.caseVersion&&first.configuration===o.configuration&&first.observedAt===o.observedAt,"Assessor records must refer to same declared assessment");
  group.set(o.assessor,o);
 }
 // Delayed transfer must not reuse the assisted case version for this competency.
 for(const l of learners.values())for(const item of l.items){
  const first=byAssessment.get([l.id,item,"assisted"].join("|"))?.values().next().value;
  const later=byAssessment.get([l.id,item,"retained"].join("|"))?.values().next().value;
  if(first&&later)check(first.caseVersion!==later.caseVersion,"Delayed transfer reuses assisted case");
 }
 return {items,learners,byAssessment};
}
function classify(rows){
 const present=rows.filter(o=>o.rating!=="not-assessed");
 const rs=new Set(present.map(o=>o.rating));
 const cs=new Set(rows.filter(o=>o.critical!=="not-assessed").map(o=>o.critical));
 const category=rs.size===0?"notAssessed":rs.size>1?"disputed":({demonstrated:"demonstrated",partial:"partial","not-demonstrated":"notDemonstrated"})[present[0].rating];
 const critical=cs.has("present")?(cs.has("absent")?"criticalDisputed":"criticalPresent"):cs.has("absent")?"criticalAbsentOnly":"criticalNotAssessed";
 let comparable=0,agree=0;
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
  if(rows[i].rating==="not-assessed"||rows[j].rating==="not-assessed")continue;
  comparable++;agree+=Number(rows[i].rating===rows[j].rating);
 }
 return {category,critical,comparable,agree,coders:rows.length};
}
function empty(){return {planned:0,notDue:0,mature:0,missing:0,notAssessed:0,disputed:0,demonstrated:0,partial:0,notDemonstrated:0,criticalPresent:0,criticalDisputed:0,criticalAbsentOnly:0,criticalNotAssessed:0,singleCoder:0,multiCoder:0,comparablePairs:0,agreePairs:0}}
function add(count,state){
 count.planned++;
 if(state.category==="notDue"){count.notDue++;return}
 count.mature++;count[state.category]++;
 if(state.category==="missing")return;
 count[state.critical]++;
 count.singleCoder+=Number(state.coders===1);count.multiCoder+=Number(state.coders>1);
 count.comparablePairs+=state.comparable;count.agreePairs+=state.agree;
}
function finish(a){
 const recorded=a.mature-a.missing;
 check(a.planned===a.notDue+a.mature,"Planned partition");
 check(recorded===a.notAssessed+a.disputed+a.demonstrated+a.partial+a.notDemonstrated,"Mature partition");
 check(recorded===a.criticalPresent+a.criticalDisputed+a.criticalAbsentOnly+a.criticalNotAssessed,"Critical partition");
 check(recorded===a.singleCoder+a.multiCoder,"Coder partition");
 const uncertain=a.missing+a.notAssessed+a.disputed;
 return {...a,recorded,uncertain,criticalConcerns:a.criticalPresent+a.criticalDisputed,
  descriptiveDemonstrationBounds:a.mature?{lower:a.demonstrated/a.mature,upper:(a.demonstrated+uncertain)/a.mature}:null,
  rawPairAgreement:a.comparablePairs?a.agreePairs/a.comparablePairs:null};
}
function summarize(m,p,records,cutoff){
 check(int(cutoff)&&cutoff>=p.frozenAt,"Invalid cutoff");
 const {learners,byAssessment}=validateRecords(m,p,records);
 const cells=new Map(),roles=new Map(),overall=new Map(dimensions.map(d=>[d,empty()]));
 const items=new Map(),paired=new Map(),concern=new Map();
 const get=(map,key,make)=>{if(!map.has(key))map.set(key,make());return map.get(key)};
 for(const l of learners.values()){
  for(const item of l.items){
   const states={};
   for(const d of dimensions){
    const due=l.assignedAt+p.windows[d].latest;
    let state;
    if(due>cutoff)state={category:"notDue"};
    else{
     const rows=[...(byAssessment.get([l.id,item,d].join("|"))?.values()||[])].filter(o=>o.recordedAt<=cutoff);
     state=rows.length?classify(rows):{category:"missing"};
    }
    states[d]=state;
    for(const count of [overall.get(d),get(roles,[l.role,d].join("|"),empty),get(cells,[l.role,l.arm,d].join("|"),empty),get(items,[item,d].join("|"),empty)])add(count,state);
    if(["criticalPresent","criticalDisputed"].includes(state.critical)){
     const q=get(concern,[l.role,l.arm,item,d].join("|"),()=>({role:l.role,arm:l.arm,item,dimension:d,count:0}));
     q.count++;
    }
   }
   const q=get(paired,[l.role,l.arm].join("|"),()=>({role:l.role,arm:l.arm,planned:0,bothMature:0,bothResolved:0,assistedOnlyDemonstrated:0,retainedOnlyDemonstrated:0,bothDemonstrated:0,neitherDemonstrated:0,unresolved:0}));
   q.planned++;
   if(states.assisted.category!=="notDue"&&states.retained.category!=="notDue"){
    q.bothMature++;
    const resolved=s=>["demonstrated","partial","notDemonstrated"].includes(s.category);
    if(!resolved(states.assisted)||!resolved(states.retained))q.unresolved++;
    else{
     q.bothResolved++;
     const a=states.assisted.category==="demonstrated",b=states.retained.category==="demonstrated";
     q[a&&b?"bothDemonstrated":a?"assistedOnlyDemonstrated":b?"retainedOnlyDemonstrated":"neitherDemonstrated"]++;
    }
   }
  }
 }
 for(const d of dimensions)for(const field of Object.keys(overall.get(d))){
  for(const map of [roles,cells,items])check([...map].filter(([k])=>k.endsWith("|"+d)).reduce((n,[k,v])=>n+v[field],0)===overall.get(d)[field],"Aggregate reconciliation");
 }
 for(const q of paired.values()){
  check(q.bothMature===q.bothResolved+q.unresolved,"Paired maturity partition");
  check(q.bothResolved===q.assistedOnlyDemonstrated+q.retainedOnlyDemonstrated+q.bothDemonstrated+q.neitherDemonstrated,"Paired outcome partition");
 }
 const render=(map,keys)=>[...map].sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>({...Object.fromEntries(keys.map((name,i)=>[name,k.split("|")[i]])),...finish(v)}));
 return {schema:1,planId:p.id,matrixVersion:m.id,cutoff,rosterSize:learners.size,overall:render(overall,["dimension"]),
 byRole:render(roles,["role","dimension"]),byRoleArm:render(cells,["role","arm","dimension"]),byItem:render(items,["item","dimension"]),
 paired:[...paired.values()],criticalConcernQueue:[...concern.values()],
 notice:"Fictional descriptive coded observations, not clinical competence certification, causal effects, actual qualifications or authorization. No individual scores or pass/fail."};
}
export {validateMatrix,validatePlan,validateRecords,classify,summarize};
