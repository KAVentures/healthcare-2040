const LABELS=["N","A","R","U"];

function mergeLabel(a,b){
 if(a==="N"||b==="N")return (a==="A"||a==="R"||b==="A"||b==="R")?null:"N";
 if(a==="R"||b==="R")return "R";
 if(a==="A"||b==="A")return "A";
 return "U";
}

function validate(p){
 if(!Array.isArray(p.left)||!Array.isArray(p.right)||p.left.length>16||p.right.length>16||[...p.left,...p.right].some(x=>!LABELS.includes(x)))throw Error("labels");
 if(!Number.isSafeInteger(p.M)||p.M<0||!(p.outside===null||Number.isSafeInteger(p.outside)&&p.outside>=0)||!Array.isArray(p.edges)||!Array.isArray(p.forced))throw Error("frame");
 const seen=new Set();
 for(const e of p.edges){if(!Array.isArray(e)||e.length!==2||!Number.isInteger(e[0])||!Number.isInteger(e[1])||e[0]<0||e[0]>=p.left.length||e[1]<0||e[1]>=p.right.length||seen.has(e.join(":")))throw Error("edge");seen.add(e.join(":"));}
 const L=new Set(),R=new Set();
 for(const e of p.forced){if(!Array.isArray(e)||e.length!==2||!seen.has(e.join(":"))||L.has(e[0])||R.has(e[1]))throw Error("forced");L.add(e[0]);R.add(e[1]);}
}

function tally(labels){
 const x=[0,0,0,0];for(const k of labels)x[LABELS.indexOf(k)]++;return x;
}

function add(a,b){return a.map((v,i)=>v+b[i]);}

function feasibleTuples(p){
 validate(p);
 const mandatory=new Map(p.forced),reserved=new Set(p.forced.map(e=>e[1])),adj=p.left.map(()=>[]);
 for(const [i,j] of p.edges)if(mergeLabel(p.left[i],p.right[j])!==null)adj[i].push(j);
 // DP states are used-right mask plus joint counts, not independent marginal extrema.
 let states=new Map([["0|0,0,0,0",{mask:0,counts:[0,0,0,0]}]]);
 for(let i=0;i<p.left.length;i++){
  const next=new Map();
  for(const s of states.values()){
   const js=mandatory.has(i)?[mandatory.get(i)]:[-1,...adj[i].filter(j=>!reserved.has(j))];
   for(const j of js){
    if(j>=0&&((s.mask&(1<<j))||mergeLabel(p.left[i],p.right[j])===null))continue;
    const label=j<0?p.left[i]:mergeLabel(p.left[i],p.right[j]);
    const mask=j<0?s.mask:s.mask|(1<<j),counts=add(s.counts,tally([label]));
    next.set(mask+"|"+counts.join(","),{mask,counts});
   }
  }
  states=next;
 }
 const tuples=new Map();
 for(const s of states.values()){
  const counts=add(s.counts,tally(p.right.filter((_,j)=>!(s.mask&(1<<j)))));
  if(counts.reduce((a,b)=>a+b,0)<=p.M)tuples.set(counts.join(","),counts);
 }
 return [...tuples.values()].sort((a,b)=>a.join(",").localeCompare(b.join(",")));
}

function bruteTuples(p){
 validate(p);if(p.edges.length>20)throw Error("brute size");
 const out=new Map(),force=new Set(p.forced.map(e=>e.join(":")));
 for(let mask=0;mask<2**p.edges.length;mask++){
  const l=new Set(),r=new Set(),labels=[];let ok=true;
  for(let k=0;k<p.edges.length;k++){
   const [i,j]=p.edges[k],take=(mask&(1<<k))!==0;
   if(!take){if(force.has(i+":"+j)){ok=false;break;}continue;}
   const a=p.left[i],b=p.right[j];
   if(l.has(i)||r.has(j)||(a==="N"&&["A","R"].includes(b))||(b==="N"&&["A","R"].includes(a))){ok=false;break;}
   l.add(i);r.add(j);
   labels.push(a==="R"||b==="R"?"R":a==="A"||b==="A"?"A":a==="N"||b==="N"?"N":"U");
  }
  if(!ok)continue;
  for(let i=0;i<p.left.length;i++)if(!l.has(i))labels.push(p.left[i]);
  for(let j=0;j<p.right.length;j++)if(!r.has(j))labels.push(p.right[j]);
  if(labels.length<=p.M){const counts=tally(labels);out.set(counts.join(","),counts);}
 }
 return [...out.values()].sort((a,b)=>a.join(",").localeCompare(b.join(",")));
}

function summarize(p,tuples=feasibleTuples(p)){
 if(!tuples.length)return {status:"incompatible",tuples:0};
 let affectedMin=Infinity,affectedMax=0,recoveredMin=Infinity,recoveredMax=0,outstandingMin=Infinity,outstandingMax=0,coverageLower=Infinity,coverageUpper=-Infinity,zeroPossible=false,lowerAttained=false;
 for(const [n,a,r,u] of tuples){
  const entities=n+a+r+u,known=a+r,possible=known+u+p.M-entities+(p.outside??Infinity);
  affectedMin=Math.min(affectedMin,known);affectedMax=Math.max(affectedMax,possible);
  recoveredMin=Math.min(recoveredMin,r);recoveredMax=Math.max(recoveredMax,r);
  outstandingMin=Math.min(outstandingMin,a);outstandingMax=Math.max(outstandingMax,possible-r);
  if(known===0)zeroPossible=true;
  if(possible>0){
   const lower=Number.isFinite(possible)?r/possible:0,attained=Number.isFinite(possible)||r===0;
   if(lower<coverageLower){coverageLower=lower;lowerAttained=attained;}else if(lower===coverageLower&&attained)lowerAttained=true;
   coverageUpper=Math.max(coverageUpper,r===0?0:r/known);
  }
 }
 return {status:"bounded",tuples:tuples.length,affectedMin,affectedMax:Number.isFinite(affectedMax)?affectedMax:null,recoveredMin,recoveredMax,outstandingMin,outstandingMax:Number.isFinite(outstandingMax)?outstandingMax:null,coverageLower:Number.isFinite(coverageLower)?coverageLower:null,coverageUpper:Number.isFinite(coverageUpper)?coverageUpper:null,zeroPossible,lowerAttained:Number.isFinite(coverageLower)?lowerAttained:null};
}

function bruteWorlds(p,tuples){
 if(p.outside===null)throw Error("finite only");
 const worlds=[];
 for(const [n,a,r,u] of tuples){
  const slots=u+p.M-(n+a+r+u)+p.outside;
  for(let x=0;x<=slots;x++)worlds.push({affected:a+r+x,recovered:r,outstanding:a+x,coverage:a+r+x?r/(a+r+x):null});
 }
 if(!worlds.length)return {status:"incompatible",tuples:0};
 const min=k=>Math.min(...worlds.map(w=>w[k])),max=k=>Math.max(...worlds.map(w=>w[k]));
 const cov=worlds.filter(w=>w.coverage!==null);
 return {status:"bounded",tuples:tuples.length,affectedMin:min("affected"),affectedMax:max("affected"),recoveredMin:min("recovered"),recoveredMax:max("recovered"),outstandingMin:min("outstanding"),outstandingMax:max("outstanding"),coverageLower:cov.length?Math.min(...cov.map(w=>w.coverage)):null,coverageUpper:cov.length?Math.max(...cov.map(w=>w.coverage)):null,zeroPossible:worlds.some(w=>w.affected===0),lowerAttained:cov.length?true:null};
}

function vectors(n){
 const out=[];for(let i=0;i<4**n;i++){let x=i;const row=[];for(let j=0;j<n;j++){row.push(LABELS[x%4]);x=Math.floor(x/4);}out.push(row);}return out;
}

function graph(n,m,kind){
 const e=[];for(let i=0;i<n;i++)for(let j=0;j<m;j++)if(kind===0||kind===1&&i===j||kind===2&&(i+j)%2===0||kind===3&&i===0||kind===4&&Math.abs(i-j)<=1||kind===5&&(i*7+j*3)%5<2)e.push([i,j]);return e;
}

function linkageGrid(){
 const out={contexts:0,evaluations:0,incompatible:0,coverageAmbiguous:0,positiveDenominatorUncertain:0,unbounded:0,naiveRecoveredOutside:0,naiveCoverageOutside:0,forcedNarrower:0,byGraph:{}};
 const patterns=[["R","A","U","N"],["R","R","A","U"],["N","N","U","U"],["A","A","A","A"],["R","R","R","R"],["U","U","U","U"],["R","N","N","N"],["A","N","R","U"]];
 for(let g=0;g<6;g++)out.byGraph[g]={contexts:0,incompatible:0,ambiguous:0,unbounded:0};
 for(const n of [2,3,4,5])for(const m of [2,3,4,5])
 for(const left0 of patterns)for(const right0 of patterns)
 for(const shift of [0,1,2,3])
 for(let g=0;g<6;g++){
  const left=Array.from({length:n},(_,i)=>left0[i%4]),right=Array.from({length:m},(_,j)=>right0[(j+shift)%4]),edges=graph(n,m,g);
  const forced=edges.length?[edges[0]]:[];
  for(const M of [Math.max(n,m),n+m,n+m+4]){
   const p={left,right,edges,forced:[],M,outside:0},tuples=feasibleTuples(p);
   const ft=feasibleTuples({...p,forced});
   const base=summarize(p,tuples),fix=summarize({...p,forced},ft);
   out.contexts++;out.byGraph[g].contexts++;
   if(fix.status==="bounded"&&base.status==="bounded"&&(fix.affectedMin>base.affectedMin||fix.affectedMax<base.affectedMax||fix.outstandingMin>base.outstandingMin||fix.outstandingMax<base.outstandingMax))out.forcedNarrower++;
   for(const T of [tuples,ft])for(const outside of [0,3,null]){
    const z=summarize({...p,outside},T);out.evaluations++;
    if(z.status==="incompatible"){out.incompatible++;out.byGraph[g].incompatible++;continue;}
    if(z.coverageLower!==z.coverageUpper){out.coverageAmbiguous++;out.byGraph[g].ambiguous++;}
    if(z.zeroPossible)out.positiveDenominatorUncertain++;
    if(z.affectedMax===null){out.unbounded++;out.byGraph[g].unbounded++;}
    const naiveR=left.concat(right).filter(x=>x==="R").length,naiveA=left.concat(right).filter(x=>x==="R"||x==="A").length;
    if(naiveR<z.recoveredMin||naiveR>z.recoveredMax)out.naiveRecoveredOutside++;
    if(naiveA>0&&z.coverageLower!==null&&(naiveR/naiveA<z.coverageLower-1e-12||naiveR/naiveA>z.coverageUpper+1e-12))out.naiveCoverageOutside++;
   }
  }
 }
 return out;
}

function verifyLinkage(){
 let graphs=0,worlds=0,checks=0;
 const edges=graph(2,2,0),vs=vectors(2);
 for(const left of vs)for(const right of vs)for(let mask=0;mask<16;mask++){
  const E=edges.filter((_,i)=>mask&(1<<i));
  for(const forced of [[],...E.map(e=>[e])])for(const M of [2,3,4]){
   const p={left,right,edges:E,forced,M,outside:0};
   const a=feasibleTuples(p),b=bruteTuples(p);
   if(JSON.stringify(a)!==JSON.stringify(b))throw Error("tuple mismatch");graphs++;checks++;
   for(const outside of [0,2]){
    const q={...p,outside},x=summarize(q,a),y=bruteWorlds(q,b);
    if(JSON.stringify(x)!==JSON.stringify(y))throw Error("world mismatch");worlds++;checks++;
   }
  }
 }
 return {graphs,worlds,checks};
}

export {mergeLabel,feasibleTuples,bruteTuples,summarize,bruteWorlds,graph,linkageGrid,verifyLinkage};
