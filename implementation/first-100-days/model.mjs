// Fictional readiness planning. No clinical deployment, real authorization, or budget estimate.
const ID=/^[A-Za-z0-9][A-Za-z0-9_.-]{0,95}$/;
const id=x=>typeof x==="string"&&ID.test(x);
const int=x=>Number.isSafeInteger(x)&&x>=0;
const pos=x=>int(x)&&x>0;
const uniq=x=>new Set(x).size===x.length;
const check=(v,m)=>{if(!v)throw Error(m)};
const arr=Array.isArray;
function validateCatalogue(c){
 check(c.schema===1&&id(c.id)&&arr(c.roles)&&c.roles.length>0&&c.roles.every(id)&&uniq(c.roles),"Invalid catalogue");
 check(arr(c.packages)&&c.packages.length>0&&c.packages.length<=100,"Package count");
 const map=new Map(),outputs=new Set();
 for(const p of c.packages){
  check(id(p.id)&&!map.has(p.id)&&typeof p.title==="string"&&p.title.length&&typeof p.description==="string"&&p.description.length,"Package identity");
  check(["governance","measurement","design","sandbox","review"].includes(p.stage),"Stage");
  check(arr(p.depends)&&uniq(p.depends)&&p.depends.every(id)&&!p.depends.includes(p.id),"Dependency list");
  check(arr(p.roles)&&p.roles.length>0&&uniq(p.roles)&&p.roles.every(x=>c.roles.includes(x)),"Role list");
  check(arr(p.deliverables)&&p.deliverables.length>0&&uniq(p.deliverables)&&p.deliverables.every(id),"Deliverable list");
  for(const d of p.deliverables){check(!outputs.has(d),"Duplicate deliverable");outputs.add(d)}
  check(pos(p.duration)&&p.duration%5===0&&int(p.startCost)&&int(p.perPeriod),"Duration/cost");
  map.set(p.id,p);
 }
 for(const p of c.packages)for(const d of p.depends)check(map.has(d),"Unknown dependency "+d);
 const stack=new Set(),done=new Set(),order=[];
 function visit(x){if(done.has(x))return;check(!stack.has(x),"Dependency cycle");stack.add(x);for(const d of map.get(x).depends)visit(d);stack.delete(x);done.add(x);order.push(x)}
 for(const p of c.packages)visit(p.id);
 return {map,order};
}
function validateContext(c,x){
 const {map}=validateCatalogue(c);
 check(x.schema===1&&id(x.id)&&pos(x.horizon)&&x.horizon<=500&&x.horizon%5===0,"Invalid context");
 const periods=x.horizon/5;
 check(arr(x.budget)&&x.budget.length===periods&&x.budget.every(int),"Budget profile");
 check(x.roles&&Object.keys(x.roles).length===c.roles.length&&c.roles.every(r=>arr(x.roles[r])&&x.roles[r].length===periods&&x.roles[r].every(int)),"Role profile");
 check(arr(x.blocks)&&arr(x.delays),"Blocks and delays");
 const blocks=new Map(),delays=new Map();
 for(const v of x.blocks){check(map.has(v.package)&&!blocks.has(v.package)&&int(v.until)&&v.until%5===0&&v.until<=x.horizon+5&&id(v.reason),"Invalid block");blocks.set(v.package,v)}
 for(const v of x.delays){check(map.has(v.package)&&!delays.has(v.package)&&pos(v.extra)&&v.extra%5===0,"Invalid delay");delays.set(v.package,v.extra)}
 check(arr(x.priority)&&uniq(x.priority)&&x.priority.every(p=>map.has(p)),"Invalid priority");
 return {map,periods,blocks,delays};
}
function plan(c,x){
 const {map,periods,blocks,delays}=validateContext(c,x);
 const state=new Map(c.packages.map(p=>[p.id,{id:p.id,start:null,finish:null,remaining:(p.duration+(delays.get(p.id)||0))/5,work:0}]));
 const totalCost={startup:0,recurring:0};const records=[];
 const order=[...x.priority,...c.packages.map(p=>p.id).filter(k=>!x.priority.includes(k))];
 for(let k=0;k<periods;k++){
  const day=k*5, available=Object.fromEntries(c.roles.map(r=>[r,x.roles[r][k]]));
  const usage=Object.fromEntries(c.roles.map(r=>[r,0]));
  let money=x.budget[k],startup=0,recurring=0;
  const progressed=[],started=[],completed=[],waiting=[];
  // Deterministic work-conserving-in-order heuristic; unfinished packages take precedence.
  const sorted=[...order.filter(id=>state.get(id).start!==null),...order.filter(id=>state.get(id).start===null)];
  const readyAtStart=new Set([...state.values()].filter(s=>s.finish!==null).map(s=>s.id));
  for(const id of sorted){
   const p=map.get(id),s=state.get(id);if(s.finish!==null)continue;
   let reason=null;
   if(p.depends.some(d=>!readyAtStart.has(d)))reason="prerequisite";
   else if(blocks.has(id)&&day<blocks.get(id).until)reason="declared-block";
   else if(p.roles.some(r=>available[r]<1))reason="role-capacity";
   const cost=p.perPeriod+(s.start===null?p.startCost:0);
   if(!reason&&money<cost)reason="period-budget";
   if(reason){waiting.push({id,reason});continue}
   if(s.start===null){s.start=day;startup+=p.startCost;started.push(id)}
   recurring+=p.perPeriod;money-=cost;
   for(const r of p.roles){available[r]--;usage[r]++}
   s.remaining--;s.work++;progressed.push(id);
   if(s.remaining===0){s.finish=day+5;completed.push(id)}
  }
  check(money>=0&&startup+recurring+money===x.budget[k],"Period budget conservation");
  for(const r of c.roles)check(usage[r]+available[r]===x.roles[r][k]&&available[r]>=0,"Role conservation");
  check(uniq(progressed)&&uniq(completed),"Duplicate progress");
  totalCost.startup+=startup;totalCost.recurring+=recurring;
  records.push({period:k+1,startDay:day,endDay:day+5,started,progressed,completed,waiting,usage,startup,recurring,unusedBudget:money});
 }
 const packages=[...state.values()].map(s=>{
  const p=map.get(s.id);
  if(s.start!==null)for(const dep of p.depends)check(state.get(dep).finish!==null&&state.get(dep).finish<=s.start,"Dependency precedence");
  check(s.work+s.remaining===(p.duration+(delays.get(s.id)||0))/5,"Work conservation");
  check((s.remaining===0)===(s.finish!==null),"Completion consistency");
  return {id:s.id,title:p.title,stage:p.stage,start:s.start,finish:s.finish,workPeriods:s.work,remainingPeriods:s.remaining,
   state:s.finish!==null?"planned-complete":s.start!==null?"planned-partial":"planned-not-started"};
 });
 const completed=packages.filter(p=>p.finish!==null).length;
 return {schema:1,context:x.id,horizon:x.horizon,completed,partial:packages.filter(p=>p.state==="planned-partial").length,notStarted:packages.filter(p=>p.state==="planned-not-started").length,
 totalCost:{...totalCost,total:totalCost.startup+totalCost.recurring},packages,periods:records,
 status:"planning-only; no actual completion, approval, deployment, or clinical exposure"};
}
function compare(c,contexts){
 check(arr(contexts)&&contexts.length>0&&uniq(contexts.map(x=>x.id)),"Context identities");
 return contexts.map(x=>{const p=plan(c,x);return {context:p.context,completed:p.completed,partial:p.partial,notStarted:p.notStarted,cost:p.totalCost.total,
 finalDecisionDay:p.packages.find(s=>s.id==="P18")?.finish??null,
 blockedReviewPackages:p.packages.filter(s=>s.stage==="review"&&s.finish===null).map(s=>s.id)}});
}
export {validateCatalogue,validateContext,plan,compare};
