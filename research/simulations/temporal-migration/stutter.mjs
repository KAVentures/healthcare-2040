// Run node stutter.mjs to reproduce the summary.
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)};
const ms=Array.from({length:16},(_,i)=>i),bits=x=>[0,1,2,3].filter(i=>x&(1<<i)),pc=ms.map(x=>bits(x).length),T=4;
const modes=["nominal","retryOne","retryTwo","terminalOne","terminalTwo","overlapOne","extendedOne"];
function fixture(seed,rev){
 let rng=(seed+1001)>>>0;function rnd(m){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return (rng>>>8)%m;}
 const graph=r=>{const a=[0,0,0,0];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(rnd(4)===0){const u=r?j:i,v=r?i:j;a[v]|=1<<u;}return a;};
 const old=graph(false),nw=graph(rev),d=Array.from({length:4},()=>[1+rnd(3),1+rnd(3)]),v=Array.from({length:4},()=>[1+rnd(3),1+rnd(3)]);
 const sum=(m,a)=>[0,1].map(k=>bits(m).reduce((s,i)=>s+a[i][k],0));return {old,nw,d,v,D:ms.map(m=>sum(m,d)),V:ms.map(m=>sum(m,v))};
}
const closed=(x,req)=>bits(x).every(i=>(x&req[i])===req[i]);
function config(p,x,lock,forbid,slack,shock,arity){
 const ov=ms.map(a=>closed(a,p.old)),nv=ms.map(a=>closed(a,p.nw));
 const caps=Array.from({length:5},(_,t)=>p.D[x].map((v,k)=>v+slack-((t===1||t===2)&&k===t-1?shock:0)));
 const floors=Array.from({length:5},()=>p.V[x].map(v=>Math.max(0,v-slack)));
 function valid(t,x,phase){return (phase?nv[x]:ov[x])&&(x&lock)===lock&&!(x&forbid)&&p.D[x].every((v,k)=>v<=caps[t][k])&&p.V[x].every((v,k)=>v>=floors[t][k]);}
 function actions(t,a,phase,b,overlap,terminal,horizon){
  const out=[];
  if(valid(t,a,phase)){
   out.push({kind:"hold",a,phase});
   if(!phase&&(!terminal||t===horizon-1)&&valid(t,a,1))out.push({kind:"switch",a,phase:1});
  }
  for(const z of ms){
   if(z===a||pc[a^z]>arity||!valid(t,z,phase))continue;
   if(overlap&&!p.D[a|z].every((v,k)=>v<=caps[t][k]))continue;
   // A failed attempt leaves the old state in place for this interval.
   if(b>0&&!valid(t,a,phase))continue;
   out.push({kind:"move",a:z,phase});
  }
  return out;
 }
 return {p,x,lock,forbid,slack,shock,arity,caps,floors,valid,actions};
}
function options(mode){return {budget:mode==="nominal"?0:mode.includes("Two")?2:1,terminal:mode.startsWith("terminal"),overlap:mode==="overlapOne",horizon:mode==="extendedOne"?5:4};}
function solve(c,mode){
 const o=options(mode),memo=new Map();let calls=0,edges=0;
 function rec(t,a,phase,b){
  const key=[t,a,phase,b].join(",");if(memo.has(key))return memo.get(key);calls++;
  if(t===o.horizon){const w=phase?{end:a}:null;memo.set(key,w);return w;}
  for(const act of c.actions(t,a,phase,b,o.overlap,o.terminal,o.horizon)){
   edges++;
   const good=rec(t+1,act.a,act.phase,b);if(!good)continue;
   let failed=null;
   if(act.kind==="move"&&b>0){failed=rec(t+1,a,phase,b-1);if(!failed)continue;}
   const q={act,good,failed};memo.set(key,q);return q;
  }
  memo.set(key,null);return null;
 }
 return {witness:rec(0,c.x,0,o.budget),calls,edges};
}
function audit(c,mode,w){
 const o=options(mode);let leaves=0,steps=0;
 function walk(t,a,phase,b,node){
 if(t===o.horizon){check(phase===1&&node.end===a,"terminal");leaves++;return;}
 const act=node.act;check(c.actions(t,a,phase,b,o.overlap,o.terminal,o.horizon).some(z=>z.kind===act.kind&&z.a===act.a&&z.phase===act.phase),"valid action");
 steps++;walk(t+1,act.a,act.phase,b,node.good);
 if(act.kind==="move"&&b>0){check(node.failed&&c.valid(t,a,phase),"failure valid");steps++;walk(t+1,a,phase,b-1,node.failed);}else check(!node.failed,"no failure branch");
 }
 walk(0,c.x,0,o.budget,w);return {steps,leaves};
}
function direct(c,mode){
 const o=options(mode);
 // Build the backward winning sets by explicit enumeration, independent of recursive solver.
 let win=Array.from({length:2},(_,p)=>Array.from({length:o.budget+1},()=>ms.map(()=>!!p)));
 for(let t=o.horizon-1;t>=0;t--){
 const n=Array.from({length:2},()=>Array.from({length:o.budget+1},()=>ms.map(()=>false)));
 for(let phase=0;phase<=1;phase++)for(let b=0;b<=o.budget;b++)for(const a of ms){
  const ok=(z,p)=>closed(z,p?c.p.nw:c.p.old)&&(z&c.lock)===c.lock&&!(z&c.forbid)&&[0,1].every(k=>c.p.D[z][k]<=c.caps[t][k]&&c.p.V[z][k]>=c.floors[t][k]);
  if(ok(a,phase)&&win[phase][b][a])n[phase][b][a]=true;
  if(!phase&&(!o.terminal||t===o.horizon-1)&&ok(a,0)&&ok(a,1)&&win[1][b][a])n[phase][b][a]=true;
  for(const z of ms){if(z===a||bits(a^z).length>c.arity||!ok(z,phase)||o.overlap&&c.p.D[a|z].some((v,k)=>v>c.caps[t][k]))continue;if(win[phase][b][z]&&(b===0||ok(a,phase)&&win[phase][b-1][a]))n[phase][b][a]=true;}
 }
 win=n;
 }
 return win[0][o.budget][c.x];
}
const tally={fixtures:0,initials:0,contexts:0,policySearches:0,dpCells:0,actionVisits:0,orderingChecks:0,witnessReplays:0,witnessSteps:0,witnessLeaves:0,referenceCases:0,nominalFeasible:0,oneFeasible:0,twoFeasible:0,terminalOneFeasible:0,terminalTwoFeasible:0,overlapFeasible:0,extendedFeasible:0,oneLoss:0,twoLoss:0,earlyGain:0,earlyTwoGain:0,overlapLoss:0,extensionGain:0};
const strata={},examples={};
for(let seed=0;seed<256;seed++)for(const rev of [false,true]){
 const p=fixture(seed,rev);tally.fixtures++;
 for(const x of ms.filter(x=>closed(x,p.old)&&!closed(x,p.nw))){
 tally.initials++;
 for(const lock of [0,x&((seed*7+3)%16)])for(const forbid of [0,(15^x)&((seed*11+9)%16)])for(const slack of [1,2,3])for(const shock of [0,2])for(const arity of [1,2]){
 const c=config(p,x,lock,forbid,slack,shock,arity),q=modes.map(m=>solve(c,m)),[nom,one,two,term,term2,ov,ext]=q.map(v=>!!v.witness);
 check((!two||one)&&(!one||nom)&&(!term||one)&&(!term2||two)&&(!term2||term)&&(!ov||one),"failure/architecture inclusion");tally.orderingChecks+=6;
 // Extra interval with the same final capacity and floors can hold the already switched state.
 check(!one||ext,"extension inclusion");tally.orderingChecks++;
 tally.contexts++;tally.policySearches+=7;
 for(let i=0;i<7;i++){const a=q[i];tally.dpCells+=a.calls;tally.actionVisits+=a.edges;if(a.witness){const z=audit(c,modes[i],a.witness);tally.witnessReplays++;tally.witnessSteps+=z.steps;tally.witnessLeaves+=z.leaves;}}
 for(const [k,v] of Object.entries({nominalFeasible:nom,oneFeasible:one,twoFeasible:two,terminalOneFeasible:term,terminalTwoFeasible:term2,overlapFeasible:ov,extendedFeasible:ext,oneLoss:nom&&!one,twoLoss:one&&!two,earlyGain:one&&!term,earlyTwoGain:two&&!term2,overlapLoss:one&&!ov,extensionGain:ext&&!one}))tally[k]+=Number(v);
 if(seed%128===0&&lock===0&&forbid===0&&slack===2&&shock===2&&arity===1){for(let i=0;i<7;i++){check(direct(c,modes[i])===!!q[i].witness,"reference");tally.referenceCases++;}}
 const k=[Number(rev),slack,shock,arity].join(":"),z=strata[k]??={contexts:0,nominal:0,one:0,two:0,terminal:0,overlap:0,extended:0};z.contexts++;z.nominal+=Number(nom);z.one+=Number(one);z.two+=Number(two);z.terminal+=Number(term);z.overlap+=Number(ov);z.extended+=Number(ext);
 for(const [k,v] of Object.entries({oneLoss:nom&&!one,twoLoss:one&&!two,earlyGain:one&&!term,earlyTwoGain:two&&!term2,overlapLoss:one&&!ov,extensionGain:ext&&!one}))if(v&&!examples[k])examples[k]={seed,rev,x,lock,forbid,slack,shock,arity,old:p.old,new:p.nw,demands:p.d,coverage:p.v,caps:c.caps,floors:c.floors,outcomes:q.map(a=>!!a.witness),witnesses:q.map(a=>a.witness)};
 }
 }
}
return {status:"synthetic bounded transition stutter and activation timing model",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
