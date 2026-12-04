function pop(x){let n=0;while(x){x&=x-1;n++;}return n;}

function minimal(xs){const a=[...new Set(xs)].sort((x,y)=>pop(x)-pop(y)||x-y),o=[];for(const x of a)if(!o.some(y=>(x&y)===y))o.push(x);return o.sort((x,y)=>x-y);}

function checkGraph(g){
 if(!g||!Number.isSafeInteger(g.roots)||g.roots<1||g.roots>12||!Array.isArray(g.nodes)||g.nodes.length>80||!Array.isArray(g.targets)||!g.targets.length||g.targets.length>16)throw Error("graph");
 for(let i=0;i<g.nodes.length;i++){
  const n=g.nodes[i];
  if(n.kind==="root"){if(!Number.isInteger(n.root)||n.root<0||n.root>=g.roots)throw Error("root");}
  else if(n.kind==="unknown"){if(n.inputs!==undefined)throw Error("unknown");}
  else if(!["and","or"].includes(n.kind)||!Array.isArray(n.inputs)||!n.inputs.length||new Set(n.inputs).size!==n.inputs.length||n.inputs.some(j=>!Number.isInteger(j)||j<0||j>=i))throw Error("acyclic ordered inputs required");
 }
 for(const t of g.targets)if(!Number.isInteger(t)||t<0||t>=g.nodes.length)throw Error("target");
}

function paths(g,limit=4096){
 checkGraph(g);if(!Number.isSafeInteger(limit)||limit<1)throw Error("limit");
 const out=[];
 for(const n of g.nodes){
  if(n.kind==="root"){out.push([1<<n.root]);continue;}
  if(n.kind==="unknown"){out.push([]);continue;}
  if(n.kind==="or"){const q=minimal(n.inputs.flatMap(i=>out[i]));if(q.length>limit)throw Error("path limit");out.push(q);continue;}
  let q=[0];
  for(const i of n.inputs){const z=new Set();for(const a of q)for(const b of out[i]){z.add(a|b);if(z.size>limit)throw Error("intermediate path limit");}q=minimal([...z]);}
  out.push(q);
 }
 return g.targets.map(i=>out[i]);
}

function direct(g,failed){
 const v=[];
 for(const n of g.nodes){
  if(n.kind==="root")v.push(!(failed&(1<<n.root)));
  else if(n.kind==="unknown")v.push(false);
  else if(n.kind==="and")v.push(n.inputs.every(i=>v[i]));
  else v.push(n.inputs.some(i=>v[i]));
 }
 return g.targets.map(i=>v[i]);
}

function status(ps,f){return ps.map(p=>p.some(x=>(x&f)===0));}

function cuts(p,roots){
 if(!Array.isArray(p)||p.some(x=>!Number.isSafeInteger(x)||x<=0||x>=2**roots)||!Number.isInteger(roots)||roots<1||roots>12)throw Error("path masks");
 const c=[];for(let f=0;f<2**roots;f++)if(p.every(x=>x&f))c.push(f);return minimal(c);
}

function weight(mask,weights){let z=0;for(let i=0;i<weights.length;i++)if(mask&(1<<i))z+=weights[i];return z;}

function compile(worlds,rootCosts){
 if(!Array.isArray(worlds)||!worlds.length||worlds.length>64||!Array.isArray(rootCosts)||rootCosts.some(x=>!Number.isSafeInteger(x)||x<1))throw Error("worlds");
 const roots=worlds[0].roots,targets=worlds[0].targets.length;
 if(rootCosts.length!==roots||worlds.some(g=>g.roots!==roots||g.targets.length!==targets))throw Error("common scope");
 const p=worlds.map(g=>paths(g)),scenarios=[];
 for(let w=0;w<p.length;w++)for(let failed=0;failed<2**roots;failed++){
  const s=status(p[w],failed);let lost=0;
  for(let i=0;i<targets;i++)if(!s[i])lost|=1<<i;
  scenarios.push({world:w,failed,lost,cost:weight(failed,rootCosts)});
 }
 return {roots,targets,paths:p,scenarios,rootCosts:rootCosts.slice()};
}

function risk(c,checked,budget,weights){
 if(!Number.isSafeInteger(checked)||checked<0||checked>=2**c.roots||!Number.isSafeInteger(budget)||budget<0||!Array.isArray(weights)||weights.length!==c.targets||weights.some(x=>!Number.isSafeInteger(x)||x<1))throw Error("risk");
 let worst=-1,mask=0,world=0,affected=0,scenarios=0;
 for(const s of c.scenarios)if(!(s.failed&checked)&&s.cost<=budget){
  scenarios++;const loss=weight(s.lost,weights);
  if(loss>worst){worst=loss;mask=s.failed;world=s.world;affected=s.lost;}
 }
 return {worst,mask,world,affected,scenarios};
}

function plans(c,budget,weights,auditCosts,limit){
 if(!Array.isArray(auditCosts)||auditCosts.length!==c.roots||auditCosts.some(x=>!Number.isSafeInteger(x)||x<1)||!Number.isSafeInteger(limit)||limit<0)throw Error("audit costs");
 const a=[];
 for(let checked=0;checked<2**c.roots;checked++){
  const cost=weight(checked,auditCosts);if(cost>limit)continue;
  const z=risk(c,checked,budget,weights);a.push({checked,cost,...z});
 }
 a.sort((x,y)=>x.worst-y.worst||x.cost-y.cost||x.checked-y.checked);
 const frontier=a.filter(x=>!a.some(y=>y.cost<=x.cost&&y.worst<=x.worst&&(y.cost<x.cost||y.worst<x.worst)));
 return {best:a[0],frontier,feasible:a.length};
}

function greedy(c,budget,weights,costs,limit){
 let checked=0,spent=0;
 while(true){
  const before=risk(c,checked,budget,weights).worst;
  let best=-1,gain=-1;
  for(let i=0;i<c.roots;i++)if(!(checked&(1<<i))&&spent+costs[i]<=limit){
   const g=(before-risk(c,checked|(1<<i),budget,weights).worst)/costs[i];
   if(g>gain){gain=g;best=i;}
  }
  if(best<0||gain<=0)break;
  checked|=1<<best;spent+=costs[best];
 }
 return {checked,cost:spent,...risk(c,checked,budget,weights)};
}

function fixture(kind,variant,unknown=false){
 const roots=6,nodes=Array.from({length:roots},(_,root)=>({kind:"root",root})),targets=[];
 const add=(kind,inputs)=>{nodes.push(kind==="unknown"?{kind}:{kind,inputs});return nodes.length-1;};
 for(let j=0;j<3;j++){
  const a=j,b=(j+1)%3,c=3+j,d=3+(j+1)%3;
  const routes=kind===0?[[a],[b],[c]]:kind===1?[[a,3],[b,3],[c,3].filter((x,i,v)=>v.indexOf(x)===i)]:kind===2?[[a,c],[b,d],[a,d]]:kind===3?[[a],[a],[a]]:kind===4?[[a,c],[a,d],[b,c]]:[[a,c],[b],[d]];
  if(variant===1)routes[1]=[a,...routes[1].filter(x=>x!==a)];
  if(variant===2)routes[2]=[3,...routes[2].filter(x=>x!==3)];
  const rs=routes.map((r,i)=>unknown&&j===2&&i===2?add("unknown"):r.length===1?r[0]:add("and",r));
  // The repeated route may share an identical node. Deduplicate inputs
  // because the evidence threshold here is at least one valid route.
  targets.push(add("or",[...new Set(rs)]));
 }
 return {roots,nodes,targets};
}

function oracleRisk(worlds,rootCosts,checked,budget,weights){
 let worst=0;
 for(const g of worlds)for(let f=0;f<2**g.roots;f++){
  if((f&checked)||weight(f,rootCosts)>budget)continue;
  const s=direct(g,f);let lost=0;for(let i=0;i<s.length;i++)if(!s[i])lost+=weights[i];
  worst=Math.max(worst,lost);
 }
 return worst;
}

function audit(){
 let pathChecks=0,cutChecks=0,planChecks=0,extra=0;
 for(let k=0;k<6;k++)for(let v=0;v<3;v++)for(const u of [false,true]){
  const g=fixture(k,v,u),p=paths(g);
  for(let f=0;f<64;f++){
   if(JSON.stringify(status(p,f))!==JSON.stringify(direct(g,f)))throw Error("path oracle");
   pathChecks++;
  }
  for(const x of p){
   const cs=cuts(x,6);
   for(let f=0;f<64;f++){
    if(x.every(y=>y&f)!==cs.some(y=>(f&y)===y))throw Error("cut completeness");
    cutChecks++;
   }
  }
 }
 for(let k=0;k<6;k++)for(const u of [false,true])for(const rc of [[1,1,1,1,1,1],[1,2,1,2,1,2]]){
  const w=[fixture(k,0,u),fixture(k,1,u)],c=compile(w,rc);
  for(const b of [0,1,2,3])for(const ws of [[1,1,1],[1,2,3]])for(const ac of [[1,1,1,1,1,1],[2,1,2,1,2,1]])for(const lim of [0,1,2,3]){
   const z=plans(c,b,ws,ac,lim);
   let best=Infinity;
   for(let f=0;f<64;f++)if(weight(f,ac)<=lim)best=Math.min(best,oracleRisk(w,rc,f,b,ws));
   if(z.best.worst!==best||z.best.worst>greedy(c,b,ws,ac,lim).worst)throw Error("plan oracle");
   planChecks++;
  }
 }
 const shared=fixture(3,0,false),p=paths(shared);
 if(p[0].length!==1||cuts(p[0],6).length!==1)throw Error("copies");extra++;
 const g={roots:1,nodes:[{kind:"unknown"}],targets:[0]};
 if(cuts(paths(g)[0],1)[0]!==0||risk(compile([g],[1]),1,0,[1]).worst!==1)throw Error("unknown not repaired");extra++;
 let refused=false;try{paths({roots:1,nodes:[{kind:"or",inputs:[0]}],targets:[0]});}catch(e){refused=true;}if(!refused)throw Error("cycle");extra++;
 return {pathChecks,cutChecks,planChecks,extra,checks:pathChecks+cutChecks+planChecks+extra};
}

function experiment(){
 const s={contexts:0,policyEvaluations:0,feasiblePlans:0,greedyWorse:0,robustBetterThanNominal:0,zeroAfter:0,baselineZero:0,worstSum:{none:0,greedy:0,nominal:0,robust:0},byGraph:{}};
 for(let k=0;k<6;k++)for(const unknown of [false,true])for(const count of [1,2,3])for(const rc of [[1,1,1,1,1,1],[1,2,1,2,1,2],[2,2,2,1,1,1]]){
  const w=Array.from({length:count},(_,i)=>fixture(k,i,unknown)),c=compile(w,rc),nom=compile([w[0]],rc);
  for(const b of [0,1,2,3,4])for(const ws of [[1,1,1],[1,2,3],[3,1,1]])for(const ac of [[1,1,1,1,1,1],[2,1,2,1,2,1],[3,3,3,1,1,1]])for(const lim of [0,1,2,3,4,6]){
   const baseline=risk(c,0,b,ws),g=greedy(c,b,ws,ac,lim),n=plans(nom,b,ws,ac,lim),z=plans(c,b,ws,ac,lim),ns=risk(c,n.best.checked,b,ws);
   s.contexts++;s.policyEvaluations+=4;s.feasiblePlans+=z.feasible;
   const q=s.byGraph[k]??(s.byGraph[k]={contexts:0,greedyWorse:0,nominalWorse:0,baselineZero:0,robustZero:0});q.contexts++;
   if(z.best.worst>g.worst||z.best.worst>ns.worst||g.worst>baseline.worst)throw Error("ordering");
   if(g.worst>z.best.worst){s.greedyWorse++;q.greedyWorse++;}
   if(ns.worst>z.best.worst){s.robustBetterThanNominal++;q.nominalWorse++;}
   if(!z.best.worst){s.zeroAfter++;q.robustZero++;}
   if(!baseline.worst){s.baselineZero++;q.baselineZero++;}
   for(const [name,x] of [["none",baseline],["greedy",g],["nominal",ns],["robust",z.best]])s.worstSum[name]+=x.worst;
  }
 }
 return s;
}

export {paths,direct,status,cuts,compile,risk,plans,greedy,fixture,audit,experiment};
