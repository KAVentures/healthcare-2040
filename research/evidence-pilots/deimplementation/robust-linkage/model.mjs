const STATES=["N","A","R"], LABELS=["N","A","R","U"];

function validate(p){
 if(!p||!Array.isArray(p.left)||!Array.isArray(p.right)||p.left.length>8||p.right.length>8||[...p.left,...p.right].some(x=>!LABELS.includes(x))||!Array.isArray(p.edges)||!Array.isArray(p.confirmed))throw Error("graph");
 const keys=new Set();
 for(const [i,j] of p.edges){if(!Number.isInteger(i)||!Number.isInteger(j)||i<0||j<0||i>=p.left.length||j>=p.right.length||keys.has(i+":"+j))throw Error("edge");keys.add(i+":"+j);}
 const l=new Set(),q=new Set();
 for(const [i,j] of p.confirmed){if(!keys.has(i+":"+j)||l.has(i)||q.has(j))throw Error("confirmed");l.add(i);q.add(j);}
 return keys;
}

function recordCost(label,state){
 return [Number(label==="N"&&state!=="N"||["A","R"].includes(label)&&state==="N"),Number(label==="R"&&state!=="R")];
}

function entity(label,state){
 const c=label.map(x=>recordCost(x,state));
 return [1,Number(state!=="N"),Number(state==="R"),Number(state==="R"&&label.includes("R")),0,0,c.reduce((a,x)=>a+x[0],0),c.reduce((a,x)=>a+x[1],0)];
}

function plus(a,b){return a.map((v,i)=>v+b[i]);}

function worlds(p,max=[1,1,1,1],limit=250000){
 const edges=validate(p);
 if(!Array.isArray(max)||max.length!==4||max.some(x=>!Number.isSafeInteger(x)||x<0)||!Number.isSafeInteger(limit)||limit<1)throw Error("budget");
 const confirmed=new Map(p.confirmed),rightConfirmed=new Map(p.confirmed.map(([i,j])=>[j,i]));
 const out=new Map();let states=new Map([["0|0,0,0,0,0,0,0,0",{mask:0,t:[0,0,0,0,0,0,0,0]}]]);
 function put(next,mask,t){
  if(t.slice(4).some((v,i)=>v>max[i]))return;
  next.set(mask+"|"+t.join(","),{mask,t});
  if(next.size>limit)throw Error("state limit");
 }
 for(let i=0;i<p.left.length;i++){
  const next=new Map();
  for(const {mask,t} of states.values()){
   for(let j=-1;j<p.right.length;j++){
    if(j>=0&&(mask&(1<<j)))continue;
    const miss=j>=0&&!edges.has(i+":"+j)?1:0,broken=confirmed.has(i)&&confirmed.get(i)!==j?1:0;
    const label=j<0?[p.left[i]]:[p.left[i],p.right[j]];
    for(const state of STATES){
     const x=entity(label,state);x[4]=miss;x[5]=broken;
     put(next,j<0?mask:mask|(1<<j),plus(t,x));
    }
   }
  }
  states=next;
 }
 for(let j=0;j<p.right.length;j++){
  const next=new Map();
  for(const {mask,t} of states.values()){
   if(mask&(1<<j))put(next,mask,t);
   else for(const s of STATES)put(next,mask,plus(t,entity([p.right[j]],s)));
  }
  states=next;
 }
 for(const {t} of states.values())out.set(t.join(","),t);
 return [...out.values()].sort((a,b)=>a.join(",").localeCompare(b.join(",")));
}

function brute(p,max){
 const allowed=validate(p),n=p.left.length,m=p.right.length,all=[];
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)all.push([i,j]);
 if(all.length>16)throw Error("brute edge limit");
 const out=new Map();
 for(let mask=0;mask<2**all.length;mask++){
  const L=new Set(),R=new Set(),chosen=new Set(),groups=[];let ok=true,miss=0;
  for(let k=0;k<all.length;k++)if(mask&(1<<k)){
   const [i,j]=all[k];if(L.has(i)||R.has(j)){ok=false;break;}
   L.add(i);R.add(j);const key=i+":"+j;chosen.add(key);if(!allowed.has(key))miss++;groups.push([p.left[i],p.right[j]]);
  }
  if(!ok||miss>max[0])continue;
  const broken=p.confirmed.filter(e=>!chosen.has(e.join(":"))).length;if(broken>max[1])continue;
  for(let i=0;i<n;i++)if(!L.has(i))groups.push([p.left[i]]);
  for(let j=0;j<m;j++)if(!R.has(j))groups.push([p.right[j]]);
  for(let z=0;z<3**groups.length;z++){
   let x=z,a=0,rec=0,sup=0,ea=0,er=0;
   for(const g of groups){
    const status=x%3;x=Math.floor(x/3);
    if(status!==0)a++;
    if(status===2){rec++;if(g.includes("R"))sup++;}
    for(const label of g){
     if(status===0&&(label==="A"||label==="R")||status!==0&&label==="N")ea++;
     if(label==="R"&&status!==2)er++;
    }
   }
   if(ea>max[2]||er>max[3])continue;
   const t=[groups.length,a,rec,sup,miss,broken,ea,er];out.set(t.join(","),t);
  }
 }
 return [...out.values()].sort((a,b)=>a.join(",").localeCompare(b.join(",")));
}

function summarize(tuples,M,outside,budget){
 if(!Number.isSafeInteger(M)||M<0||!(outside===null||Number.isSafeInteger(outside)&&outside>=0)||!Array.isArray(budget)||budget.length!==4||budget.some(x=>!Number.isSafeInteger(x)||x<0))throw Error("scope");
 const z={status:"bounded",tuples:0,affectedMin:Infinity,affectedMax:0,actualRecoveredMin:Infinity,actualRecoveredMax:0,supportedMin:Infinity,supportedMax:0,actualOutstandingMin:Infinity,actualOutstandingMax:0,unsupportedMin:Infinity,unsupportedMax:0,actualCoverageLower:Infinity,actualCoverageUpper:-Infinity,supportedCoverageLower:Infinity,supportedCoverageUpper:-Infinity,zeroPossible:false};
 for(const t of tuples){
  const [E,A,R,S,...cost]=t;if(E>M||cost.some((v,i)=>v>budget[i]))continue;
  const slots=outside===null?Infinity:M-E+outside,hi=A+slots;
  z.tuples++;z.affectedMin=Math.min(z.affectedMin,A);z.affectedMax=Math.max(z.affectedMax,hi);
  z.actualRecoveredMin=Math.min(z.actualRecoveredMin,R);z.actualRecoveredMax=Math.max(z.actualRecoveredMax,R+slots);
  z.supportedMin=Math.min(z.supportedMin,S);z.supportedMax=Math.max(z.supportedMax,S);
  z.actualOutstandingMin=Math.min(z.actualOutstandingMin,A-R);z.actualOutstandingMax=Math.max(z.actualOutstandingMax,A-R+slots);
  z.unsupportedMin=Math.min(z.unsupportedMin,A-S);z.unsupportedMax=Math.max(z.unsupportedMax,A-S+slots);
  if(A===0)z.zeroPossible=true;
  if(hi>0){
   z.actualCoverageLower=Math.min(z.actualCoverageLower,Number.isFinite(hi)?R/hi:0);
   z.actualCoverageUpper=Math.max(z.actualCoverageUpper,Number.isFinite(hi)?(R+slots)/hi:1);
   z.supportedCoverageLower=Math.min(z.supportedCoverageLower,Number.isFinite(hi)?S/hi:0);
   z.supportedCoverageUpper=Math.max(z.supportedCoverageUpper,A?S/A:0);
  }
 }
 if(!z.tuples)return {status:"incompatible",tuples:0};
 for(const k of Object.keys(z))if(typeof z[k]==="number"&&!Number.isFinite(z[k]))z[k]=null;
 return z;
}

function bruteBounds(ts,M,B,budget){
 const rows=[];let tuples=0;
 for(const [E,A,R,S,...c] of ts){
  if(E>M||c.some((v,i)=>v>budget[i]))continue;tuples++;
  for(let a=0;a<=M-E+B;a++)for(let rec=0;rec<=a;rec++)rows.push([A+a,R+rec,S,A+a-R-rec,A+a-S]);
 }
 if(!rows.length)return {status:"incompatible",tuples:0};
 const min=i=>Math.min(...rows.map(x=>x[i])),max=i=>Math.max(...rows.map(x=>x[i])),pos=rows.filter(x=>x[0]>0),ratio=(i,fn)=>pos.length?fn(...pos.map(x=>x[i]/x[0])):null;
 return {status:"bounded",tuples,affectedMin:min(0),affectedMax:max(0),actualRecoveredMin:min(1),actualRecoveredMax:max(1),supportedMin:min(2),supportedMax:max(2),actualOutstandingMin:min(3),actualOutstandingMax:max(3),unsupportedMin:min(4),unsupportedMax:max(4),actualCoverageLower:ratio(1,Math.min),actualCoverageUpper:ratio(1,Math.max),supportedCoverageLower:ratio(2,Math.min),supportedCoverageUpper:ratio(2,Math.max),zeroPossible:rows.some(x=>x[0]===0)};
}

function frontier(ts,M){
 const v=new Map();
 for(const t of ts)if(t[0]<=M){const c=t.slice(4);v.set(c.join(","),c);}
 const a=[...v.values()];return a.filter(c=>!a.some(d=>d.some((x,i)=>x<c[i])&&d.every((x,i)=>x<=c[i]))).sort((a,b)=>a.join(",").localeCompare(b.join(",")));
}

function labels(n){return Array.from({length:4**n},(_,i)=>Array.from({length:n},(_,j)=>LABELS[Math.floor(i/4**j)%4]));}

function allEdges(n,m){return Array.from({length:n*m},(_,k)=>[Math.floor(k/m),k%m]);}

function verify(){
 const vs=labels(2),ed=allEdges(2,2),budgets=[[0,0,0,0],[1,1,1,1],[0,1,1,0],[1,0,0,1]];
 let graphs=0,extrema=0,frontiers=0,checks=0;
 for(const left of vs)for(const right of vs)for(let mask=0;mask<16;mask++){
  const edges=ed.filter((_,k)=>mask&(1<<k)),confirmed=edges.length&&mask%2?[edges[0]]:[],p={left,right,edges,confirmed};
  const a=worlds(p),b=brute(p,[1,1,1,1]);
  if(JSON.stringify(a)!==JSON.stringify(b))throw Error("joint tuple disagreement");graphs++;checks++;
  for(const M of [2,4]){
   const f=frontier(a,M);
   for(const budget of budgets){
    const predicted=f.some(c=>c.every((x,i)=>x<=budget[i]));
    if(predicted!==(summarize(a,M,0,budget).status==="bounded"))throw Error("frontier mismatch");frontiers++;checks++;
    for(const B of [0,2]){
     const x=summarize(a,M,B,budget),y=bruteBounds(b,M,B,budget);
     if(JSON.stringify(x)!==JSON.stringify(y))throw Error("extrema disagreement");extrema++;checks++;
    }
   }
  }
 }
 return {graphs,extrema,frontiers,checks};
}

function grid(){
 const s={graphs:0,contexts:0,evaluations:0,incompatible:0,rescued:0,lowerWidened:0,upperWidened:0,supportBelowActualPossible:0,unbounded:0,byBudget:{}};
 const patterns=[["R","A","N"],["R","R","U"],["N","U","N"],["A","A","A"],["U","U","U"],["R","N","A"]];
 const budgets=[];
 for(let mask=0;mask<16;mask++)budgets.push(Array.from({length:4},(_,j)=>(mask>>j)&1));
 for(const b of budgets)s.byBudget[b.join("")]={runs:0,incompatible:0,rescued:0,lowerWidened:0,upperWidened:0};
 for(const n of [2,3])for(const m of [2,3])for(const a of patterns)for(const b of patterns)for(let g=0;g<6;g++){
  const left=a.slice(0,n),right=b.slice(0,m),edges=allEdges(n,m).filter(([i,j])=>g===0||g===1&&i===j||g===2&&(i+j)%2===0||g===3&&i===0||g===4&&Math.abs(i-j)<=1||g===5&&(i*7+j*3)%5<2);
  for(const confirmed of [[],edges.length?[edges[0]]:[]]){
   const p={left,right,edges,confirmed},t=worlds(p);s.graphs++;
   for(const M of [Math.max(n,m),n+m,n+m+2])for(const B of [0,2,null]){
    const strict=summarize(t,M,B,[0,0,0,0]);s.contexts++;
    for(const budget of budgets){
     const z=summarize(t,M,B,budget),q=s.byBudget[budget.join("")];q.runs++;s.evaluations++;
     if(z.status==="incompatible"){s.incompatible++;q.incompatible++;continue;}
     if(z.affectedMax===null)s.unbounded++;
     if(z.actualCoverageUpper!==null&&z.supportedCoverageLower!==null&&z.actualCoverageUpper>z.supportedCoverageLower)s.supportBelowActualPossible++;
     if(strict.status==="incompatible"){s.rescued++;q.rescued++;continue;}
     if(z.affectedMin>strict.affectedMin||z.supportedMax<strict.supportedMax||z.actualCoverageLower!==null&&strict.actualCoverageLower!==null&&z.actualCoverageLower>strict.actualCoverageLower+1e-12||z.actualCoverageUpper!==null&&strict.actualCoverageUpper!==null&&z.actualCoverageUpper<strict.actualCoverageUpper-1e-12)throw Error("budget nesting");
     if(z.supportedCoverageLower!==null&&strict.supportedCoverageLower!==null&&z.supportedCoverageLower<strict.supportedCoverageLower-1e-12){s.lowerWidened++;q.lowerWidened++;}
     if(z.unsupportedMax!==null&&strict.unsupportedMax!==null&&z.unsupportedMax>strict.unsupportedMax){s.upperWidened++;q.upperWidened++;}
    }
   }
  }
 }
 return s;
}

export {worlds,brute,summarize,bruteBounds,frontier,verify,grid};
