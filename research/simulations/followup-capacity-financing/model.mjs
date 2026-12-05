// Run node model.mjs to reproduce the parsed summary.
function experiment(){
const check=(v,m)=>{if(!v)throw Error(m)};
const N=[800,200],ordinary=[1800,1200,240],rates=[1,1,12]; // fictional units, 2 staff minute resources + receiving slots
const modes=[{name:"conventional",base:[12,8],extra:[6,10],fixed:0},{name:"ai",base:[7,8],extra:[6,12],fixed:1800}];
const summary={contexts:0,armPlans:0,feasible:0,capacityChecks:0,costChecks:0,aiMoreCompleted:0,aiLessCompleted:0,aiLowerResourceCost:0,aiHigherCash:0,aiLessCompletedDespiteLowerReview:0,nominalOverstatesAI:0,equalOutputLowerResource:0,equalOutputHigherCash:0,referenceChecks:0},strata={},examples={};
function plan(m,u,load,reviewExtra,receiveExtra,cap,budget){
 // Follow-up opportunity count is independent of AI flagging and bounded by eligible roster.
 const intended=N.map((n,g)=>Math.floor(n*u[g]/100));
 const contact=N.map((n,g)=>n*m.base[g]); // review minutes, not cash savings
 const candidates=intended.map((n,g)=>Math.floor(n*load[g]/100)); // stipulated clinically appropriate opportunities ready to act
 const baseline=[contact[0]+contact[1]+ordinary[0],ordinary[1]+reviewExtra,ordinary[2]];
 const available=cap.map((x,i)=>x-baseline[i]);
 if(available.some(x=>x<0))return {possible:false,intended,candidates,reason:"ordinary and screening demand exceed capacity"};
 // Enumerate discrete 5-completion batches; require access group 1 gets >= one fifth of completed cases.
 // Extra review and coordination per completed action are nonfungible with receiving slots.
 const d=[m.extra[0],m.extra[1]];
 let best=null,visits=0;
 for(let a=0;a<=candidates[0];a+=5)for(let b=0;b<=candidates[1];b+=5){
 if(b*4<a)continue;
 const use=[d[0]*a+d[1]*b,10*a+15*b,a+b];
 if(use.some((x,i)=>x>available[i]))continue;
 // Cash accounting: incremental action expenses + AI service fixed fee; salaries already funded.
 const cash=m.fixed+receiveExtra*(a+b);
 if(cash>budget)continue;
 const resource=baseline.reduce((s,x,i)=>s+x*rates[i],0)+use.reduce((s,x,i)=>s+x*rates[i],0)+m.fixed+receiveExtra*(a+b);
 visits++;
 if(!best||a+b>best.a+best.b||a+b===best.a+best.b&&resource<best.resource)best={a,b,use,cash,resource};
 }
 if(!best)return {possible:false,intended,candidates,reason:"budget"};
 check(best.a<=candidates[0]&&best.b<=candidates[1]&&best.b*4>=best.a,"allocation");
 check(best.use.every((x,i)=>x+baseline[i]<=cap[i]),"capacity");
 check(best.cash<=budget,"budget");
 check(best.resource===baseline.reduce((s,x,i)=>s+x*rates[i],0)+best.use.reduce((s,x,i)=>s+x*rates[i],0)+best.cash,"cost identity");
 return {possible:true,intended,candidates,baseline,available,...best,visits};
}
for(const reviewCap of [13000,13800,15000,17000])for(const aiFee of [0,900,1800])for(const u0 of [20,30,40])for(const u1 of [20,30,40])for(const readiness of [60,80,100])for(const coord of [100,500,900])for(const receive of [80,140,200])for(const budget of [3500,5500,8500]){
 const cap=[reviewCap,4000+coord,240+receive],u=[u0,u1],load=[readiness,readiness],reviewExtra=0,receiveExtra=20;
 const a=plan(modes[0],u,load,reviewExtra,receiveExtra,cap,budget),b=plan({...modes[1],fixed:aiFee},u,load,reviewExtra,receiveExtra,cap,budget);
 summary.contexts++;summary.armPlans+=2;summary.feasible+=Number(a.possible)+Number(b.possible);summary.capacityChecks+=Number(a.possible)+Number(b.possible);summary.costChecks+=Number(a.possible)+Number(b.possible);
 if(!a.possible||!b.possible)continue;
 const A=a.a+a.b,B=b.a+b.b;
 if(u0===20&&u1===40&&readiness===80&&coord===500&&receive===140&&budget===5500){
  // Independent descending total-count search; direct inequalities rather than plan().
  for(const [m,result] of [[modes[0],a],[{...modes[1],fixed:aiFee},b]]){
   let optimum=-1;
   const max=N.map((n,g)=>Math.floor(Math.floor(n*u[g]/100)*load[g]/100));
   const base=N.reduce((s,n,g)=>s+n*m.base[g],ordinary[0]);
   outer:for(let total=5*Math.floor((max[0]+max[1])/5);total>=0;total-=5)for(let y=0;y<=total;y+=5){
    const z=total-y;
    if(z>max[0]||y>max[1]||5*y<total||base+m.extra[0]*z+m.extra[1]*y>cap[0]||ordinary[1]+10*z+15*y>cap[1]||ordinary[2]+total>cap[2]||m.fixed+20*total>budget)continue;
    optimum=total;break outer;
   }
   check(optimum===result.a+result.b,"independent maximum count");summary.referenceChecks++;
  }
 }
 const flags={equalOutputLowerResource:A===B&&b.resource<a.resource,equalOutputHigherCash:A===B&&b.cash>a.cash,aiMoreCompleted:B>A,aiLessCompleted:B<A,aiLowerResourceCost:b.resource<a.resource,aiHigherCash:b.cash>a.cash,aiLessCompletedDespiteLowerReview:B<A&&b.baseline[0]<a.baseline[0],nominalOverstatesAI:B<b.candidates[0]+b.candidates[1]};
 for(const [k,v] of Object.entries(flags)){summary[k]+=Number(v);if(v&&!examples[k])examples[k]={u,load,cap,budget,aiFee,a,b};}
 const k=reviewCap+":"+aiFee,z=strata[k]??={contexts:0,aiMore:0,aiLess:0,equal:0,conventionalCompletions:0,aiCompletions:0,deltaCash:0,deltaResource:0};z.contexts++;z.aiMore+=Number(B>A);z.aiLess+=Number(B<A);z.equal+=Number(A===B);z.conventionalCompletions+=A;z.aiCompletions+=B;z.deltaCash+=b.cash-a.cash;z.deltaResource+=b.resource-a.resource;
}

return {note:"Synthetic planning arithmetic; all inputs invented; equal opportunity support across arms; not clinical effectiveness or an economic estimate.",summary,examples,strata};
}
console.log(JSON.stringify(experiment(),null,2));
