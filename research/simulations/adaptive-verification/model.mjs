// Pathway primitives derived from redundant-measurement/model.mjs (MIT).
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


/* Adaptive acquisition, contingent fee and delayed activation. */
const regimes=["universal-independent","universal-shared","selective-independent","selective-shared","coarse-complement","selective-error-independent"];
const MODES={stop:0,defer:1,verify:2};
const truth=s=>2*Number(s.bedTight)+Number(s.communityTight);
function relation(s,regime){
 const t=truth(s),shared=s.surge||s.groupMix;
 if(regime==="coarse-complement")return [[Number(s.bedTight),Number(s.communityTight)]];
 const ys=new Set([t]);
 if(regime.startsWith("universal")||shared)ys.add(4);
 if(regime==="selective-error-independent"){
  if(s.surge)ys.add(t^2);if(s.groupMix)ys.add(t^1);
 }
 const out=[];
 for(const y of ys){
  out.push([y,t]);
  if(regime.endsWith("-shared")&&y===4)out.push([y,4]);
 }
 return out;
}
function tree(ss,regime){
 const first=new Map();
 ss.forEach((s,i)=>{for(const [y,z] of relation(s,regime)){
  if(!first.has(y))first.set(y,{ids:new Set(),second:new Map()});
  const v=first.get(y);v.ids.add(i);
  if(!v.second.has(z))v.second.set(z,new Set());v.second.get(z).add(i);
 }});
 return [...first.entries()].sort((a,b)=>a[0]-b[0]).map(([y,v])=>({y,ids:[...v.ids].sort((a,b)=>a-b),second:[...v.second.entries()].sort((a,b)=>a[0]-b[0]).map(([z,ids])=>({z,ids:[...ids].sort((a,b)=>a-b)}))}));
}
function prepared(data0,data1,p,d,S){
 const zero=p.findIndex(q=>q.early===0&&q.final===0);
 const value=(data,at,isLate)=>p.map((q,j)=>data.map((row,i)=>{
  const pass=gate(row[j],row[zero],d.tol,at,d.prefix);
  // Late activation also preserves the original-prefix gate, when requested.
  const earlyPrefix=!isLate||!d.prefix||[0,1].every(g=>data0[i][j].prefix.completed[g]>=data0[i][zero].prefix.completed[g]-d.tol&&data0[i][j].prefix.stocks[g]<=data0[i][zero].prefix.stocks[g]+d.tol*d.delay);
  return {ok:pass&&earlyPrefix,loss:loss(row[j],d.t,d.b)};
 }));
 // data0[i][j].prefix depends only on early mask, as verified separately.
 const vals=[value(data0,d.delay,false),value(data1,d.delay+d.lag,true)];
 const oracle=data0.map((_,i)=>Math.min(...p.flatMap((q,j)=>vals.map(v=>q.cost<=d.budget&&v[j][i].ok?v[j][i].loss:Infinity))));
 check(oracle.every(Number.isFinite),"oracle empty");
 const grouped=Array.from({length:32},()=>[]);p.forEach((q,j)=>grouped[q.early].push(j));
 const cache=new Map();
 return {p,vals,oracle,grouped,budget:d.budget,cache};
}
function leaves(P,e,at,fee,ids,S){
 const key=[e,at,fee,ids.join(".")].join("/");
 if(P.cache.has(key)){S.cacheHits++;return P.cache.get(key);}
 const list=[];
 for(const j of P.grouped[e]){
  const q=P.p[j];if(q.cost+fee>P.budget)continue;
  S.candidates++;let R=0,A=0,ok=true;
  for(const i of ids){S.candidateEdges++;const v=P.vals[at][j][i];if(!v.ok){ok=false;break;}R=Math.max(R,v.loss-P.oracle[i]);A=Math.max(A,v.loss);}
  if(ok)list.push({j,f:q.final,R,A,C:q.cost+fee});else S.rejected++;
 }
 list.sort((a,b)=>a.f-b.f);P.cache.set(key,list);return list;
}
function alternatives(P,e,node,baseFee,queryFee,allowed,S){
 const out=[];
 if(allowed.includes(0))out.push({mode:0,ls:[leaves(P,e,0,baseFee,node.ids,S)]});
 if(allowed.includes(1))out.push({mode:1,ls:[leaves(P,e,1,baseFee,node.ids,S)]});
 if(allowed.includes(2))out.push({mode:2,ls:node.second.map(x=>leaves(P,e,1,baseFee+queryFee,x.ids,S))});
 return out.filter(a=>a.ls.every(l=>l.length));
}
function threshold(alt,coordinate){return Math.max(...alt.ls.map(l=>Math.min(...l.map(x=>x[coordinate]))));}
function restrict(alt,coordinate,bound){return {mode:alt.mode,ls:alt.ls.map(l=>l.filter(x=>x[coordinate]<=bound))};}
function optimize(P,nodes,baseFee,queryFee,allowed,S){
 if(baseFee>P.budget||(allowed.length===1&&allowed[0]===2&&baseFee+queryFee>P.budget))return null;
 let best=null;
 for(let e=0;e<32;e++){
  let a=nodes.map(n=>alternatives(P,e,n,baseFee,queryFee,allowed,S));
  if(a.some(x=>!x.length))continue;
  const key=[];
  for(const c of ["R","A","C"]){
   const bound=Math.max(...a.map(list=>Math.min(...list.map(alt=>threshold(alt,c)))));
   a=a.map(list=>list.map(x=>restrict(x,c,bound)).filter(x=>x.ls.every(l=>l.length)));
   check(a.every(x=>x.length),"threshold feasible");key.push(bound);S.thresholdPasses++;
  }
  const picked=a.map(list=>{const alt=list.sort((x,y)=>x.mode-y.mode)[0];return {mode:alt.mode,chosen:alt.ls.map(l=>l[0])};});
  const ties=[e,...picked.flatMap(x=>[x.mode,...x.chosen.map(o=>o.f)])];
  const full=[...key,...ties];
  if(!best||cmp(full,best.key)<0)best={key:full,e,picked};
 }
 check(best,"no feasible policy");
 let R=0,A=0,C=0,queryBranches=0,queryEdges=0,firstEdges=0,terminalEdges=0;
 for(let k=0;k<nodes.length;k++){
  const n=nodes[k],a=best.picked[k];check(allowed.includes(a.mode),"allowed mode");
  firstEdges+=n.ids.length;
  const dest=a.mode===2?n.second:[{ids:n.ids}];if(a.mode===2)queryBranches++;
  const at=a.mode===0?0:1,fee=baseFee+(a.mode===2?queryFee:0);
  for(let l=0;l<dest.length;l++){
   const j=a.chosen[l].j,q=P.p[j];check(q.early===best.e&&(q.final&best.e)===best.e&&q.cost+fee<=P.budget,"commitment and cost");
   C=Math.max(C,q.cost+fee);
   for(const i of dest[l].ids){const v=P.vals[at][j][i];check(v.ok,"selected gate");R=Math.max(R,v.loss-P.oracle[i]);A=Math.max(A,v.loss);terminalEdges++;if(a.mode===2)queryEdges++;}
  }
 }
 check(cmp([R,A,C],best.key.slice(0,3))===0,"direct score");
 S.optimizations++;S.directEdges+=terminalEdges;
 return {...best,queryBranches,queryEdges,firstEdges,terminalEdges};
}
function brute(P,nodes,baseFee,queryFee,allowed,S){
 // Independent complete policy enumeration: no thresholds or cached leaf lists.
 let best=null;
 for(let e=0;e<32;e++){
  const planLists=nodes.map(n=>{
   const out=[];
   for(const mode of allowed){
    const at=mode===0?0:1,fee=baseFee+(mode===2?queryFee:0),dest=mode===2?n.second:[{ids:n.ids}];
    const lists=dest.map(x=>P.grouped[e].filter(j=>P.p[j].cost+fee<=P.budget&&x.ids.every(i=>P.vals[at][j][i].ok)));
    function expand(sel){
     if(sel.length===lists.length){out.push({mode,sel,dest,at,fee});return;}
     for(const j of lists[sel.length])expand([...sel,j]);
    }
    if(lists.every(x=>x.length))expand([]);
   }
   return out;
  });
  function walk(plans){
   if(plans.length<nodes.length){for(const x of planLists[plans.length])walk([...plans,x]);return;}
   S.brutePolicies++;let R=0,A=0,C=0;
   for(const x of plans)for(let k=0;k<x.sel.length;k++){
    const j=x.sel[k];C=Math.max(C,P.p[j].cost+x.fee);
    for(const i of x.dest[k].ids){const v=P.vals[x.at][j][i];check(v.ok,"brute gate");R=Math.max(R,v.loss-P.oracle[i]);A=Math.max(A,v.loss);}
   }
   const key=[R,A,C,e,...plans.flatMap(x=>[x.mode,...x.sel.map(j=>P.p[j].final)])];
   if(!best||cmp(key,best)<0)best=key;
  }
  if(planLists.every(x=>x.length))walk([]);
 }
 return best;
}
function run(){
 const p=schedules(),ss=Array.from({length:32},(_,i)=>scenario(i));
 const trees=Object.fromEntries(regimes.map(x=>[x,tree(ss,x)]));
 const blind=[{y:0,ids:ss.map((_,i)=>i),second:[]}];
 const S={simulations:0,days:0,pathChecks:0,prefixChecks:0,candidates:0,candidateEdges:0,rejected:0,cacheHits:0,thresholdPasses:0,optimizations:0,directEdges:0,designs:0,rows:0,relationChecks:0,bruteChecks:0,brutePolicies:0,channelChecks:0};
 for(const n of Object.values(trees))for(const y of n){
  const u=[...new Set(y.second.flatMap(x=>x.ids))].sort((a,b)=>a-b);
  check(cmp(u,y.ids)===0,"second projection");S.channelChecks++;
 }
 const data={};
 for(const delay of [...new Set([1,3,7,14].flatMap(d=>[d,d+3]))]){
  const rows=ss.map(s=>p.map(q=>simulate(s,q.early,q.final,delay)));
  S.simulations+=ss.length*p.length;S.days+=ss.length*p.length*28;
  for(const row of rows){
   const seen=new Map();
   for(let j=0;j<p.length;j++){
    const v=row[j];S.pathChecks+=v.checks;
    const k=JSON.stringify(v.prefix),e=p[j].early;
    if(seen.has(e)){check(k===seen.get(e),"prefix nonanticipation");S.prefixChecks++;}else seen.set(e,k);
   }
  }
  data[delay]=rows;
 }
 const by=Object.fromEntries(regimes.map(x=>[x,{rows:0,betterBlind:0,tiedBlind:0,worseBlind:0,betterNoVerify:0,tiedNoVerify:0,betterAlways:0,tiedAlways:0,mixed:0,never:0,always:0,betterBothFixed:0,maxBenefit:0,maxCostPenalty:0}]));
 const rows={},examples={};const fkey=x=>x.key.slice(0,3);
 for(const delay of [1,3,7,14]){
  rows[delay]=[];
  for(const lag of [0,3])for(const budget of [3,5,7,9,12])for(const tol of [0,2])for(const prefix of [false,true])for(const [t,b] of [[1,1],[5,3]]){
   const P=prepared(data[delay],data[delay+lag],p,{budget,tol,prefix,t,b,delay,lag},S);
   const freeBlind=optimize(P,blind,0,0,[0,1],S);
   for(const baseFee of [0,1])for(const queryFee of [0,1,2]){
    S.designs++;
    const paidBlind=optimize(P,blind,baseFee,queryFee,[0,1],S);
    for(const regime of regimes){
     const n=trees[regime],no=optimize(P,n,baseFee,queryFee,[0,1],S),always=optimize(P,n,baseFee,queryFee,[2],S),adaptive=optimize(P,n,baseFee,queryFee,[0,1,2],S);
     check(cmp(fkey(adaptive),fkey(no))<=0&&cmp(fkey(adaptive),fkey(always))<=0&&cmp(fkey(no),fkey(paidBlind))<=0&&cmp(fkey(freeBlind),fkey(paidBlind))<=0,"inclusion");S.relationChecks+=4;
     if(regime==="universal-shared"){check(cmp(fkey(adaptive),fkey(paidBlind))===0,"universal shared fallback");S.relationChecks++;}
     if(lag===0&&queryFee===0){check(cmp(fkey(adaptive),fkey(always))===0,"free immediate acquisition");S.relationChecks++;}
     const a=adaptive.key[0],x=no.key[0],y=always.key[0],z=freeBlind.key[0],q=by[regime],qb=adaptive.queryBranches;
     q.rows++;q[a<z?"betterBlind":a===z?"tiedBlind":"worseBlind"]++;
     q[a<x?"betterNoVerify":"tiedNoVerify"]++;q[a<y?"betterAlways":"tiedAlways"]++;
     q[qb===0?"never":qb===n.length?"always":"mixed"]++;
     q.betterBothFixed+=Number(a<x&&a<y);q.maxBenefit=Math.max(q.maxBenefit,x-a);q.maxCostPenalty=Math.max(q.maxCostPenalty,a-z);
     S.rows++;
     const plan=adaptive.picked.map((p,k)=>n[k].y+":"+p.mode+":"+p.chosen.map((o,l)=>(p.mode===2?n[k].second[l].z+"=":"")+o.f).join(".")).join("|");
     rows[delay].push([delay,lag,budget,tol,Number(prefix),t,b,baseFee,queryFee,regime,z,paidBlind.key[0],x,y,a,adaptive.key[1],adaptive.key[2],adaptive.e,qb,n.length,adaptive.queryEdges,adaptive.firstEdges,adaptive.terminalEdges,plan].join(","));
     const benefit=Math.min(x,y)-a;
     if(!examples[regime]||benefit>examples[regime].benefit)examples[regime]={delay,lag,budget,tol,prefix,t,b,baseFee,queryFee,free:z,paid:paidBlind.key[0],no:x,always:y,adaptive:a,benefit,plan};
     // Very low remaining budget gives small reference policy trees.
     if(budget===3&&baseFee===1&&queryFee===2&&tol===0&&!prefix&&t===1&&lag===3&&["universal-shared","coarse-complement","selective-error-independent"].includes(regime)){
      const reference=brute(P,n,baseFee,queryFee,[0,1,2],S);
      check(cmp(reference,adaptive.key)===0,"independent whole-tree enumeration");S.bruteChecks++;
     }
    }
   }
  }
 }
 return {S,by,rows,examples,trees};
}

const r=run();const header="delay,verification_lag,budget,tolerance,prefix_gate,terminal_weight,boarding_weight,base_fee,query_fee,regime,free_blind,paid_blind,no_verify,always_verify,adaptive,worst_absolute,max_cost,early_mask,query_branches,first_branches,query_scenario_edges,first_scenario_edges,terminal_edges,plan";
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify({stats:r.S,by:r.by,examples:r.examples},null,2)+"\n");
writeFileSync(new URL("./observation-trees.json",import.meta.url),JSON.stringify(r.trees,null,2)+"\n");
for(const [d,rows] of Object.entries(r.rows))writeFileSync(new URL("./policy-delay-"+d+".csv",import.meta.url),header+"\n"+rows.join("\n")+"\n");
console.log(JSON.stringify(r.S,null,2));
