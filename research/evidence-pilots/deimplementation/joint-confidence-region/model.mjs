// Research-only synthetic joint confidence region; no patient data.
// Run node model.mjs [--csv].
import {mkdirSync,writeFileSync,openSync,writeSync,closeSync} from "node:fs";
function binomialTable(max) {
 const C=Array.from({length:max+1},()=>[]);
 for(let n=0;n<=max;n++)for(let k=0;k<=n;k++)C[n][k]=(k===0||k===n)?1n:C[n-1][k-1]+C[n-1][k];
 return C;
}
const C=binomialTable(40);
function choose(n,k){return k<0||k>n?0n:C[n][k];}

function upper(N,n,x,den){
 let u=x;
 for(let k=x;k<=N-n+x;k++){
  let t=0n;for(let j=Math.max(0,n-N+k);j<=Math.min(x,n,k);j++)t+=choose(k,j)*choose(N-k,n-j);
  if(t*BigInt(den)>choose(N,n))u=k;
 }
 return u;
}

function ratios(N,method){
 return Array.from({length:N+1},(_,n)=>Array.from({length:n+1},(_,x)=>{
  const z=BigInt(n+1)*choose(n,x);
  return Array.from({length:N+1},(_,k)=>{
   const p=choose(N-n,k-x)*z,q=choose(N,k);
   return method==="uniform"?[p,q]:[2n*p,q*(1n+(x===0?z:0n))];
  });
 }));
}

function id(N,M,n,x,m,y){return (((n*(N+1)+x)*(M+1)+m)*(M+1)+y);}

function regions(N,M,a,method){
 const out=new Map();let candidateChecks=0,nonrectangular=0;
 const r=method==="prefix"?null:ratios(N,method),s=method==="prefix"?null:ratios(M,method);
 const u=method==="prefix"?Array.from({length:N+1},(_,n)=>Array.from({length:n+1},(_,x)=>upper(N,n,x,a*(N+M)))):null;
 const v=method==="prefix"?Array.from({length:M+1},(_,m)=>Array.from({length:m+1},(_,y)=>upper(M,m,y,a*(N+M)))):null;
 for(let n=0;n<=N;n++)for(let x=0;x<=n;x++)for(let m=0;m<=M;m++)for(let y=0;y<=m;y++){
  let t=-1,h=-1,j=-1;
  if(method==="prefix"){h=u[n][x];j=v[m][y];t=h+j;}
  else{
   for(let k=x;k<=N-n+x;k++)for(let l=y;l<=M-m+y;l++){
    const [p,q]=r[n][x][k],[w,z]=s[m][y][l];
    candidateChecks++;
    if(BigInt(a)*p*w>q*z){t=Math.max(t,k+l);h=Math.max(h,k);j=Math.max(j,l);}
   }
  }
  if(t<0||h<0||j<0||t>h+j)throw Error("bad region");
  if(t<h+j)nonrectangular++;
  out.set(id(N,M,n,x,m,y),[t,h,j]);
 }
 return {out,candidateChecks,nonrectangular};
}

function robust(N,M,region,d1,d2){
 const out=new Map();
 for(let n=0;n<=N;n++)for(let x=0;x<=n;x++)for(let m=0;m<=M;m++)for(let y=0;y<=m;y++){
  const h=[-1,-1,-1];
  for(let i=Math.max(0,x-d1);i<=Math.min(n,x+d1);i++)for(let j=Math.max(0,y-d2);j<=Math.min(m,y+d2);j++){
   const q=region.get(id(N,M,n,i,m,j));
   for(let k=0;k<3;k++)h[k]=Math.max(h[k],q[k]);
  }
  out.set(id(N,M,n,x,m,y),h);
 }
 return out;
}

function bounds(D,n,x,m,y){return D.region.get(id(D.N,D.M,n,x,m,y));}

function gate(D,b){return b[0]<=D.G&&(D.mode==="total"||(b[1]<=D.g1&&b[2]<=D.g2));}

function action(D,n,x,m,y,policy){
 const b=bounds(D,n,x,m,y);
 if(gate(D,b))return -1;
 const {N,M,c1,c2,B}=D;
 const spent=n*c1+m*c2,one=n<N&&spent+c1<=B,two=m<M&&spent+c2<=B;
 if(!one&&!two)return -2;if(!one)return 1;if(!two)return 0;
 if(policy==="gain"){
  const u=bounds(D,n+1,x,m,y),v=bounds(D,n,x,m+1,y);
  const score=q=>D.mode==="total"?q[0]:Math.max(0,q[0]-D.G)+Math.max(0,q[1]-D.g1)+Math.max(0,q[2]-D.g2);
  const d1=(score(b)-score(u))*c2,d2=(score(b)-score(v))*c1;
  if(d1!==d2)return d1>d2?0:1;
 }
 return n*M<=m*N?0:1;
}

function solve(D,K,L,policy){
 const {N,M,c1,c2}=D,memo=new Map();
 function visit(n,x,m,y){
  const key=id(N,M,n,x,m,y);
  if(memo.has(key))return memo.get(key);
  const den=choose(N-n,K-x)*choose(M-m,L-y);
  if(den===0n)return [0n,0n,0n,0n];
  const a=action(D,n,x,m,y,policy);
  let r;
  if(a<0){
   const b=bounds(D,n,x,m,y);
   r=[a===-1?den:0n,BigInt(n*c1+m*c2)*den,a===-1&&(b[1]>D.g1||b[2]>D.g2)?den:0n,BigInt(n+m)*den];
  }else{
   const p=a===0?visit(n+1,x,m,y):visit(n,x,m+1,y);
   const q=a===0?visit(n+1,x+1,m,y):visit(n,x,m+1,y+1);
   r=p.map((v,i)=>v+q[i]);
  }
  memo.set(key,r);return r;
 }
 const den=choose(N,K)*choose(M,L);
 const [pass,cost,groupGap,reviews]=visit(0,0,0,0);
 if(pass>den||cost>BigInt(D.B)*den||groupGap>pass||reviews>BigInt(N+M)*den)throw Error("invalid path counts");
 return {pass,cost,groupGap,reviews,den};
}

function masks(n,k){
 const out=[];for(let m=0;m<2**n;m++){let c=0;for(let i=0;i<n;i++)if(m&(1<<i))c++;if(c===k)out.push(m);}return out;
}

function oracle(D,K,L,policy){
 let pass=0n,cost=0n,groupGap=0n,reviews=0n,den=0n;
 for(const p of masks(D.N,K))for(const q of masks(D.M,L)){
  let n=0,x=0,m=0,y=0;
  while(true){
   const a=action(D,n,x,m,y,policy);
   if(a<0){
    const b=bounds(D,n,x,m,y);if(a===-1){pass++;if(b[1]>D.g1||b[2]>D.g2)groupGap++;}
    cost+=BigInt(n*D.c1+m*D.c2);reviews+=BigInt(n+m);den++;break;
   }
   if(a===0){x+=(p>>n)&1;n++;}else{y+=(q>>m)&1;m++;}
  }
 }
 return {pass,cost,groupGap,reviews,den};
}
const methods=["prefix","uniform","low"],policies=["balance","gain"];
function verify(){
 let oracleChecks=0,nullChecks=0,likelihoodChecks=0,uncertaintyChecks=0;
 for(let N=1;N<=10;N++)for(let n=0;n<=N;n++)for(let x=0;x<=n;x++){
  let q=0n; // sum over all counts of prefix probability with common denominator N! represented by product of C(N,k).
  let den=1n;for(let k=0;k<=N;k++)den*=choose(N,k);
  for(let k=0;k<=N;k++)q+=choose(N-n,k-x)*(den/choose(N,k));
  if(q*BigInt(n+1)*choose(n,x)!==BigInt(N+1)*den)throw Error("mixture identity");
  likelihoodChecks++;
 }
 for(const [N,M] of [[2,3],[3,4],[4,5]])for(const method of methods){
  const R=regions(N,M,20,method).out;
  const R1=robust(N,M,R,1,1);
  for(const [key,b] of R)for(let k=0;k<3;k++){if(R1.get(key)[k]<b[k])throw Error("uncertainty shrank");uncertaintyChecks++;}
  for(const d of [0,1])for(const mode of ["total","joint"]){
   const D={N,M,c1:1,c2:2,B:N+2*M-1,G:Math.floor((N+M)/3),g1:Math.floor(N/3),g2:Math.floor(M/3),mode,region:d?R1:R};
   for(let K=0;K<=N;K++)for(let L=0;L<=M;L++)for(const p of policies){
    const r=solve(D,K,L,p),s=oracle(D,K,L,p);
    for(const k of Object.keys(r))if(r[k]!==s[k])throw Error("oracle mismatch "+k);oracleChecks++;
    if(K+L>D.G||(mode==="joint"&&(K>D.g1||L>D.g2))){if(r.pass*20n>r.den)throw Error("null risk");nullChecks++;}
   }
  }
 }
 return {oracleChecks,nullChecks,likelihoodChecks,uncertaintyChecks};
}

function grid(N,M,emit=()=>{}){
 let rows=0,riskChecks=0,candidateChecks=0,nonrectangular=0,alternativePairs=0,uniformHigher=0,uniformLower=0,lowHigher=0,lowLower=0,uniformCheaperEqual=0,lowCheaperEqual=0,uniformCostlierEqual=0,lowCostlierEqual=0,groupGap=0;
 for(const a of [20,100]){
  const R=methods.map(method=>regions(N,M,a,method));
  candidateChecks+=R.reduce((s,r)=>s+r.candidateChecks,0);nonrectangular+=R.reduce((s,r)=>s+r.nonrectangular,0);
  for(const [d1,d2] of [[0,0],[1,0],[0,1]]){
   const tables=R.map(r=>d1||d2?robust(N,M,r.out,d1,d2):r.out);
   for(const [c1,c2] of [[1,1],[2,1],[1,2]])for(const fraction of [.65,1])for(const level of [1,2])for(const mode of ["total","joint"]){
    const B=Math.floor((N*c1+M*c2)*fraction),g1=Math.floor(N*level/5),g2=Math.floor(M*level/5),G=Math.max(0,g1+g2-1);
    const Ds=tables.map(region=>({N,M,c1,c2,B,G,g1,g2,mode,region}));
    for(let K=0;K<=N;K++)for(let L=0;L<=M;L++)for(const policy of policies){
     const vals=Ds.map(D=>solve(D,K,L,policy)),isNull=K+L>G||(mode==="joint"&&(K>g1||L>g2));
     for(let i=0;i<methods.length;i++){
      const r=vals[i];
      if(isNull){if(r.pass*BigInt(a)>r.den)throw Error("grid null risk");riskChecks++;}
      if(r.groupGap>0n)groupGap++;
      rows++;emit([N,M,a,d1,d2,c1,c2,fraction,level,B,G,g1,g2,mode,K,L,policy,methods[i],r.pass,r.den,r.cost,r.groupGap,r.reviews].join(","));
     }
     if(!isNull){
      alternativePairs++;
      if(vals[1].pass>vals[0].pass)uniformHigher++;if(vals[1].pass<vals[0].pass)uniformLower++;
      if(vals[2].pass>vals[0].pass)lowHigher++;if(vals[2].pass<vals[0].pass)lowLower++;
      if(vals[1].pass===vals[0].pass){if(vals[1].cost<vals[0].cost)uniformCheaperEqual++;if(vals[1].cost>vals[0].cost)uniformCostlierEqual++;}
      if(vals[2].pass===vals[0].pass){if(vals[2].cost<vals[0].cost)lowCheaperEqual++;if(vals[2].cost>vals[0].cost)lowCostlierEqual++;}
     }
    }
   }
  }
 }
 return {rows,riskChecks,candidateChecks,nonrectangular,alternativePairs,uniformHigher,uniformLower,lowHigher,lowLower,uniformCheaperEqual,lowCheaperEqual,uniformCostlierEqual,lowCostlierEqual,groupGap};
}
const sizes=[[4,7],[6,9],[8,12],[10,14],[12,16],[14,20]],v=verify(),results=[];
for(const [N,M] of sizes){
 if(process.argv.includes("--csv")){
  mkdirSync(new URL("./generated/",import.meta.url),{recursive:true});
  const fd=openSync(new URL("./generated/N"+N+"-"+M+".csv",import.meta.url),"w");
  try{
   writeSync(fd,"N,M,alpha_den,inflation1,inflation2,cost1,cost2,budget_fraction,gate_level,budget,total_gate,group1_gate,group2_gate,mode,K,L,policy,method,certified_paths,total_paths,total_cost,certified_without_group_bound,total_reviews\n");
   let buf=[];
   const flush=()=>{if(buf.length){writeSync(fd,buf.join("\n")+"\n");buf=[];}};
   results.push(grid(N,M,row=>{buf.push(row);if(buf.length>=2000)flush();}));flush();
  }finally{closeSync(fd);}
 }else results.push(grid(N,M));
}
const keys=Object.keys(results[0]),totals=Object.fromEntries(keys.map(k=>[k,results.reduce((a,r)=>a+r[k],0)]));
const summary={verification:v,totals,bySize:results.map((r,i)=>({sizes:sizes[i],...r}))};
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify(summary,null,2)+"\n");
console.log(JSON.stringify(summary,null,2));
