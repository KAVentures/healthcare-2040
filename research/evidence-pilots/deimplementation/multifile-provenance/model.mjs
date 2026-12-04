const LABELS=["N","A","R","U"];

function pop(x){let n=0;while(x){x&=x-1;n++;}return n;}

function validate(p,b){
 if(!p||!Array.isArray(p.records)||p.records.length>10||!Array.isArray(p.edges)||!Array.isArray(p.confirmed)||typeof p.unique!=="boolean")throw Error("graph");
 const families=new Map();
 for(const x of p.records){
  if(!x||!Number.isInteger(x.file)||x.file<0||x.file>9||!Number.isInteger(x.origin)||x.origin<0||x.origin>9||!LABELS.includes(x.label))throw Error("record");
  if(families.has(x.file)&&families.get(x.file)!==x.origin)throw Error("one declared origin per file");
  families.set(x.file,x.origin);
 }
 const n=p.records.length,read=es=>{
  const s=new Set();for(const e of es){if(!Array.isArray(e)||e.length!==2||!e.every(Number.isInteger)||e[0]<0||e[0]>=e[1]||e[1]>=n||s.has(e.join(":")))throw Error("edge");s.add(e.join(":"));}return s;
 };
 const allowed=read(p.edges),confirmed=read(p.confirmed);
 for(const e of confirmed)if(!allowed.has(e))throw Error("confirmed outside graph");
 if(!Array.isArray(b)||b.length!==5||b.some(x=>!Number.isSafeInteger(x)||x<0))throw Error("budget");
 return {allowed,confirmed};
}

function costFits(t,b){return t[6]<=b[0]&&t[7]<=b[1]&&t[8]<=b[2]&&t[9]<=b[3]&&pop(t[10])<=b[4];}

function combine(a,b){return a.map((v,i)=>i===10?v|b[i]:v+b[i]);}

function blockOptions(p,mask,rest,allowed,confirmed){
 const ids=p.records.map((_,i)=>i).filter(i=>mask&(1<<i)),records=ids.map(i=>p.records[i]);
 if(p.unique&&new Set(records.map(x=>x.file)).size!==records.length)return [];
 let missing=0,broken=0;
 for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++)if(!allowed.has(ids[a]+":"+ids[b]))missing++;
 // Count broken confirmed edges exactly once when one endpoint is removed
 // and the other is still unprocessed.
 for(const key of confirmed){
  const [i,j]=key.split(":").map(Number);
  if(((mask&(1<<i))&&(rest&(1<<j)))||((mask&(1<<j))&&(rest&(1<<i))))broken++;
 }
 const positives=records.filter(x=>x.label==="R");
 const files=new Set(positives.map(x=>x.file)).size,origins=new Set(positives.map(x=>x.origin)).size;
 const out=[];
 for(const state of [0,1,2]){
  let a=0,r=0,errors=0;
  for(const x of records){
   const ae=x.label==="N"&&state!==0||["A","R"].includes(x.label)&&state===0,re=x.label==="R"&&state!==2;
   if(ae)a++;if(re)r++;if(ae||re)errors|=1<<x.origin;
  }
  out.push([1,Number(state!==0),Number(state===2),Number(state===2&&positives.length>0),Number(state===2&&files>=2),Number(state===2&&origins>=2),missing,broken,a,r,errors]);
 }
 return out;
}

function solve(p,b,limit=250000){
 const {allowed,confirmed}=validate(p,b);
 if(!Number.isSafeInteger(limit)||limit<1)throw Error("limit");
 const memo=new Map([[0,[[0,0,0,0,0,0,0,0,0,0,0]]]]);
 function rec(mask){
  if(memo.has(mask))return memo.get(mask);
  const first=mask&-mask,others=mask^first,out=new Map();
  for(let subset=others;;subset=(subset-1)&others){
   const block=subset|first,rest=mask^block;
   const opts=blockOptions(p,block,rest,allowed,confirmed).filter(t=>costFits(t,b));
   if(opts.length)for(const a of opts)for(const t of rec(rest)){
    const z=combine(a,t);
    if(!costFits(z,b))continue;
    out.set(z.join(","),z);if(out.size>limit)throw Error("state limit");
   }
   if(!subset)break;
  }
  const v=[...out.values()];memo.set(mask,v);return v;
 }
 const tuples=rec((1<<p.records.length)-1).slice().sort((a,b)=>a.join(",").localeCompare(b.join(",")));
 // Retain the explored budget as part of the output contract.
 return {budget:b.slice(),tuples};
}

function oracle(p,b){
 validate(p,b);
 const n=p.records.length,out=new Map(),assign=Array(n).fill(0);
 function visit(k,groups){
  if(k<n){
   for(let j=0;j<=groups;j++){assign[k]=j;visit(k+1,Math.max(groups,j+1));}
   return;
  }
  if(p.unique)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(assign[i]===assign[j]&&p.records[i].file===p.records[j].file)return;
  let missing=0,broken=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(assign[i]===assign[j]&&!p.edges.some(e=>e[0]===i&&e[1]===j))missing++;
  for(const [i,j] of p.confirmed)if(assign[i]!==assign[j])broken++;
  if(missing>b[0]||broken>b[1])return;
  for(let s=0;s<3**groups;s++){
   const states=Array.from({length:groups},(_,i)=>Math.floor(s/3**i)%3);
   let affected=0,recovered=0,any=0,twoFiles=0,twoOrigins=0,ae=0,re=0,bad=0;
   for(let g=0;g<groups;g++){
    const x=states[g],rs=p.records.filter((_,i)=>assign[i]===g),pos=rs.filter(q=>q.label==="R");
    affected+=Number(x>0);recovered+=Number(x===2);
    if(x===2){any+=Number(pos.length>0);twoFiles+=Number(new Set(pos.map(q=>q.file)).size>=2);twoOrigins+=Number(new Set(pos.map(q=>q.origin)).size>=2);}
    for(const q of rs){
     let a=false,z=false;
     if(q.label==="N"&&x>0||q.label==="A"&&x===0||q.label==="R"&&x===0){ae++;a=true;}
     if(q.label==="R"&&x!==2){re++;z=true;}
     if(a||z)bad|=1<<q.origin;
    }
   }
   if(ae>b[2]||re>b[3]||pop(bad)>b[4])continue;
   const t=[groups,affected,recovered,any,twoFiles,twoOrigins,missing,broken,ae,re,bad];
   out.set(t.join(","),t);
  }
 }
 if(n===0)visit(0,0);else{assign[0]=0;visit(1,1);}
 return [...out.values()].sort((a,b)=>a.join(",").localeCompare(b.join(",")));
}

function bounds(sol,M,outside,b=sol.budget){
 if(!Number.isSafeInteger(M)||M<0||!(outside===null||Number.isSafeInteger(outside)&&outside>=0)||!Array.isArray(b)||b.length!==5||b.some((x,i)=>!Number.isSafeInteger(x)||x<0||x>sol.budget[i]))throw Error("scope or unsearched budget");
 const names=["affected","actualRecovered","supported","twoFiles","twoOrigins","actualOutstanding","withoutOriginCorroboration","actualFraction","supportedFraction","fileFraction","originFraction"];
 const z=Object.fromEntries(names.map(k=>[k,[Infinity,-Infinity]]));let tuples=0,zeroPossible=false,overstatementPossible=false,overstatementCertain=true,gapMax=0;
 const set=(k,l,h)=>{z[k][0]=Math.min(z[k][0],l);z[k][1]=Math.max(z[k][1],h);};
 for(const t of sol.tuples){
  if(t[0]>M||!costFits(t,b))continue;
  const [E,A,R,S,F,O]=t,Q=outside===null?Infinity:M-E+outside,hi=A+Q;tuples++;
  if(!A)zeroPossible=true;
  if(F>O)overstatementPossible=true;else overstatementCertain=false;
  gapMax=Math.max(gapMax,F-O);
  set("affected",A,hi);set("actualRecovered",R,R+Q);set("supported",S,S);set("twoFiles",F,F);set("twoOrigins",O,O);
  set("actualOutstanding",A-R,A-R+Q);set("withoutOriginCorroboration",A-O,A-O+Q);
  if(hi>0){
   const low=x=>Number.isFinite(hi)?x/hi:0;
   set("actualFraction",low(R),Number.isFinite(hi)?(R+Q)/hi:1);
   for(const [k,v] of [["supportedFraction",S],["fileFraction",F],["originFraction",O]])set(k,low(v),A?v/A:0);
  }
 }
 if(!tuples)return {status:"incompatible",tuples:0};
 for(const k of names)z[k]=z[k].map(x=>Number.isFinite(x)?x:null);
 return {status:"bounded",tuples,zeroPossible,overstatementPossible,overstatementCertain,gapMax,ranges:z};
}

function bruteBounds(sol,M,B,b){
 const rows=[];let tuples=0,overstatementPossible=false,overstatementCertain=true,gapMax=0;
 for(const t of sol.tuples){
  if(t[0]>M||!costFits(t,b))continue;
  const [E,A,R,S,F,O]=t;tuples++;
  if(F>O)overstatementPossible=true;else overstatementCertain=false;gapMax=Math.max(gapMax,F-O);
  for(let x=0;x<=M-E+B;x++)for(let y=0;y<=x;y++)rows.push([A+x,R+y,S,F,O,A+x-R-y,A+x-O]);
 }
 if(!rows.length)return {status:"incompatible",tuples:0};
 const names=["affected","actualRecovered","supported","twoFiles","twoOrigins","actualOutstanding","withoutOriginCorroboration"],z={};
 for(let i=0;i<names.length;i++){const a=rows.map(t=>t[i]);z[names[i]]=[Math.min(...a),Math.max(...a)];}
 const pos=rows.filter(t=>t[0]>0);
 for(const [k,i] of [["actualFraction",1],["supportedFraction",2],["fileFraction",3],["originFraction",4]]){
  const a=pos.map(t=>t[i]/t[0]);z[k]=a.length?[Math.min(...a),Math.max(...a)]:[null,null];
 }
 return {status:"bounded",tuples,zeroPossible:rows.some(t=>t[0]===0),overstatementPossible,overstatementCertain,gapMax,ranges:z};
}

function edges(n,kind){
 const e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(kind===0||kind===1&&j===i+1||kind===2&&(i+j)%2===0||kind===3&&i===0||kind===4&&(i*7+j*3)%5<2||kind===5&&Math.abs(i-j)<=2)e.push([i,j]);return e;
}

function audit(){
 let tupleChecks=0,rangeChecks=0,extra=0;const patterns=[["R","R","R","R"],["N","A","R","U"],["A","R","N","A"],["U","R","R","N"],["N","N","U","U"],["R","A","R","A"],["U","U","U","U"],["R","N","R","N"]];
 const all=edges(4,0),b=[2,2,2,2,2];
 for(const labels of patterns)for(const layout of [[0,1,2,3],[0,0,1,2]])for(const map of [[0,1,2,3],[0,0,1,1],[0,0,0,0]])for(let mask=0;mask<64;mask++){
  const e=all.filter((_,i)=>mask&(1<<i)),confirmed=e.filter((_,i)=>i%3===0);
  for(const unique of [true,false]){
   const p={records:labels.map((label,i)=>({label,file:layout[i],origin:map[layout[i]]})),edges:e,confirmed,unique};
   const a=solve(p,b),o=oracle(p,b);
   if(JSON.stringify(a.tuples)!==JSON.stringify(o))throw Error("tuple mismatch");tupleChecks++;
   for(const M of [2,4,5])for(const B of [0,2])for(const budget of [[0,0,0,0,0],[1,1,1,1,1],b]){
    const x=bounds(a,M,B,budget),y=bruteBounds({budget:b,tuples:o},M,B,budget);
    if(JSON.stringify(x)!==JSON.stringify(y))throw Error("range mismatch");rangeChecks++;
   }
  }
 }
 // Chain of confirmed links A-B and B-C implies all three in one block
 // unless a confirmed edge is broken; missing A-C pair counts as an omission.
 const p={records:[0,1,2].map(file=>({file,origin:file,label:"R"})),edges:[[0,1],[1,2]],confirmed:[[0,1],[1,2]],unique:true};
 if(bounds(solve(p,[0,0,0,0,0]),3,0).status!=="incompatible")throw Error("transitivity");extra++;
 if(bounds(solve(p,[1,0,0,0,0]),3,0).ranges.affected[0]!==1)throw Error("missing closure");extra++;
 const shared={...p,edges:edges(3,0),confirmed:edges(3,0),records:p.records.map(x=>({...x,origin:0}))};
 const z=bounds(solve(shared,[0,0,0,0,0]),1,0);
 if(!z.overstatementCertain||z.ranges.twoFiles[0]!==1||z.ranges.twoOrigins[1]!==0)throw Error("copied origin");extra++;
 const u=bounds(solve(shared,[0,0,0,0,0]),1,null);
 if(u.ranges.affected[1]!==null||u.ranges.originFraction[0]!==0)throw Error("unbounded");extra++;
 let rejected=false;try{bounds(solve(shared,[0,0,0,0,0]),1,0,[1,0,0,0,0]);}catch(e){rejected=true;}if(!rejected)throw Error("unsearched budget");extra++;
 return {tupleChecks,rangeChecks,extra,checks:tupleChecks+rangeChecks+extra};
}

function stress(){
 const patterns=[["R","R","R","R","R","R"],["R","A","U","N","R","A"],["N","R","R","N","U","R"],["U","U","U","U","U","U"],["A","A","R","A","R","A"],["R","N","R","N","R","N"]];
 const layouts=[[0,0,1,1,2,2],[0,1,2,3,4,5],[0,0,0,1,2,3]];
 const maps=[[0,1,2,3,4,5],[0,0,1,1,2,2],[0,0,0,0,0,0]];
 const b=[2,2,2,2,2],budgets=[[0,0,0,0,0],[1,0,0,0,0],[0,1,0,0,0],[0,0,1,1,1],[1,1,1,1,1],[2,2,2,2,2],[2,2,2,2,1],[2,2,2,2,0]];
 const s={graphs:0,contexts:0,evaluations:0,incompatible:0,compatible:0,possibleOvercount:0,certainOvercount:0,unbounded:0,zeroPossible:0,maxGap:0,byOrigin:{}};
 for(const labels of patterns)for(const layout of layouts)for(let mi=0;mi<maps.length;mi++)for(let g=0;g<6;g++)for(const unique of [true,false]){
  const e=edges(6,g),confirmed=e.filter((_,i)=>i%5===0),p={records:labels.map((label,i)=>({label,file:layout[i],origin:maps[mi][layout[i]]})),edges:e,confirmed,unique};
  const sol=solve(p,b);s.graphs++;
  const q=s.byOrigin[mi]??(s.byOrigin[mi]={evaluations:0,compatible:0,possible:0,certain:0});
  for(const M of [3,4,6,8])for(const B of [0,2,null]){
   s.contexts++;
   for(const budget of budgets){
    const z=bounds(sol,M,B,budget);s.evaluations++;q.evaluations++;
    if(z.status==="incompatible"){s.incompatible++;continue;}
    s.compatible++;q.compatible++;
    if(z.overstatementPossible){s.possibleOvercount++;q.possible++;}
    if(z.overstatementCertain){s.certainOvercount++;q.certain++;}
    if(z.ranges.affected[1]===null)s.unbounded++;
    if(z.zeroPossible)s.zeroPossible++;
    s.maxGap=Math.max(s.maxGap,z.gapMax);
    if(z.ranges.twoOrigins[0]>z.ranges.twoFiles[0]||z.ranges.twoOrigins[1]>z.ranges.twoFiles[1])throw Error("origin count ordering");
   }
  }
 }
 return s;
}

export {solve,oracle,bounds,bruteBounds,edges,audit,stress};
