// Run node admission.mjs to reproduce the JSON summary.
function experiment(){
const assert=(x,m)=>{if(!x)throw Error(m)};
const pop=m=>{let n=0;while(m){m&=m-1;n++}return n};
const charge=m=>Number(!!(m&2))*2+Number(!!(m&4))*2+Number(!!(m&6));
const outages=[[0,3],[3,0],[3,3]],names=["strict","atomic","fixed","count"];
const triples=Array.from({length:27},(_,id)=>[id%3,Math.floor(id/3)%3,Math.floor(id/9)]);
const policies=Array.from({length:729},(_,id)=>{let n=id,a=[],m=1;for(let j=0;j<6;j++){a.push(n%3);m|=1<<(n%3);n=Math.floor(n/3)}return {id,a,m};});
function make(seed,hetero,gate,common,noise){
const rows=Array.from({length:3},(_,i)=>{
const base=7+(seed+2*i)%5,loss=[base,Math.max(0,base-5-(hetero?(seed+i)%3:0)),Math.max(0,base-5-(hetero?(seed+2*i+1)%3:0))];
const d=hetero?[[0,0],[1+(seed+i)%2,2+(seed+2*i)%2],[2+(seed+i)%2,1+(seed+2*i)%2]]:[[0,0],[1,3],[3,1]];
const ok=Array.from({length:3},(_,f)=>[true,!gate||(seed+3*i+2*f)%11>=2,!gate||(seed+5*i+3*f)%11>=2]);
return {loss,d,ok};
});
const events=[];
for(let f=0;f<(common?3:2);f++)for(let y=0;y<8;y++){
const e=f===0?pop(y):f===1?3-pop(y):Math.min(pop(y),3-pop(y));if(e<=noise)events.push({f,y});
}
return {rows,events};
}
function assess(p,f,a,cap,reserve,stale=0){
let d=[0,0],r=0,w=0;
for(let i=0;i<3;i++){const row=p.rows[i],x=a[i];if(!row.ok[f][x])return null;const t=row.loss[x]-Math.min(...row.loss.filter((_,j)=>row.ok[f][j]));r+=t;w=Math.max(w,t);d[0]+=row.d[x][0];d[1]+=row.d[x][1];}
if(d.some((v,k)=>v>cap-reserve-outages[f][k]-stale))return null;
return {r,w,d};
}
function decide(p,f,a,cap,reserve,mode){
const offered=a.reduce((n,x)=>n+Number(x!==0),0);
if(mode==="strict"){const q=assess(p,f,a,cap,reserve);return q?{...q,actual:a.slice(),rejected:0}:null}
let actual=[0,0,0],v=assess(p,f,actual,cap,reserve);if(!v)return null;
if(mode==="atomic"){const x=assess(p,f,a,cap,reserve);if(x){actual=a.slice();v=x}}
else if(mode==="fixed"){
for(let i=0;i<3;i++){const next=actual.slice();next[i]=a[i];const x=assess(p,f,next,cap,reserve);if(x){actual=next;v=x;}}
}else{
let best=-1;
for(let m=0;m<8;m++){
const next=a.map((x,i)=>m&(1<<i)?x:0),n=next.filter(x=>x!==0).length,x=assess(p,f,next,cap,reserve);
if(x&&n>best){best=n;actual=next;v=x;}
}}
return {...v,actual,rejected:offered-actual.filter(x=>x!==0).length};
}
function makeCache(p,cap,reserve){
return names.map(mode=>Array.from({length:3},(_,f)=>triples.map(a=>decide(p,f,a,cap,reserve,mode))));
}
function profile(p,q,table,mode){
let r=0,w=0,rejected=0;
for(const e of p.events){let id=0;for(let i=0;i<3;i++)id+=q.a[2*i+((e.y>>i)&1)]*3**i;const x=table[mode][e.f][id];if(!x)return null;r=Math.max(r,x.r);w=Math.max(w,x.w);rejected=Math.max(rejected,x.rejected);}
return {r,w,rejected};
}
function optimize(bank,budget,menu,mode){
let best=null;
for(const q of bank){if(pop(q.m)>menu||charge(q.m)>budget)continue;const v=q.v[mode];if(!v)continue;
if(!best||v.r<best.r||v.r===best.r&&v.rejected<best.rejected||v.r===best.r&&v.rejected===best.rejected&&v.w<best.w)best={id:q.id,...v};
}
return best;
}
function audit(p,q,cap,reserve,mode,budget,menu){
const a=policies[q.id],used=new Set(a.a);used.add(0);assert(used.size<=menu&&charge(a.m)<=budget,"prepared fallback union");
let r=0,w=0,rejected=0,staleViolations=0,events=0;
for(const e of p.events){
const proposals=Array.from({length:3},(_,i)=>a.a[2*i+((e.y>>i)&1)]),x=decide(p,e.f,proposals,cap,reserve,mode);assert(x,"decision missing");
const d=[0,0];let loss=0,worst=0,n=0;
for(let i=0;i<3;i++){const v=x.actual[i],row=p.rows[i];assert(v===0||v===proposals[i],"unprepared substitution");assert(row.ok[e.f][v],"eligibility");n+=Number(proposals[i]!==0&&v===0);const t=row.loss[v]-Math.min(...row.loss.filter((_,j)=>row.ok[e.f][j]));loss+=t;worst=Math.max(worst,t);d[0]+=row.d[v][0];d[1]+=row.d[v][1];}
assert(d.every((v,k)=>v<=cap-reserve-outages[e.f][k]),"capacity");assert(loss===x.r&&worst===x.w&&n===x.rejected,"replay mismatch");r=Math.max(r,loss);w=Math.max(w,worst);rejected=Math.max(rejected,n);
staleViolations+=Number(d.some((v,k)=>v>cap-reserve-outages[e.f][k]-1));events++;
}
assert(r===q.r&&w===q.w&&rejected===q.rejected,"profile");return {events,staleViolations};
}
function direct(p,cap,reserve,budget,menu,mode){
let best=Infinity,visits=0;
for(let id=0;id<729;id++){const q=policies[id];if(pop(q.m)>menu||charge(q.m)>budget)continue;visits++;let worst=0;
for(const e of p.events){const a=Array.from({length:3},(_,i)=>q.a[2*i+((e.y>>i)&1)]),v=decide(p,e.f,a,cap,reserve,mode);if(!v){worst=Infinity;break}worst=Math.max(worst,v.r);}
best=Math.min(best,worst);
}return {best,visits};
}
const tally={fixtures:0,contexts:0,optimizations:0,profiles:0,witnesses:0,infeasible:0,replayEvents:0,ordering:0,referenceCases:0,referenceCandidates:0,atomicGain:0,fixedGain:0,countGain:0,fixedBeatsAtomic:0,countBeatsFixed:0,fixedBeatsCount:0,staleStrict:0,staleAtomic:0,staleFixed:0,staleCount:0,maxFixedGain:0,maxCountGain:0};
const strata={},examples=[];
for(let seed=0;seed<32;seed++)for(let hetero=0;hetero<2;hetero++)for(let gate=0;gate<2;gate++)for(let common=0;common<2;common++)for(const noise of [0,1,3]){
const p=make(seed,hetero,gate,common,noise);tally.fixtures++;
for(const cap of [4,5,6,7])for(const reserve of [0,1]){
const table=makeCache(p,cap,reserve),bank=policies.map(q=>({...q,v:names.map((_,j)=>profile(p,q,table,j))}));tally.profiles+=bank.length;
for(const budget of [3,5,7])for(const menu of [2,3]){
const qs=names.map((_,j)=>optimize(bank,budget,menu,j));tally.contexts++;tally.optimizations+=4;
const [s,a,f,c]=qs.map(q=>q?q.r:Infinity);
assert(a<=s&&f<=s&&c<=s,"guard can reproduce feasible strict policy");tally.ordering+=3;
for(let j=0;j<4;j++){const q=qs[j];if(q){const v=audit(p,q,cap,reserve,names[j],budget,menu);tally.witnesses++;tally.replayEvents+=v.events;tally["stale"+["Strict","Atomic","Fixed","Count"][j]]+=Number(v.staleViolations>0);}else tally.infeasible++;
if(seed===0&&cap===5&&budget===5&&menu===3&&noise===1){const z=direct(p,cap,reserve,budget,menu,names[j]);assert(z.best===(q?q.r:Infinity),"direct mismatch");tally.referenceCases++;tally.referenceCandidates+=z.visits;}}
tally.atomicGain+=Number(a<s);tally.fixedGain+=Number(f<s);tally.countGain+=Number(c<s);tally.fixedBeatsAtomic+=Number(f<a);tally.countBeatsFixed+=Number(c<f);tally.fixedBeatsCount+=Number(f<c);
if(Number.isFinite(s)&&Number.isFinite(f))tally.maxFixedGain=Math.max(tally.maxFixedGain,s-f);if(Number.isFinite(s)&&Number.isFinite(c))tally.maxCountGain=Math.max(tally.maxCountGain,s-c);
const key=[hetero,gate,common,noise,cap,reserve,budget,menu].join(":");const row=strata[key]??={contexts:0,atomicGain:0,fixedGain:0,countGain:0};row.contexts++;row.atomicGain+=Number(a<s);row.fixedGain+=Number(f<s);row.countGain+=Number(c<s);
if((f<s||c<s)&&examples.length<10)examples.push({seed,hetero,gate,common,noise,cap,reserve,budget,menu,values:[s,a,f,c],witnesses:qs});
}}}
return {status:"synthetic verified-admission comparison",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
