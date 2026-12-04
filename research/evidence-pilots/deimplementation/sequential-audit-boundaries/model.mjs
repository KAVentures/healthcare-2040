// Synthetic research-only model: exact binary-sequence path counts.
import {mkdirSync,writeFileSync} from "node:fs";
function table(N){
 const c=Array.from({length:N+1},()=>[]);
 for(let n=0;n<=N;n++)for(let k=0;k<=n;k++)c[n][k]=(k===0||k===n)?1n:c[n-1][k-1]+c[n-1][k];
 return c;
}
const C=table(60);
function comb(n,k){return k<0||k>n?0n:C[n][k];}

function advance(p,N,K,n){
 const q=Array(K+1).fill(0n);
 for(let x=Math.max(0,n-(N-K));x<=Math.min(n,K);x++){
  if(x<=n-1)q[x]+=p[x]||0n;
  if(x>0)q[x]+=p[x-1]||0n;
 }
 return q;
}

function looks(H,s){
 if(s==="each")return Array.from({length:H},(_,i)=>i+1);
 if(s==="four")return [...Array.from({length:Math.floor((H-1)/4)},(_,i)=>(i+1)*4),H];
 return [...new Set([Math.ceil(H/3),Math.ceil(2*H/3),H])];
}

function boundaries(N,K0,L,a,b,method){
 const den=comb(N,K0),out=Array(N+1).fill(-1);
 let p=Array(K0+1).fill(0n);p[0]=1n;let used=0n,i=0;
 for(let n=1;n<=L[L.length-1];n++){
  p=advance(p,N,K0,n);
  if(n!==L[i])continue;
  const max=Math.min(n,K0-1);let sum=0n,cut=-1;
  for(let x=0;x<=max;x++){
   const m=method==="exact"?p[x]*comb(N-n,K0-x):comb(n,x)*comb(N-n,K0-x);
   sum+=m;
   const ok=method==="exact"?(used+sum)*BigInt(b*L.length)<=den*BigInt(a*(i+1)):
    sum*BigInt(b*(method==="bonferroni"?L.length:1))<=den*BigInt(a);
   if(ok)cut=x;else break;
  }
  out[n]=cut;
  if(method==="exact"){
   for(let x=0;x<=cut;x++){used+=p[x]*comb(N-n,K0-x);p[x]=0n;}
  }
  i++;
 }
 return out;
}

function evaluate(N,K,H,B,d){
 const den=comb(N,K);let p=Array(K+1).fill(0n);p[0]=1n;let pass=0n,work=0n;
 for(let n=1;n<=H;n++){
  p=advance(p,N,K,n);
  if(B[n]<0)continue;
  for(let x=Math.max(0,n-(N-K));x<=Math.min(n,K);x++){
   if(Math.min(n,x+d)>B[n])continue;
   const w=p[x]*comb(N-n,K-x);
   pass+=w;work+=BigInt(n)*w;p[x]=0n;
  }
 }
 work+=BigInt(H)*(den-pass);
 if(pass<0n||pass>den||work>BigInt(H)*den)throw Error("path count invalid");
 return {pass,work,den};
}

function verify(){
 let count=0,monotone=0,risk=0;
 for(let N=2;N<=10;N++)for(let K0=1;K0<=N;K0++)for(const s of ["each","four","three"])for(const m of ["exact","bonferroni","naive"]){
  const H=N,L=looks(H,s),B=boundaries(N,K0,L,1,20,m);
  let prev=null;
  for(let K=0;K<=N;K++){
   let prevD=null;
   for(const d of [0,1,2]){
    const q=evaluate(N,K,H,B,d);
    let pass=0n,work=0n,total=0n;
    for(let mask=0;mask<2**N;mask++){
     let k=0;for(let i=0;i<N;i++)if(mask&(1<<i))k++;
     if(k!==K)continue;
     total++;let x=0,stop=H,yes=false;
     for(let i=0;i<H;i++){
      if(mask&(1<<i))x++;
      if(Math.min(i+1,x+d)<=B[i+1]){stop=i+1;yes=true;break;}
     }
     if(yes)pass++;work+=BigInt(stop);
    }
    if(pass!==q.pass||work!==q.work||total!==q.den)throw Error("oracle mismatch");
    count++;
    if(prevD!==null){if(q.pass>prevD)throw Error("inflation monotonicity");monotone++;}
    prevD=q.pass;
    if(d===0){
     if(prev&&q.pass*prev.den>prev.pass*q.den)throw Error("K monotonicity");
     if(prev)monotone++;
     prev=q;
    }
    if(m!=="naive"&&K>=K0){
     if(q.pass*20n>q.den)throw Error("risk bound violated");
     risk++;
    }
   }
  }
 }
 return {oracleComparisons:count,monotonicityChecks:monotone,riskChecks:risk};
}

function grid(N){
 const header="N,null_min,review_horizon,look_schedule,alpha_den,method,true_adverse,inflation,certified_paths,total_paths,total_review_steps,certification_probability,mean_review_steps";
 const rows=[header];let riskChecks=0,naiveViolations=0,exactMorePower=0,exactLessPower=0,exactLessWork=0,exactMoreWork=0;
 const boundaryRows=[];
 for(const K0 of [Math.ceil(N*.1),Math.ceil(N*.25),Math.ceil(N*.4)])for(const H of [Math.ceil(N/2),N])for(const s of ["each","four","three"])for(const b of [20,100]){
  const L=looks(H,s);
  const methods=["exact","bonferroni","naive"];
  const Bs=methods.map(m=>boundaries(N,K0,L,1,b,m));
  for(let i=0;i<methods.length;i++)boundaryRows.push([N,K0,H,s,b,methods[i],L.join(";"),L.map(n=>Bs[i][n]).join(";")].join(","));
  for(let K=0;K<=N;K++)for(const d of [0,1,2]){
   const vals=Bs.map(B=>evaluate(N,K,H,B,d));
   for(let i=0;i<methods.length;i++){
    const q=vals[i],m=methods[i];
    if(K>=K0){
     if(m==="naive"){if(q.pass*BigInt(b)>q.den)naiveViolations++;}
     else {if(q.pass*BigInt(b)>q.den)throw Error("grid null risk");riskChecks++;}
    }
    rows.push([N,K0,H,s,b,m,K,d,q.pass,q.den,q.work,(Number(q.pass)/Number(q.den)).toFixed(9),(Number(q.work)/Number(q.den)).toFixed(6)].join(","));
   }
   if(K<K0){
    if(vals[0].pass>vals[1].pass)exactMorePower++;
    if(vals[0].pass<vals[1].pass)exactLessPower++;
    if(vals[0].work<vals[1].work)exactLessWork++;
    if(vals[0].work>vals[1].work)exactMoreWork++;
   }
  }
 }
 return {csv:rows.join("\n")+"\n",rows:rows.length-1,boundaryRows,riskChecks,naiveViolations,exactMorePower,exactLessPower,exactLessWork,exactMoreWork};
}
const v=verify();
const sizes=[12,16,20,24,32,40,48,60],results=sizes.map(grid);
const totals={};for(const key of ["rows","riskChecks","naiveViolations","exactMorePower","exactLessPower","exactLessWork","exactMoreWork"])totals[key]=results.reduce((a,r)=>a+r[key],0);
mkdirSync(new URL("./data/",import.meta.url),{recursive:true});
for(let i=0;i<sizes.length;i++)writeFileSync(new URL("./data/N"+sizes[i]+".csv",import.meta.url),results[i].csv);
writeFileSync(new URL("./data/boundaries.csv",import.meta.url),"N,null_min,review_horizon,look_schedule,alpha_den,method,look_prefixes,thresholds\n"+results.flatMap(r=>r.boundaryRows).join("\n")+"\n");
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify({verification:v,totals,shards:results.map((r,i)=>({N:sizes[i],rows:r.rows}))},null,2)+"\n");
console.log(JSON.stringify({verification:v,totals},null,2));
