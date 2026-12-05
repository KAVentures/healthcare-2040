// Run node crash-windows.mjs to reproduce the JSON summary.
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)};
const modes=["prewriteSuccess","prewriteUnknown","postwrite","atomic","authoritativeStatus"];
const initial=()=>({attempts:0,phase:0,marker:0,effects:0,reply:0,closed:0,escalated:0,crashes:0});
const key=s=>Object.values(s).join(",");
function next(s,mode,b){
 const edges=[];const emit=(event,patch)=>edges.push({event,t:{...s,...patch}});
 if(!s.closed&&!s.escalated&&!s.phase&&!s.reply&&s.attempts<b.attempts)emit("send",{attempts:s.attempts+1,phase:1});
 if(s.phase===1){
  if(b.drop)emit("drop request",{phase:0});
  if(s.marker===2||(mode==="authoritativeStatus"&&s.effects))emit("return existing committed effect",{phase:0,reply:1,marker:2});
  else if(s.marker===1)emit("return existing reservation",{phase:0,reply:mode==="prewriteSuccess"?1:2});
  else if(mode.startsWith("prewrite"))emit("persist reservation",{phase:2,marker:1});
  else if(mode==="atomic")emit("commit effect and receipt atomically",{phase:0,effects:s.effects+1,marker:2,reply:1});
  else emit("perform external effect",{phase:3,effects:s.effects+1});
 }
 if(s.phase===2)emit("perform reserved effect",{phase:3,effects:s.effects+1});
 if(s.phase===3)emit("persist committed receipt",{phase:0,marker:2,reply:1});
 if(s.phase>=2&&s.crashes<b.crashes)emit("crash before reply",{phase:0,crashes:s.crashes+1});
 if(s.reply){
  emit("receive response",s.reply===1?{reply:0,closed:1}:{reply:0,escalated:1});
  if(b.loss)emit("lose response",{reply:0});
 }
 if(!s.closed&&!s.escalated&&!s.phase&&!s.reply&&s.attempts===b.attempts)emit("escalate unresolved",{escalated:1});
 return edges;
}
const checks={duplicate:s=>s.effects>1,falseClose:s=>!!s.closed&&!s.effects,unconfirmed:s=>!!s.effects&&!s.closed,reservedWithoutEffect:s=>s.marker===1&&!s.effects,escalatedWithoutEffect:s=>!!s.escalated&&!s.effects};
function explore(mode,b){
 const a=[initial()],parents=[null],seen=new Set([key(a[0])]),depth=[0],counts={},first={},terminal={total:0,closed:0,unresolved:0,effectWithoutClosure:0,zeroEffect:0};let edges=0,assertions=0;
 for(let i=0;i<a.length;i++){
  const s=a[i];check(s.effects<=s.attempts&&s.crashes<=b.crashes,"bounds");assertions++;if(s.marker===2){check(s.effects>0,"committed receipt requires effect");assertions++;}
  for(const [name,f] of Object.entries(checks))if(f(s)){counts[name]=(counts[name]||0)+1;if(first[name]===undefined)first[name]=i;}
  const n=next(s,mode,b);edges+=n.length;
  if(!n.length){terminal.total++;terminal.closed+=Number(!!s.closed);terminal.unresolved+=Number(!s.closed);terminal.effectWithoutClosure+=Number(!!s.effects&&!s.closed);terminal.zeroEffect+=Number(!s.effects);}
  for(const {event,t} of n){check(t.attempts>=s.attempts&&t.effects>=s.effects&&t.marker>=s.marker,"monotone");assertions++;const k=key(t);if(seen.has(k))continue;seen.add(k);a.push(t);parents.push({i,event});depth.push(depth[i]+1);}
 }
 const witnesses={};for(const [name,i] of Object.entries(first)){let at=i,path=[];while(parents[at]){path.push(parents[at].event);at=parents[at].i;}path.reverse();let s=initial();for(const event of path){const edge=next(s,mode,b).find(x=>x.event===event);check(edge,"witness");s=edge.t;assertions++;}check(checks[name](s)&&key(s)===key(a[i]),"endpoint");assertions++;witnesses[name]={path,state:s};}
 if(mode!=="prewriteSuccess"){check(!counts.falseClose,"no false closure");assertions++;}
 if(mode!=="postwrite"){check(!counts.duplicate,"no duplicate");assertions++;}
 // Unmemoized trace enumeration on small subgrid checks the graph traversal independently of BFS deduplication.
 let reference=null;
 if(b.attempts<=2&&b.crashes<=1){const visited=new Set();let visits=0;function walk(s){visits++;visited.add(key(s));for(const e of next(s,mode,b))walk(e.t);}walk(initial());check(visited.size===a.length&&a.every(s=>visited.has(key(s))),"trace/reference reachable states");assertions++;reference={visits,states:visited.size};}
 return {mode,b,states:a.length,edges,assertions,maxDepth:Math.max(...depth),counts,terminal,witnesses,reference};
}
const systems=[];for(const m of modes)for(const attempts of [1,2,3])for(const crashes of [0,1,2])for(const drop of [false,true])for(const loss of [false,true])systems.push(explore(m,{attempts,crashes,drop,loss}));
const full=systems.filter(s=>s.b.attempts===3&&s.b.crashes===2&&s.b.drop&&s.b.loss);
check(full.find(s=>s.mode==="prewriteSuccess").counts.falseClose>0,"prewrite counterexample");check(full.find(s=>s.mode==="postwrite").counts.duplicate>0,"postwrite counterexample");check(full.find(s=>s.mode==="prewriteUnknown").counts.escalatedWithoutEffect>0,"pending reservation");
const totals=systems.reduce((a,s)=>({systems:a.systems+1,states:a.states+s.states,edges:a.edges+s.edges,assertions:a.assertions+s.assertions,referenceSystems:a.referenceSystems+Number(!!s.reference),referenceTraceVisits:a.referenceTraceVisits+(s.reference?.visits||0)}),{systems:0,states:0,edges:0,assertions:0,referenceSystems:0,referenceTraceVisits:0});
return {status:"finite crash-window model of an abstract digital effect",totals,full,systems:systems.map(({witnesses,...s})=>s)};
}
console.log(JSON.stringify(experiment(),null,2));
