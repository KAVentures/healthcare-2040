// Synthetic experiment only. Run node model.mjs > reproduced.json.
function experiment(){
const assert=(x,m)=>{if(!x)throw Error(m)};
const N=4,L=3,S=6,modules=[0,1,3,6],setup=[2,2,3],ids=(m,n)=>Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i));
const charge=m=>{let u=0,v=0;for(const a of ids(m,N)){u|=modules[a];v+=Number(a!==0)}return v+ids(u,3).reduce((s,j)=>s+setup[j],0)};
function fixture(seed,noise,pairs,budget,prep,cap){
const site=Array.from({length:2},(_,i)=>Array.from({length:S},(_,s)=>{
const y=(s+seed+i)%L, labels=[y];if(noise&&(s+seed+2*i)%3===0)labels.push((y+1)%L);
const loss=Array.from({length:N},(_,a)=>a===0?30:30-((s+seed+i)%3===a-1?12:((s*3+a*7+seed+2*i)%9)-2));
const eligible=Array.from({length:N},(_,a)=>a===0||(seed+3*s+5*a+i)%9>=2);
const load=Array.from({length:N},(_,a)=>a===0?[0,0]:[1+(a+s+i)%3,1+(2*a+s+seed)%3]);
const oracle=Math.min(...loss.filter((_,a)=>eligible[a]));
return {labels,loss,eligible,load,oracle};
}));
const events=[];
for(let s=0;s<S;s++)for(let t=0;t<S;t++){
if(pairs===0&&(s+t+seed)%3!==0)continue;
for(const y of site[0][s].labels)for(const z of site[1][t].labels)events.push({s,t,y,z});
}
return {seed,noise,pairs,budget,prep,cap,site,events};
}
const available=(p,mode)=>mode==="protected"?[p.budget-1,p.budget-1]:[p.budget,p.budget];
function pair(p,e,a,b,mode){
const x=p.site[0][e.s],y=p.site[1][e.t],lim=available(p,mode);
if(!x.eligible[a]||!y.eligible[b])return Infinity;
for(let k=0;k<2;k++){
const demand=mode==="isolated"?Math.max(x.load[a][k],y.load[b][k]):x.load[a][k]+y.load[b][k];
if(demand>lim[k])return Infinity;
}
return x.loss[a]-x.oracle+y.loss[b]-y.oracle;
}
function matrix(p,mode){
const h=Array.from({length:L},()=>Array.from({length:L},()=>Array.from({length:N},()=>Array(N).fill(0))));
const present=Array.from({length:L},()=>Array(L).fill(false));
for(const e of p.events){present[e.y][e.z]=true;for(let a=0;a<N;a++)for(let b=0;b<N;b++)h[e.y][e.z][a][b]=Math.max(h[e.y][e.z][a][b],pair(p,e,a,b,mode));}
return {h,present};
}
function solve(p,mode){
const {h,present}=matrix(p,mode);let value=Infinity,witness=null,nodes=0,pruned=0;const path=[];
function dfs(i,m,v){
nodes++;
if(i===2*L){if(v<value){value=v;witness=path.slice()}return}
for(let a=0;a<N;a++){
const next=m|(1<<a);
if(ids(next,N).length>p.cap||charge(next)>p.prep){pruned++;continue}
let w=v;
if(i>=L)for(let y=0;y<L;y++)if(present[y][i-L])w=Math.max(w,h[y][i-L][path[y]][a]);
if(!Number.isFinite(w)||w>=value){pruned++;continue}
path.push(a);dfs(i+1,next,w);path.pop();
}}
dfs(0,0,0);assert(witness!==null,"baseline");return {value,witness,nodes,pruned};
}
function check(p,mode,w){
let m=0;for(const a of w.witness)m|=1<<a;
assert(charge(m)<=p.prep&&ids(m,N).length<=p.cap,"preparation");
let v=0;for(const e of p.events)v=Math.max(v,pair(p,e,w.witness[e.y],w.witness[L+e.z],mode));
assert(v===w.value&&Number.isFinite(v),"replay");return p.events.length;
}
function brute(p,mode){
let best=Infinity,visits=0;
for(let code=0;code<N**(2*L);code++){
visits++;let n=code,arr=[];for(let i=0;i<2*L;i++){arr.push(n%N);n=Math.floor(n/N)}
const used=[...new Set(arr)];if(used.length>p.cap)continue;
const common=new Set();let cost=0;
for(const a of used){if(a)cost++;for(let j=0;j<setup.length;j++)if(modules[a]&(1<<j))common.add(j);}
for(const j of common)cost+=setup[j];if(cost>p.prep)continue;
let worst=0;
for(const e of p.events){
const a=arr[e.y],b=arr[L+e.z],x=p.site[0][e.s],y=p.site[1][e.t];
if(!x.eligible[a]||!y.eligible[b]){worst=Infinity;break}
let ok=true;
for(let k=0;k<2;k++){const l=p.budget-Number(mode==="protected");if(mode==="isolated"){if(x.load[a][k]>l||y.load[b][k]>l)ok=false;}else if(x.load[a][k]+y.load[b][k]>l)ok=false;}
if(!ok){worst=Infinity;break}
worst=Math.max(worst,x.loss[a]-Math.min(...x.loss.filter((_,j)=>x.eligible[j]))+y.loss[b]-Math.min(...y.loss.filter((_,j)=>y.eligible[j])));
}
best=Math.min(best,worst);
}
return {best,visits};
}
const tally={contexts:0,policies:0,nodes:0,pruned:0,replayEvents:0,oracleCases:0,oracleAssignments:0,nestedChecks:0,adjacentChecks:0,isolatedOptimistic:0,reservePenalty:0,maxConcurrentGap:0,maxReserveGap:0,frozenConcurrentFailures:0,frozenProtectedFailures:0};
const strata={},examples=[],cache=new Map();
for(let seed=0;seed<32;seed++)for(let noise=0;noise<2;noise++)for(let pairs=0;pairs<2;pairs++)for(const budget of [3,4,5,6])for(const prep of [3,6,9])for(const cap of [1,2,4]){
const p=fixture(seed,noise,pairs,budget,prep,cap);tally.contexts++;
const modes=["isolated","concurrent","protected"],ws=modes.map(m=>solve(p,m));tally.policies+=3;
for(let i=0;i<3;i++){const w=ws[i];tally.nodes+=w.nodes;tally.pruned+=w.pruned;tally.replayEvents+=check(p,modes[i],w);if(seed===0&&budget<=4){const b=brute(p,modes[i]);assert(b.best===w.value,"oracle");tally.oracleCases++;tally.oracleAssignments+=b.visits;}}
const [i,c,r]=ws.map(x=>x.value);assert(i<=c&&c<=r,"nested");tally.nestedChecks+=2;
tally.isolatedOptimistic+=Number(i<c);tally.reservePenalty+=Number(c<r);tally.maxConcurrentGap=Math.max(tally.maxConcurrentGap,c-i);tally.maxReserveGap=Math.max(tally.maxReserveGap,r-c);
const failed=(w,mode)=>p.events.some(e=>!Number.isFinite(pair(p,e,w.witness[e.y],w.witness[L+e.z],mode)));
tally.frozenConcurrentFailures+=Number(failed(ws[0],"concurrent"));tally.frozenProtectedFailures+=Number(failed(ws[1],"protected"));
const key=[noise,pairs,budget,prep,cap].join(":");const s=strata[key]??={contexts:0,isolatedOptimistic:0,reservePenalty:0,maxGap:0};s.contexts++;s.isolatedOptimistic+=Number(i<c);s.reservePenalty+=Number(c<r);s.maxGap=Math.max(s.maxGap,r-i);
if(i<c&&examples.length<8)examples.push({seed,noise,pairs,budget,prep,cap,values:[i,c,r],witnesses:ws.map(w=>w.witness)});
const k=(n,j,b,q,h)=>[seed,n,j,b,q,h].join(":");
cache.set(k(noise,pairs,budget,prep,cap),[i,c,r]);
for(const [n,j,b,q,h,sign] of [[noise-1,pairs,budget,prep,cap,1],[noise,pairs-1,budget,prep,cap,1],[noise,pairs,budget-1,prep,cap,-1],[noise,pairs,budget,prep-3,cap,-1],[noise,pairs,budget,prep,cap===4?2:cap===2?1:0,-1]]){
const prev=cache.get(k(n,j,b,q,h));if(prev)for(let a=0;a<3;a++){assert(sign*(ws[a].value-prev[a])>=0,"adjacent monotonicity");tally.adjacentChecks++;}
}
}
return {status:"fictional finite mechanism; runtime assertions executed",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
