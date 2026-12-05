// Run node model.mjs to reproduce the JSON summary.
function experiment(){
const assert=(x,m)=>{if(!x)throw Error(m)};
const modes=["snapshot","box","support","recheck","supportRecheck"];
const N=3, masks=Array.from({length:8},(_,m)=>m);
const bits=m=>[0,1,2].filter(i=>m&(1<<i));
function build(seed,hetero,load,expiry){
 const jobs=Array.from({length:N},(_,i)=>({d:[1+(seed+i)%3,1+(seed+2*i+hetero)%3],w:1+(seed+3*i)%7,expires:expiry&&((seed+i)%3===0)}));
 return {jobs,base:[load,load],total:jobs.reduce((s,j)=>s+j.w,0)};
}
const weight=(p,m)=>bits(m).reduce((s,i)=>s+p.jobs[i].w,0);
function demand(p,m){const d=p.base.slice();for(const i of bits(m))for(let k=0;k<2;k++)d[k]+=p.jobs[i].d[k];return d}
function feasible(p,m,c,expired=0){return !(m&expired)&&demand(p,m).every((d,k)=>d<=c[k])}
function best(p,allowed,capacities,expired=0){
 let out=null;for(const m of masks){if((m&allowed)!==m||!capacities.every(c=>feasible(p,m,c,expired)))continue;
 if(out===null||weight(p,m)>weight(p,out)||weight(p,m)===weight(p,out)&&m<out)out=m;
 }return out;
}
function scenarios(cap,reserve,shock,support){
 const nominal=[cap-reserve,cap-reserve];
 const offsets=support==="exclusive"?[[0,0],[shock,0],[0,shock]]:[[0,0],[shock,0],[0,shock],[shock,shock]];
 return {nominal,states:offsets.map(d=>nominal.map((c,k)=>c-d[k]))};
}
function choose(p,sc,mode){
 const box=sc.nominal.map((_,k)=>Math.min(...sc.states.map(c=>c[k])));
 const initial=mode==="box"?best(p,7,[box]):mode==="support"||mode==="supportRecheck"?best(p,7,sc.states):best(p,7,[sc.nominal]);
 if(initial===null)return null;
 return initial;
}
function execute(p,m,c,mode){
 const expired=p.jobs.reduce((s,j,i)=>s|(j.expires?1<<i:0),0);
 const renewed=mode==="recheck"||mode==="supportRecheck";
 const selected=renewed?best(p,m,[c],expired):m;
 if(selected===null||!feasible(p,selected,c,expired))return {valid:false,done:0,pending:7,selected};
 return {valid:true,done:selected,pending:7^selected,selected};
}
function direct(p,cap,reserve,shock,support,mode){
 const offs=support==="exclusive"?[[0,0],[shock,0],[0,shock]]:[[0,0],[shock,0],[0,shock],[shock,shock]];
 let bestId=null,bestW=-1;
 for(let m=0;m<8;m++){
 const d=[...p.base];let w=0;
 for(let i=0;i<3;i++)if(m&(1<<i)){w+=p.jobs[i].w;d[0]+=p.jobs[i].d[0];d[1]+=p.jobs[i].d[1]}
 let pass=true;const states=mode==="snapshot"||mode==="recheck"?[[0,0]]:mode==="box"?[[shock,shock]]:offs;
 for(const z of states)for(let k=0;k<2;k++)if(d[k]>cap-reserve-z[k])pass=false;
 if(pass&&w>bestW){bestW=w;bestId=m}
 }return bestId;
}
const tally={contexts:0,policyEvaluations:0,executionEvents:0,initialInfeasible:0,invalidEvents:0,witnessChecks:0,orderingChecks:0,oracleCases:0,oracleComparisons:0,robustCapacityEquality:0,expiryFailures:0,snapshotCapacityFailures:0,lateRecoveryGain:0,robustReservationCost:0,staleReserveFailures:0};
const strata={},examples=[];
for(let seed=0;seed<256;seed++)for(let hetero=0;hetero<2;hetero++)for(const load of [0,1])for(let expiry=0;expiry<2;expiry++)for(const cap of [3,4,5,6,7])for(const reserve of [0,1])for(const shock of [0,1,2])for(const support of ["exclusive","common"]){
 const p=build(seed,hetero,load,expiry),sc=scenarios(cap,reserve,shock,support);tally.contexts++;
 const chosen=modes.map(mode=>choose(p,sc,mode));tally.policyEvaluations+=5;
 assert(chosen[1]===chosen[2],"componentwise bound equality");tally.robustCapacityEquality++;tally.orderingChecks++;
 if(chosen[2]!==null&&chosen[0]!==null){assert(weight(p,chosen[2])<=weight(p,chosen[0]),"nested");tally.orderingChecks++;tally.robustReservationCost+=Number(weight(p,chosen[2])<weight(p,chosen[0]));}
 if(seed===0&&cap<=5){for(let j=0;j<5;j++){assert(direct(p,cap,reserve,shock,support,modes[j])===chosen[j],"direct");tally.oracleComparisons++;}tally.oracleCases++;}
 const stats=modes.map(()=>({invalid:0,min:Infinity,unresolved:0}));
 for(let j=0;j<5;j++){
 const m=chosen[j];if(m===null){tally.initialInfeasible++;continue;}
 for(const c of sc.states){
 const z=execute(p,m,c,modes[j]);tally.executionEvents++;
 assert((z.done&z.pending)===0&&(z.done|z.pending)===7,"obligation partition");assert((z.done&m)===z.done,"unauthorized substitution");tally.witnessChecks+=2;
 if(z.valid){assert(feasible(p,z.done,c,p.jobs.reduce((s,q,i)=>s|(q.expires?1<<i:0),0)),"execution");tally.witnessChecks++;}
 else {tally.invalidEvents++;stats[j].invalid++;}
 if(j===0&&!feasible(p,m,c))tally.snapshotCapacityFailures++;
 if(j===2&&!z.valid&&feasible(p,m,c))tally.expiryFailures++;
 if(j===2){assert(feasible(p,m,c),"robust capacity");tally.witnessChecks++;}
 if(j===4&&z.valid&&!feasible(p,z.done,c.map(v=>v-1)))tally.staleReserveFailures++;
 stats[j].min=Math.min(stats[j].min,weight(p,z.done));stats[j].unresolved=Math.max(stats[j].unresolved,bits(z.pending).length);
 }}
 const gain=Number(chosen[0]!==null&&chosen[3]!==null&&stats[3].min>stats[0].min);tally.lateRecoveryGain+=gain;
 const key=[load,expiry,cap,reserve,shock,support].join(":");const row=strata[key]??={contexts:0,snapshotInvalid:0,supportInvalid:0,recheckInvalid:0,lateRecoveryGain:0};row.contexts++;row.snapshotInvalid+=Number(stats[0].invalid>0);row.supportInvalid+=Number(stats[2].invalid>0);row.recheckInvalid+=Number(stats[3].invalid>0);row.lateRecoveryGain+=gain;
 if(gain&&examples.length<8)examples.push({seed,hetero,load,expiry,cap,reserve,shock,support,chosen,stats:stats.map(x=>({...x,min:Number.isFinite(x.min)?x.min:null}))});
}
return {status:"synthetic reservation and execution model",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
