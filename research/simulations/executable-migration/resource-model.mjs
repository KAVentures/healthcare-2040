// Run node resource-model.mjs to reproduce the summary.
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)};
const n=5,all=31,ms=Array.from({length:32},(_,i)=>i),bits=m=>[0,1,2,3,4].filter(i=>m&(1<<i)),pc=ms.map(m=>bits(m).length);
const adj=[1,2,3,5].map(k=>ms.map(x=>ms.filter(y=>x!==y&&pc[x^y]<=k)));
function fixture(seed,reverse){
 let state=(seed+1)>>>0;function rnd(m){state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>8)%m;}
 const graph=rev=>{const r=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rnd(4)===0){const a=rev?j:i,b=rev?i:j;r[b]|=1<<a;}return r;};
 const old=graph(false),nw=graph(reverse),d=Array.from({length:n},()=>[1+rnd(4),1+rnd(4)]),v=Array.from({length:n},()=>[1+rnd(4),1+rnd(4)]);
 const sum=(m,a)=>[0,1].map(k=>bits(m).reduce((s,i)=>s+a[i][k],0));return {old,nw,d,v,D:ms.map(m=>sum(m,d)),V:ms.map(m=>sum(m,v))};
}
const closed=(x,req)=>bits(x).every(i=>(x&req[i])===req[i]);
function search(x,valid,target,k){
 const seen=Array(32).fill(false),prev=Array(32).fill(-1),q=[x];seen[x]=true;
 for(let j=0;j<q.length;j++){const a=q[j];if(target[a]){const p=[];for(let z=a;z!==-1;z=prev[z])p.push(z);return p.reverse();}
 for(const b of adj[k][a])if(valid[b]&&!seen[b]){seen[b]=true;prev[b]=a;q.push(b);}}return null;
}
function direct(x,valid,target,k){const v=new Set([x]);for(let round=0;round<32;round++){const old=v.size;for(const a of [...v])for(let b=0;b<32;b++)if(valid[b]&&bits(a^b).length<=[1,2,3,5][k])v.add(b);if(v.size===old)break;}return [...v].some(a=>target[a]);}
const tally={fixtures:0,initialInvalid:0,contexts:0,policySearches:0,atomicFeasible:0,jointFeasible:0,singleFeasible:0,twoFeasible:0,threeFeasible:0,allFeasible:0,atomicNoJoint:0,twoRescue:0,threeRescue:0,largerRescue:0,jointNoSingle:0,jointNoTwo:0,jointNoThree:0,orderingChecks:0,witnessReplays:0,witnessSteps:0,referenceCases:0,maxSingleSteps:0,maxTwoSteps:0};
const strata={},examples={};
for(let seed=0;seed<512;seed++)for(const rev of [false,true]){
 const p=fixture(seed,rev);tally.fixtures++;
 const ov=ms.map(x=>closed(x,p.old)),nv=ms.map(x=>closed(x,p.nw));
 for(const x of ms){
 if(!ov[x]||nv[x])continue;tally.initialInvalid++;
 const lockChoices=[0,x&((seed*7+3)%32)],forbidChoices=[0,(all^x)&((seed*11+9)%32)];
 for(let li=0;li<2;li++)for(let fi=0;fi<2;fi++)for(const [name,slack] of [["tight",0],["one",1],["two",2],["four",4]]){
 const l=lockChoices[li],f=forbidChoices[fi],cap=p.D[x].map(v=>v+slack),floor=p.V[x].map(v=>Math.max(0,v-slack));
 const gate=ms.map(z=>(z&l)===l&&!(z&f)&&p.D[z].every((v,k)=>v<=cap[k])&&p.V[z].every((v,k)=>v>=floor[k]));
 const valid=ms.map(z=>ov[z]&&gate[z]),target=ms.map(z=>valid[z]&&nv[z]),atomic=ms.some(z=>gate[z]&&nv[z]),joint=target.some(Boolean);
 const paths=[0,1,2,3].map(k=>search(x,valid,target,k)),[s,t,u,a]=paths.map(Boolean);
 check((!s||t)&&(!t||u)&&(!u||a)&&a===joint&&(!joint||atomic),"reachability order");tally.orderingChecks+=5;
 for(let k=0;k<4;k++)if(paths[k]){const z=paths[k];check(z[0]===x&&target[z.at(-1)],"endpoint");for(let i=0;i<z.length;i++){check(valid[z[i]],"gate");if(i)check(pc[z[i]^z[i-1]]<=[1,2,3,5][k],"arity");}tally.witnessReplays++;tally.witnessSteps+=z.length-1;}
 if(seed%64===0&&li===0&&fi===0){for(let k=0;k<4;k++){check(direct(x,valid,target,k)===!!paths[k],"reference");tally.referenceCases++;}}
 tally.contexts++;tally.policySearches+=4;tally.atomicFeasible+=Number(atomic);tally.jointFeasible+=Number(joint);tally.singleFeasible+=Number(s);tally.twoFeasible+=Number(t);tally.threeFeasible+=Number(u);tally.allFeasible+=Number(a);tally.atomicNoJoint+=Number(atomic&&!joint);tally.twoRescue+=Number(t&&!s);tally.threeRescue+=Number(u&&!t);tally.largerRescue+=Number(a&&!u);tally.jointNoSingle+=Number(joint&&!s);tally.jointNoTwo+=Number(joint&&!t);tally.jointNoThree+=Number(joint&&!u);
 if(s)tally.maxSingleSteps=Math.max(tally.maxSingleSteps,paths[0].length-1);if(t)tally.maxTwoSteps=Math.max(tally.maxTwoSteps,paths[1].length-1);
 const key=Number(rev)+":"+name,row=strata[key]??={contexts:0,atomic:0,joint:0,single:0,two:0,three:0,all:0};row.contexts++;row.atomic+=Number(atomic);row.joint+=Number(joint);row.single+=Number(s);row.two+=Number(t);row.three+=Number(u);row.all+=Number(a);
 for(const [k,cond] of [["twoRescue",t&&!s],["threeRescue",u&&!t],["largerRescue",a&&!u],["atomicNoJoint",atomic&&!joint]])if(cond&&!examples[k])examples[k]={seed,rev,x,l,f,cap,floor,old:p.old,new:p.nw,demands:p.d,coverage:p.v,paths,jointMasks:ms.filter(z=>target[z]),atomicMasks:ms.filter(z=>gate[z]&&nv[z])};
 }
 }
}
return {status:"synthetic resource and service-coverage constrained migration, not clinical outcomes",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
