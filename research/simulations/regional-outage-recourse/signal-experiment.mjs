// Run node signal-experiment.mjs to reproduce the JSON summary.
function experiment(){
const assert=(x,m)=>{if(!x)throw Error(m)};
const configs={nominal:[0],exclusive:[0,1,2],common:[0,1,2,3]};
const outages=[[0,0],[3,0],[0,3],[3,3]];
const signals={
blind:[[0,1,2,3]],
coarse:[[0],[1,2,3]],
exact:[[0],[1],[2],[3]],
adjacent:[[0,1],[0,2],[1,3],[2,3]],
swapped:[[0],[1,2],[2,1],[3]],
};
const all=Array.from({length:27},(_,n)=>{let a=[],m=0;for(let i=0;i<3;i++){a.push(n%3);m|=1<<(n%3);n=Math.floor(n/3)}return {a,m}});
const pop=m=>{let n=0;while(m){m&=m-1;n++}return n};
const charge=m=>Number(!!(m&2))*2+Number(!!(m&4))*2+Number(!!(m&6));
function build(seed,hetero,shock){
const rows=Array.from({length:3},(_,i)=>{
const base=7+(seed+2*i)%5;
const loss=[base,Math.max(0,base-5-(hetero?(seed+i)%3:0)),Math.max(0,base-5-(hetero?(seed+2*i+1)%3:0))];
const d=[[0,0],[1,3],[3,1]];
if(hetero){d[1]=[1+(seed+i)%2,2+(seed+2*i)%2];d[2]=[2+(seed+i)%2,1+(seed+2*i)%2];}
return {loss,d,oracle:Math.min(...loss)};
});
const states=Array.from({length:4},(_,f)=>({f,extra:[shock&&f!==0?1:0,shock&&f===3?1:0]}));return {rows,states};
}
function cost(p,q,f,cap,reserve,fee){
const s=p.states[f];
const r=p.rows.reduce((v,row,i)=>v+row.loss[q.a[i]]-row.oracle,0);
for(let k=0;k<2;k++){const d=p.rows.reduce((v,row,i)=>v+row.d[q.a[i]][k],s.extra[k]);if(d>cap-reserve-outages[f][k]-fee)return Infinity;}
return r;
}
function makeGroups(support,mode){
return signals[mode].map(g=>g.filter(f=>support.includes(f))).filter(g=>g.length);
}
function solve(p,support,cap,reserve,budget,menu,mode,fee){
const groups=makeGroups(support,mode);let best=null;
for(let m=1;m<8;m++){
if(pop(m)>menu||charge(m)+(mode==="blind"?0:fee)>budget)continue;
const witness=[];let worst=0;
for(const g of groups){let v=Infinity,id=-1;
for(let j=0;j<all.length;j++){const q=all[j];if((q.m&m)!==q.m)continue;const r=Math.max(...g.map(f=>cost(p,q,f,cap,reserve,mode==="blind"?0:fee)));if(r<v){v=r;id=j;}}
if(id<0){worst=Infinity;break}witness.push(id);worst=Math.max(worst,v);}
if(Number.isFinite(worst)&&(!best||worst<best.r||(worst===best.r&&charge(m)<charge(best.m))))best={r:worst,m,witness};
}return best;
}
function rawReplay(p,support,cap,reserve,budget,menu,mode,fee,w){
if(!w)return false;
const g=makeGroups(support,mode);
let used=new Set(),worst=0;
for(let j=0;j<g.length;j++){const q=all[w.witness[j]];q.a.forEach(a=>used.add(a));for(const f of g[j]){
let regret=0,d=[p.states[f].extra[0],p.states[f].extra[1]];
for(let i=0;i<3;i++){const a=q.a[i],v=p.rows[i];regret+=v.loss[a]-Math.min(...v.loss);d[0]+=v.d[a][0];d[1]+=v.d[a][1];}
for(let k=0;k<2;k++)if(d[k]>cap-reserve-outages[f][k]-(mode==="blind"?0:fee))return false;
worst=Math.max(worst,regret);
}}
let m=0;for(const a of used)m|=1<<a;
return (m&w.m)===m&&used.size<=menu&&charge(m)+(mode==="blind"?0:fee)<=budget&&worst===w.r;
}
function direct(p,support,cap,reserve,budget,menu,mode,fee){
const g=makeGroups(support,mode);let best=Infinity,visits=0;
function walk(j,mask,worst){
if(j===g.length){best=Math.min(best,worst);visits++;return}
for(let id=0;id<all.length;id++){
const q=all[id],m=mask|q.m;
if(pop(m)>menu||charge(m)+(mode==="blind"?0:fee)>budget)continue;
let r=worst;
for(const f of g[j]){r=Math.max(r,cost(p,q,f,cap,reserve,mode==="blind"?0:fee));if(!Number.isFinite(r))break}
if(Number.isFinite(r))walk(j+1,m,r);
}}
walk(0,0,0);return {best,visits};
}
const tally={contexts:0,solves:0,feasible:0,infeasible:0,rawChecks:0,ordering:0,exclusiveExactGain:0,commonExactGain:0,exclusiveCoarseGain:0,commonCoarseGain:0,adjacentPenalty:0,swappedPenalty:0,paidSignalWorseThanBlind:0,paidSignalInfeasibleWhileBlindFeasible:0,oracleCases:0,oracleAssignments:0,maxExactGain:0,maxMisclassificationPenalty:0};
const strata={},examples=[];
for(let seed=0;seed<64;seed++)for(let hetero=0;hetero<2;hetero++)for(let shock=0;shock<2;shock++){
const p=build(seed,hetero,shock);
for(const supportName of ["exclusive","common"])for(const cap of [4,5,6,7,8])for(const reserve of [0,1])for(const budget of [3,5,7])for(const menu of [2,3]){
const support=configs[supportName],args=[p,support,cap,reserve,budget,menu],names=["blind","coarse","exact","adjacent","swapped"],q=names.map(n=>solve(...args,n,0));const paid=solve(...args,"exact",1);
tally.contexts++;tally.solves+=6;
for(let j=0;j<6;j++){const v=j<5?q[j]:paid;if(v){assert(rawReplay(...args,j<5?names[j]:"exact",j<5?0:1,v),"raw mismatch");tally.feasible++;tally.rawChecks++;}else tally.infeasible++;}
const val=v=>v?v.r:Infinity,[b,c,e,a,s]=q.map(val),h=val(paid);
assert(e<=c&&c<=b&&e<=a&&e<=s&&e<=h,"information ordering");tally.ordering+=5;
if(Number.isFinite(b)){assert(q.every(Boolean),"zero-fee refinements must be feasible");if(e<b){tally[supportName+"ExactGain"]++;tally.maxExactGain=Math.max(tally.maxExactGain,b-e);}if(c<b)tally[supportName+"CoarseGain"]++;if(a>e)tally.adjacentPenalty++;if(s>e)tally.swappedPenalty++;tally.maxMisclassificationPenalty=Math.max(tally.maxMisclassificationPenalty,a-e,s-e);if(h>b){if(paid)tally.paidSignalWorseThanBlind++;else tally.paidSignalInfeasibleWhileBlindFeasible++;}
if(e<b&&examples.length<12)examples.push({seed,hetero,shock,supportName,cap,reserve,budget,menu,values:[b,c,e,a,s,Number.isFinite(h)?h:null],witnesses:q,paid});}
const key=[supportName,hetero,shock,cap,reserve,budget,menu].join(":");const row=strata[key]??={contexts:0,blindFeasible:0,exactGain:0,coarseGain:0,paidInfeasible:0};row.contexts++;row.blindFeasible+=Number(Number.isFinite(b));row.exactGain+=Number(e<b);row.coarseGain+=Number(c<b);row.paidInfeasible+=Number(!paid);
if(seed===0&&hetero===0&&shock===0&&cap===5&&reserve===0&&budget===3&&menu===2){for(let j=0;j<5;j++){const d=direct(...args,names[j],0);assert(d.best===val(q[j]),"direct mismatch");tally.oracleCases++;tally.oracleAssignments+=d.visits;}}
}}
return {status:"synthetic nonnested outage and noisy public-signal experiment",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
