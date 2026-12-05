// Run node model.mjs to reproduce the JSON summary.
function experiment(){
const assert=(x,m)=>{if(!x)throw Error(m)};
const all=7,ms=Array.from({length:8},(_,m)=>m),bits=m=>[0,1,2].filter(i=>m&(1<<i));
const layouts={chain:[0,1,2],fork:[0,1,1],join:[0,0,3]};
const modes=[{name:"snapshotSent",sendClose:true},{name:"snapshotReceipt"},{name:"receiverGuard",guard:true},{name:"withdrawalGuard",guard:true,forwardGate:true},{name:"reconciled",guard:true,forwardGate:true,query:true,verifyClose:true}];
function valid(x,req){return bits(x).every(i=>(x&req[i])===req[i]);}
function init(active,req,irreversible){const pending=bits(all^active).reduce((m,i)=>(active&req[i])===req[i]?m|(1<<i):m,0);return {active,ever:active,comp:0,ack:0,sent:0,known:active,pending,closed:0,revoked:0,late:0,bad:0,stale:0,tries:[0,0,0],phase:[0,0,0],queries:0};}
const signature=s=>[s.active,s.ever,s.comp,s.ack,s.sent,s.known,s.pending,s.closed,s.revoked,s.late,s.bad,s.stale,...s.tries,...s.phase,s.queries].join(",");
const clone=s=>({...s,tries:s.tries.slice(),phase:s.phase.slice()});
function next(s,mode,req,irr,b){
 const out=[];const emit=(event,fn)=>{const t=clone(s);fn(t);out.push({event,t});};
 const children=Array.from({length:3},(_,i)=>bits(all).reduce((m,j)=>req[j]&(1<<i)?m|(1<<j):m,0));
 const target=s.known&~irr;
 // Snapshot closure is only attempted when all known reversible targets are accounted for.
 // Reconciled closure checks actual residual, no pending messages, and no outstanding responses.
 const evidence=mode.sendClose?s.sent:s.ack;
 if(!s.closed&&(mode.verifyClose?!(s.active&~irr)&&!s.pending&&s.phase.every(x=>x===0):(target&evidence)===target))
 emit("declare reversible cleanup complete",t=>{t.closed=1;});
 if(b.revoke&&!s.revoked)emit("withdraw compensation authority",t=>{t.revoked=1;});
 for(const i of bits(s.pending)){
 const bit=1<<i;
 if(b.drop)emit(`forward ${i} dropped`,t=>{t.pending&=~bit;});
 emit(`forward ${i} delivered`,t=>{t.pending&=~bit;if(mode.forwardGate)return; // all forward authority withdrawn before initial state
 if((t.active&req[i])!==req[i]){t.bad|=bit;}t.active|=bit;t.ever|=bit;t.late|=bit;});
 }
 if(mode.query&&!s.closed&&s.queries<b.queries)emit("query current active effects",t=>{t.known=t.active;t.queries++;});
 for(let i=0;i<3;i++){
 const bit=1<<i,remaining=target&~evidence;
 if(!s.closed&&!s.revoked&&(remaining&bit)&&!(s.phase[i])&&s.tries[i]<b.attempts&&!(children[i]&s.known&~evidence))
 emit(`compensation ${i} send`,t=>{t.sent|=bit;t.tries[i]++;t.phase[i]=1;});
 if(s.phase[i]===1){
 if(b.drop)emit(`compensation ${i} dropped`,t=>{t.phase[i]=0;});
 emit(`compensation ${i} delivered`,t=>{
 if(t.comp&bit){t.phase[i]=2;return;} // duplicate receives historical success only
 if(mode.guard&&(t.revoked||!(t.active&bit)||(children[i]&t.active))){t.phase[i]=3;return;}
 if(t.revoked)t.stale|=bit;
 if(!(t.active&bit)||(children[i]&t.active))t.bad|=bit;
 // Absent-effect compensation produces no removal and cannot acknowledge a fictitious effect.
 if(!(t.active&bit)){t.phase[i]=3;return;}
 t.active&=~bit;t.comp|=bit;t.phase[i]=2;
 });
 }
 if(s.phase[i]>=2){
 emit(`compensation ${i} receive response`,t=>{if(t.phase[i]===2)t.ack|=bit;t.phase[i]=0;});
 if(b.loss)emit(`compensation ${i} lose response`,t=>{t.phase[i]=0;});
 }
 }
 return out;
}
const predicates={falseCleanup:(s,irr)=>!!s.closed&&!!(s.active&~irr),broken:s=>!!s.bad,staleComp:s=>!!s.stale,lateForward:s=>!!s.late,unconfirmed:s=>s.comp!==s.ack,irreversibleResidual:(s,irr)=>!!(s.active&irr),openResidual:(s,irr)=>!s.closed&&!!(s.active&~irr)};
function explore(mode,layout,initial,irr,b){
 const req=layouts[layout],a=[init(initial,req,irr)],seen=new Map([[signature(a[0]),0]]),parents=[null],counts={},first={};let edges=0,assertions=0;
 const terminal={total:0,closed:0,falseCleanup:0,openResidual:0,unconfirmed:0};
 for(let i=0;i<a.length;i++){
 const s=a[i];assert((s.ack&s.comp)===s.ack,"ack sound");assert(!(s.comp&irr),"irreversibility");assert((s.active|s.comp)===s.ever&&!(s.active&s.comp),"history conservation");assertions+=3;
 for(const [name,p] of Object.entries(predicates))if(p(s,irr)){counts[name]=(counts[name]||0)+1;if(first[name]===undefined)first[name]=i;}
 const n=next(s,mode,req,irr,b);edges+=n.length;
 if(!n.length){terminal.total++;terminal.closed+=s.closed;for(const k of ["falseCleanup","openResidual","unconfirmed"])terminal[k]+=Number(predicates[k](s,irr));}
 for(const {event,t} of n){assert((s.ever&t.ever)===s.ever&&(s.comp&t.comp)===s.comp&&(s.ack&t.ack)===s.ack,"monotone history");assertions++;const k=signature(t);if(seen.has(k))continue;seen.set(k,a.length);a.push(t);parents.push({i,event});}
 }
 const witnesses={};for(const [name,idx] of Object.entries(first)){let at=idx,path=[];while(parents[at]){path.push(parents[at].event);at=parents[at].i;}path.reverse();let s=init(initial,req,irr);for(const ev of path){const edge=next(s,mode,req,irr,b).find(x=>x.event===ev);assert(edge,"replay");s=edge.t;assertions++;}assert(signature(s)===signature(a[idx])&&predicates[name](s,irr),"endpoint");assertions++;witnesses[name]={path,state:s};}
 if(mode.guard){assert(!counts.staleComp,"comp authority");assertions++;}
 if(mode.forwardGate){assert(!counts.lateForward&&!counts.broken,"withdrawal and dependency");assertions+=2;}
 if(mode.verifyClose){assert(!counts.falseCleanup,"verified closure");assertions++;}
 return {mode:mode.name,layout,initial,irr,b,states:a.length,edges,assertions,counts,terminal,witnesses};
}
const systems=[];
for(const m of modes)for(const l of Object.keys(layouts))for(const initial of ms.filter(x=>valid(x,layouts[l])))for(const irr of [0,4])for(const attempts of [1,2])for(const loss of [false,true])for(const revoke of [false,true])systems.push(explore(m,l,initial,irr,{attempts,loss,revoke,drop:true,queries:1}));
const totals=systems.reduce((a,s)=>({systems:a.systems+1,states:a.states+s.states,edges:a.edges+s.edges,assertions:a.assertions+s.assertions}),{systems:0,states:0,edges:0,assertions:0});
const full=systems.filter(s=>s.layout==="chain"&&s.initial===3&&s.irr===0&&s.b.attempts===2&&s.b.loss&&s.b.revoke);
assert(full.find(s=>s.mode==="snapshotReceipt").counts.broken,"snapshot counterexample");
assert(full.find(s=>s.mode==="receiverGuard").counts.falseCleanup,"late forward or stale snapshot");
return {status:"bounded synthetic interrupted compensation",totals,full,systems:systems.map(({witnesses,...r})=>r)};
}
console.log(JSON.stringify(experiment(),null,2));
