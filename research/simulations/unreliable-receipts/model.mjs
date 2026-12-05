// Run node model.mjs to reproduce the parsed summary.
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)},xs=[0,1,2,3,4,5,6,7],modes=["exact","erasure","flip","persistent","dualSource","trustedOnly"],faults=[0,1,2,4],all=255,bit=(x)=>((1<<x)>>>0),members=(B)=>{const a=[];for(let i=0;i<32;i++)if(B&bit(i))a.push(i);return a;};
const init=(support,m)=>{let b=0;for(const x of xs)if(support&bit(x)){if(m==="persistent"||m==="dualSource")for(let f=0;f<4;f++)b|=bit(x+8*f);else b|=bit(x+8*Number(m==="erasure"||m==="flip"));}return b>>>0;};
const acts=m=>m==="trustedOnly"?[3,4,5]:m==="dualSource"?[0,1,2,3,4,5]:[0,1,2],cost=a=>a>=3?2:1;
function transition(m,s,a){
const x=s&7,b=s>>3,i=a%3,v=(x>>i)&1;
if(a>=3)return [[v,s]];
if(m==="persistent"||m==="dualSource")return [[v^((faults[b]>>i)&1),s]];
const out=[[v,s]];if(b&&m==="erasure")out.push([2,x]);if(b&&m==="flip")out.push([v^1,x]);return out;
}
function branches(m,B,a){const z=[0,0,0];for(const s of members(B))for(const [y,n] of transition(m,s,a))z[y]=(z[y]|bit(n))>>>0;return z;}
function classifier(target,B){let yes=false,no=false;for(const s of members(B)){if(((s&7)&target)===target)yes=true;else no=true;}return yes&&no?-1:yes?1:0;}
function solver(m,target){
const memo=new Map();let calls=0,actions=0;
function rec(B,budget){const k=B+":"+budget;if(memo.has(k))return memo.get(k);calls++;
const y=classifier(target,B);if(y>=0){const r={y};memo.set(k,r);return r;}
for(const a of acts(m))if(cost(a)<=budget){actions++;const z=branches(m,B,a),ch=[];let ok=true;for(let y=0;y<3;y++)if(z[y]){const r=rec(z[y],budget-cost(a));if(!r){ok=false;break;}ch.push({y,B:z[y],w:r});}if(ok){const r={a,ch};memo.set(k,r);return r;}}
memo.set(k,null);return null;
}
return {rec,stats:()=>({calls,actions})};
}
function audit(m,target,B,budget,w){if(w.y!==undefined){check(classifier(target,B)===w.y,"unsafe closure");return {nodes:1,leaves:1};}check(acts(m).includes(w.a)&&cost(w.a)<=budget,"action budget");const br=branches(m,B,w.a);let nodes=1,leaves=0;check(w.ch.length===br.filter(Boolean).length,"branch count");for(const ch of w.ch){check(br[ch.y]===ch.B,"belief replay");const a=audit(m,target,ch.B,budget-cost(w.a),ch.w);nodes+=a.nodes;leaves+=a.leaves;}return {nodes,leaves};}
function direct(m,target,support,budget){
let states=[];for(const x of xs)if(support&bit(x)){if(m==="persistent"||m==="dualSource")for(const f of faults)states.push([x,f]);else states.push([x,Number(m==="erasure"||m==="flip")]);}
function rec(S,b){const v=S.map(([x])=>(x&target)===target);if(v.every(x=>x===v[0]))return true;for(const a of acts(m))if(cost(a)<=b){let g=[[],[],[]];for(const [x,f] of S){const i=a%3,y=(x>>i)&1;if(a>=3)g[y].push([x,f]);else if(m==="persistent"||m==="dualSource")g[y^((f>>i)&1)].push([x,f]);else{g[y].push([x,f]);if(f&&m==="erasure")g[2].push([x,0]);if(f&&m==="flip")g[y^1].push([x,0]);}}if(g.every(z=>!z.length||rec(z,b-cost(a))))return true;}return false;}return rec(states,budget);}
const tally={supports:0,contexts:0,decisions:0,memoCells:0,actionVisits:0,ordering:0,positivePolicies:0,witnessNodes:0,witnessLeaves:0,referenceCases:0,persistentTheoremChecks:0,erasureTheoremChecks:0,exactVsErasure:0,exactVsFlip:0,exactVsPersistent:0,dualRescue:0,dualVsTrusted:0};
const results={},examples={};for(const m of modes)results[m]=Array(7).fill(0);
for(let target=1;target<=7;target++){
const solvers=modes.map(m=>solver(m,target));
for(let S=1;S<=all;S++){tally.supports++;const initial=modes.map(m=>init(S,m));const possible=[new Set(),new Set()];for(const x of xs)if(S&bit(x))for(const f of faults)possible[Number((x&target)===target)].add(x^f);const identifiable=[...possible[0]].every(y=>!possible[1].has(y));
for(let b=0;b<=6;b++){const w=solvers.map((s,i)=>s.rec(initial[i],b)),[e,er,f,p,d,tr]=w.map(Boolean);tally.contexts++;tally.decisions+=6;
check((!er||e)&&(!f||e)&&(!p||e)&&(!d||e)&&(!p||d)&&(!tr||d)&&(!tr||e),"inclusion");tally.ordering+=7;
if(b>=3){check(p===identifiable,"persistent signature theorem");tally.persistentTheoremChecks++;}
const already=classifier(target,initial[0])>=0,priorExact=b>0&&!!solvers[0].rec(initial[0],b-1);
check(er===(already||priorExact),"one-erasure exact-depth theorem");tally.erasureTheoremChecks++;
if(b===6)check(d&&tr,"trusted three bits suffice");
for(let i=0;i<modes.length;i++)if(w[i]){results[modes[i]][b]++;tally.positivePolicies++;const z=audit(modes[i],target,initial[i],b,w[i]);tally.witnessNodes+=z.nodes;tally.witnessLeaves+=z.leaves;}
const flags={exactVsErasure:e&&!er,exactVsFlip:e&&!f,exactVsPersistent:e&&!p,dualRescue:d&&!p,dualVsTrusted:d&&!tr};for(const [k,v] of Object.entries(flags)){tally[k]+=Number(v);if(v&&!examples[k])examples[k]={target,S,actual:xs.filter(x=>S&bit(x)),budget:b,feasible:w.map(Boolean),witnesses:w};}
if((S===3||S===5||S===129||S===255)&&target===3&&b<=3)for(let i=0;i<6;i++){check(direct(modes[i],target,S,b)===!!w[i],"direct reference");tally.referenceCases++;}
}}
for(const s of solvers){const z=s.stats();tally.memoCells+=z.calls;tally.actionVisits+=z.actions;}
}
return {status:"synthetic finite classification of required actual digital effects under transient and persistent observation faults",tally,modes,results,examples};
}
console.log(JSON.stringify(experiment(),null,2));
