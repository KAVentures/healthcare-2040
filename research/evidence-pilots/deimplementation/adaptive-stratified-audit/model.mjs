// Synthetic adaptive audit. Run node model.mjs [--csv].
// Optional generated CSV files are intentionally not committed.
import {mkdirSync,writeFileSync,openSync,writeSync,closeSync} from "node:fs";
function binomialTable(max){const C=Array.from({length:max+1},()=>[]);for(let n=0;n<=max;n++)for(let k=0;k<=n;k++)C[n][k]=(k===0||k===n)?1n:C[n-1][k-1]+C[n-1][k];return C;}
const C=binomialTable(40);
function choose(n,k){return k<0||k>n?0n:C[n][k]}

function tail(N,K,n,x){let t=0n;for(let j=Math.max(0,n-N+K);j<=Math.min(x,n,K);j++)t+=choose(K,j)*choose(N-K,n-j);return t;}

function makeBounds(N,den,d){const out=[];for(let n=0;n<=N;n++){const row=[];for(let x=0;x<=n;x++){const y=Math.min(n,x+d);let u=y;for(let K=y;K<=N;K++)if(tail(N,K,n,y)*BigInt(den)>choose(N,n))u=K;row.push(u);}out.push(row);}return out;}

function config(N,M,c1,c2,B,G,g1,g2,d1,d2,alpha,mode){const den=alpha*(N+M);return {N,M,c1,c2,B,G,g1,g2,d1,d2,alpha,mode,U:makeBounds(N,den,d1),V:makeBounds(M,den,d2)};}

function cert(D,n,x,m,y){const u=D.U[n][x],v=D.V[m][y];return u+v<=D.G&&(D.mode==="total"||(u<=D.g1&&v<=D.g2));}

function action(D,n,x,m,y,policy){
 if(cert(D,n,x,m,y))return -1;
 const {N,M,c1,c2,B,U,V,g1,g2}=D;
 const spent=n*c1+m*c2,a=n<N&&spent+c1<=B,b=m<M&&spent+c2<=B;
 if(!a&&!b)return -2;if(a&&!b)return 0;if(b&&!a)return 1;
 if(policy==="balance")return n*M<=m*N?0:1;
 if(policy==="cheap")return c1!==c2?(c1<c2?0:1):(n*M<=m*N?0:1);
 if(policy==="deficit"){
  const p=D.mode==="total"?U[n][x]:Math.max(0,U[n][x]-g1),q=D.mode==="total"?V[m][y]:Math.max(0,V[m][y]-g2);
  if(p*M!==q*N)return p*M>q*N?0:1;return n*M<=m*N?0:1;
 }
 const aGain=U[n][x]-U[n+1][x],bGain=V[m][y]-V[m+1][y];
 if(aGain*c2!==bGain*c1)return aGain*c2>bGain*c1?0:1;return n*M<=m*N?0:1;
}

function solve(D,K,L,policy){
 const {N,M,c1,c2}=D,memo=new Map();
 function rec(n,x,m,y){
  const key=(((n*(N+1)+x)*(M+1)+m)*(M+1)+y);
  if(memo.has(key))return memo.get(key);
  const den=choose(N-n,K-x)*choose(M-m,L-y);
  if(den===0n)return [0n,0n,0n,0n,0n];
  const a=action(D,n,x,m,y,policy);let r;
  if(a<0){
   const u=D.U[n][x],v=D.V[m][y];
   r=[a===-1?den:0n,BigInt(n*c1+m*c2)*den,BigInt(n)*den,BigInt(m)*den,a===-1&&(u>D.g1||v>D.g2)?den:0n];
  }else{
   const p=a===0?rec(n+1,x,m,y):rec(n,x,m+1,y),q=a===0?rec(n+1,x+1,m,y):rec(n,x,m+1,y+1);
   r=p.map((v,i)=>v+q[i]);
  }
  memo.set(key,r);return r;
 }
 const den=choose(N,K)*choose(M,L);
 const [pass,cost,first,second,groupUncert]=rec(0,0,0,0);
 if(pass>den||cost>BigInt(D.B)*den||groupUncert>pass)throw Error("bad count");
 return {pass,cost,first,second,groupUncert,den};
}

function masks(n,k){const out=[];for(let m=0;m<2**n;m++){let c=0;for(let i=0;i<n;i++)if(m&(1<<i))c++;if(c===k)out.push(m);}return out;}

function oracle(D,K,L,policy){
 let pass=0n,cost=0n,first=0n,second=0n,groupUncert=0n,den=0n;
 for(const p of masks(D.N,K))for(const q of masks(D.M,L)){
  let n=0,x=0,m=0,y=0;
  while(true){const a=action(D,n,x,m,y,policy);
   if(a<0){if(a===-1){pass++;if(D.U[n][x]>D.g1||D.V[m][y]>D.g2)groupUncert++;}cost+=BigInt(n*D.c1+m*D.c2);first+=BigInt(n);second+=BigInt(m);den++;break;}
   if(a===0){x+=(p>>n)&1;n++;}else{y+=(q>>m)&1;m++;}
  }
 }
 return {pass,cost,first,second,groupUncert,den};
}
const policies=["balance","cheap","deficit","gain"];
function verify(){
 let oracleChecks=0,riskChecks=0,boundChecks=0;
 for(let N=1;N<=9;N++)for(const d of [0,1,2]){
  const den=20*N,U=makeBounds(N,den,d);
  for(let K=0;K<=N;K++)for(let n=1;n<=N;n++){
   let bad=0n;for(let x=0;x<=n;x++)if(U[n][x]<K)bad+=choose(K,x)*choose(N-K,n-x);
   if(bad*BigInt(den)>choose(N,n))throw Error("bound failure");boundChecks++;
  }
 }
 for(const [N,M] of [[2,3],[3,4],[4,5]])for(const [c1,c2] of [[1,1],[2,1]])for(const mode of ["total","joint"])for(const d of [0,1]){
  const D=config(N,M,c1,c2,N*c1+M*c2-1,Math.floor((N+M)/3),Math.floor(N/3),Math.floor(M/3),d,0,20,mode);
  for(let K=0;K<=N;K++)for(let L=0;L<=M;L++)for(const policy of policies){
   const r=solve(D,K,L,policy),s=oracle(D,K,L,policy);
   for(const k of Object.keys(r))if(r[k]!==s[k])throw Error("enumeration mismatch "+k);
   oracleChecks++;
   if(K+L>D.G||(mode==="joint"&&(K>D.g1||L>D.g2))){if(r.pass*20n>r.den)throw Error("composite risk");riskChecks++;}
  }
 }
 return {oracleChecks,riskChecks,boundChecks};
}

function grid(N,M,emit=()=>{}){
 let rows=0,riskChecks=0,unsafeGroupTotal=0,groupBoundGap=0,positive=0,policyComparisons=0,gainBetter=0,gainWorse=0,gainCheaperEqual=0,gainCostlierEqual=0;
 for(const [c1,c2] of [[1,1],[2,1],[1,2]])for(const frac of [.6,.85,1])for(const gate of [1,2])for(const [d1,d2] of [[0,0],[1,0],[0,1]])for(const alpha of [20,100]){
  const B=Math.floor((N*c1+M*c2)*frac),g1=Math.floor(N*gate/5),g2=Math.floor(M*gate/5),G=Math.max(0,g1+g2-1);
  const ds=["total","joint"].map(mode=>config(N,M,c1,c2,B,G,g1,g2,d1,d2,alpha,mode));
  for(let K=0;K<=N;K++)for(let L=0;L<=M;L++)for(const D of ds){
   const vals=policies.map(p=>solve(D,K,L,p));
   for(let i=0;i<policies.length;i++){
    const r=vals[i],p=policies[i];
    if(K+L>G||(D.mode==="joint"&&(K>g1||L>g2))){if(r.pass*BigInt(alpha)>r.den)throw Error("grid risk");riskChecks++;}
    if(r.pass>0n)positive++;
    if(D.mode==="total"&&(K>g1||L>g2)&&K+L<=G&&r.pass>0n)unsafeGroupTotal++;
    if(r.groupUncert>0n)groupBoundGap++;
    rows++;emit([N,M,c1,c2,frac,gate,B,G,g1,g2,d1,d2,alpha,D.mode,K,L,p,r.pass,r.den,r.cost,r.first,r.second,r.groupUncert].join(","));
   }
   if(K+L<=G&&(D.mode==="total"||(K<=g1&&L<=g2))){
    policyComparisons++;
    if(vals[3].pass>vals[0].pass)gainBetter++;
    if(vals[3].pass<vals[0].pass)gainWorse++;
    if(vals[3].pass===vals[0].pass){
     if(vals[3].cost<vals[0].cost)gainCheaperEqual++;
     if(vals[3].cost>vals[0].cost)gainCostlierEqual++;
    }
   }
  }
 }
 return {rows,riskChecks,unsafeGroupTotal,groupBoundGap,positive,policyComparisons,gainBetter,gainWorse,gainCheaperEqual,gainCostlierEqual};
}
const sizes=[[4,7],[5,8],[6,9],[7,10],[8,12],[10,14],[12,16],[14,20]],keys=["rows","riskChecks","unsafeGroupTotal","groupBoundGap","positive","policyComparisons","gainBetter","gainWorse","gainCheaperEqual","gainCostlierEqual"];
const v=verify(),results=[];
for(const [N,M] of sizes){
 if(process.argv.includes("--csv")){
  mkdirSync(new URL("./generated/",import.meta.url),{recursive:true});
  const fd=openSync(new URL("./generated/N"+N+"-"+M+".csv",import.meta.url),"w");
  try{writeSync(fd,"N,M,cost1,cost2,budget_fraction,gate_level,budget,total_gate,group1_gate,group2_gate,inflation1,inflation2,alpha_den,mode,K,L,policy,certified_paths,total_paths,total_cost,group1_reviews,group2_reviews,certified_without_group_bound\\n".replace(/\\n/g,"\n"));let buf=[];
  const flush=()=>{if(buf.length){writeSync(fd,buf.join("\n")+"\n");buf=[];}};
  results.push(grid(N,M,row=>{buf.push(row);if(buf.length>=2000)flush();}));flush();
  }finally{closeSync(fd);}
 }else results.push(grid(N,M));
}
const totals=Object.fromEntries(keys.map(k=>[k,results.reduce((a,r)=>a+r[k],0)]));
const summary={verification:v,totals,bySize:results.map((r,i)=>({sizes:sizes[i],...r}))};
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify(summary,null,2)+"\n");
console.log(JSON.stringify(summary,null,2));
