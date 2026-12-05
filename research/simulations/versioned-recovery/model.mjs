// Run node model.mjs to reproduce the parsed summary.
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)};
const modes=[{name:"snapshot"},{name:"currentAuthority",auth:true},{name:"versionFence",auth:true,version:true},{name:"epochKey",auth:true,version:true,key:"epoch"},{name:"stableStepKey",auth:true,version:true,key:"step"},{name:"generationKey",auth:true,version:true,key:"generation"},{name:"generationGuard",auth:true,version:true,key:"generation",dependency:true},{name:"generationGuardClosure",auth:true,version:true,key:"generation",dependency:true,closure:true}];
// A prerequisite A and a dependent B, each of which can be active in one of two generations.
// Reauthorization opens generation 2 after generation 1 has been withdrawn; it does not
// authorize an in-flight generation-1 request. Version change is separate from reauthorization.
const init=()=>({epoch:1,version:0,authorized:1,a:0,b:0,hist:0,keys:0,ack:0,closed:0,stale:0,wrongVersion:0,broken:0,duplicates:0,wrongReceipt:0,falseClose:0,tries:[0,0,0,0],pending:[0,0,0,0]});
const signature=s=>[s.epoch,s.version,s.authorized,s.a,s.b,s.hist,s.keys,s.ack,s.closed,s.stale,s.wrongVersion,s.broken,s.duplicates,s.wrongReceipt,s.falseClose,...s.tries,...s.pending].join(",");
const clone=s=>({...s,tries:s.tries.slice(),pending:s.pending.slice()});
const bit=(g,i)=>1<<((g-1)*2+i);
function next(s,m,bounds){
 const out=[];const emit=(event,fn)=>{const t=clone(s);fn(t);out.push({event,t});};
 if(s.authorized)emit("withdraw",t=>{t.authorized=0;});
 if(!s.authorized&&s.epoch===1&&bounds.reauthorize)emit("reauthorize generation 2",t=>{t.epoch=2;t.authorized=1;t.closed=0;});
 if(!s.version&&bounds.revise)emit("revise dependency contract",t=>{t.version=1;t.closed=0;});
 // Contract v0: B depends on any active A. Contract v1: B needs same-generation A.
 if(s.authorized){
 const g=s.epoch;
 for(let i=0;i<2;i++){
 const j=(g-1)*2+i;
 if(!s.pending[j]&&s.tries[j]<bounds.attempts)emit(`send ${g}/${i}`,t=>{t.pending[j]=1+t.version;t.tries[j]++;});
 }
 }
 for(let j=0;j<4;j++)if(s.pending[j]){
 const g=1+(j>>1),i=j%2,v=s.pending[j]-1,k=bit(g,i);
 if(bounds.drop)emit(`drop ${g}/${i}`,t=>{t.pending[j]=0;});
 emit(`deliver ${g}/${i}`,t=>{
 t.pending[j]=0;
 if(m.auth&&!t.authorized)return;
 if(m.version&&(g!==t.epoch||v!==t.version))return;
 const key=m.key==="step"?1<<i:m.key==="epoch"?1<<((t.epoch-1)*2+i):m.key==="generation"?k:0;
 if(key&&(t.keys&key)){
 // Historical receipts can only substantiate the requested generation if it actually occurred.
 if(!(t.hist&k))t.wrongReceipt=1;
 t.ack|=k;return;
 }
 if(i===1&&m.dependency&&!(t.a&&(t.version===0||t.a===g)))return;
 if(i===0&&m.dependency&&t.b&&t.version===1&&t.b!==g)return;
 if(!t.authorized||g!==t.epoch)t.stale=1;
 if(v!==t.version)t.wrongVersion=1;
 if(t.hist&k)t.duplicates=1;
 t.hist|=k;t.keys|=key;
 if(i===0)t.a=g;else t.b=g;
 if(t.b&&(!t.a||(t.version===1&&t.a!==t.b)))t.broken=1;
 // Receipt loss modeled separately by branching the same delivery without acknowledgement below.
 t.ack|=k;
 });
 if(bounds.loss){
 const e=out[out.length-1],t=clone(e.t);t.ack=s.ack;out.push({event:`deliver ${g}/${i} lose receipt`,t});
 }
 }
 if(s.authorized&&!s.closed){
 const g=s.epoch,k=bit(g,0)|bit(g,1);
 if((s.ack&k)===k&&(!m.closure||(s.a===g&&s.b===g&&!s.pending.some(Boolean))))
 emit("declare current generation complete",t=>{t.closed=1;if(t.a!==g||t.b!==g)t.falseClose=1;});
 }
 return out;
}
const predicates={stale:s=>s.stale,wrongVersion:s=>s.wrongVersion,broken:s=>s.broken,duplicates:s=>s.duplicates,wrongReceipt:s=>s.wrongReceipt,falseClose:s=>s.falseClose,invalidCurrent:s=>s.b&&(!s.a||(s.version===1&&s.a!==s.b)),closedNotCurrent:s=>s.closed&&(s.a!==s.epoch||s.b!==s.epoch)};
function explore(m,b){
 const a=[init()],seen=new Map([[signature(a[0]),0]]),parents=[null],counts={},first={};let edges=0,assertions=0;
 for(let i=0;i<a.length;i++){
 const s=a[i];check(s.a<=2&&s.b<=2,"generation bounds");check(s.epoch===1||s.epoch===2,"epoch bounds");assertions+=2;
 for(const [k,p] of Object.entries(predicates))if(p(s)){counts[k]=(counts[k]||0)+1;if(first[k]===undefined)first[k]=i;}
 const n=next(s,m,b);edges+=n.length;
 for(const {event,t} of n){check((s.hist&t.hist)===s.hist&&(s.keys&t.keys)===s.keys&&t.epoch>=s.epoch&&t.version>=s.version,"monotone history");assertions++;
 const k=signature(t);if(seen.has(k))continue;seen.set(k,a.length);a.push(t);parents.push({i,event});}
 }
 const witnesses={};for(const [k,idx] of Object.entries(first)){let at=idx,path=[];while(parents[at]){path.push(parents[at].event);at=parents[at].i;}path.reverse();let s=init();for(const ev of path){const e=next(s,m,b).find(x=>x.event===ev);check(e,"replay");s=e.t;assertions++;}check(signature(s)===signature(a[idx])&&predicates[k](s),"witness");assertions++;witnesses[k]={path,state:s};}
 if(m.version){check(!counts.stale&&!counts.wrongVersion,"version fence");assertions+=2;}
 if(m.key==="generation"){check(!counts.duplicates&&!counts.wrongReceipt,"generation identity");assertions+=2;}
 if(m.closure){check(!counts.falseClose,"closure check");assertions++;}
 return {mode:m.name,b,states:a.length,edges,assertions,counts,witnesses};
}
const systems=[];
for(const m of modes)for(const attempts of [1,2])for(const reauthorize of [false,true])for(const revise of [false,true])for(const loss of [false,true])systems.push(explore(m,{attempts,reauthorize,revise,loss,drop:true}));
const totals=systems.reduce((a,s)=>({systems:a.systems+1,states:a.states+s.states,edges:a.edges+s.edges,assertions:a.assertions+s.assertions}),{systems:0,states:0,edges:0,assertions:0});
const full=systems.filter(s=>s.b.attempts===2&&s.b.reauthorize&&s.b.revise&&s.b.loss);
check(full.find(s=>s.mode==="stableStepKey").counts.wrongReceipt>0,"cross-generation alias");
check(full.find(s=>s.mode==="currentAuthority").counts.stale>0,"reauthorization stale");
check(full.find(s=>s.mode==="generationGuardClosure").counts.invalidCurrent>0,"revision can invalidate active state");
return {status:"finite synthetic versioned digital effects, not actual clinical care",totals,full,systems:systems.map(({witnesses,...r})=>r)};
}
console.log(JSON.stringify(experiment(),null,2));
