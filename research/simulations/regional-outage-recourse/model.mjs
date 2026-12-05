// Run node model.mjs to reproduce the JSON summary.
function experiment(){
const assert=(x,m)=>{if(!x)throw Error(m)};
const A=3,I=3,Y=2,S=3,F=4;
const modules=[0,1,3],prices=[2,2];
const modes=["nominal","blind","coarse","exact"];
const sets={nominal:[[0]],blind:[[0,1,2,3]],coarse:[[0],[1,2,3]],exact:[[0],[1],[2],[3]]};
const outage=[[0,0],[2,0],[0,2],[2,2]];
const pop=m=>{let n=0;while(m){m&=m-1;n++}return n};
const prep=m=>{let u=0,c=0;for(let a=0;a<A;a++)if(m&(1<<a)){u|=modules[a];c+=Number(a!==0)}for(let j=0;j<2;j++)if(u&(1<<j))c+=prices[j];return c};
const policies=Array.from({length:729},(_,id)=>{let n=id,a=[],mask=0;for(let j=0;j<6;j++){a.push(n%3);mask|=1<<(n%3);n=Math.floor(n/3)}return {id,a,mask}});
function fixture(seed,noise,support,shock){
const site=Array.from({length:I},(_,i)=>Array.from({length:S},(_,s)=>{
const y=(s+i+seed)%2,labels=noise&&(s+2*i+seed)%3===0?[y,1-y]:[y];
const loss=[20+(s+i+seed)%4,0,0],eligible=[true,true,true],d=[[0,0]];
for(let a=1;a<A;a++){loss[a]=loss[0]-((s+i+seed)%2===a-1?8+(seed+i)%5:(s*5+a*3+i+seed)%7-1);eligible[a]=(seed+3*s+5*a+i)%13>=2;d.push([1+(a+s+i)%3,1+(2*a+s+seed+i)%3]);}
return {labels,loss,eligible,d,oracle:Math.min(...loss.filter((_,a)=>eligible[a]))};
}));
const events=[];
for(let s=0;s<S;s++)for(let t=0;t<S;t++)for(let u=0;u<S;u++){
if(!support&&(s+t+u+seed)%3!==0)continue;
for(const y of site[0][s].labels)for(const z of site[1][t].labels)for(const w of site[2][u].labels){
const rows=[site[0][s],site[1][t],site[2][u]];
for(let f=0;f<F;f++){
// Simultaneous shock loads vary by joint state; baseline incremental demand remains zero.
const extra=[shock&&f&&(s+t+u+seed)%2===0?1:0,shock&&f===3&&(s+2*t+u)%2===0?1:0];
events.push({f,labels:[y,z,w],rows,extra});
}}}
return {site,events,seed,noise,support,shock};
}
const key=(f,y,a)=>f*216+y[0]+2*y[1]+4*y[2]+8*(a[0]+3*a[1]+9*a[2]);
function profiles(p){
const cells=Array.from({length:864},()=>({seen:false,ok:true,r:0,w:0,d:[0,0]}));
for(const e of p.events)for(let a=0;a<A;a++)for(let b=0;b<A;b++)for(let c=0;c<A;c++){
const aa=[a,b,c],x=cells[key(e.f,e.labels,aa)];x.seen=true;if(e.rows.some((v,i)=>!v.eligible[aa[i]])){x.ok=false;continue}
const rs=e.rows.map((v,i)=>v.loss[aa[i]]-v.oracle);
x.r=Math.max(x.r,rs.reduce((u,v)=>u+v,0));x.w=Math.max(x.w,...rs);
for(let k=0;k<2;k++){const d=e.rows.reduce((u,v,i)=>u+v.d[aa[i]][k],0);x.d[k]=Math.max(x.d[k],d+e.extra[k]);}
}
return policies.map(q=>{
const f=Array.from({length:F},()=>({ok:true,r:0,w:0,d:[0,0]}));
for(let o=0;o<F;o++)for(let n=0;n<8;n++){
const y=[n&1,(n>>1)&1,(n>>2)&1],aa=y.map((v,i)=>q.a[2*i+v]),c=cells[key(o,y,aa)],v=f[o];if(!c.seen)continue;
v.ok&&=c.ok;v.r=Math.max(v.r,c.r);v.w=Math.max(v.w,c.w);for(let k=0;k<2;k++)v.d[k]=Math.max(v.d[k],c.d[k]);
}
return {...q,f};
});
}
function cellFit(q,g,cap,reserve){
let r=0,w=0;
for(const o of g){const x=q.f[o];if(!x.ok||x.d.some((d,k)=>d>cap-reserve-outage[o][k]))return null;r=Math.max(r,x.r);w=Math.max(w,x.w);}
return {id:q.id,r,w,mask:q.mask};
}
function options(bank,cap,reserve){
const groups=[[0],[1],[2],[3],[1,2,3],[0,1,2,3]];
return new Map(groups.map(g=>{
const best=Array(8).fill(null);
for(const q of bank){const v=cellFit(q,g,cap,reserve);if(!v)continue;
for(let m=1;m<8;m++)if((q.mask&m)===q.mask&&(!best[m]||v.r<best[m].r||(v.r===best[m].r&&v.w<best[m].w)))best[m]=v;
}
return [g.join(""),best];
}));
}
function select(opts,prepBudget,menu,mode){
let best=null;
for(let m=1;m<8;m++){
if(prep(m)>prepBudget||pop(m)>menu)continue;
const v=sets[mode].map(g=>opts.get(g.join(""))[m]);if(v.some(x=>x===null))continue;
const r=Math.max(...v.map(x=>x.r)),w=Math.max(...v.map(x=>x.w));
if(!best||r<best.r||(r===best.r&&prep(m)<prep(best.menu)))best={r,w,menu:m,ids:v.map(x=>x.id)};
}
assert(best,"baseline infeasible");return best;
}
function replay(p,cap,reserve,prepBudget,menu,mode,witness,transfer=false){
let used=0,r=0,w=0,checked=0;let violations=0,maxOver=0;
const group=sets[mode];for(const id of witness.ids)used|=policies[id].mask;
assert((used&witness.menu)===used&&pop(used)<=menu&&prep(used)<=prepBudget,"preparation");
for(const e of p.events){
let g=group.findIndex(z=>z.includes(e.f));if(g<0){if(!transfer)continue;g=0;}
const q=policies[witness.ids[g]],a=e.labels.map((v,i)=>q.a[2*i+v]);checked++;
if(e.rows.some((v,i)=>!v.eligible[a[i]])){violations++;continue;}
let over=0;for(let k=0;k<2;k++){const d=e.rows.reduce((v,row,i)=>v+row.d[a[i]][k],0)+e.extra[k];over=Math.max(over,d-(cap-reserve-outage[e.f][k]));}
if(over>0){violations++;maxOver=Math.max(maxOver,over);continue;}
const rr=e.rows.map((v,i)=>v.loss[a[i]]-Math.min(...v.loss.filter((_,j)=>v.eligible[j])));
r=Math.max(r,rr.reduce((u,v)=>u+v,0));w=Math.max(w,...rr);
}
return {r,w,checked,violations,maxOver};
}
// Raw group oracle: no compressed cells and no precomputed subset options.
function direct(p,cap,reserve,prepBudget,menu,mode){
let best=Infinity,visits=0;
for(let m=1;m<8;m++){if(pop(m)>menu||prep(m)>prepBudget)continue;
let worst=0;
for(const g of sets[mode]){
let opt=Infinity;
for(const q of policies){if((q.mask&m)!==q.mask)continue;visits++;
let r=0,ok=true;
for(const e of p.events){if(!g.includes(e.f))continue;const a=e.labels.map((v,i)=>q.a[2*i+v]);
if(e.rows.some((v,i)=>!v.eligible[a[i]])){ok=false;break}
for(let k=0;k<2;k++){let d=e.extra[k];for(let i=0;i<3;i++)d+=e.rows[i].d[a[i]][k];if(d>cap-reserve-outage[e.f][k])ok=false;}
if(!ok)break;
let rr=0;for(let i=0;i<3;i++)rr+=e.rows[i].loss[a[i]]-Math.min(...e.rows[i].loss.filter((_,j)=>e.rows[i].eligible[j]));r=Math.max(r,rr);
}
if(ok)opt=Math.min(opt,r);
}
worst=Math.max(worst,opt);
}
best=Math.min(best,worst);
}
return {best,visits};
}
const tally={fixtures:0,contexts:0,profiles:0,optimizations:0,replayEvents:0,oracleCases:0,oracleCandidates:0,orderingChecks:0,adjacentChecks:0,nominalTransferFailure:0,blindPenalty:0,coarseGain:0,exactGain:0,maxBlindPenalty:0,maxCoarseGain:0,maxExactGain:0,maxFrozenOverload:0};
const strata={},examples=[],cache=new Map();
for(let seed=0;seed<32;seed++)for(let noise=0;noise<2;noise++)for(let support=0;support<2;support++)for(let shock=0;shock<2;shock++){
const p=fixture(seed,noise,support,shock),bank=profiles(p);tally.fixtures++;tally.profiles+=bank.length;
for(const cap of [4,5,6,7])for(const reserve of [0,1]){
const opts=options(bank,cap,reserve);
for(const budget of [3,5,7])for(const menu of [1,2,3]){
tally.contexts++;
const qs=modes.map(mode=>select(opts,budget,menu,mode));tally.optimizations+=4;
for(let i=0;i<4;i++){const v=replay(p,cap,reserve,budget,menu,modes[i],qs[i]);assert(!v.violations&&v.r===qs[i].r,"replay mismatch");tally.replayEvents+=v.checked;
if(seed===0&&cap===5&&budget===5&&menu===2){const z=direct(p,cap,reserve,budget,menu,modes[i]);assert(z.best===qs[i].r,"oracle mismatch");tally.oracleCases++;tally.oracleCandidates+=z.visits;}}
const [n,b,c,e]=qs.map(q=>q.r);assert(n<=e&&e<=c&&c<=b,"information ordering");tally.orderingChecks+=3;
const frozen=replay(p,cap,reserve,budget,menu,"nominal",qs[0],true);tally.replayEvents+=frozen.checked;tally.nominalTransferFailure+=Number(frozen.violations>0);tally.maxFrozenOverload=Math.max(tally.maxFrozenOverload,frozen.maxOver);
tally.blindPenalty+=Number(b>n);tally.coarseGain+=Number(c<b);tally.exactGain+=Number(e<c);tally.maxBlindPenalty=Math.max(tally.maxBlindPenalty,b-n);tally.maxCoarseGain=Math.max(tally.maxCoarseGain,b-c);tally.maxExactGain=Math.max(tally.maxExactGain,c-e);
const k=[noise,support,shock,cap,reserve,budget,menu].join(":");const s=strata[k]??={contexts:0,transferFailure:0,coarseGain:0,exactGain:0,maxBlindPenalty:0};s.contexts++;s.transferFailure+=Number(frozen.violations>0);s.coarseGain+=Number(c<b);s.exactGain+=Number(e<c);s.maxBlindPenalty=Math.max(s.maxBlindPenalty,b-n);
if((c<b||e<c)&&examples.length<10)examples.push({seed,noise,support,shock,cap,reserve,budget,menu,values:[n,b,c,e],witnesses:qs,frozen});
const ck=(a,d,f,g,h,j,l)=>[seed,a,d,f,g,h,j,l].join(":");const vals=[n,b,c,e];cache.set(ck(noise,support,shock,cap,reserve,budget,menu),vals);
for(const [a,d,f,g,h,j,l,sign] of [[noise-1,support,shock,cap,reserve,budget,menu,1],[noise,support-1,shock,cap,reserve,budget,menu,1],[noise,support,shock-1,cap,reserve,budget,menu,1],[noise,support,shock,cap-1,reserve,budget,menu,-1],[noise,support,shock,cap,reserve-1,budget,menu,1],[noise,support,shock,cap,reserve,budget-2,menu,-1],[noise,support,shock,cap,reserve,budget,menu-1,-1]]){
const prev=cache.get(ck(a,d,f,g,h,j,l));if(prev)for(let i=0;i<4;i++){assert(sign*(vals[i]-prev[i])>=0,"monotonic");tally.adjacentChecks++;}}
}}}
return {status:"synthetic finite calculation; assertions executed",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
