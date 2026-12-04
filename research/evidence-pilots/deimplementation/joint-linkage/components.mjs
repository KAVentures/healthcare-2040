import {feasibleTuples,summarize} from './model.mjs';

function components(p){
 if(!Array.isArray(p.left)||!Array.isArray(p.right)||[...p.left,...p.right].some(x=>!["N","A","R","U"].includes(x))||!Number.isSafeInteger(p.M)||p.M<0||!(p.outside===null||Number.isSafeInteger(p.outside)&&p.outside>=0)||!Array.isArray(p.edges)||!Array.isArray(p.forced))throw Error("graph");
 const n=p.left.length,m=p.right.length,parent=Array.from({length:n+m},(_,i)=>i),seen=new Set();
 const root=i=>{while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}return i;};
 for(const e of p.edges){
  if(!Array.isArray(e)||e.length!==2||!Number.isSafeInteger(e[0])||!Number.isSafeInteger(e[1])||e[0]<0||e[0]>=n||e[1]<0||e[1]>=m||seen.has(e.join(":")))throw Error("edge");
  seen.add(e.join(":"));parent[root(e[0])]=root(n+e[1]);
 }
 const L=new Set(),R=new Set();
 for(const e of p.forced){if(!Array.isArray(e)||e.length!==2||!seen.has(e.join(":"))||L.has(e[0])||R.has(e[1]))throw Error("forced");L.add(e[0]);R.add(e[1]);}
 const groups=new Map();
 for(let i=0;i<n+m;i++){const k=root(i);if(!groups.has(k))groups.set(k,{L:[],R:[],edges:[],forced:[]});const g=groups.get(k);if(i<n)g.L.push(i);else g.R.push(i-n);}
 for(const e of p.edges)groups.get(root(e[0])).edges.push(e);
 for(const e of p.forced)groups.get(root(e[0])).forced.push(e);
 return [...groups.values()].map(g=>{
  const l=new Map(g.L.map((x,i)=>[x,i])),r=new Map(g.R.map((x,i)=>[x,i]));
  return {left:g.L.map(i=>p.left[i]),right:g.R.map(j=>p.right[j]),edges:g.edges.map(([i,j])=>[l.get(i),r.get(j)]),forced:g.forced.map(([i,j])=>[l.get(i),r.get(j)]),M:g.L.length+g.R.length,outside:0};
 });
}

function convolve(p,localSolver,maxStates=250000){
 if(!Number.isSafeInteger(maxStates)||maxStates<1)throw Error("state limit");
 const groups=components(p);let states=new Map([["0,0,0,0",[0,0,0,0]]]),peak=1;
 for(const g of groups){
  if(g.left.length>16||g.right.length>16)throw Error("component exceeds exact solver limit");
  const t=localSolver(g),next=new Map();
  for(const a of states.values())for(const b of t){
   const c=a.map((x,i)=>x+b[i]);
   if(c.reduce((x,y)=>x+y,0)>p.M)continue;
   next.set(c.join(","),c);
   if(next.size>maxStates)throw Error("exact convolution state limit exceeded");
  }
  states=next;peak=Math.max(peak,states.size);
 }
 return {tuples:[...states.values()].sort((a,b)=>a.join(",").localeCompare(b.join(","))),components:groups.length,peak};
}

function componentAudit(localSolver){
 const edges=Array.from({length:9},(_,i)=>[Math.floor(i/3),i%3]);
 const patterns=[["R","A","N"],["U","R","A"],["N","U","N"],["R","R","R"]];
 let contexts=0,checks=0,splitContexts=0,peak=0;
 for(let mask=0;mask<512;mask++)for(const left of patterns)for(const right of patterns){
  const E=edges.filter((_,i)=>mask&(1<<i));
  for(const M of [3,5,6]){
   const p={left,right,edges:E,forced:E.length&&mask%3===0?[E[0]]:[],M,outside:0},a=convolve(p,localSolver),b=localSolver(p);
   if(JSON.stringify(a.tuples)!==JSON.stringify(b))throw Error("component mismatch");
   contexts++;checks++;if(a.components>1)splitContexts++;peak=Math.max(peak,a.peak);
  }
 }
 const large={left:Array(64).fill("R"),right:Array(64).fill("R"),edges:Array.from({length:64},(_,i)=>[i,i]),forced:[],M:128,outside:0},z=convolve(large,localSolver);
 if(z.components!==64||z.tuples.length!==65||z.tuples.some(t=>t[2]<64||t[2]>128))throw Error("large independent pairs");
 checks++;
 const capped=convolve({...large,M:90},localSolver);
 if(capped.tuples.length!==27||capped.tuples.some(t=>t[2]>90))throw Error("global cap");checks++;
 let failed=false;try{convolve(large,localSolver,4);}catch(e){failed=String(e).includes("state limit");}if(!failed)throw Error("explicit limit");checks++;
 return {contexts,checks,splitContexts,peak,large:{records:128,components:z.components,tuples:z.tuples.length,peak:z.peak,cappedTuples:capped.tuples.length}};
}

export {components,convolve};
export const solveComponents=(p,maxStates)=>{const x=convolve(p,feasibleTuples,maxStates);return {...x,bounds:summarize(p,x.tuples)};};
export const verifyComponents=()=>componentAudit(feasibleTuples);
