// Synthetic experiment; run node model.mjs [output-directory].
import {writeFileSync,mkdirSync} from "node:fs";
import {join} from "node:path";
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)};
const A=3,I=3,Y=2,S=4,modules=[0,1,3],prices=[2,3],modes=["pairwise","network","protected","balanced"];
const policies=Array.from({length:A**(I*Y)},(_,n)=>{const a=[];for(let i=0;i<I*Y;i++){a.push(n%A);n=Math.floor(n/A)}const used=[...new Set(a)],union=used.reduce((m,x)=>m|modules[x],0),prep=used.filter(x=>x>0).length+prices.reduce((s,v,j)=>s+((union>>j)&1)*v,0);return {a,prep,count:used.length}});
function build(seed,noise,support){
const sites=Array.from({length:I},(_,i)=>Array.from({length:S},(_,s)=>{
const y=(s+seed+i)%Y,labels=noise&&(s+seed+2*i)%3===0?[y,1-y]:[y];
const loss=[18+(seed+i+s)%4,0,0],eligible=[true,true,true],d=[[0,0]];
for(let a=1;a<A;a++){loss[a]=loss[0]-((s+seed+i)%2===a-1?9+(seed+i)%4:(s*5+a*3+seed+i)%7-1);eligible[a]=(seed+2*s+3*a+i)%11>=2;d.push([1+(a+s+i)%3,1+(2*a+s+seed+i)%3]);}
const o=Math.min(...loss.filter((_,a)=>eligible[a]));return {labels,loss,eligible,d,o};
}));
const events=[];
for(let s=0;s<S;s++)for(let t=0;t<S;t++)for(let u=0;u<S;u++){
if(support===0&&(s+t+u+seed)%3!==0)continue;
for(const y of sites[0][s].labels)for(const z of sites[1][t].labels)for(const w of sites[2][u].labels)events.push({states:[s,t,u],labels:[y,z,w]});
}
return {sites,events};
}
const keys=(y,a)=>y[0]+2*y[1]+4*y[2]+8*(a[0]+3*a[1]+9*a[2]);
function cellBank(p){
const cells=Array.from({length:216},()=>({seen:false,ok:true,regret:0,individual:0,pair:[0,0],full:[0,0]}));
for(const e of p.events)for(let a=0;a<A;a++)for(let b=0;b<A;b++)for(let c=0;c<A;c++){
const acts=[a,b,c],v=cells[keys(e.labels,acts)];v.seen=true;
const rows=e.states.map((s,i)=>p.sites[i][s]);
if(rows.some((r,i)=>!r.eligible[acts[i]])){v.ok=false;continue}
const rs=rows.map((r,i)=>r.loss[acts[i]]-r.o);check(rs.every(x=>x>=0),"nonnegative regret");
v.regret=Math.max(v.regret,rs.reduce((x,y)=>x+y,0));v.individual=Math.max(v.individual,...rs);
for(let k=0;k<2;k++){const ds=rows.map((r,i)=>r.d[acts[i]][k]);const sum=ds.reduce((x,y)=>x+y,0);v.full[k]=Math.max(v.full[k],sum);v.pair[k]=Math.max(v.pair[k],sum-Math.min(...ds));}
}
return cells;
}
function compress(p,cells){
const out=[];
for(const q of policies){let ok=true,regret=0,individual=0,pair=[0,0],full=[0,0];
for(let y=0;y<8;y++){const labels=[y&1,(y>>1)&1,(y>>2)&1],acts=labels.map((l,i)=>q.a[2*i+l]);const v=cells[keys(labels,acts)];if(!v.seen)continue;if(!v.ok){ok=false;break}
regret=Math.max(regret,v.regret);individual=Math.max(individual,v.individual);
for(let k=0;k<2;k++){pair[k]=Math.max(pair[k],v.pair[k]);full[k]=Math.max(full[k],v.full[k]);}
}
if(ok)out.push({...q,regret,individual,pair,full});
}return out;
}
function fits(q,cap,prep,menu,reserve,mode){
if(q.prep>prep||q.count>menu)return false;
const limit=cap-(mode==="protected"||mode==="balanced"?reserve:0);
return (mode==="pairwise"?q.pair:q.full).every(x=>x<=limit);
}
function choose(bank,cap,prep,menu,reserve,mode){
let best=null;
for(const q of bank){if(!fits(q,cap,prep,menu,reserve,mode))continue;
if(best===null||(mode==="balanced"?(q.individual<best.individual||(q.individual===best.individual&&q.regret<best.regret)):q.regret<best.regret))best=q;
}check(best!==null,"baseline");return best;
}
function raw(p,q,cap,prep,menu,reserve,mode){
const set=new Set(q.a),shared=new Set();let cost=0;
for(const a of set){if(a)cost++;for(let j=0;j<prices.length;j++)if(modules[a]&(1<<j))shared.add(j);}
for(const j of shared)cost+=prices[j];
if(cost>prep||set.size>menu)return null;
const lim=cap-(mode==="balanced"||mode==="protected"?reserve:0);let r=0,ind=0;
for(const e of p.events){let sum=0;const loads=[];
for(let i=0;i<I;i++){const a=q.a[2*i+e.labels[i]],s=p.sites[i][e.states[i]];if(!s.eligible[a])return null;let oracle=Infinity;for(let j=0;j<A;j++)if(s.eligible[j])oracle=Math.min(oracle,s.loss[j]);const rr=s.loss[a]-oracle;sum+=rr;ind=Math.max(ind,rr);loads.push(s.d[a]);}
for(let k=0;k<2;k++){if(mode==="pairwise"){for(let i=0;i<I;i++)for(let j=i+1;j<I;j++)if(loads[i][k]+loads[j][k]>lim)return null;}else if(loads[0][k]+loads[1][k]+loads[2][k]>lim)return null;}
r=Math.max(r,sum);
}return {regret:r,individual:ind};
}
function brute(p,cap,prep,menu,reserve,mode){
let best=null;
for(let n=0;n<729;n++){let code=n,a=[];for(let j=0;j<6;j++){a.push(code%3);code=Math.floor(code/3)}const v=raw(p,{a},cap,prep,menu,reserve,mode);if(!v)continue;
if(!best||(mode==="balanced"?(v.individual<best.individual||(v.individual===best.individual&&v.regret<best.regret)):v.regret<best.regret))best=v;
}
return best;
}
const tally={fixtures:0,contexts:0,policyProfiles:0,optimizations:0,witnessReplays:0,witnessEvents:0,oracleCases:0,oracleAssignments:0,inequalities:0,pairwiseOptimistic:0,pairwiseTransferFails:0,protectedPenalty:0,networkTransferFails:0,balancedImprovesIndividual:0,balancedCostsTotal:0,maxPairwiseGap:0,maxReserveGap:0,maxIndividualGain:0,adjacentChecks:0};
const csvs=Array.from({length:4},()=>["seed,noise,support,capacity,preparation,menu,reserve,pairwise_regret,network_regret,protected_regret,balanced_regret,protected_individual,balanced_individual,pairwise_transfer_failure,network_transfer_failure"]);
const examples=[],strata={},cache=new Map();
for(let seed=0;seed<32;seed++)for(let noise=0;noise<2;noise++)for(let support=0;support<2;support++){
const p=build(seed,noise,support),bank=compress(p,cellBank(p));tally.fixtures++;tally.policyProfiles+=bank.length;
for(const cap of [3,4,5,6])for(const prep of [3,6,9])for(const menu of [1,2,3])for(const reserve of [0,1]){
tally.contexts++;
const qs=modes.map(mode=>choose(bank,cap,prep,menu,reserve,mode));tally.optimizations+=4;
for(let k=0;k<4;k++){const v=raw(p,qs[k],cap,prep,menu,reserve,modes[k]);check(v&&v.regret===qs[k].regret&&v.individual===qs[k].individual,"raw witness");tally.witnessReplays++;tally.witnessEvents+=p.events.length;
if(seed===0&&cap===4&&prep===6){const b=brute(p,cap,prep,menu,reserve,modes[k]);check(b&&b.regret===v.regret&&(k!==3||b.individual===v.individual),"oracle mismatch");tally.oracleCases++;tally.oracleAssignments+=729;}}
const [a,b,c,d]=qs;
check(a.regret<=b.regret&&b.regret<=c.regret&&c.regret<=d.regret&&d.individual<=c.individual,"nested and balanced");tally.inequalities+=4;
const f1=!raw(p,a,cap,prep,menu,reserve,"network"),f2=!raw(p,b,cap,prep,menu,reserve,"protected");
tally.pairwiseOptimistic+=Number(a.regret<b.regret);tally.pairwiseTransferFails+=Number(f1);tally.protectedPenalty+=Number(b.regret<c.regret);tally.networkTransferFails+=Number(f2);tally.balancedImprovesIndividual+=Number(d.individual<c.individual);tally.balancedCostsTotal+=Number(d.regret>c.regret);tally.maxPairwiseGap=Math.max(tally.maxPairwiseGap,b.regret-a.regret);tally.maxReserveGap=Math.max(tally.maxReserveGap,c.regret-b.regret);tally.maxIndividualGain=Math.max(tally.maxIndividualGain,c.individual-d.individual);
const key=[noise,support,cap,prep,menu,reserve].join(":");const s=strata[key]??={contexts:0,pairwiseGap:0,transferFailure:0,reserveGap:0,balancedGain:0};s.contexts++;s.pairwiseGap+=Number(a.regret<b.regret);s.transferFailure+=Number(f1);s.reserveGap+=Number(b.regret<c.regret);s.balancedGain+=Number(d.individual<c.individual);
if((a.regret<b.regret||d.individual<c.individual)&&examples.length<12)examples.push({seed,noise,support,cap,prep,menu,reserve,values:qs.map(q=>({regret:q.regret,individual:q.individual,actions:q.a,pair:q.pair,full:q.full}))});
csvs[Math.floor(seed/8)].push([seed,noise,support,cap,prep,menu,reserve,a.regret,b.regret,c.regret,d.regret,c.individual,d.individual,Number(f1),Number(f2)].join(","));
const k=(n,s,b,p,m,r)=>[seed,n,s,b,p,m,r].join(":");const vals=[a.regret,b.regret,c.regret,d.individual];cache.set(k(noise,support,cap,prep,menu,reserve),vals);
for(const [n,s,b,p,m,r,sign] of [[noise-1,support,cap,prep,menu,reserve,1],[noise,support-1,cap,prep,menu,reserve,1],[noise,support,cap-1,prep,menu,reserve,-1],[noise,support,cap,prep-3,menu,reserve,-1],[noise,support,cap,prep,menu-1,reserve,-1],[noise,support,cap,prep,menu,reserve-1,1]]){
const prev=cache.get(k(n,s,b,p,m,r));if(prev)for(let j=0;j<4;j++){check(sign*(vals[j]-prev[j])>=0,"monotonicity");tally.adjacentChecks++;}}
}}
return {summary:{status:"fictional finite mechanism; runtime assertions executed",tally,strata,examples},csvs:csvs.map(x=>x.join("\n")+"\n")};
}
const x=experiment();
const dir=process.argv[2];
if(dir){mkdirSync(dir,{recursive:true});writeFileSync(join(dir,"summary.json"),JSON.stringify(x.summary,null,2)+"\n");x.csvs.forEach((s,i)=>writeFileSync(join(dir,"contexts-"+i+".csv"),s));}else console.log(JSON.stringify(x.summary,null,2));
