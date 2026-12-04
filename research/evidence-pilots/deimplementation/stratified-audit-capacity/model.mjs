// Research-only finite population audit. All inputs are synthetic.
import {writeFileSync} from "node:fs";
function choose(n,k){
 if(k<0||k>n)return 0n;
 k=Math.min(k,n-k);let r=1n;
 for(let i=1;i<=k;i++)r=r*BigInt(n-k+i)/BigInt(i);
 return r;
}

function tail(N,K,n,x){
 let sum=0n;
 for(let j=Math.max(0,n-(N-K));j<=Math.min(x,n,K);j++)sum+=choose(K,j)*choose(N-K,n-j);
 return sum;
}

function upper(N,n,x,a,b,error=0,unresolved=0){
 if(![N,n,x,a,b,error,unresolved].every(Number.isSafeInteger)||N<0||n<0||n>N||x<0||error<0||unresolved<0||x+unresolved>n||a<=0||b<=a)throw Error("invalid audit input");
 const y=Math.min(n,x+error+unresolved);
 const den=choose(N,n);
 let lo=y,hi=N;
 while(lo<hi){
  const mid=Math.ceil((lo+hi)/2);
  if(tail(N,mid,n,y)*BigInt(b)>den*BigInt(a))lo=mid;
  else hi=mid-1;
 }
 return lo;
}

function plan(N1,N2,budget,a,b,e1,e2,c1,c2){
 const rows=[];
 for(let n1=0;n1<=N1;n1++)for(let n2=0;n2<=N2;n2++){
  const cost=c1*n1+c2*n2;
  if(cost>budget)continue;
  const u1=upper(N1,n1,0,a,b,e1),u2=upper(N2,n2,0,a,b,e2);
  rows.push({n1,n2,cost,u1,u2,total:u1+u2,worst:Math.max(u1/N1,u2/N2)});
 }
 return rows.sort((a,b)=>a.worst-b.worst||a.total-b.total||a.cost-b.cost||a.n1-b.n1||a.n2-b.n2);
}

function verify(){
 let distributions=0,coverage=0,oracle=0;
 for(let N=0;N<=12;N++)for(let K=0;K<=N;K++)for(let n=0;n<=N;n++){
  let sum=0n;const den=choose(N,n);
  const counts=Array(n+1).fill(0n);
  for(let m=0;m<2**N;m++){
   let size=0,x=0;
   for(let j=0;j<N;j++)if(m&(1<<j)){size++;if(j<K)x++;}
   if(size===n)counts[x]++;
  }
  for(let x=0;x<=n;x++){
   const p=choose(K,x)*choose(N-K,n-x);
   if(p!==counts[x])throw Error("oracle mismatch");
   sum+=p;oracle++;
  }
  if(sum!==den)throw Error("normalization");
  distributions++;
  for(const [a,b] of [[1,10],[1,20],[1,40],[1,100]])for(const e of [0,1,2]){
   let fail=0n;
   for(let x=0;x<=n;x++){
    const p=counts[x];if(p===0n)continue;
    const observed=Math.max(0,x-e);
    if(upper(N,n,observed,a,b,e)<K)fail+=p;
   }
   if(fail*BigInt(b)>den*BigInt(a))throw Error("coverage violation");
   coverage++;
  }
 }
 return {distributions,coverage,oracle};
}

function grid(){
 const rows=["N_small,N_large,budget,small_cost,large_cost,small_error_cap,large_error_cap,per_stratum_alpha_num,per_stratum_alpha_den,small_n,large_n,cost,small_upper,large_upper,total_upper,worst_rate,aggregate_opt_small_n,aggregate_opt_large_n,aggregate_opt_total,aggregate_opt_worst_rate"];
 let distinct=0,tradeoffs=0;
 for(const N1 of [8,12,16,20])for(const N2 of [24,36,48,60])for(const budget of [4,8,12,16,20,24,28,32,36,40,44,48])for(const [c1,c2] of [[1,1],[2,1],[1,2]])for(const [e1,e2] of [[0,0],[1,0],[0,1],[1,1]])for(const [a,b] of [[1,40],[1,100]]){
  const rows1=plan(N1,N2,budget,a,b,e1,e2,c1,c2);
  const fair=rows1[0];
  const agg=rows1.reduce((p,q)=>q.total<p.total||(q.total===p.total&&q.worst<p.worst)?q:p);
  if(fair.n1!==agg.n1||fair.n2!==agg.n2)distinct++;
  if(fair.total>agg.total&&fair.worst<agg.worst)tradeoffs++;
  rows.push([N1,N2,budget,c1,c2,e1,e2,a,b,fair.n1,fair.n2,fair.cost,fair.u1,fair.u2,fair.total,fair.worst.toFixed(8),agg.n1,agg.n2,agg.total,agg.worst.toFixed(8)].join(","));
 }
 return {csv:rows.join("\n")+"\n",scenarios:rows.length-1,distinct,tradeoffs};
}
const v=verify();
const g=grid();
writeFileSync(new URL("./scenarios.csv",import.meta.url),g.csv);
console.log(JSON.stringify({verification:v,scenarios:g.scenarios,distinct:g.distinct,tradeoffs:g.tradeoffs},null,2));
