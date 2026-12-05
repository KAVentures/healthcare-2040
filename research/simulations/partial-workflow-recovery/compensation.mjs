// Run node compensation.mjs to reproduce the JSON summary.
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)};
const all=15,ms=Array.from({length:16},(_,i)=>i),bits=m=>[0,1,2,3].filter(i=>m&(1<<i)),pc=m=>bits(m).length,sub=m=>ms.filter(x=>(x&m)===x);
const graphs={chain:[0,1,2,4],fork:[0,1,1,6],parallel:[0,0,1,2]};
const modes=["naive","blind","free","paid","erasure","ideal"];
function closed(mask,req){return bits(mask).every(i=>(mask&req[i])===req[i]);}
function fixture(seed,layout,irreversiblePattern,limit){
 const req=graphs[layout],histories=ms.filter(m=>closed(m,req)),anchor=histories[(seed*7+Math.floor(seed/3))%histories.length];
 const known=anchor&((seed*5+3)%16),excluded=(all^anchor)&((seed*11+6)%16),upper=all^excluded;
 const irrev=irreversiblePattern?((1<<((seed+1)%4))|(1<<((seed+2)%4))):(1<<(seed%4)),rev=all^irrev;
 const weights=Array.from({length:4},(_,i)=>1+(seed*3+5*i)%9);
 const costs=Array.from({length:4},(_,i)=>1+(seed+2*i)%3);
 const query=Array.from({length:4},(_,i)=>1+(seed+i)%2);
 const states=histories.filter(x=>(x&known)===known&&(x&upper)===x&&(!limit||pc(x&~known)<=pc(anchor&~known)+1));
 check(states.includes(anchor),"nonempty support");
 let u=0,inter=all;for(const x of states){u|=x;inter&=x;}
 const sums=xs=>ms.map(m=>bits(m).reduce((a,i)=>a+xs[i],0));
 return {req,known,upper,irrev,rev,states,uncertain:u&~inter,W:sums(weights),C:sums(costs),V:sums(query),weights,costs,query};
}
function cells(p,q,erasure){
 const g=new Map();
 for(const x of p.states)for(const e of [0,...(erasure?bits(q).map(i=>1<<i):[])]){
 const seen=q&~e,y=x&seen,k=seen+":"+y;
 if(!g.has(k))g.set(k,{seen,y,states:[]});g.get(k).states.push(x);
 }
 return [...g.values()];
}
function feasible(p,x,c){return !(c&~x)&&!(c&p.irrev)&&closed(x&~c,p.req);}
function pick(p,states,capacity){
 let best=null;
 for(const c of ms){
 if(p.C[c]>capacity||states.some(x=>!feasible(p,x,c)))continue;
 const r=Math.max(...states.map(x=>p.W[(x&~c)&p.rev]));
 if(!best||r<best.r||r===best.r&&p.C[c]<p.C[best.c])best={c,r};
 }return best;
}
function solve(p,cap,fee,mode){
 if(mode==="naive"){
 // Incorrectly infer every unrecorded step is absent. If the record itself
 // violates prerequisites, include the required ancestors rather than fabricate an invalid initial state.
 let assumed=p.known;while(!closed(assumed,p.req)){for(const i of bits(assumed))assumed|=p.req[i];}
 const a=pick(p,[assumed],cap);check(a,"naive empty");
 return {q:0,r:a.r,branches:[{seen:0,y:0,c:a.c}]};
 }
 const qs=mode==="blind"?[0]:mode==="ideal"?[p.uncertain]:sub(p.uncertain);
 let best=null;
 for(const q of qs){
 const cost=(mode==="paid"||mode==="erasure")?fee*p.V[q]:0;if(cost>cap)continue;
 const branches=[];let worst=0;
 for(const cell of cells(p,q,mode==="erasure")){const a=pick(p,cell.states,cap-cost);check(a,"empty compensation feasible");worst=Math.max(worst,a.r);branches.push({seen:cell.seen,y:cell.y,c:a.c});}
 if(!best||worst<best.r||worst===best.r&&cost<best.cost||worst===best.r&&cost===best.cost&&pc(q)<pc(best.q))best={q,r:worst,cost,branches};
 }check(best,"zero query");return best;
}
function replay(p,cap,fee,mode,q){
 let visits=0,invalid=0,unsupported=0,blocked=0,worst=0,irreversible=0,history=0,zeroReversible=true;
 for(const cell of cells(p,q.q,mode==="erasure")){
 const b=q.branches.find(b=>b.seen===cell.seen&&b.y===cell.y);check(b,"missing branch");
 for(const x of cell.states){
 visits++;const c=b.c;
 check(p.C[c]+((mode==="paid"||mode==="erasure")?fee*p.V[q.q]:0)<=cap,"budget");
 const absent=!!(c&~x),forbidden=!!(c&p.irrev),badDependency=!closed(x&~c,p.req);
 if(absent||forbidden||badDependency){invalid++;unsupported+=Number(absent||forbidden);blocked+=Number(badDependency);continue;}
 // Removal from the active mask does not erase the historical effect.
 const active=x&~c,historyMask=x;check((active|c)===historyMask&&!(active&c),"historical conservation");check((active&p.irrev)===(x&p.irrev),"irreversible residual");
 // Execute the selected compensation set in reverse topological order, checking every intermediate state.
 let current=x;for(let i=3;i>=0;i--)if(c&(1<<i)){check(current&(1<<i),"compensation present");current&=~(1<<i);check(closed(current,p.req),"intermediate dependency");}
 check(current===active,"compensation endpoint");
 worst=Math.max(worst,p.W[active&p.rev]);irreversible=Math.max(irreversible,p.W[active&p.irrev]);history=Math.max(history,p.W[historyMask]);
 if(active&p.rev)zeroReversible=false;
 }
 }
 if(mode!=="naive"){check(!invalid&&worst===q.r,"safe witness");}
 return {visits,invalid,unsupported,blocked,worst,irreversible,history,zeroReversible};
}
function reference(p,cap,fee,erasure){
 let optimum=Infinity,visits=0;
 for(let q=0;q<16;q++){
 if(q&~p.uncertain)continue;let spent=0;for(let i=0;i<4;i++)if(q&(1<<i))spent+=fee*p.query[i];if(spent>cap)continue;
 let worst=0;
 for(let seen=0;seen<16;seen++){
 if(seen&~q||pc(q^seen)>(erasure?1:0))continue;
 for(let y=0;y<16;y++){
 if(y&~seen)continue;const xs=p.states.filter(x=>(x&seen)===y);if(!xs.length)continue;
 let best=Infinity;
 for(let c=0;c<16;c++){
 visits++;if(c&p.irrev)continue;let cost=spent;for(let i=0;i<4;i++)if(c&(1<<i))cost+=p.costs[i];if(cost>cap)continue;
 let feasible=true,r=0;
 for(const x of xs){if(c&~x){feasible=false;break;}let active=x^c,loss=0;for(let i=0;i<4;i++)if(active&(1<<i)){if((active&p.req[i])!==p.req[i]){feasible=false;break;}if(!(p.irrev&(1<<i)))loss+=p.weights[i];}if(!feasible)break;r=Math.max(r,loss);}
 if(feasible)best=Math.min(best,r);
 }worst=Math.max(worst,best);
 }
 }optimum=Math.min(optimum,worst);
 }return {optimum,visits};
}
const tally={contexts:0,optimizations:0,replayEvents:0,ordering:0,referenceCases:0,referenceCandidates:0,naiveInvalidContexts:0,naiveInvalidEvents:0,naiveBlockedEvents:0,paidGain:0,erasureLoss:0,idealGap:0,freeGain:0,paidZeroReversible:0,paidIrreversibleResidual:0,paidZeroWithIrreversible:0,maxPaidGain:0};
const strata={},examples=[];
for(let seed=0;seed<128;seed++)for(const layout of Object.keys(graphs))for(let ip=0;ip<2;ip++)for(let limit=0;limit<2;limit++){
 const p=fixture(seed,layout,ip,limit);
 for(const cap of [2,3,4,5,6,7,8])for(const fee of [1,2]){
 const q=modes.map(m=>solve(p,cap,fee,m)),a=modes.map((m,i)=>replay(p,cap,fee,m,q[i])),v=q.map(x=>x.r);
 check(v[5]===v[2]&&v[2]<=v[3]&&v[3]<=v[4]&&v[4]<=v[1],"minimization ordering");tally.ordering+=4;
 tally.contexts++;tally.optimizations+=6;tally.replayEvents+=a.reduce((s,x)=>s+x.visits,0);
 tally.naiveInvalidContexts+=Number(a[0].invalid>0);tally.naiveInvalidEvents+=a[0].invalid;tally.naiveBlockedEvents+=a[0].blocked;
 tally.paidGain+=Number(v[3]<v[1]);tally.erasureLoss+=Number(v[4]>v[3]);tally.idealGap+=Number(v[5]<v[3]);tally.freeGain+=Number(v[2]<v[1]);tally.paidZeroReversible+=Number(a[3].zeroReversible);tally.paidIrreversibleResidual+=Number(a[3].irreversible>0);tally.paidZeroWithIrreversible+=Number(a[3].zeroReversible&&a[3].irreversible>0);tally.maxPaidGain=Math.max(tally.maxPaidGain,v[1]-v[3]);
 if(seed===0&&cap===5){for(const [e,i] of [[false,3],[true,4]]){const ref=reference(p,cap,fee,e);check(ref.optimum===v[i],"direct reference");tally.referenceCases++;tally.referenceCandidates+=ref.visits;}}
 const k=[layout,ip,limit,cap,fee].join(":");const s=strata[k]??={contexts:0,naiveInvalid:0,paidGain:0,erasureLoss:0,irreversibleResidual:0};s.contexts++;s.naiveInvalid+=Number(a[0].invalid>0);s.paidGain+=Number(v[3]<v[1]);s.erasureLoss+=Number(v[4]>v[3]);s.irreversibleResidual+=Number(a[3].irreversible>0);
 if((a[0].invalid||v[3]<v[1])&&examples.length<8)examples.push({seed,layout,ip,limit,cap,fee,states:p.states,known:p.known,irreversible:p.irrev,objectives:v,witnesses:q,audit:a});
 }}
return {status:"synthetic cancellation compensation under partial evidence; historical effects retained",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
