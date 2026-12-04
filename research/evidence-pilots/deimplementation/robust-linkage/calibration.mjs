import {auditStratum} from '../joint-linkage/audit.mjs';
import {worlds,summarize} from './model.mjs';

function frameSizes(p){
 if(!p||!Array.isArray(p.left)||!Array.isArray(p.right)||p.left.length>8||p.right.length>8||[...p.left,...p.right].some(x=>!["N","A","R","U"].includes(x))||!Array.isArray(p.edges)||!Array.isArray(p.confirmed))throw Error("graph");
 const edgeKeys=new Set();
 for(const e of p.edges){if(!Array.isArray(e)||e.length!==2||!Number.isSafeInteger(e[0])||!Number.isSafeInteger(e[1])||e[0]<0||e[0]>=p.left.length||e[1]<0||e[1]>=p.right.length||edgeKeys.has(e.join(":")))throw Error("edge");edgeKeys.add(e.join(":"));}
 const l=new Set(),r=new Set();
 for(const e of p.confirmed){if(!Array.isArray(e)||e.length!==2||!edgeKeys.has(e.join(":"))||l.has(e[0])||r.has(e[1]))throw Error("confirmed");l.add(e[0]);r.add(e[1]);}
 const records=[...p.left,...p.right];
 return {missing:p.left.length*p.right.length-p.edges.length,confirmed:p.confirmed.length,affected:records.filter(x=>x!=="U").length,recovery:records.filter(x=>x==="R").length};
}

function calibration(p,audits,auditFn,cap={numerator:1,denominator:20}){
 const sizes=frameSizes(p),keys=["missing","confirmed","affected","recovery"];
 if(!audits||typeof audits!=="object"||Object.keys(audits).length!==4||!keys.every(k=>Object.hasOwn(audits,k)))throw Error("four audit frames required");
 if(!Number.isSafeInteger(cap.numerator)||!Number.isSafeInteger(cap.denominator)||cap.numerator<=0||cap.numerator>=cap.denominator)throw Error("alpha cap");
 let numerator=0n,denominator=1n;
 const details={},budget=[];
 for(const k of keys){
  const s=audits[k];
  if(s.M!==sizes[k])throw Error("frame size mismatch: "+k);
  const a=auditFn(s);
  numerator=numerator*BigInt(s.alphaDen)+BigInt(s.alphaNum)*denominator;denominator*=BigInt(s.alphaDen);
  const structural=k==="missing"?Math.min(p.left.length,p.right.length,sizes[k]):sizes[k];
  budget.push(Math.min(structural,a.upper));
  details[k]={frameSize:s.M,selected:s.n,observedErrors:s.y,unresolved:s.u,referenceFalsePositiveLimit:s.fp,referenceFalseNegativeLimit:s.fn,rawUpper:a.upper,structuralCap:structural,upper:Math.min(structural,a.upper),alpha:{numerator:s.alphaNum,denominator:s.alphaDen}};
 }
 if(numerator*BigInt(cap.denominator)>BigInt(cap.numerator)*denominator)throw Error("alpha cap exceeded");
 return {budget,details,alphaBudget:{numerator:numerator.toString(),denominator:denominator.toString()},coverageFloor:1-Number(numerator)/Number(denominator)};
}

function verification(auditFn){
 const p={left:["R","A","N"],right:["R","U"],edges:[[0,0],[1,1]],confirmed:[[0,0]]};
 const sizes=frameSizes(p);let checks=0,settings=0,zeroSample=0,census=0;
 const keys=["missing","confirmed","affected","recovery"];
 function record(M,n,y,u,fn){return {M,n,y,u,fp:0,fn,alphaNum:1,alphaDen:80};}
 for(const f of [0,.5,1])for(const risk of [0,.25,.5,1])for(const unresolved of [0,.5,1])for(const err of [0,.5,1]){
  const audits={},clean={};
  for(const k of keys){
   const M=sizes[k],n=Math.floor(M*f),y=Math.floor(n*risk),u=Math.floor((n-y)*unresolved),fn=Math.floor((n-y-u)*err);
   audits[k]=record(M,n,y,u,fn);clean[k]=record(M,n,y,0,0);
  }
  const a=calibration(p,audits,auditFn),b=calibration(p,clean,auditFn);settings++;
  if(a.budget.some((v,i)=>v<b.budget[i])||Math.abs(a.coverageFloor-.95)>1e-12)throw Error("monotonicity");checks+=2;
  for(let i=0;i<4;i++){const k=keys[i],d=a.details[k];if(a.budget[i]!==Math.min(d.structuralCap,d.rawUpper)||d.rawUpper>sizes[k])throw Error("cap");checks++;}
  if(f===0){if(a.budget.some((v,i)=>v!==Math.min(i===0?2:sizes[keys[i]],sizes[keys[i]])))throw Error("zero sample");zeroSample++;checks++;}
  if(f===1&&unresolved===0&&err===0){if(a.budget.some((v,i)=>v!==Math.min(i===0?2:sizes[keys[i]],audits[keys[i]].y)))throw Error("census");census++;checks++;}
 }
 const audits=Object.fromEntries(keys.map(k=>[k,record(sizes[k],0,0,0,0)]));
 for(const bad of [{...audits,missing:{...audits.missing,M:0}},{...audits,missing:{...audits.missing,alphaDen:20}},{missing:audits.missing}]){
  let rejected=false;try{calibration(p,bad,auditFn);}catch(e){rejected=true;}if(!rejected)throw Error("invalid accepted");checks++;
 }
 return {settings,checks,zeroSample,census};
}

export {frameSizes};
export const calibrate=(p,audits,cap)=>calibration(p,audits,auditStratum,cap);
export const solveCalibrated=(p,M,outside,audits,cap,limit)=>{const a=calibrate(p,audits,cap);return {...a,bounds:summarize(worlds(p,a.budget,limit),M,outside,a.budget)};};
export const verifyCalibration=()=>verification(auditStratum);
