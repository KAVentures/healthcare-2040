// Synthetic staged pathway laboratory; no patient data or clinical decisions.
import {writeFileSync} from "node:fs";
const actions=[{"name":"AI-assessment","cost":2},{"name":"ordinary-redesign","cost":2},{"name":"staffed-beds","cost":3},{"name":"community-capacity","cost":3},{"name":"discharge-coordination","cost":2}];
function check(v,m){if(!v)throw Error(m)}

function cost(mask){return actions.reduce((s,a,i)=>s+((mask>>i)&1)*a.cost,0)}

function scenario(id){return {id,surge:!!(id&1),bedTight:!!(id&2),communityTight:!!(id&4),aiReliable:!!(id&8),groupMix:!!(id&16)}}

function sum(v){return v.reduce((a,b)=>a+b,0)}

function group(v,g){return sum(v.slice(3*g,3*g+3))}

function plus(a,b){return a.map((v,i)=>v+b[i])}

function distribute(q,capacity,offset){
 const taken=q.map(()=>0);let remaining=capacity;
 while(remaining>0){
  let moved=false;for(let k=0;k<q.length&&remaining>0;k++){const j=(k+offset)%q.length;if(q[j]>taken[j]){taken[j]++;remaining--;moved=true;}}
  if(!moved)break;
 }
 for(let i=0;i<q.length;i++)q[i]-=taken[i];return taken;
}

function simulate(s,early,final,delay,horizon=28){
 check((early&final)===early&&delay>=1&&delay<=horizon,"schedule");
 const zeros=()=>Array(6).fill(0);
 let waiting=zeros(),boarding=zeros(),active=[zeros(),zeros()],ready=zeros(),arrived=zeros(),exited=zeros(),stocks=[0,0],assessmentExposure=[0,0],boardingExposure=[0,0],readyExposure=[0,0],prefix=null;
 let maxOccupancy=0,assessmentCount=0,transfers=0,checks=0;
 for(let day=0;day<horizon;day++){
  const m=day>=delay?final:early,weekend=(day%7===5||day%7===6);
  const a=!!(m&1),red=!!(m&2),beds=!!(m&4),comm=!!(m&8),dc=!!(m&16);
  const daily=[9+(s.surge&&day%7<4?3:0),4+(s.surge?1:0),3+(s.groupMix?0:1),7+(s.surge&&day%7<4?3:0),3+(s.groupMix?2:0),3+(s.groupMix?2:0)];
  waiting=plus(waiting,daily);arrived=plus(arrived,daily);
  ready=plus(ready,active.shift());active.push(zeros());
  const direct=[ready[1],ready[4]],community=[ready[2],ready[5]];
  const directCap=(weekend?5:7)+(dc?3:0),communityCap=(s.communityTight?3:6)-(weekend?1:0)+(comm?4:0)+(dc?1:0);
  const dx=distribute(direct,directCap,day%2),cx=distribute(community,communityCap,day%2);
  for(let g=0;g<2;g++){ready[g*3+1]=direct[g];ready[g*3+2]=community[g];exited[g*3+1]+=dx[g];exited[g*3+2]+=cx[g];}
  const cap=(s.bedTight?27:39)+(beds?10:0);
  const occupancy=()=>sum(ready)+active.reduce((r,x)=>r+sum(x),0);
  let free=Math.max(0,cap-occupancy());
  const movedOld=distribute(boarding,free,day%6);
  active[1]=plus(active[1],movedOld);transfers+=sum(movedOld);
  const assessmentCap=Math.max(0,34-(weekend?4:0)+(red?5:0)+(a?(s.aiReliable?8:-3):0)-Math.floor(sum(boarding)/5));
  const assessed=distribute(waiting,assessmentCap,day%6);assessmentCount+=sum(assessed);
  for(let j=0;j<6;j++){if(j%3===0)exited[j]+=assessed[j];else boarding[j]+=assessed[j];}
  free=Math.max(0,cap-occupancy());
  const movedNew=distribute(boarding,free,day%6);active[1]=plus(active[1],movedNew);transfers+=sum(movedNew);
  check(occupancy()<=cap,"bed limit");maxOccupancy=Math.max(maxOccupancy,occupancy());checks++;
  const activeAll=plus(active[0],active[1]);
  for(let j=0;j<6;j++){
   check(arrived[j]===exited[j]+waiting[j]+boarding[j]+ready[j]+activeAll[j],"conservation");
   check([waiting[j],boarding[j],ready[j],activeAll[j],exited[j]].every(v=>Number.isSafeInteger(v)&&v>=0),"nonnegative integer");checks+=2;
  }
  for(let g=0;g<2;g++){
   assessmentExposure[g]+=group(waiting,g);boardingExposure[g]+=group(boarding,g);readyExposure[g]+=group(ready,g);
   stocks[g]+=group(waiting,g)+group(boarding,g)+group(ready,g)+group(activeAll,g);
  }
  if(day===delay-1)prefix={completed:[group(exited,0),group(exited,1)],stocks:[...stocks]};
 }
 const terminal=[0,1].map(g=>group(waiting,g)+group(boarding,g)+group(ready,g)+group(active[0],g)+group(active[1],g));
 return {early,final,delay,cost:cost(final),arrivals:[group(arrived,0),group(arrived,1)],completed:[group(exited,0),group(exited,1)],stocks,assessmentExposure,boardingExposure,readyExposure,terminal,maxOccupancy,assessmentCount,transfers,prefix,checks};
}

function loss(r,t,b){return sum(r.stocks)+t*sum(r.terminal)+(b-1)*sum(r.boardingExposure)}

function gate(r,base,tol,delay,requirePrefix){
 return [0,1].every(g=>r.completed[g]>=base.completed[g]-tol&&r.stocks[g]<=base.stocks[g]+tol*28&&(!requirePrefix||(r.prefix.completed[g]>=base.prefix.completed[g]-tol&&r.prefix.stocks[g]<=base.prefix.stocks[g]+tol*delay)));
}

function signals(s,kind,noise){
 const truth=kind==="beds"?Number(s.bedTight):kind==="community"?Number(s.communityTight):kind==="ai"?Number(s.aiReliable):Number(s.bedTight)*2+Number(s.communityTight);
 if(kind==="none")return [0];
 if(noise==="perfect")return [truth];
 if(noise==="uninformative")return kind==="joint"?[0,1,2,3]:[0,1];
 if(kind==="joint"){const out=[truth];if(s.surge)out.push(truth^2);if(s.groupMix)out.push(truth^1);return [...new Set(out)];}
 return s.surge&&s.groupMix?[truth,truth^1]:[truth];
}

function pairs(){
 const p=[];for(let early=0;early<32;early++)for(let final=0;final<32;final++)if((early&final)===early)p.push({early,final,cost:cost(final)});
 return p;
}

function cellsFor(scenarios,kind,noise){
 const cells=new Map();for(let i=0;i<scenarios.length;i++)for(const y of signals(scenarios[i],kind,noise)){if(!cells.has(y))cells.set(y,[]);cells.get(y).push(i);}
 return [...cells].sort((a,b)=>a[0]-b[0]);
}

function prepare(data,p,design){
 const {budget,tol,t,b,delay,prefix}=design,baseIndex=p.findIndex(x=>!x.early&&!x.final);
 const vals=p.map((q,j)=>data.map(rs=>{const r=rs[j];return {ok:gate(r,rs[baseIndex],tol,delay,prefix),loss:loss(r,t,b)}}));
 const oracle=data.map((_,i)=>Math.min(...p.map((q,j)=>q.cost<=budget&&vals[j][i].ok?vals[j][i].loss:Infinity)));
 check(oracle.every(Number.isFinite),"oracle empty");
 const grouped=Array.from({length:32},()=>[]);
 for(let j=0;j<p.length;j++)grouped[p[j].early].push(j);
 return {vals,oracle,p,grouped,budget};
}

function optimize(P,cells,m,mode){
 let best=null,evals=0,gateReject=0;
 for(let e=0;e<32;e++){
  if(mode==="wait"&&e!==0)continue;
  const policy=[];let worst=0,abs=0,maxCost=0,feasible=true;
  for(const [y,ids] of cells){
   let cell=null;
   for(const j of P.grouped[e]){
    const q=P.p[j];if(q.cost+m>P.budget||(mode==="immediate"&&q.early!==q.final))continue;
    evals++;let r=0,a=0,ok=true;
    for(const i of ids){const v=P.vals[j][i];if(!v.ok){ok=false;break;}r=Math.max(r,v.loss-P.oracle[i]);a=Math.max(a,v.loss);}
    if(!ok){gateReject++;continue;}
    const v={signal:y,j,final:q.final,reg:r,abs:a,cost:q.cost+m};
    if(!cell||r<cell.reg||(r===cell.reg&&(a<cell.abs||(a===cell.abs&&(v.cost<cell.cost||(v.cost===cell.cost&&v.final<cell.final))))))cell=v;
   }
   if(!cell){feasible=false;break;}
   policy.push(cell);worst=Math.max(worst,cell.reg);abs=Math.max(abs,cell.abs);maxCost=Math.max(maxCost,cell.cost);
  }
  if(!feasible)continue;
  const v={early:e,policy,worst,abs,maxCost};
  if(!best||worst<best.worst||(worst===best.worst&&(abs<best.abs||(abs===best.abs&&(maxCost<best.maxCost||(maxCost===best.maxCost&&e<best.early))))))best=v;
 }
 check(best,"no feasible policy");
 let direct=0,absolute=0,edges=0;
 for(const [y,ids] of cells){
  const c=best.policy.find(v=>v.signal===y),q=P.p[c.j];
  check(q.early===best.early&&(best.early&q.final)===best.early&&q.cost+m<=P.budget,"branch budget/early");
  for(const i of ids){const v=P.vals[c.j][i];check(v.ok,"branch gate");direct=Math.max(direct,v.loss-P.oracle[i]);absolute=Math.max(absolute,v.loss);edges++;}
 }
 check(direct===best.worst&&absolute===best.abs,"direct policy");
 return {...best,evals,gateReject,edges};
}

function brute(P,cells,m,mode){
 // Independent enumeration of entire binary policy vectors, not cellwise optimization.
 check(cells.length<=2,"oracle scope");
 let best=Infinity,policies=0;
 for(let e=0;e<32;e++){
  if(mode==="wait"&&e!==0)continue;
  const choices=P.p.map((q,j)=>({q,j})).filter(({q})=>q.early===e&&q.cost+m<=P.budget&&(mode!=="immediate"||q.final===e));
  function rec(selected){
   if(selected.length<cells.length){for(const x of choices)rec([...selected,x.j]);return;}
   policies++;let w=0;
   for(let c=0;c<cells.length;c++)for(const i of cells[c][1]){const v=P.vals[selected[c]][i];if(!v.ok)return;w=Math.max(w,v.loss-P.oracle[i]);}
   best=Math.min(best,w);
  }
  rec([]);
 }
 return {best,policies};
}

function run(){
 const scenarios=Array.from({length:32},(_,i)=>scenario(i)),p=pairs();
 check(p.length===243,"3^5 schedules");
 const totals={simulations:0,days:0,assertions:0,prefixInvariance:0,staticInvariance:0,designs:0,policyEvaluations:0,gateRejected:0,edges:0,referenceChecks:0,referencePolicies:0,nestingChecks:0,informationChecks:0,stagedBetterImmediate:0,stagedEqualImmediate:0,stagedWorseImmediate:0,stagedBetterWait:0,stagedEqualWait:0,stagedBetterBlind:0,stagedEqualBlind:0,partialBetterImmediate:0,partialBetterBlind:0,partialBetterWait:0,blindBetterImmediate:0,positiveInformationNegativeNet:0,stageWithoutSignalBetter:0,measurementChosenEarly:0};
 const pathways={},policies=[],by={},examples={};let priorStatic=null;
 for(const delay of [1,3,7,14]){
  const rows=[],data=scenarios.map(s=>p.map(q=>simulate(s,q.early,q.final,delay)));
  for(let i=0;i<scenarios.length;i++){
   const prefix=new Map();
   for(let j=0;j<p.length;j++){
    const r=data[i][j],q=p[j],v=JSON.stringify(r.prefix);
    if(prefix.has(q.early)){check(v===prefix.get(q.early),"anticipation");totals.prefixInvariance++;}else prefix.set(q.early,v);
    if(q.early===q.final&&priorStatic){const old=priorStatic[i][q.early];check(JSON.stringify([r.completed,r.stocks,r.boardingExposure,r.terminal])===old,"static invariance");totals.staticInvariance++;}
    totals.simulations++;totals.days+=28;totals.assertions+=r.checks;
    rows.push([i,q.early,q.final,delay,q.cost,...r.arrivals,...r.completed,...r.stocks,...r.assessmentExposure,...r.boardingExposure,...r.readyExposure,...r.terminal,...r.prefix.completed,...r.prefix.stocks,r.maxOccupancy,r.assessmentCount,r.transfers].join(","));
   }
  }
  if(!priorStatic)priorStatic=data.map(rs=>Array.from({length:32},(_,e)=>{const r=rs[p.findIndex(q=>q.early===e&&q.final===e)];return JSON.stringify([r.completed,r.stocks,r.boardingExposure,r.terminal])}));
  pathways[delay]=rows;
  for(const budget of [3,5,7,9])for(const tol of [0,2])for(const t of [0,5])for(const b of [1,3])for(const prefix of [false,true]){
   const design={budget,tol,t,b,delay,prefix},P=prepare(data,p,design),all=cellsFor(scenarios,"none","perfect");
   const immediate=optimize(P,all,0,"immediate"),unmeasuredStage=optimize(P,all,0,"stage");
   check(unmeasuredStage.worst<=immediate.worst,"unmeasured timing nesting");
   if(unmeasuredStage.worst<immediate.worst)totals.stageWithoutSignalBetter++;
   for(const m of [0,1,2]){
    const blind=optimize(P,all,m,"stage");
    for(const kind of ["beds","community","ai","joint"]){
     const noises={};
     for(const noise of ["perfect","partial","uninformative"]){
      const cells=cellsFor(scenarios,kind,noise),stage=optimize(P,cells,m,"stage"),wait=optimize(P,cells,m,"wait");
      check(stage.worst<=wait.worst&&stage.worst<=blind.worst,"policy nesting");totals.nestingChecks+=2;
      if(noise==="uninformative"){check(stage.worst===blind.worst,"blind equivalence");totals.informationChecks++;}
      if(m===0){check(stage.worst<=immediate.worst,"free stage includes immediate");totals.nestingChecks++;}
      const net=immediate.worst-stage.worst,info=blind.worst-stage.worst,penalty=blind.worst-immediate.worst;
      check(net===info-penalty&&info>=0,"information identity");totals.informationChecks+=2;
      totals.designs++;
      for(const x of [stage,wait]){totals.policyEvaluations+=x.evals;totals.gateRejected+=x.gateReject;totals.edges+=x.edges;}
      if(net>0)totals.stagedBetterImmediate++;else if(!net)totals.stagedEqualImmediate++;else totals.stagedWorseImmediate++;
      if(stage.worst<wait.worst)totals.stagedBetterWait++;else totals.stagedEqualWait++;
      if(info>0)totals.stagedBetterBlind++;else totals.stagedEqualBlind++;
      if(blind.worst<immediate.worst)totals.blindBetterImmediate++;
      if(info>0&&net<0)totals.positiveInformationNegativeNet++;
      if(noise==="partial"){if(net>0)totals.partialBetterImmediate++;if(info>0)totals.partialBetterBlind++;if(stage.worst<wait.worst)totals.partialBetterWait++;}
      if(stage.early!==0)totals.measurementChosenEarly++;
      if(budget===3&&tol===0&&t===5&&b===3&&prefix&&m===1&&kind!=="joint"&&noise==="partial"){
       const ref=brute(P,cells,m,"stage");check(ref.best===stage.worst,"whole-policy reference");totals.referenceChecks++;totals.referencePolicies+=ref.policies;
      }
      noises[noise]=stage.worst;
      const key=[kind,noise,delay,m,prefix?1:0].join(":");const s=by[key]??{n:0,netPositive:0,netEqual:0,netNegative:0,infoPositive:0,stageBetterWait:0};
      s.n++;if(net>0)s.netPositive++;else if(net===0)s.netEqual++;else s.netNegative++;if(info>0)s.infoPositive++;if(stage.worst<wait.worst)s.stageBetterWait++;by[key]=s;
      const rec={...design,m,kind,noise,immediate:immediate.worst,unmeasured:unmeasuredStage.worst,blind:blind.worst,wait:wait.worst,stage:stage.worst,net,info,penalty,early:stage.early,branches:stage.policy.map(x=>[x.signal,x.final])};
      if(!examples.bestNet||net>examples.bestNet.net)examples.bestNet=rec;
      if(!examples.worstNet||net<examples.worstNet.net)examples.worstNet=rec;
      if(noise==="partial"&&info>0&&(!examples.partialInfo||info>examples.partialInfo.info))examples.partialInfo=rec;
      if(!examples.bestVersusWait||wait.worst-stage.worst>examples.bestVersusWait.wait-examples.bestVersusWait.stage)examples.bestVersusWait=rec;
      policies.push([budget,tol,t,b,delay,prefix?1:0,m,kind,noise,immediate.worst,unmeasuredStage.worst,blind.worst,wait.worst,stage.worst,net,info,penalty,stage.abs,stage.early,stage.policy.map(x=>x.signal+":"+x.final).join("|"),wait.policy.map(x=>x.signal+":"+x.final).join("|"),stage.maxCost,stage.edges].join(","));
     }
     check(noises.perfect<=noises.partial&&noises.partial<=noises.uninformative,"signal nesting");totals.nestingChecks+=2;
    }
   }
  }
 }
 return {totals,by,examples,pathways,policies};
}
const headers={"path":"scenario,early_mask,final_mask,delay,cost,arrivals_a,arrivals_b,completed_a,completed_b,stock_a,stock_b,assessment_a,assessment_b,boarding_a,boarding_b,ready_a,ready_b,terminal_a,terminal_b,prefix_completed_a,prefix_completed_b,prefix_stock_a,prefix_stock_b,max_occupancy,assessment_count,transfers","policy":"budget,tolerance,terminal_weight,boarding_weight,delay,prefix_gate,measurement_cost,measurement,noise,immediate_regret,unmeasured_stage_regret,blind_stage_regret,wait_regret,measured_stage_regret,net_advantage,information_advantage,opportunity_penalty,worst_absolute_loss,early_mask,measured_branches,wait_branches,max_branch_cost,scenario_signal_edges"};
const result=run();
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify({totals:result.totals,by:result.by,examples:result.examples},null,2)+"\n");
for(const [d,rows] of Object.entries(result.pathways))writeFileSync(new URL("./pathway-delay-"+d+".csv",import.meta.url),headers.path+"\n"+rows.join("\n")+"\n");
writeFileSync(new URL("./policy-results.csv",import.meta.url),headers.policy+"\n"+result.policies.join("\n")+"\n");
console.log(JSON.stringify(result.totals,null,2));
