// Run node adaptive.mjs to reproduce the JSON summary.
function experiment(){
const assert=(x,m)=>{if(!x)throw Error(m)};
const all=7,ms=Array.from({length:8},(_,m)=>m),bits=m=>[0,1,2].filter(i=>m&(1<<i)),sub=m=>ms.filter(x=>(x&m)===x),pc=m=>bits(m).length;
const modes=["blind","single","redundant","adaptive","commonFault","ideal"];
function make(seed,layout,limit,deadline){
 const unknown=layout?7:3,known=0,expired=deadline?1<<((seed+1)%3):0;
 const jobs=Array.from({length:3},(_,i)=>({w:1+(seed*5+3*i)%9,d:1+(seed+i)%3,v:1+(seed+2*i)%2}));
 const states=sub(unknown).filter(m=>!limit||pc(m)<=1);
 const W=ms.map(m=>bits(m).reduce((s,i)=>s+jobs[i].w,0)),D=ms.map(m=>bits(m).reduce((s,i)=>s+jobs[i].d,0)),V=ms.map(m=>bits(m).reduce((s,i)=>s+jobs[i].v,0));
 return {unknown,known,expired,jobs,states,W,D,V};
}
// One recorded reading for a selected subset: exact, or at most one flipped bit.
// Expanded two-round fault support permits one flipped bit in each round, including newly queried bits.
function readings(state,mask,err){
 const truth=state&mask;return err?[truth,...bits(mask).map(i=>truth^(1<<i))]:[truth];
}
function firstGroups(p,v,mode){
 const groups=new Map();
 for(const x of p.states)for(const y of readings(x,v,mode!=="ideal"&&mode!=="blind")){
 if(!groups.has(y))groups.set(y,[]);groups.get(y).push(x);
 }return groups;
}
function finalGroups(xs,v,y,z,mode){
 const groups=new Map();
 for(const x of xs){
 const vals=mode==="commonFault"?readings(x,z,true):[x&z];
 // Expanded second-round support permits an arbitrary single flipped bit, including an unseen bit.
 for(const w of vals){if(!groups.has(w))groups.set(w,[]);groups.get(w).push(x);}
 }return groups;
}
function chooseRetry(p,xs,capacity){
 let u=0,inter=all;for(const x of xs){u|=x;inter&=x;}
 let best=null;for(const a of sub(all&~u&~p.expired)){if(p.D[a]>capacity)continue;
 const r=Math.min(...xs.map(x=>p.W[x|a])),confirmed=p.W[inter|a];
 if(!best||r>best.r||r===best.r&&confirmed>best.confirmed)best={a,r,confirmed};
 }return best;
}
function solve(p,cap,fee,mode){
 let best=null;
 const first=mode==="blind"?[0]:mode==="ideal"?[p.unknown]:sub(p.unknown);
 for(const v of first){
 const used=mode==="ideal"?0:fee*p.V[v];if(used>cap)continue;
 const branches=[];let worst=Infinity;let maxSpend=used;
 for(const [y,xs] of firstGroups(p,v,mode)){
 let bestBranch=null;
 const zs=mode==="adaptive"||mode==="commonFault"?sub(p.unknown):mode==="redundant"?[v]:[0];
 for(const z of zs){
 const cost=used+fee*p.V[z];if(cost>cap)continue;
 let score=Infinity;const final=[];
 for(const [w,ys] of finalGroups(xs,v,y,z,mode)){
 const a=chooseRetry(p,ys,cap-cost);assert(a,"empty retry");score=Math.min(score,a.r);final.push({w,a:a.a});
 }
 if(!bestBranch||score>bestBranch.score||score===bestBranch.score&&cost<bestBranch.cost)bestBranch={y,z,cost,score,final};
 }
 // Fixed redundant reading may be unaffordable for some v; reject this first stage.
 if(!bestBranch){worst=-1;break;}
 branches.push(bestBranch);worst=Math.min(worst,bestBranch.score);maxSpend=Math.max(maxSpend,bestBranch.cost);
 }
 if(worst>=0&&(!best||worst>best.score||worst===best.score&&maxSpend<best.maxSpend))best={v,score:worst,maxSpend,branches};
 }assert(best,"zero first/second observation");return best;
}
function replay(p,cap,fee,mode,q){
 let worst=Infinity,visits=0,maxSpend=0,uncertain=0;
 for(const x of p.states){
 for(const y of readings(x,q.v,mode!=="ideal"&&mode!=="blind")){
 const b=q.branches.find(b=>b.y===y);assert(b,"first branch");
 const vals=mode==="commonFault"?readings(x,b.z,true):[x&b.z];
 for(const w of vals){
 const f=b.final.find(f=>f.w===w);assert(f,"second branch");const a=f.a;
 assert(!(a&x)&&!(a&p.expired),"hard duplicate/expiry");
 const cost=(mode==="ideal"?0:fee*p.V[q.v])+fee*p.V[b.z];assert(cost+p.D[a]<=cap,"capacity");maxSpend=Math.max(maxSpend,cost);
 const complete=x|a,pending=all&~complete;assert(!(complete&pending)&&(complete|pending)===all,"partition");worst=Math.min(worst,p.W[complete]);visits++;
 if(pending)uncertain++;
 }}
 }assert(worst===q.score&&maxSpend===q.maxSpend,"replay objective");return {visits,uncertain};
}
// Direct exact reference: enumerate all first choices and all independent second-stage masks/retries
// using explicit bit-by-bit construction of compatible true states, without primary group helpers.
function reference(p,cap,fee,common){
 let optimum=-1,visits=0;
 for(let v=0;v<8;v++){
 if(v&~p.unknown||fee*p.V[v]>cap)continue;let worst=Infinity;
 for(let y=0;y<8;y++){
 if(y&~v)continue;
 const xs=p.states.filter(x=>pc((x&v)^y)<=1);if(!xs.length)continue;
 let top=-1;
 for(let z=0;z<8;z++){
 if(z&~p.unknown||fee*(p.V[v]+p.V[z])>cap)continue;
 let value=Infinity;
 for(let w=0;w<8;w++){
 if(w&~z)continue;
 const ys=xs.filter(x=>w===(x&z)||common&&pc((x&z)^w)<=1);if(!ys.length)continue;
 let gain=-1;
 for(let a=0;a<8;a++){
 visits++;if(a&p.expired||ys.some(x=>x&a)||p.D[a]+fee*(p.V[v]+p.V[z])>cap)continue;
 let weight=Infinity;for(const x of ys){let s=0;for(let i=0;i<3;i++)if((x|a)&(1<<i))s+=p.jobs[i].w;weight=Math.min(weight,s);}
 gain=Math.max(gain,weight);
 }value=Math.min(value,gain);
 }top=Math.max(top,value);
 }worst=Math.min(worst,top);
 }optimum=Math.max(optimum,worst);
 }return {optimum,visits};
}
const tally={contexts:0,optimizations:0,replayEvents:0,ordering:0,referenceCases:0,referenceCandidates:0,singleGain:0,redundantGain:0,adaptiveGain:0,commonFaultLoss:0,adaptiveBeatsRedundant:0,idealGap:0,maxAdaptiveGain:0,maxCommonFaultLoss:0,expandedBlindEqual:0};
const strata={},examples=[];
for(let seed=0;seed<128;seed++)for(let layout=0;layout<2;layout++)for(let limit=0;limit<2;limit++)for(let deadline=0;deadline<2;deadline++){
 const p=make(seed,layout,limit,deadline);
 for(let cap=2;cap<=12;cap++)for(const fee of [1,2]){
 const q=modes.map(m=>solve(p,cap,fee,m)),v=q.map(x=>x.score);
 for(let i=0;i<modes.length;i++)tally.replayEvents+=replay(p,cap,fee,modes[i],q[i]).visits;
 const [b,s,r,a,c,o]=v;
 // Redundant and single are not nested; adaptive can reproduce both. Common-fault support expands adaptive.
 assert(b<=s&&b<=r&&s<=a&&r<=a&&c<=a&&b<=c&&a<=o,"inclusion");tally.ordering+=7;
 assert(c===b,"all-zero indistinguishability");tally.expandedBlindEqual++;tally.ordering++;
 tally.contexts++;tally.optimizations+=6;tally.singleGain+=Number(s>b);tally.redundantGain+=Number(r>b);tally.adaptiveGain+=Number(a>b);tally.commonFaultLoss+=Number(c<a);tally.adaptiveBeatsRedundant+=Number(a>r);tally.idealGap+=Number(o>a);tally.maxAdaptiveGain=Math.max(tally.maxAdaptiveGain,a-b);tally.maxCommonFaultLoss=Math.max(tally.maxCommonFaultLoss,a-c);
 if(seed===0&&cap===6){for(const [common,i] of [[false,3],[true,4]]){const z=reference(p,cap,fee,common);assert(z.optimum===v[i],"direct reference");tally.referenceCases++;tally.referenceCandidates+=z.visits;}}
 const k=[layout,limit,deadline,cap,fee].join(":");const srow=strata[k]??={contexts:0,adaptiveGain:0,commonFaultLoss:0,idealGap:0};srow.contexts++;srow.adaptiveGain+=Number(a>b);srow.commonFaultLoss+=Number(c<a);srow.idealGap+=Number(o>a);
 if(a>b&&examples.length<6)examples.push({seed,layout,limit,deadline,cap,fee,states:p.states,scores:v,witnesses:q});
 }}
return {status:"synthetic adaptive confirmation with expanded second-round fault support",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
