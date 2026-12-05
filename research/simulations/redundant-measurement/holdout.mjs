// Self-contained derived audit of model.mjs, separate executable (MIT).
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

const arch=[
 ["blind",0,0,"blind"],["single-perfect",1,0,"raw"],["single-erasure",1,1,"erase"],
 ["dual-one-erasure",2,1,"erase"],["dual-one-error",2,1,"error"],
 ["dual-consensus",2,1,"consensus"],["dual-selective-common",2,1,"selective-common"],
 ["dual-universal-common",2,1,"universal-common"],["triple-one-error",3,1,"error"],
 ["triple-two-erasure",3,2,"erase"],["triple-two-error",3,2,"error"],
 ["triple-majority-two-error",3,2,"majority"],["triple-selective-common",3,1,"selective-common"],
 ["triple-universal-common",3,1,"universal-common"]
];
function truth(s){return 2*Number(s.bedTight)+Number(s.communityTight)}
function tupleList(n){let out=[[]];for(let i=0;i<n;i++)out=out.flatMap(a=>[0,1,2,3,4].map(y=>[...a,y]));return out;}
const universe=Object.fromEntries([0,1,2,3].map(n=>[n,tupleList(n)]));
function decode(a,mode){
 if(mode==="consensus"){
  const v=a.filter(x=>x!==4);return v.length&&v.every(x=>x===v[0])?String(v[0]):"4";
 }
 if(mode==="majority"){for(let v=0;v<4;v++)if(a.filter(x=>x===v).length>=2)return String(v);return "4";}
 return a.join("")||"x";
}
function observations(s,def){
 const [name,n,k,mode]=def,t=truth(s);
 if(!n)return ["x"];
 const allowed=universe[n].filter(a=>{
  const faults=a.filter(x=>x!==t).length;
  if(mode==="raw")return faults===0;
  if(mode==="erase")return faults<=k&&a.every(x=>x===t||x===4);
  if(mode==="selective-common"||mode==="universal-common")
   return faults<=k||(a.every(x=>x===4)&&(mode==="universal-common"||s.surge||s.groupMix));
  return faults<=k;
 });
 return [...new Set(allowed.map(a=>decode(a,mode)))].sort();
}
function channel(ss,def){
 const map=new Map();ss.forEach((s,i)=>observations(s,def).forEach(y=>{if(!map.has(y))map.set(y,[]);map.get(y).push(i)}));
 const raw=[...map].sort((a,b)=>a[0].localeCompare(b[0]));
 // Merge labels with identical compatible scenario sets. Their feasible option lists are identical.
 const by=new Map();for(const [y,ids] of raw){const key=ids.join(".");if(!by.has(key))by.set(key,{ids,labels:[]});by.get(key).labels.push(y);}
 const groups=[...by.values()].sort((a,b)=>a.labels[0].localeCompare(b.labels[0]));
 return {raw,groups,cells:groups.map((g,i)=>[i,g.ids]),signature:groups.map(g=>g.ids.join(".")).sort().join("|")};
}
function primaryKey(k){return k.slice(0,3);}
function run(){
 const p=schedules(),ss=Array.from({length:32},(_,i)=>scenario(i));
 const C=Object.fromEntries(arch.map(a=>[a[0],channel(ss,a)]));
 const S={simulations:0,days:0,pathChecks:0,candidates:0,candidateEdges:0,rejected:0,selectedEdges:0,optimizations:0,designs:0,architectureRows:0,relationChecks:0,decoderChecks:0,bruteChecks:0,brutePolicies:0,rawCompressionChecks:0};
 for(const s of ss){
  for(const a of universe[2])if(a.filter(x=>x!==truth(s)).length<=1&&a.every(x=>x===truth(s)||x===4)){
   check(decode(a,"consensus")===String(truth(s)),"dual erasure decoding");S.decoderChecks++;
  }
  for(const a of universe[3])if(a.filter(x=>x!==truth(s)).length<=1){check(decode(a,"majority")===String(truth(s)),"triple one-error decoding");S.decoderChecks++;}
 }
 for(const name of ["dual-one-erasure","triple-one-error","triple-two-erasure"]){
  check(C[name].signature===C["single-perfect"].signature,"exact recovery equivalence");S.decoderChecks++;
 }
 const by=Object.fromEntries(arch.map(([name])=>[name,{betterPaid:0,equalPaid:0,worsePaid:0,betterUnpaid:0,equalUnpaid:0,worseUnpaid:0,maximumInformation:0,maximumNetLoss:0}]));
 const relationships=[["single-perfect","dual-one-error"],["dual-one-error","dual-consensus"],["dual-one-error","dual-selective-common"],["dual-selective-common","dual-universal-common"],["triple-one-error","triple-two-error"],["triple-two-error","triple-majority-two-error"],["triple-one-error","triple-selective-common"],["triple-selective-common","triple-universal-common"]];
 const rows={},examples={};let summaries=[];
 for(const delay of [1,3,7,14]){
  const data=ss.map(s=>p.map(q=>simulate(s,q.early,q.final,delay)));
  S.simulations+=ss.length*p.length;S.days+=ss.length*p.length*28;
  for(const row of data)for(const v of row)S.pathChecks+=v.checks;
  rows[delay]=[];
  for(const budget of [2,3,5,7,9,12])for(const tol of [0,2])for(const prefix of [false,true])for(const [t,b] of [[1,1],[5,3]])for(const m of [0,1,2]){
   const P=prepare(data,p,{budget,tol,prefix,t,b,delay});
   const unpaid=exact(P,C.blind.cells,0,S);
   const ks=Object.fromEntries(arch.map(([name])=>[name,exact(P,C[name].cells,m,S)]));
   const paid=ks.blind[0];S.designs++;
   for(const [a,b] of relationships){check(cmp(primaryKey(ks[a]),primaryKey(ks[b]))<=0,"comparison "+a+" "+b);S.relationChecks++;}
   for(const name of ["single-erasure","dual-universal-common","triple-universal-common"]){check(cmp(primaryKey(ks[name]),primaryKey(ks.blind))===0,"common observation");S.relationChecks++;}
   for(const name of ["dual-one-erasure","triple-one-error","triple-two-erasure"]){check(cmp(primaryKey(ks[name]),primaryKey(ks["single-perfect"]))===0,"recoverable");S.relationChecks++;}
   for(const [name] of arch){
    const k=ks[name],v=k[0],q=by[name];
    check(cmp(primaryKey(k),primaryKey(ks.blind))<=0,"ignore observation");S.relationChecks++;
    q[v<paid?"betterPaid":v===paid?"equalPaid":"worsePaid"]++;q[v<unpaid[0]?"betterUnpaid":v===unpaid[0]?"equalUnpaid":"worseUnpaid"]++;
    q.maximumInformation=Math.max(q.maximumInformation,paid-v);q.maximumNetLoss=Math.max(q.maximumNetLoss,v-unpaid[0]);
    rows[delay].push([delay,budget,tol,Number(prefix),t,b,m,name,unpaid[0],paid,v,k[1],k[2],k[3],C[name].raw.length,C[name].groups.length,k.slice(4).join("|")].join(","));
    if(!examples[name]||paid-v>examples[name].information)examples[name]={delay,budget,tol,prefix,t,b,m,unpaid:unpaid[0],paid,regret:v,information:paid-v,key:k};
    S.architectureRows++;
   }
   if(budget===2&&m===0&&tol===0&&!prefix){
    for(const name of ["blind","single-perfect","dual-one-error","dual-consensus"]){check(cmp(brute(P,C[name].cells,m,S),ks[name])===0,"complete vector "+name);S.bruteChecks++;}
    for(const name of ["dual-one-erasure","dual-one-error","triple-one-error","triple-two-error","triple-majority-two-error"]){
     const expanded=exact(P,C[name].raw,m,S);
     check(cmp(primaryKey(expanded),primaryKey(ks[name]))===0,"compressed vs raw "+name);S.rawCompressionChecks++;
    }
   }
  }
 }
 // Separate architecture pricing sensitivity: compare costs of one, two, three feeds.
 const pricing={};for(const name of arch.map(a=>a[0]))pricing[name]={better:0,equal:0,worse:0,notAffordable:0};
 for(const list of Object.values(rows)){
  const map=new Map();for(const line of list){const f=line.split(",");map.set(f.slice(0,8).join(","),f);}
  for(const f of map.values()){
   if(Number(f[6])!==0||f[7]!=="blind")continue;
   for(const [name,n] of arch){
    const fee=Math.max(0,n-1),k=[...f.slice(0,6),String(fee),name].join(","),v=map.get(k);
    if(!v){pricing[name].notAffordable++;continue;}
    const single=map.get([...f.slice(0,6),"0","single-perfect"].join(","));
    const q=pricing[name],a=Number(v[10]),b=Number(single[10]);q[a<b?"better":a===b?"equal":"worse"]++;
   }
  }
 }
 return {S,by,examples,rows,pricing,channels:Object.fromEntries(Object.entries(C).map(([name,c])=>[name,{raw:c.raw.length,groups:c.groups}]))};
}


const pairs=[
 ["single-perfect","single-erasure"],["dual-one-erasure","dual-one-error"],
 ["dual-one-error","dual-selective-common"],["dual-one-error","dual-universal-common"],
 ["triple-one-error","triple-two-error"],["triple-one-error","triple-selective-common"],
 ["triple-one-error","triple-universal-common"],["triple-two-error","triple-universal-common"]
];
// Last pair is excluded: its test channel is not a superset of training.
const comparisons=pairs.slice(0,-1);
function fallback(P,e,m){
 let best=null;for(const j of P.grouped[e]){
  const q=P.p[j];if(q.cost+m>P.budget)continue;
  const vs=P.values[j];if(!vs.every(x=>x.ok))continue;
  const k=[Math.max(...vs.map((v,i)=>v.loss-P.oracle[i])),Math.max(...vs.map(v=>v.loss)),q.cost+m,q.final];
  if(!best||cmp(k,best.k)<0)best={j,k};
 }
 return best;
}
function frozen(P,train,test,policy,m){
 const e=policy[3],lookup=new Map(),index=new Map(P.grouped[e].map(j=>[P.p[j].final,j]));
 train.groups.forEach((g,k)=>g.labels.forEach(y=>lookup.set(y,index.get(policy[4+k]))));
 const rescue=fallback(P,e,m);let unknownLabels=0,unknownEdges=0,blockedEdges=0,knownGateViolations=0,gateViolations=0,worst=0,edges=0,knownEdges=0;
 for(const [y,ids] of test.raw){
  const known=lookup.has(y);if(!known)unknownLabels++;
  const j=known?lookup.get(y):rescue?.j;
  for(const i of ids){
   edges++;if(!known)unknownEdges++;else knownEdges++;
   if(j===undefined){blockedEdges++;continue;}
   const q=P.p[j],v=P.values[j][i];
   check(q.early===e&&(q.early&q.final)===e&&q.cost+m<=P.budget,"frozen resource");
   if(!v.ok){gateViolations++;if(known)knownGateViolations++;}
   worst=Math.max(worst,v.loss-P.oracle[i]);
  }
 }
 check(knownEdges+unknownEdges===edges&&blockedEdges<=unknownEdges,"edge accounting");
 check(gateViolations===knownGateViolations,"all-scenario fallback gate");
 return {unknownLabels,unknownEdges,blockedEdges,knownGateViolations,gateViolations,worst,edges,rescue:rescue?1:0,valid:blockedEdges===0&&gateViolations===0};
}
function runHoldout(){
 const p=schedules(),ss=Array.from({length:32},(_,i)=>scenario(i));
 const C=Object.fromEntries(arch.map(a=>[a[0],channel(ss,a)]));
 const S={simulations:0,days:0,pathChecks:0,candidates:0,candidateEdges:0,rejected:0,selectedEdges:0,optimizations:0,designs:0,comparisons:0,edges:0,unknownEdges:0,blockedEdges:0,gateViolations:0,valid:0,invalid:0,relationChecks:0,channelChecks:0};
 for(const [a,b] of comparisons)for(const s of ss){
  const x=observations(s,arch.find(v=>v[0]===a)),y=observations(s,arch.find(v=>v[0]===b));
  check(x.every(z=>y.includes(z)),"heldout expansion");S.channelChecks++;
 }
 const by=Object.fromEntries(comparisons.map(([a,b])=>[a+"__"+b,{rows:0,unknown:0,noFallback:0,blocked:0,gateViolation:0,valid:0,suboptimal:0,maximumKnownGateViolations:0,maximumValidPenalty:0}]));
 const rows=[],examples={};
 for(const delay of [1,3,7,14]){
  const data=ss.map(s=>p.map(q=>simulate(s,q.early,q.final,delay)));
  S.simulations+=ss.length*p.length;S.days+=ss.length*p.length*28;
  for(const row of data)for(const v of row)S.pathChecks+=v.checks;
  for(const budget of [2,3,5,7,9,12])for(const tol of [0,2])for(const prefix of [false,true])for(const [t,b] of [[1,1],[5,3]])for(const m of [0,1,2]){
   const P=prepare(data,p,{budget,tol,prefix,t,b,delay});S.designs++;
   const ks=Object.fromEntries([...new Set(comparisons.flat())].map(name=>[name,exact(P,C[name].cells,m,S)]));
   for(const [a,b] of comparisons){
    const q=by[a+"__"+b],k=ks[a],v=ks[b],f=frozen(P,C[a],C[b],k,m);
    S.comparisons++;S.edges+=f.edges;S.unknownEdges+=f.unknownEdges;S.blockedEdges+=f.blockedEdges;S.gateViolations+=f.gateViolations;
    q.rows++;q.unknown+=Number(f.unknownLabels>0);q.noFallback+=Number(!f.rescue);q.blocked+=Number(f.blockedEdges>0);q.gateViolation+=Number(f.gateViolations>0);
    q.maximumKnownGateViolations=Math.max(q.maximumKnownGateViolations,f.knownGateViolations);
    check(k[0]<=v[0],"robust expansion primary");S.relationChecks++;
    if(f.valid){
     check(f.worst>=v[0]&&f.worst>=k[0],"valid frozen cannot beat reoptimized");S.relationChecks++;
     S.valid++;q.valid++;q.suboptimal+=Number(f.worst>v[0]);q.maximumValidPenalty=Math.max(q.maximumValidPenalty,f.worst-v[0]);
    }else S.invalid++;
    const penalty=f.valid?f.worst-v[0]:"";
    rows.push([delay,budget,tol,Number(prefix),t,b,m,a,b,k[0],v[0],f.unknownLabels,f.unknownEdges,f.blockedEdges,f.knownGateViolations,f.edges,f.rescue,Number(f.valid),f.valid?f.worst:"",penalty].join(","));
    if(f.knownGateViolations&&(!examples[a+"__"+b]||f.knownGateViolations>examples[a+"__"+b].f.knownGateViolations))examples[a+"__"+b]={delay,budget,tol,prefix,t,b,m,train:k,test:v,f};
   }
  }
 }
 return {S,by,rows,examples};
}

const r=runHoldout();
writeFileSync(new URL("./holdout-summary.json",import.meta.url),JSON.stringify({stats:r.S,by:r.by,examples:r.examples},null,2)+"\n");
writeFileSync(new URL("./holdout-results.csv",import.meta.url),"delay,budget,tolerance,prefix_gate,terminal_weight,boarding_weight,fee,train,test,train_regret,reoptimized_regret,unknown_labels,unknown_edges,blocked_edges,known_gate_violations,edges,all_scenario_fallback_exists,valid,frozen_regret,valid_penalty"+"\n"+r.rows.join("\n")+"\n");
console.log(JSON.stringify(r.S,null,2));
