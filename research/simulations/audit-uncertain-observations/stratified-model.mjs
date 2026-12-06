// Aggregate fictional stratified audit; no individual data.
function experiment(){
const check=(v,m)=>{if(!v)throw Error(m)};
const choose=(n,k)=>{if(k<0||k>n)return 0n;k=Math.min(k,n-k);let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-k+i)/BigInt(i);return z;};
const cache=new Map();
function intervals(N,n,tail){
 const key=[N,n,tail].join(":");if(cache.has(key))return cache.get(key);
 const den=choose(N,n),a=Array.from({length:n+1},()=>[N+1,-1]);
 for(let K=0;K<=N;K++){
  let lower=0n,upper=den;
  for(let k=0;k<=n;k++){const w=choose(K,k)*choose(N-K,n-k);lower+=w;if(w&&lower*BigInt(tail)>den&&upper*BigInt(tail)>den){a[k][0]=Math.min(a[k][0],K);a[k][1]=Math.max(a[k][1],K);}upper-=w;}
  check(lower===den,"mass");
 }
 check(a.every(([l,h])=>l<=h),"empty confidence hull");cache.set(key,a);return a;
}
function options(s,H){
 const {N,y,f,u}=s,n=y+f+u;
 if(![N,y,f,u].every(Number.isSafeInteger)||N<1||N>1000||Math.min(y,f,u)<0||n>N)throw Error("invalid stratum");
 return intervals(N,n,40*H).map(([lo,hi],k)=>({k,cost:Math.max(0,y-k,k-y-u),lo,hi}));
}
function bound(strata,E){
 if(!strata.length||strata.length>8||!Number.isSafeInteger(E)||E<0||E>1000)throw Error("invalid scope");
 let d=new Map([[0,{lower:0,upper:0,lowPath:[],highPath:[]}]]);
 for(const s of strata){
  const next=new Map();
  for(const [spent,v] of d)for(const o of options(s,strata.length)){
   const t=spent+o.cost;if(t>E)continue;const l=v.lower+o.lo,h=v.upper+o.hi;
   let z=next.get(t);if(!z){z={lower:Infinity,upper:-Infinity};next.set(t,z);}
   if(l<z.lower){z.lower=l;z.lowPath=[...v.lowPath,{k:o.k,K:o.lo,cost:o.cost}];}
   if(h>z.upper){z.upper=h;z.highPath=[...v.highPath,{k:o.k,K:o.hi,cost:o.cost}];}
  }
  d=next;
 }
 let lo=Infinity,hi=-Infinity,lowPath,highPath;
 for(const z of d.values()){if(z.lower<lo){lo=z.lower;lowPath=z.lowPath;}if(z.upper>hi){hi=z.upper;highPath=z.highPath;}}
 check(Number.isFinite(lo),"empty allocation");
 return {lower:lo,upper:hi,lowPath,highPath};
}
function reference(strata,E){
 let lower=Infinity,upper=-Infinity,visits=0;
 function rec(i,spent,l,h){
  if(i===strata.length){visits++;lower=Math.min(lower,l);upper=Math.max(upper,h);return;}
  const s=strata[i],n=s.y+s.f+s.u,a=intervals(s.N,n,40*strata.length);
  for(let k=0;k<=n;k++){
   let c=Infinity;
   // Directly enumerate missing positives rather than use distance formula.
   for(let p=0;p<=s.u;p++){const trueRecorded=k-p;if(trueRecorded<0||trueRecorded>s.y+s.f)continue;c=Math.min(c,Math.abs(trueRecorded-s.y));}
   if(spent+c<=E)rec(i+1,spent+c,l+a[k][0],h+a[k][1]);
  }
 }
 rec(0,0,0,0);return {lower,upper,visits};
}
function obs(N){const out=[];for(let y=0;y<=N;y++)for(let f=0;f<=N-y;f++)for(let u=0;u<=N-y-f;u++)out.push({N,y,f,u});return out;}
const tally={tables:0,capChecks:0,referenceVisits:0,endpointWitnessChecks:0,monotonicityChecks:0,separateCapContainsChecks:0,sharedCapTightens:0,censusChecks:0};
function verify(s,E,b){
 for(const [side,path] of [["lower",b.lowPath],["upper",b.highPath]]){
  check(path.reduce((a,x)=>a+x.cost,0)<=E,"cap");
  check(path.reduce((a,x)=>a+x.K,0)===b[side],"sum");
  for(let i=0;i<s.length;i++){const o=options(s[i],s.length)[path[i].k];check(o.cost===path[i].cost&&path[i].K===o[side==="lower"?"lo":"hi"],"witness");}
  tally.endpointWitnessChecks++;
 }
}
const sets=[...obs(3).flatMap(a=>obs(4).map(b=>[a,b])),...obs(2).flatMap(a=>obs(2).flatMap(b=>obs(2).map(c=>[a,b,c])))];
for(const s of sets){
 tally.tables++;let prev=null;
 for(let E=0;E<=2;E++){
  const b=bound(s,E),r=reference(s,E);tally.capChecks++;tally.referenceVisits+=r.visits;check(b.lower===r.lower&&b.upper===r.upper,"reference");
  verify(s,E,b);
  if(prev){check(b.lower<=prev.lower&&b.upper>=prev.upper,"nesting");tally.monotonicityChecks++;}prev=b;
  const sep=s.map(x=>options(x,s.length).filter(o=>o.cost<=E)),lo=sep.reduce((a,v)=>a+Math.min(...v.map(o=>o.lo)),0),hi=sep.reduce((a,v)=>a+Math.max(...v.map(o=>o.hi)),0);
  check(lo<=b.lower&&hi>=b.upper,"separate cap");tally.separateCapContainsChecks++;
  if(lo<b.lower||hi>b.upper)tally.sharedCapTightens++;
  if(s.every(x=>x.y+x.f+x.u===x.N)){
   const y=s.reduce((a,x)=>a+x.y,0),u=s.reduce((a,x)=>a+x.u,0),f=s.reduce((a,x)=>a+x.f,0);
   check(b.lower===Math.max(0,y-E)&&b.upper===y+u+Math.min(f,E),"census formula");tally.censusChecks++;
  }
 }
}
const worked=[{strata:[{N:100,y:12,f:6,u:2},{N:60,y:4,f:6,u:2}],E:2},{strata:[{N:100,y:12,f:6,u:2},{N:60,y:4,f:6,u:2}],E:0},{strata:[{N:100,y:12,f:6,u:2},{N:60,y:0,f:0,u:0}],E:2}].map(s=>{const b=bound(s.strata,s.E),opts=s.strata.map(x=>options(x,s.strata.length).filter(o=>o.cost<=s.E));return {...s,shared:b,separate:[opts.reduce((a,v)=>a+Math.min(...v.map(o=>o.lo)),0),opts.reduce((a,v)=>a+Math.max(...v.map(o=>o.hi)),0)]};});
return {status:"synthetic fixed-size stratified random audit, simultaneous tail inversion, shared deterministic recorded-error cap",tally,worked};
}
console.log(JSON.stringify(experiment(),null,2));
