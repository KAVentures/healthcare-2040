// Run node recovery.mjs to reproduce the JSON summary.
function experiment(){
const assert=(x,m)=>{if(!x)throw Error(m)};
const masks=Array.from({length:16},(_,i)=>i),bits=m=>[0,1,2,3].filter(i=>m&(1<<i));
function build(seed,hetero,deadline,missing){
 const jobs=Array.from({length:4},(_,i)=>({d:[1+(seed+i)%3,1+(seed+2*i+hetero)%3],w:1+(seed+3*i)%9,deadline:deadline&&(seed+i)%3===0,missing:missing&&(seed+2*i)%3===0}));
 return {jobs,due:jobs.reduce((m,j,i)=>m|(j.deadline?1<<i:0),0),missing:jobs.reduce((m,j,i)=>m|(j.missing?1<<i:0),0)};
}
const value=(p,m)=>bits(m).reduce((s,i)=>s+p.jobs[i].w,0);
function demand(p,m){const d=[0,0];for(const i of bits(m))for(let k=0;k<2;k++)d[k]+=p.jobs[i].d[k];return d}
function fit(p,m,c){return demand(p,m).every((v,k)=>v<=c[k])}
function subsets(p,m,c){return masks.filter(a=>(a&m)===a&&fit(p,a,c))}
function best(p,m,c){return subsets(p,m,c).reduce((a,b)=>value(p,b)>value(p,a)?b:a,0)}
function scenarios(cap0,cap1,reserve,shock,common){return {c0:[cap0-reserve,cap0-reserve],c1:(common?[[0,0],[shock,0],[0,shock],[shock,shock]]:[[0,0],[shock,0],[0,shock]]).map(d=>[cap1-reserve-d[0],cap1-reserve-d[1]])};}
function replay(p,first,second,c0,c1){
 assert((first&second)===0&&!(second&p.due),"duplicate or expired action");
 assert(fit(p,first,c0)&&fit(p,second,c1),"capacity");
 const executed=first|second, confirmed=executed&~p.missing, unconfirmed=executed&p.missing, notExecuted=15^executed, expired=notExecuted&p.due, active=notExecuted&~p.due;
 const parts=[confirmed,unconfirmed,expired,active];assert(parts.reduce((m,a)=>m|a,0)===15,"coverage");
 for(let i=0;i<parts.length;i++)for(let j=i+1;j<parts.length;j++)assert(!(parts[i]&parts[j]),"disjoint");
 return {first,second,executed,confirmed,unconfirmed,expired,active,score:value(p,executed),confirmedScore:value(p,confirmed)};
}
function evaluate(p,sc,first,mode){
 const records=sc.c1.map(c=>{
 const second=mode==="noFollowup"?0:best(p,15&~first&~p.due,c);
 return replay(p,first,second,sc.c0,c);
 });
 return {first,records,score:Math.min(...records.map(x=>x.score)),confirmedScore:Math.min(...records.map(x=>x.confirmedScore))};
}
function solve(p,sc,mode){
 const feasible=subsets(p,15,sc.c0);
 if(mode==="noFollowup"||mode==="myopic")return evaluate(p,sc,best(p,15,sc.c0),mode);
 if(mode==="deadlineFirst"){
 let a=0;for(const m of feasible)if(value(p,m&p.due)>value(p,a&p.due)||value(p,m&p.due)===value(p,a&p.due)&&value(p,m)>value(p,a))a=m;
 return evaluate(p,sc,a,mode);
 }
 if(mode==="robust"){
 let opt=null;for(const a of feasible){const q=evaluate(p,sc,a,mode);if(!opt||q.score>opt.score)opt=q;}return opt;
 }
 // Relaxed oracle observes the future capacity before choosing the first-period action.
 const records=sc.c1.map(c=>{
 let opt=null;for(const a of feasible){const b=best(p,15&~a&~p.due,c),v=replay(p,a,b,sc.c0,c);if(!opt||v.score>opt.score)opt=v;}return opt;
 });
 return {first:null,records,score:Math.min(...records.map(x=>x.score)),confirmedScore:Math.min(...records.map(x=>x.confirmedScore))};
}
function direct(p,sc){
 let robust=-1,visits=0;
 function weight(mask){let s=0;for(let i=0;i<4;i++)if(mask&(1<<i))s+=p.jobs[i].w;return s}
 function check(mask,c){let a=0,b=0;for(let i=0;i<4;i++)if(mask&(1<<i)){a+=p.jobs[i].d[0];b+=p.jobs[i].d[1]}return a<=c[0]&&b<=c[1]}
 for(let a=0;a<16;a++){
 if(!check(a,sc.c0))continue;let worst=Infinity;
 for(const c of sc.c1){let top=-1;for(let b=0;b<16;b++){visits++;if((a&b)||(b&p.due)||!check(b,c))continue;top=Math.max(top,weight(a|b));}worst=Math.min(worst,top);}
 robust=Math.max(robust,worst);
 }return {robust,visits};
}
const modes=["noFollowup","myopic","deadlineFirst","robust","clairvoyant"];
const tally={contexts:0,policyEvaluations:0,replayRecords:0,orderingChecks:0,referenceCases:0,referenceCandidates:0,robustBeatsMyopic:0,robustBeatsDeadline:0,clairvoyantGap:0,myopicBeatsNoFollowup:0,maxRobustGain:0,maxOracleGap:0,unconfirmedRecords:0,expiredRecords:0,pendingRecords:0,confirmedGapContexts:0};
const strata={},examples=[];
for(let seed=0;seed<128;seed++)for(let hetero=0;hetero<2;hetero++)for(let deadline=0;deadline<2;deadline++)for(let missing=0;missing<2;missing++){
 const p=build(seed,hetero,deadline,missing);
 for(const c0 of [3,4,5,6])for(const c1 of [3,4,5,6])for(const reserve of [0,1])for(const shock of [0,1,2])for(let common=0;common<2;common++){
 const sc=scenarios(c0,c1,reserve,shock,common),q=modes.map(m=>solve(p,sc,m));tally.contexts++;tally.policyEvaluations+=5;
 const [n,m,d,r,o]=q.map(v=>v.score);assert(n<=m&&m<=r&&d<=r&&r<=o,"policy inclusion");tally.orderingChecks+=4;
 for(const v of q)for(const e of v.records){tally.replayRecords++;tally.unconfirmedRecords+=Number(e.unconfirmed!==0);tally.expiredRecords+=Number(e.expired!==0);tally.pendingRecords+=Number(e.active!==0);assert(e.confirmedScore<=e.score,"confirmation gap");tally.orderingChecks++;}
 if(seed===0&&c0===4&&c1===4){const z=direct(p,sc);assert(z.robust===r,"direct oracle");tally.referenceCases++;tally.referenceCandidates+=z.visits;}
 tally.robustBeatsMyopic+=Number(r>m);tally.robustBeatsDeadline+=Number(r>d);tally.clairvoyantGap+=Number(o>r);tally.myopicBeatsNoFollowup+=Number(m>n);tally.maxRobustGain=Math.max(tally.maxRobustGain,r-m);tally.maxOracleGap=Math.max(tally.maxOracleGap,o-r);tally.confirmedGapContexts+=Number(q[3].confirmedScore<r);
 const key=[deadline,missing,c0,c1,reserve,shock,common].join(":");const s=strata[key]??={contexts:0,robustGain:0,oracleGap:0,confirmedGap:0};s.contexts++;s.robustGain+=Number(r>m);s.oracleGap+=Number(o>r);s.confirmedGap+=Number(q[3].confirmedScore<r);
 if(r>m&&examples.length<8)examples.push({seed,hetero,deadline,missing,c0,c1,reserve,shock,common,values:[n,m,d,r,o],witnesses:q});
 }}
return {status:"synthetic two-period recovery and confirmation",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
