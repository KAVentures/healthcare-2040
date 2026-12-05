// Run node model.mjs to reproduce the summary.
function experiment(guarded=false){
const check=(x,m)=>{if(!x)throw Error(m)},ms=Array.from({length:16},(_,i)=>i),bits=x=>[0,1,2,3].filter(i=>x&(1<<i)),pc=ms.map(x=>bits(x).length),sub=ms.map(x=>ms.filter(y=>(x&y)===y)),members=Array.from({length:65536},(_,m)=>ms.filter(x=>m&(1<<x)));
const modes=["nominal","stutterExact","partialExact","partialCoarse","partialQuery","extendedQuery","overlapQuery"];
function fixture(seed,rev){let rng=(seed+7901)>>>0;function rnd(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return(rng>>>8)%n;}const graph=r=>{const a=[0,0,0,0];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(rnd(4)===0){const u=r?j:i,v=r?i:j;a[v]|=1<<u;}return a;};const old=graph(false),nw=graph(rev),d=ms.slice(0,4).map(()=>[1+rnd(3),1+rnd(3)]),v=ms.slice(0,4).map(()=>[1+rnd(3),1+rnd(3)]),sum=(m,a)=>[0,1].map(k=>bits(m).reduce((s,i)=>s+a[i][k],0));return {old,nw,d,v,D:ms.map(m=>sum(m,d)),V:ms.map(m=>sum(m,v))};}
const closed=(x,req)=>bits(x).every(i=>(x&req[i])===req[i]);
function config(p,x,l,f,s,h,arity){
 const caps=Array.from({length:4},(_,t)=>p.D[x].map((v,k)=>v+s-(t===1&&k===0?h:0))),floors=p.V[x].map(v=>Math.max(0,v-s));
 const valid=caps.map(c=>ms.reduce((m,z)=>m|((closed(z,p.old)&&(z&l)===l&&!(z&f)&&p.D[z].every((v,k)=>v<=c[k])&&p.V[z].every((v,k)=>v>=floors[k]))?1<<z:0),0));
 const target=ms.reduce((m,z)=>m|(closed(z,p.nw)?1<<z:0),0);
 return {p,x,l,f,s,h,arity,caps,floors,valid,target};
}
function options(mode){return {budget:mode==="nominal"?0:1,partial:mode!=="stutterExact",exact:mode==="nominal"||mode.endsWith("Exact"),query:mode.endsWith("Query"),overlap:mode==="overlapQuery",T:mode==="extendedQuery"?4:3};}
function outcomes(c,t,B,b,z,o){
 const valid=c.valid[t];if(z===-1||z===-2){if(B&~valid)return null;if(z===-2)return members[B].map(a=>({B:1<<a,b}));return [{B,b}];}
 const expected=guarded?z>>4:-1;z=guarded?z&15:z;
 let failures=0,rejected=0;
 for(const a of members[B]){
 if(guarded&&a!==expected){if(!(valid&(1<<a)))return null;rejected|=1<<a;continue;}
 const delta=a^z;if(pc[delta]>c.arity||!(valid&(1<<z)))return null;
 if(o.overlap&&c.p.D[a|z].some((v,k)=>v>c.caps[t][k]))return null;
 if(b&&delta){
 for(const mask of o.partial?sub[delta].filter(m=>m!==delta):[0]){
 const y=a^mask;if(!(valid&(1<<y)))return null;failures|=1<<y;
 }
 }
 }
 const out=[{B:1<<z,b}];if(rejected)out.push({B:rejected,b});if(failures){if(o.exact)for(const y of members[failures])out.push({B:1<<y,b:b-1});else out.push({B:failures,b:b-1});}return out;
}
function solve(c,mode){
 const o=options(mode),memo=new Map();let cells=0,actions=0;
 function rec(t,B,b){const key=[t,B,b].join(",");if(memo.has(key))return memo.get(key);cells++;
 if(t===o.T){const w=(B&~c.target)?null:{B,b};memo.set(key,w);return w;}
 for(const z of [-1,...(o.query?[-2]:[]),...(guarded?members[B].flatMap(a=>ms.map(z=>16*a+z)):ms)]){
 const branches=outcomes(c,t,B,b,z,o);if(!branches)continue;actions++;
 const children=[];let ok=true;for(const k of branches){const w=rec(t+1,k.B,k.b);if(!w){ok=false;break;}children.push({B:k.B,b:k.b,w});}
 if(ok){const w={z,children};memo.set(key,w);return w;}
 }
 memo.set(key,null);return null;
 }return {w:rec(0,1<<c.x,o.budget),cells,actions};
}
function audit(c,mode,w){const o=options(mode);let steps=0,leaves=0,ambiguous=0,queries=0;function walk(t,B,b,node){if(t===o.T){check(!(B&~c.target)&&node.B===B&&node.b===b,"terminal");leaves++;return;}const branches=outcomes(c,t,B,b,node.z,o);check(branches&&branches.length===node.children.length,"branches");ambiguous+=Number(members[B].length>1);queries+=Number(node.z===-2);for(let i=0;i<branches.length;i++){const a=branches[i],ch=node.children[i];check(a.B===ch.B&&a.b===ch.b,"history");steps++;walk(t+1,a.B,a.b,ch.w);}}walk(0,1<<c.x,o.budget,w);return {steps,leaves,ambiguous,queries};}
function reference(c,mode){
 const o=options(mode);
 function rec(t,states,b){
 if(t===o.T)return states.every(x=>closed(x,c.p.nw));
 const ok=x=>closed(x,c.p.old)&&(x&c.l)===c.l&&!(x&c.f)&&c.p.D[x].every((v,k)=>v<=c.caps[t][k]&&c.p.V[x][k]>=c.floors[k]);
 if(states.every(ok)){if(rec(t+1,states,b))return true;if(o.query&&states.every(a=>rec(t+1,[a],b)))return true;}
 for(const action of guarded?states.flatMap(a=>ms.map(z=>16*a+z)):ms){
 const expected=guarded?action>>4:-1,z=guarded?action&15:action,matched=guarded?states.filter(a=>a===expected):states,rejected=guarded?states.filter(a=>a!==expected):[];
 if(rejected.some(a=>!ok(a))||rejected.length&&!rec(t+1,rejected,b))continue;
 if(!ok(z)||matched.some(a=>bits(a^z).length>c.arity||o.overlap&&c.p.D[a|z].some((v,k)=>v>c.caps[t][k])))continue;
 const f=new Set();for(const a of matched)if(b&&a!==z)for(const y of ms)if(y!==z&&((y^a)&~(a^z))===0&&(o.partial||y===a))f.add(y);
 if([...f].some(a=>!ok(a))||!rec(t+1,[z],b))continue;
 if(!f.size||(o.exact?[...f].every(a=>rec(t+1,[a],b-1)):rec(t+1,[...f],b-1)))return true;
 }return false;
 }return rec(0,[c.x],o.budget);
}
const tally={fixtures:0,initials:0,contexts:0,searches:0,cells:0,actions:0,ordering:0,replays:0,replaySteps:0,leaves:0,ambiguousVisits:0,queryVisits:0,references:0,nominal:0,stutter:0,partial:0,coarse:0,query:0,extended:0,overlap:0,stutterLoss:0,partialLoss:0,ambiguityLoss:0,queryRescue:0,extensionRescue:0,overlapLoss:0};
const strata={},examples={};
for(let seed=0;seed<256;seed++)for(const rev of [false,true]){const p=fixture(seed,rev);tally.fixtures++;for(const x of ms.filter(x=>closed(x,p.old)&&!closed(x,p.nw))){tally.initials++;for(const l of [0,x&((seed*7+3)%16)])for(const f of [0,(15^x)&((seed*11+9)%16)])for(const s of [1,2,3])for(const h of [0,2])for(const arity of [1,2]){
 const c=config(p,x,l,f,s,h,arity),q=modes.map(m=>solve(c,m)),[nom,st,pa,co,qu,ex,ov]=q.map(a=>!!a.w);
 check((!st||nom)&&(!pa||st)&&(!co||qu)&&(!qu||pa)&&(!qu||ex)&&(!ov||qu),"inclusions");tally.ordering+=6;tally.contexts++;tally.searches+=7;
 for(let i=0;i<7;i++){const a=q[i];tally.cells+=a.cells;tally.actions+=a.actions;if(a.w){const z=audit(c,modes[i],a.w);tally.replays++;tally.replaySteps+=z.steps;tally.leaves+=z.leaves;tally.ambiguousVisits+=z.ambiguous;tally.queryVisits+=z.queries;}}
 const flags={nominal:nom,stutter:st,partial:pa,coarse:co,query:qu,extended:ex,overlap:ov,stutterLoss:nom&&!st,partialLoss:st&&!pa,ambiguityLoss:pa&&!co,queryRescue:qu&&!co,extensionRescue:ex&&!qu,overlapLoss:qu&&!ov};for(const [k,v] of Object.entries(flags))tally[k]+=Number(v);
 if(seed%128===0&&l===0&&f===0&&s===2&&h===2&&arity===2){for(let i=0;i<7;i++){check(reference(c,modes[i])===!!q[i].w,"direct");tally.references++;}}
 const k=[Number(rev),s,h,arity].join(":"),z=strata[k]??={contexts:0,nominal:0,stutter:0,partial:0,coarse:0,query:0,extended:0,overlap:0};z.contexts++;for(const k of ["nominal","stutter","partial","coarse","query","extended","overlap"])z[k]+=Number(flags[k]);
 for(const k of ["partialLoss","ambiguityLoss","queryRescue","extensionRescue","overlapLoss"])if(flags[k]&&!examples[k])examples[k]={seed,rev,x,l,f,s,h,arity,old:p.old,new:p.nw,demands:p.d,coverage:p.v,caps:c.caps,floors:c.floors,outcomes:q.map(a=>!!a.w),witnesses:q.map(a=>a.w)};
 }}}
return {status:guarded?"synthetic guarded expected-state partial-effect migration":"synthetic finite partial-effect and ambiguous-observation migration",tally,strata,examples};}
console.log(JSON.stringify(experiment(process.argv.includes('--guarded')),null,2));
