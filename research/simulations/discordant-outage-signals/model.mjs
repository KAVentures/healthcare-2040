// Run node model.mjs to reproduce the JSON summary.
function experiment(){
const assert=(x,m)=>{if(!x)throw Error(m)};
const pop=m=>{let n=0;while(m){m&=m-1;n++}return n};
const charge=m=>Number(!!(m&2))*2+Number(!!(m&4))*2+Number(!!(m&6));
const modes=["sync","one","two","all","blind"],outage=[[0,3],[3,0],[3,3]];
const assignments=Array.from({length:729},(_,id)=>{let n=id,a=[],mask=0;for(let j=0;j<6;j++){a.push(n%3);mask|=1<<(n%3);n=Math.floor(n/3)}return {id,a,mask,blind:a[0]===a[1]&&a[2]===a[3]&&a[4]===a[5]}});
function fixture(seed,hetero,shock,gate){
const sites=Array.from({length:3},(_,i)=>{
const base=7+(seed+2*i)%5;
const loss=[base,Math.max(0,base-5-(hetero?(seed+i)%3:0)),Math.max(0,base-5-(hetero?(seed+2*i+1)%3:0))];
const d=[[0,0],[1,3],[3,1]];
if(hetero){d[1]=[1+(seed+i)%2,2+(seed+2*i)%2];d[2]=[2+(seed+i)%2,1+(seed+2*i)%2];}
const eligible=Array.from({length:3},(_,f)=>[true,!gate||(seed+3*i+2*f)%11>=2,!gate||(seed+5*i+3*f)%11>=2]);
return {loss,d,eligible};
});
const events=Array.from({length:3},(_,f)=>Array.from({length:8},(_,signal)=>({f,signal,errors:f===0?pop(signal):f===1?3-pop(signal):Math.min(pop(signal),3-pop(signal)),extra:[shock&&f===1?1:0,shock&&f===0?1:0]}))).flat();
return {sites,events};
}
function include(e,common,mode){
if(e.f===2&&!common)return false;
if(mode==="blind"||mode==="all")return true;
return e.errors<={sync:0,one:1,two:2}[mode];
}
function rawEvent(p,e,q,cap,reserve,fee=0){
let regret=0,worst=0;const loads=e.extra.slice(),chosen=[];
for(let i=0;i<3;i++){const a=q.a[2*i+((e.signal>>i)&1)],s=p.sites[i],row=s.eligible[e.f];chosen.push(a);if(!row[a])return null;const r=s.loss[a]-Math.min(...s.loss.filter((_,j)=>row[j]));regret+=r;worst=Math.max(worst,r);for(let k=0;k<2;k++)loads[k]+=s.d[a][k];}
if(loads.some((d,k)=>d>cap-reserve-outage[e.f][k]-fee))return null;
return {regret,worst,loads,chosen};
}
function bank(p,common){
return assignments.map(q=>{
const records=modes.map(mode=>{
if(mode==="blind"&&!q.blind)return null;
let r=0,w=0,loads=[-Infinity,-Infinity];for(const e of p.events){if(!include(e,common,mode))continue;let rr=0,ww=0,d=e.extra.slice();for(let i=0;i<3;i++){const a=q.a[2*i+((e.signal>>i)&1)],s=p.sites[i];if(!s.eligible[e.f][a])return null;const z=s.loss[a]-Math.min(...s.loss.filter((_,j)=>s.eligible[e.f][j]));rr+=z;ww=Math.max(ww,z);for(let k=0;k<2;k++)d[k]+=s.d[a][k];}
r=Math.max(r,rr);w=Math.max(w,ww);for(let k=0;k<2;k++)loads[k]=Math.max(loads[k],d[k]+outage[e.f][k]);}
return {r,w,need:Math.max(...loads)};
});
return {...q,records};
});
}
function solve(b,cap,reserve,budget,menu,mode,fee=0){
let best=null;
for(const q of b){if(pop(q.mask)>menu||charge(q.mask)+fee>budget)continue;const v=q.records[mode];if(!v||v.need>cap-reserve-fee)continue;if(!best||v.r<best.r||(v.r===best.r&&v.w<best.w))best={id:q.id,...v,mask:q.mask};}
return best;
}
function replay(p,common,mode,q,cap,reserve,budget,menu,fee=0){
if(!q)return null;const a=assignments[q.id],used=new Set(a.a);let cost=0;if(used.has(1))cost+=2;if(used.has(2))cost+=2;if(used.has(1)||used.has(2))cost++;
assert(cost+fee<=budget&&used.size<=menu,"preparation replay");
if(mode==="blind")assert(a.blind,"blind");
let r=0,w=0,n=0,violations=0;
for(const e of p.events){if(!include(e,common,mode))continue;n++;const v=rawEvent(p,e,a,cap,reserve,fee);if(!v){violations++;continue}r=Math.max(r,v.regret);w=Math.max(w,v.worst);}
return {r,w,n,violations};
}
function brute(p,common,mode,cap,reserve,budget,menu,fee){
let best=Infinity,visits=0;
for(let id=0;id<729;id++){let code=id,a=[];for(let j=0;j<6;j++){a.push(code%3);code=Math.floor(code/3)}
const set=new Set(a);const c=(set.has(1)?2:0)+(set.has(2)?2:0)+(set.has(1)||set.has(2)?1:0);
if(set.size>menu||c+fee>budget||mode==="blind"&&(a[0]!==a[1]||a[2]!==a[3]||a[4]!==a[5]))continue;visits++;let worst=0;
for(let f=0;f<(common?3:2);f++)for(let y=0;y<8;y++){
let ones=0;for(let i=0;i<3;i++)ones+=(y>>i)&1;const err=f===0?ones:f===1?3-ones:Math.min(ones,3-ones);
if(mode!=="blind"&&mode!=="all"&&err>{sync:0,one:1,two:2}[mode])continue;
let ds=[(p.events[f*8+y]).extra[0],(p.events[f*8+y]).extra[1]],loss=0,ok=true;
for(let i=0;i<3;i++){const act=a[2*i+((y>>i)&1)],s=p.sites[i];if(!s.eligible[f][act])ok=false;
let oracle=Infinity;for(let j=0;j<3;j++)if(s.eligible[f][j])oracle=Math.min(oracle,s.loss[j]);loss+=s.loss[act]-oracle;ds[0]+=s.d[act][0];ds[1]+=s.d[act][1];}
if(!ok||ds[0]>cap-reserve-outage[f][0]-fee||ds[1]>cap-reserve-outage[f][1]-fee){worst=Infinity;break}worst=Math.max(worst,loss);
}best=Math.min(best,worst);
}
return {best,visits};
}
const tally={fixtures:0,contexts:0,optimizations:0,profiles:0,witnesses:0,events:0,infeasible:0,ordering:0,oracleCases:0,oracleCandidates:0,oneErrorPenalty:0,twoErrorPenalty:0,allErrorPenalty:0,oneTransferFailure:0,allTransferFailure:0,syncGainVsBlind:0,robustGainVsBlind:0,paidSyncWorseThanBlind:0,paidInfeasibleWhileBlindFeasible:0,maxOneGap:0,maxAllGap:0,allBlindEquality:0};
const strata={},examples=[];
for(let seed=0;seed<128;seed++)for(let hetero=0;hetero<2;hetero++)for(let shock=0;shock<2;shock++)for(let gate=0;gate<2;gate++){
const p=fixture(seed,hetero,shock,gate);
for(let common=0;common<2;common++){
const b=bank(p,common);tally.fixtures++;tally.profiles+=b.length;
for(const cap of [4,5,6,7,8])for(const reserve of [0,1])for(const budget of [3,5,7])for(const menu of [2,3]){
tally.contexts++;
const qs=modes.map((_,j)=>solve(b,cap,reserve,budget,menu,j));qs.push(solve(b,cap,reserve,budget,menu,0,1));tally.optimizations+=6;
const v=qs.map(q=>q?q.r:Infinity),[s,o,t,a,z,h]=v;
assert(s<=o&&o<=t&&t<=a&&a<=z&&z<=a&&s<=h,"nested information and arbitrary=blind");tally.ordering+=6;tally.allBlindEquality++;
for(let j=0;j<6;j++){const q=qs[j],mode=j===5?"sync":modes[j],fee=j===5?1:0;
if(q){const rr=replay(p,common,mode,q,cap,reserve,budget,menu,fee);assert(!rr.violations&&rr.r===q.r&&rr.w===q.w,"raw replay");tally.witnesses++;tally.events+=rr.n;}else tally.infeasible++;
if(seed===0&&cap===5&&budget===5&&menu===3){const d=brute(p,common,mode,cap,reserve,budget,menu,fee);assert(d.best===v[j],"oracle");tally.oracleCases++;tally.oracleCandidates+=d.visits;}
}
let f1=false,f2=false;
if(qs[0]){const x=replay(p,common,"one",qs[0],cap,reserve,budget,menu),y=replay(p,common,"all",qs[0],cap,reserve,budget,menu);f1=x.violations>0;f2=y.violations>0;tally.oneTransferFailure+=Number(f1);tally.allTransferFailure+=Number(f2);tally.events+=x.n+y.n;}
tally.oneErrorPenalty+=Number(o>s);tally.twoErrorPenalty+=Number(t>o);tally.allErrorPenalty+=Number(a>t);tally.syncGainVsBlind+=Number(s<z);tally.robustGainVsBlind+=Number(o<z);
if(Number.isFinite(z)){if(!qs[5])tally.paidInfeasibleWhileBlindFeasible++;else tally.paidSyncWorseThanBlind+=Number(h>z);}
if(Number.isFinite(o)&&Number.isFinite(s))tally.maxOneGap=Math.max(tally.maxOneGap,o-s);if(Number.isFinite(a)&&Number.isFinite(s))tally.maxAllGap=Math.max(tally.maxAllGap,a-s);
const key=[hetero,shock,gate,common,cap,reserve,budget,menu].join(":");const row=strata[key]??={contexts:0,syncGain:0,onePenalty:0,oneTransferFailure:0,allTransferFailure:0,paidInfeasible:0};row.contexts++;row.syncGain+=Number(s<z);row.onePenalty+=Number(o>s);row.oneTransferFailure+=Number(f1);row.allTransferFailure+=Number(f2);row.paidInfeasible+=Number(!qs[5]);
if((o>s||f1)&&examples.length<12)examples.push({seed,hetero,shock,gate,common,cap,reserve,budget,menu,values:v.map(x=>Number.isFinite(x)?x:null),witnesses:qs,oneTransferFailure:f1,allTransferFailure:f2});
}}}
return {status:"synthetic finite discordant-signal experiment",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
