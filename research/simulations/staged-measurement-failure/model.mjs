// Derived pathway accounting from ../staged-hospital-investment/model.mjs (MIT).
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


const channels=["blind","perfect","selective-erasure","selective-error","universal-erasure","universal-error"];
function codes(s,c){
 const y=2*Number(s.bedTight)+Number(s.communityTight);
 if(c==="blind")return [0];
 const a=new Set([y]);
 if(c==="selective-erasure"||c==="selective-error"){
  if(s.surge||s.groupMix)a.add(4);
  if(c==="selective-error"){if(s.surge)a.add(y^2);if(s.groupMix)a.add(y^1);}
 }
 if(c==="universal-erasure")a.add(4);
 if(c==="universal-error")for(let j=0;j<=4;j++)a.add(j);
 return [...a].sort((a,b)=>a-b);
}
function cellsFor(ss,c){
 const m=new Map();for(let i=0;i<ss.length;i++)for(const y of codes(ss[i],c)){if(!m.has(y))m.set(y,[]);m.get(y).push(i);}
 return [...m].sort((a,b)=>a[0]-b[0]);
}
function schedules(){const p=[];for(let e=0;e<32;e++)for(let f=0;f<32;f++)if((e&f)===e)p.push({early:e,final:f,cost:cost(f)});return p;}
function cmp(a,b){for(let i=0;i<Math.min(a.length,b.length);i++)if(a[i]!==b[i])return a[i]-b[i];return a.length-b.length;}
function prepare(data,p,d){
 const z=p.findIndex(q=>q.early===0&&q.final===0);
 const values=p.map((q,j)=>data.map(row=>({ok:gate(row[j],row[z],d.tol,d.delay,d.prefix),loss:loss(row[j],d.t,d.b)})));
 const oracle=data.map((_,i)=>Math.min(...p.map((q,j)=>q.cost<=d.budget&&values[j][i].ok?values[j][i].loss:Infinity)));
 check(oracle.every(Number.isFinite),"oracle empty");
 const grouped=Array.from({length:32},()=>[]);p.forEach((q,j)=>grouped[q.early].push(j));
 return {p,values,oracle,grouped,budget:d.budget};
}
function options(P,ids,e,m,S){
 const list=[];
 for(const j of P.grouped[e]){
  const q=P.p[j];if(q.cost+m>P.budget)continue;
  S.candidates++;let R=0,A=0,ok=true;
  for(const i of ids){S.candidateEdges++;const v=P.values[j][i];if(!v.ok){ok=false;break;}R=Math.max(R,v.loss-P.oracle[i]);A=Math.max(A,v.loss);}
  if(ok)list.push({j,f:q.final,R,A,C:q.cost+m});else S.rejected++;
 }
 return list;
}
function exact(P,cells,m,S){
 let best=null;
 for(let e=0;e<32;e++){
  const lists=cells.map(([,ids])=>options(P,ids,e,m,S));
  if(lists.some(x=>x.length===0))continue;
  const R=Math.max(...lists.map(x=>Math.min(...x.map(o=>o.R))));
  const withinR=lists.map(x=>x.filter(o=>o.R<=R));
  const A=Math.max(...withinR.map(x=>Math.min(...x.map(o=>o.A))));
  const withinA=withinR.map(x=>x.filter(o=>o.A<=A));
  const C=Math.max(...withinA.map(x=>Math.min(...x.map(o=>o.C))));
  const selected=withinA.map(x=>x.filter(o=>o.C<=C).sort((a,b)=>a.f-b.f)[0]);
  const key=[R,A,C,e,...selected.map(o=>o.f)];
  if(!best||cmp(key,best.key)<0)best={key,selected};
 }
 check(best,"no feasible policy");
 const [R,A,C,e]=best.key;let directR=0,directA=0,directC=0;
 for(let k=0;k<cells.length;k++){
  const q=P.p[best.selected[k].j];
  check(q.early===e&&(q.early&q.final)===q.early&&q.cost+m<=P.budget,"branch budget and commitment");
  directC=Math.max(directC,q.cost+m);
  for(const i of cells[k][1]){
   const v=P.values[best.selected[k].j][i];check(v.ok,"selected branch gate");
   directR=Math.max(directR,v.loss-P.oracle[i]);directA=Math.max(directA,v.loss);S.selectedEdges++;
  }
 }
 check(cmp([R,A,C],[directR,directA,directC])===0,"direct objective");
 S.optimizations++;
 return best.key;
}
function brute(P,cells,m,S){
 let best=null;
 for(let e=0;e<32;e++){
  const choices=P.p.map((q,j)=>({q,j})).filter(x=>x.q.early===e&&x.q.cost+m<=P.budget);
  if(!choices.length)continue;
  function walk(selected){
   if(selected.length<cells.length){for(const x of choices)walk([...selected,x]);return;}
   S.brutePolicies++;let R=0,A=0,C=0;
   for(let k=0;k<cells.length;k++){
    const {q,j}=selected[k];C=Math.max(C,q.cost+m);
    for(const i of cells[k][1]){const v=P.values[j][i];if(!v.ok)return;R=Math.max(R,v.loss-P.oracle[i]);A=Math.max(A,v.loss);}
   }
   const key=[R,A,C,e,...selected.map(x=>x.q.final)];
   if(!best||cmp(key,best)<0)best=key;
  }
  walk([]);
 }
 return best;
}
function run(){
 const p=schedules(),ss=Array.from({length:32},(_,i)=>scenario(i));
 check(p.length===243,"schedule cardinality");
 const cells=Object.fromEntries(channels.map(c=>[c,cellsFor(ss,c)]));
 const S={simulations:0,days:0,pathChecks:0,candidates:0,candidateEdges:0,rejected:0,selectedEdges:0,optimizations:0,designs:0,relationChecks:0,bruteChecks:0,brutePolicies:0,subsetChecks:0};
 const nested=[["perfect","selective-erasure"],["selective-erasure","selective-error"],["selective-error","universal-error"],["perfect","universal-erasure"],["universal-erasure","universal-error"]];
 for(const s of ss)for(const [a,b] of nested){check(codes(s,a).every(y=>codes(s,b).includes(y)),"channel inclusion");S.subsetChecks++;}
 const by=Object.fromEntries(channels.slice(1).map(c=>[c,{betterPaid:0,equalPaid:0,worsePaid:0,betterUnpaid:0,equalUnpaid:0,worseUnpaid:0,maxInformation:0,maxOpportunityLoss:0}]));
 const rows=[];let example=null;
 for(const delay of [1,3,7,14]){
  const data=ss.map(s=>p.map(q=>simulate(s,q.early,q.final,delay)));
  S.simulations+=ss.length*p.length;S.days+=ss.length*p.length*28;
  for(const row of data)for(const v of row)S.pathChecks+=v.checks;
  for(const budget of [2,3,5,7,9,12])for(const tol of [0,2])for(const prefix of [false,true])for(const [t,b] of [[1,1],[5,3]])for(const m of [0,1,2]){
   const P=prepare(data,p,{budget,tol,prefix,t,b,delay});
   const unpaid=exact(P,cells.blind,0,S);
   const ks=Object.fromEntries(channels.map(c=>[c,exact(P,cells[c],m,S)]));
   const paid=ks.blind[0];S.designs++;
   for(const [a,b] of nested){check(cmp(ks[a].slice(0,3),ks[b].slice(0,3))<=0,"nested objective");S.relationChecks++;}
   for(const c of ["universal-erasure","universal-error"]){check(cmp(ks[c].slice(0,3),ks.blind.slice(0,3))===0,"universal fallback equivalence");S.relationChecks++;}
   check(cmp(unpaid.slice(0,3),ks.blind.slice(0,3))<=0,"cost monotonicity");S.relationChecks++;
   for(const c of channels.slice(1)){
    check(cmp(ks[c].slice(0,3),ks.blind.slice(0,3))<=0,"replicate blind");S.relationChecks++;
    const q=by[c],v=ks[c][0];
    q[v<paid?"betterPaid":v===paid?"equalPaid":"worsePaid"]++;
    q[v<unpaid[0]?"betterUnpaid":v===unpaid[0]?"equalUnpaid":"worseUnpaid"]++;
    q.maxInformation=Math.max(q.maxInformation,paid-v);q.maxOpportunityLoss=Math.max(q.maxOpportunityLoss,v-unpaid[0]);
    rows.push([delay,budget,tol,Number(prefix),t,b,m,c,unpaid[0],paid,v,ks[c][1],ks[c][2],ks[c][3],cells[c].map(([y],i)=>y+":"+ks[c][4+i]).join("|")].join(","));
    if(!example||paid-v>example.info)example={delay,budget,tol,prefix,t,b,m,channel:c,unpaid:unpaid[0],paid,measured:v,info:paid-v,policy:ks[c]};
   }
   if(budget===2&&m===0&&tol===0&&!prefix)for(const c of channels){check(cmp(brute(P,cells[c],m,S),ks[c])===0,"complete policy enumeration");S.bruteChecks++;}
  }
 }
 return {S,by,example,rows};
}

const result=run();
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify({stats:result.S,by:result.by,example:result.example},null,2)+"\n");
writeFileSync(new URL("./policy-results.csv",import.meta.url),"delay,budget,tolerance,prefix_gate,terminal_weight,boarding_weight,measurement_cost,channel,unpaid_blind_regret,paid_blind_regret,measured_regret,worst_absolute_loss,max_cost,early_mask,signal_final_masks"+"\n"+result.rows.join("\n")+"\n");
console.log(JSON.stringify(result.S,null,2));
