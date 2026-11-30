function check(x,m){if(!x)throw Error(m)}

function integer(x){return Number.isSafeInteger(x)&&Math.abs(x)<=1000000}

function nn(x){return integer(x)&&x>=0}

function validate(c){
 check(c&&Array.isArray(c.initial)&&c.initial.length===2&&c.initial.every(nn),"initial balances");
 const ids=new Set();
 function visit(n,depth){
  check(depth<=20&&ids.size<10000,"tree limit");
  check(n&&typeof n.id==="string"&&/^[A-Za-z0-9_-]+$/.test(n.id)&&!ids.has(n.id),"node identifier");ids.add(n.id);
  check(Array.isArray(n.net)&&n.net.length===2&&n.net.every(integer),"net");
  check(Array.isArray(n.floor)&&n.floor.length===2&&n.floor.every(nn),"floor");
  check(nn(n.toA)&&nn(n.toB)&&Array.isArray(n.children),"transfer caps or children");
  n.children.forEach(ch=>visit(ch,depth+1));
 }
 visit(c.root,0);
}

function solve(c){
 validate(c);
 function backwards(n,a,b){
  a+=n.net[0];b+=n.net[1];
  const children=n.children.map(ch=>backwards(ch,a,b));
  const localLo=n.floor[0]-a,localHi=b-n.floor[1];
  let lo=localLo,hi=localHi;
  for(let i=0;i<children.length;i++){
   const ch=children[i],original=n.children[i];
   if(!ch.feasible) return {id:n.id,feasible:false,reason:"infeasible_descendant",localLo,localHi,lo:null,hi:null,a,b,children};
   lo=Math.max(lo,ch.lo-original.toA);hi=Math.min(hi,ch.hi+original.toB);
  }
  return {id:n.id,feasible:lo<=hi,reason:lo<=hi?null:localLo>localHi?"consolidated_shortfall":"incompatible_branch_requirements",localLo,localHi,lo,hi,a,b,children};
 }
 const tree=backwards(c.root,...c.initial),root=c.root;
 const feasible=tree.feasible&&Math.max(tree.lo,-root.toB)<=Math.min(tree.hi,root.toA);
 if(!feasible)return {feasible:false,reason:tree.feasible?"root_transfer_limit":tree.reason,tree,witness:null};
 function witness(n,z,previous){
  const lo=Math.max(z.lo,previous-n.toB),hi=Math.min(z.hi,previous+n.toA);
  check(lo<=hi,"witness interval");
  const s=Math.max(lo,Math.min(hi,previous)),transfer=s-previous,A=z.a+s,B=z.b-s;
  check(A>=n.floor[0]&&B>=n.floor[1],"reserve");
  check(transfer>=-n.toB&&transfer<=n.toA,"transfer");
  check(A+B===z.a+z.b,"consolidation");
  return {id:n.id,transfer_B_to_A:transfer,cumulative_transfer:s,balance_A:A,balance_B:B,children:n.children.map((ch,i)=>witness(ch,z.children[i],s))};
 }
 return {feasible:true,reason:null,tree,witness:witness(root,tree,0)};
}

function paths(c){
 const result=[];
 function walk(n,prefix){const p=[...prefix,n];if(!n.children.length)result.push(p);else n.children.forEach(ch=>walk(ch,p))}
 walk(c.root,[]);return result;
}

function clairvoyant(c){
 return paths(c).map(path=>{
  let node=null;
  for(let i=path.length-1;i>=0;i--)node={...path[i],children:node?[node]:[]};
  return {leaf:path.at(-1).id,feasible:solve({initial:c.initial,root:node}).feasible};
 });
}

function exhaustive(c){
 function possible(n,a,b,s){
  a+=n.net[0];b+=n.net[1];
  for(let delta=-n.toB;delta<=n.toA;delta++){
   const t=s+delta;
   if(a+t<n.floor[0]||b-t<n.floor[1])continue;
   if(n.children.every(ch=>possible(ch,a,b,t)))return true;
  }
  return false;
 }
 return possible(c.root,...c.initial,0);
}

function fixture(s){
 const node=(id,net,cap,children=[])=>({id,net,floor:[s.reserve,s.reserve],toA:cap,toB:cap,children});
 const a=node("shock_A",[-s.shockA,0],s.lateCap,[node("recover_A",[s.recovery,0],s.lateCap)]);
 const b=node("shock_B",[0,-s.shockB],s.lateCap,[node("recover_B",[0,s.recovery],s.lateCap)]);
 return {initial:[s.initialA,s.initialB],root:node("commit",[-s.upfront,0],s.earlyCap,[a,b])};
}

function summary(s){
 const c=fixture(s),r=solve(c),p=clairvoyant(c);
 return {...s,robust_feasible:r.feasible,each_path_feasible:p.every(x=>x.feasible),feasible_paths:p.filter(x=>x.feasible).length,reason:r.reason,root_lower:r.tree.lo,root_upper:r.tree.hi,root_transfer:r.witness?r.witness.transfer_B_to_A:null};
}

function grid(){
 const rows=[];
 for(const initialA of [4,8,12])for(const initialB of [4,8,12])for(const upfront of [0,3,6])for(const shockA of [3,6,9,12])for(const shockB of [3,6,9,12])for(const earlyCap of [0,3,6])for(const lateCap of [0,2,4])for(const reserve of [0,2]){
  rows.push(summary({initialA,initialB,upfront,shockA,shockB,earlyCap,lateCap,reserve,recovery:4}));
 }
 return rows;
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>r[k]===null?"":String(r[k])).join(",")).join("\n")+"\n"}

function verify(){
 let n=0;const ck=(x,m)=>{check(x,m);n++};
 const b={initialA:5,initialB:5,upfront:0,shockA:8,shockB:8,earlyCap:5,lateCap:0,reserve:0,recovery:0};
 const z=summary(b);ck(z.each_path_feasible&&!z.robust_feasible,"hindsight counterexample");
 ck(summary({...b,lateCap:3}).robust_feasible,"adaptation permits recovery");
 for(const a of [0,1,2])for(const b of [0,1,2])for(const x of [0,1,2])for(const y of [0,1,2])for(const u of [0,1,2])for(const v of [0,1,2])for(const floor of [0,1]){
  const c=fixture({initialA:a,initialB:b,upfront:0,shockA:x,shockB:y,earlyCap:u,lateCap:v,reserve:floor,recovery:1});
  const r=solve(c);ck(r.feasible===exhaustive(c),"independent enumeration");
  if(r.feasible)ck(clairvoyant(c).every(x=>x.feasible),"robust implies path feasibility");
 }
 const rows=grid();
 for(const r of rows)ck(!r.robust_feasible||r.each_path_feasible,"robust implication");
 let bad=false;try{solve({initial:[0,0],root:{id:"x",net:[0,0],floor:[0,0],toA:0,toB:0,children:[{id:"x",net:[0,0],floor:[0,0],toA:0,toB:0,children:[]}]}})}catch(e){bad=true}ck(bad,"duplicate node");
 return n;
}
export {solve,clairvoyant,fixture,summary,grid,csv,verify};
