// Run node model.mjs to reproduce the JSON summary.
function experiment(){
const assert=(x,m)=>{if(!x)throw Error(m)};
const N=4,ALL=15,masks=Array.from({length:16},(_,i)=>i),bits=m=>[0,1,2,3].filter(i=>m&(1<<i)),pop=m=>bits(m).length;
const sub=m=>masks.filter(x=>(x&m)===x);
function fixture(seed,layout,limit,deadline){
 const known=layout===0?1:0,unknown=layout===0?6:7,pending=ALL^(known|unknown);
 const expired=deadline?(1<<((seed+1)%4))&~known:0;
 const jobs=Array.from({length:N},(_,i)=>({w:1+(seed*3+i*5)%9,d:[1+(seed+i)%3,1+(seed+2*i)%3],v:[1,1+(seed+i)%2]}));
 const states=sub(unknown).filter(m=>limit===0||pop(m)<=1).map(m=>known|m);
 const sum=(m,key,k)=>bits(m).reduce((s,i)=>s+(key==="w"?jobs[i].w:jobs[i][key][k]),0);
 return {known,unknown,pending,expired,jobs,states,W:masks.map(m=>sum(m,"w")),D:masks.map(m=>[sum(m,"d",0),sum(m,"d",1)]),V:masks.map(m=>[sum(m,"v",0),sum(m,"v",1)])};
}
function group(p,v,noise){
 const cells=new Map();
 for(const x of p.states)for(const e of [0,...(noise?bits(v).map(i=>1<<i):[])]){
 const seen=v&~e,positive=x&seen,key=seen+":"+positive;
 if(!cells.has(key))cells.set(key,{seen,positive,states:[]});
 cells.get(key).states.push(x);
 }
 return [...cells.values()];
}
function evaluate(p,cells,v,cap,fee,naive=false){
 const overhead=p.V[v].map(x=>x*fee),remaining=cap.map((x,k)=>x-overhead[k]);
 if(remaining.some(x=>x<0))return null;
 let score=Infinity,confirmed=Infinity,retry=0;const actions=[];
 for(const cell of cells){
 let union=0,intersection=ALL;for(const x of cell.states){union|=x;intersection&=x;}
 const allowed=(naive?(ALL&~p.known):(ALL&~union))&~p.expired;
 let chosen=-1,best=-1,bestConfirmed=-1;
 for(const a of sub(allowed)){
 if(p.D[a].some((d,k)=>d>remaining[k]))continue;
 let r=Infinity;for(const x of cell.states)r=Math.min(r,p.W[x|a]);
 const confirmedWeight=p.W[intersection|a];
 if(r>best||r===best&&confirmedWeight>bestConfirmed){chosen=a;best=r;bestConfirmed=confirmedWeight;}
 }
 assert(chosen>=0,"empty retry");
 actions.push({seen:cell.seen,positive:cell.positive,retry:chosen});
 score=Math.min(score,best);confirmed=Math.min(confirmed,bestConfirmed);retry=Math.max(retry,pop(chosen));
 }
 return {v,score,confirmed,retry,actions};
}
function solve(p,cap,mode,fee,noise){
 if(mode==="naive"){
 // Incorrect comparator plans as though unknown were all incomplete; freeze that mask for replay.
 const q={...p,states:[p.known]};return evaluate(q,group(q,0,0),0,cap,0,true);
 }
 const vs=mode==="blind"?[0]:mode==="ideal"?[p.unknown]:sub(p.unknown);
 let best=null;for(const v of vs){
 const x=evaluate(p,group(p,v,mode==="ideal"?0:noise),v,cap,mode==="ideal"?0:fee);if(!x)continue;
 if(!best||x.score>best.score||x.score===best.score&&x.confirmed>best.confirmed||x.score===best.score&&x.confirmed===best.confirmed&&pop(v)<pop(best.v))best=x;
 }
 assert(best,"empty verification feasible");return best;
}
function audit(p,cap,mode,fee,noise,q){
 let visits=0,duplicates=0,worst=Infinity,confirmed=Infinity,unresolved=0;
 for(const cell of group(p,q.v,mode==="ideal"?0:noise)){
 const a=q.actions.find(a=>a.seen===cell.seen&&a.positive===cell.positive);assert(a,"missing observation branch");
 let certain=ALL;for(const x of cell.states)certain&=x;
 const overhead=p.V[q.v].map(x=>x*(mode==="ideal"||mode==="blind"||mode==="naive"?0:fee));
 for(const x of cell.states){
 visits++;assert(!(a.retry&p.expired),"expired retry");assert(p.D[a.retry].every((d,k)=>d+overhead[k]<=cap[k]),"capacity");
 const duplicate=a.retry&x;duplicates+=Number(!!duplicate);
 const complete=x|a.retry;
 // In the unsafe comparator, attempts involving previously completed obligations receive no extra credit.
 const confirmedMask=certain|a.retry,unconfirmed=complete&~confirmedMask,incomplete=ALL&~complete;
 assert((confirmedMask&unconfirmed)===0&&(confirmedMask&incomplete)===0&&(unconfirmed&incomplete)===0&&(confirmedMask|unconfirmed|incomplete)===ALL,"partition");
 worst=Math.min(worst,p.W[complete]);confirmed=Math.min(confirmed,p.W[confirmedMask]);unresolved=Math.max(unresolved,pop(ALL&~confirmedMask));
 }
 }
 if(mode!=="naive"){assert(!duplicates,"duplicate");assert(worst===q.score&&confirmed===q.confirmed,"witness");}
 return {visits,duplicates,worst,confirmed,unresolved};
}
// Independent reference enumerates verifier subsets, reconstructs observations directly, and tests every retry mask.
function direct(p,cap,fee,noise){
 let best=-1,visits=0;
 for(let v=0;v<=15;v++){
 if(v&~p.unknown)continue;let c=cap.slice();for(let i=0;i<4;i++)if(v&(1<<i))for(let k=0;k<2;k++)c[k]-=fee*p.jobs[i].v[k];
 if(c.some(x=>x<0))continue;
 const observed={};
 for(const x of p.states)for(let erased=0;erased<=15;erased++){
 if(erased&~v||pop(erased)>(noise?1:0))continue;
 const visible=v^erased,k=visible+":"+(x&visible);(observed[k]??=[]).push(x);
 }
 let worst=Infinity;
 for(const states of Object.values(observed)){
 let top=-1;
 for(let a=0;a<16;a++){
 visits++;if(a&p.expired||states.some(x=>x&a))continue;
 let d=[0,0];for(let i=0;i<4;i++)if(a&(1<<i)){d[0]+=p.jobs[i].d[0];d[1]+=p.jobs[i].d[1];}
 if(d[0]>c[0]||d[1]>c[1])continue;
 let w=Infinity;for(const x of states){let z=0;for(let i=0;i<4;i++)if((x|a)&(1<<i))z+=p.jobs[i].w;w=Math.min(w,z);}
 top=Math.max(top,w);
 }
 worst=Math.min(worst,top);
 }
 best=Math.max(best,worst);
 }
 return {best,visits};
}
const tally={contexts:0,optimizations:0,replayEvents:0,ordering:0,referenceCases:0,referenceCandidates:0,naiveDuplicateContexts:0,naiveDuplicateEvents:0,paidGain:0,erasureLoss:0,freeGain:0,idealGap:0,paidUsesVerification:0,paidConfirmedGap:0,paidFullClosure:0,maxPaidGain:0,maxErasureLoss:0};
const strata={},examples=[];
for(let seed=0;seed<256;seed++)for(let layout=0;layout<2;layout++)for(let limit=0;limit<2;limit++)for(let deadline=0;deadline<2;deadline++){
 const p=fixture(seed,layout,limit,deadline);
 for(const c0 of [2,3,4,5,6,7])for(const c1 of [2,3,4,5,6,7])for(const fee of [1,2]){
 const cap=[c0,c1],spec=[["naive",0,0],["blind",0,0],["verify",0,0],["verify",fee,0],["verify",fee,1],["ideal",0,0]];
 const q=spec.map(([m,f,n])=>solve(p,cap,m,f,n));const a=spec.map(([m,f,n],i)=>audit(p,cap,m,f,n,q[i]));
 tally.contexts++;tally.optimizations+=6;tally.replayEvents+=a.reduce((s,v)=>s+v.visits,0);
 const [naive,blind,free,paid,erased,ideal]=q;
 assert(blind.score<=erased.score&&erased.score<=paid.score&&paid.score<=free.score&&free.score===ideal.score,"information/cost ordering");tally.ordering+=5;
 tally.naiveDuplicateContexts+=Number(a[0].duplicates>0);tally.naiveDuplicateEvents+=a[0].duplicates;
 tally.paidGain+=Number(paid.score>blind.score);tally.erasureLoss+=Number(erased.score<paid.score);tally.freeGain+=Number(free.score>blind.score);tally.idealGap+=Number(ideal.score>paid.score);tally.paidUsesVerification+=Number(paid.v!==0);tally.paidConfirmedGap+=Number(a[3].confirmed<a[3].worst);tally.paidFullClosure+=Number(a[3].unresolved===0);tally.maxPaidGain=Math.max(tally.maxPaidGain,paid.score-blind.score);tally.maxErasureLoss=Math.max(tally.maxErasureLoss,paid.score-erased.score);
 if(seed===0&&c0===4&&c1===4){for(const [n,i] of [[0,3],[1,4]]){const d=direct(p,cap,fee,n);assert(d.best===q[i].score,"direct");tally.referenceCases++;tally.referenceCandidates+=d.visits;}}
 const k=[layout,limit,deadline,c0,c1,fee].join(":");const s=strata[k]??={contexts:0,paidGain:0,erasureLoss:0,duplicateRisk:0,idealGap:0};s.contexts++;s.paidGain+=Number(paid.score>blind.score);s.erasureLoss+=Number(erased.score<paid.score);s.duplicateRisk+=Number(a[0].duplicates>0);s.idealGap+=Number(ideal.score>paid.score);
 if(paid.score>blind.score&&examples.length<8)examples.push({seed,layout,limit,deadline,cap,fee,states:p.states,scores:q.map(v=>v.score),witnesses:q,audit:a});
 }}
return {status:"synthetic uncertain completion and verification model",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
