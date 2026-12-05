// Run node model.mjs to reproduce the summary.
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)};
const all=15,ms=Array.from({length:16},(_,i)=>i),pop=ms.map(x=>[0,1,2,3].reduce((n,i)=>n+((x>>i)&1),0)),pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function graph(g,reverse){const req=[0,0,0,0];for(let j=0;j<6;j++)if(g&(1<<j)){let [a,b]=pairs[j];if(reverse)[a,b]=[b,a];req[b]|=1<<a;}return req;}
function closed(x,req){for(let i=0;i<4;i++)if((x&(1<<i))&&(x&req[i])!==req[i])return false;return true;}
const gs=[false,true].map(rev=>Array.from({length:64},(_,i)=>{const req=graph(i,rev);return {req,valid:ms.reduce((m,x)=>m|(closed(x,req)?1<<x:0),0)};}));
const subs=ms.map(x=>ms.filter(y=>(x&y)===y));
const neighbors=[false,true].map(swap=>ms.map(x=>ms.filter(y=>pop[x^y]===1||swap&&pop[x^y]===2&&pop[x]===pop[y])));
const bounds=Array.from({length:5},(_,floor)=>Array.from({length:5},(_,cap)=>ms.reduce((v,x)=>v|((pop[x]>=floor&&pop[x]<=cap)?1<<x:0),0)));
const allowed=ms.map(l=>ms.map(f=>ms.reduce((v,x)=>v|(((x&l)===l&&!(x&f))?1<<x:0),0)));
function search(x,valid,target,swap){
 if(!target)return null;
 const q=[x],prev=Array(16).fill(-2);prev[x]=-1;
 for(let k=0;k<q.length;k++){const a=q[k];if(target&(1<<a)){const path=[];for(let z=a;z!==-1;z=prev[z])path.push(z);return path.reverse();}
 for(const y of neighbors[Number(swap)][a])if((valid&(1<<y))&&prev[y]===-2){prev[y]=a;q.push(y);}
 }return null;
}
function replay(path,x,valid,target,swap){
 if(!path)return;
 check(path[0]===x&&!!(target&(1<<path.at(-1))),"endpoint");
 for(let i=0;i<path.length;i++){check(!!(valid&(1<<path[i])),"intermediate");if(i)check(neighbors[Number(swap)][path[i-1]].includes(path[i]),"allowed transition");}
}
function hull(l,req){let h=l;while(true){let k=h;for(let i=0;i<4;i++)if(h&(1<<i))k|=req[i];if(k===h)return h;h=k;}}
function reference(x,valid,target,swap){
 let reached=1<<x;
 for(let rounds=0;rounds<16;rounds++){let z=reached;for(const u of ms)if(reached&(1<<u))for(const v of ms)if(valid&(1<<v)){let diff=0;for(let i=0;i<4;i++)diff+=((u^v)>>i)&1;if(diff===1||swap&&diff===2&&pop[u]===pop[v])z|=1<<v;}
 if(z===reached)break;reached=z;}
 return !!(reached&target);
}
const tally={graphPairs:0,initialInvalid:0,contexts:0,policySearches:0,atomicFeasible:0,jointFeasible:0,singleFeasible:0,swapFeasible:0,atomicNoJoint:0,jointNoSingle:0,swapRescues:0,swapStillBlocked:0,monotoneNoMixed:0,unboundedTheoremChecks:0,zeroFloorChecks:0,orderingChecks:0,witnessReplays:0,witnessSteps:0,referenceCases:0,maxSingleSteps:0,maxSwapSteps:0};
const strata={},examples={};
for(let rev=0;rev<2;rev++)for(let g=0;g<64;g++)for(let h=0;h<64;h++){
 const old=gs[0][g],nw=gs[rev][h],joint=old.valid&nw.valid,jreq=old.req.map((v,i)=>v|nw.req[i]);tally.graphPairs++;
 for(const x of ms){if(!(old.valid&(1<<x))||(nw.valid&(1<<x)))continue;tally.initialInvalid++;
 for(const l of subs[x])for(const f of subs[all^x]){
 const unrestricted=allowed[l][f];
 check(!!(joint&unrestricted)===!(hull(l,jreq)&f),"joint hull theorem");tally.unboundedTheoremChecks++;
 for(const [name,floor,cap] of [["free",0,4],["cap",0,pop[x]],["floor",pop[x],4],["fixed",pop[x],pop[x]],["slack",Math.max(0,pop[x]-1),Math.min(4,pop[x]+1)]]){
 const gate=unrestricted&bounds[floor][cap],valid=old.valid&gate,target=joint&gate,atomic=!!(nw.valid&gate),j=!!target;
 const p=search(x,valid,target,false),q=search(x,valid,target,true),s=!!p,w=!!q;
 check(!s||w,"single subset");check(!w||j,"swap endpoint");check(!j||atomic,"joint endpoint");tally.orderingChecks+=3;
 if(floor===0){check(s===j,"zero floor connectivity");tally.zeroFloorChecks++;}
 for(const [path,swap] of [[p,false],[q,true]])if(path){replay(path,x,valid,target,swap);tally.witnessReplays++;tally.witnessSteps+=path.length-1;}
 if(g%16===0&&h%16===0&&l===0&&f===0){check(reference(x,valid,target,false)===s&&reference(x,valid,target,true)===w,"fixed point reference");tally.referenceCases+=2;}
 tally.contexts++;tally.policySearches+=2;tally.atomicFeasible+=Number(atomic);tally.jointFeasible+=Number(j);tally.singleFeasible+=Number(s);tally.swapFeasible+=Number(w);tally.atomicNoJoint+=Number(atomic&&!j);tally.jointNoSingle+=Number(j&&!s);tally.swapRescues+=Number(w&&!s);tally.swapStillBlocked+=Number(j&&!w);
 if(p)tally.maxSingleSteps=Math.max(tally.maxSingleSteps,p.length-1);if(q)tally.maxSwapSteps=Math.max(tally.maxSwapSteps,q.length-1);
 const key=rev+":"+name,row=strata[key]??={contexts:0,atomic:0,joint:0,single:0,swap:0,atomicNoJoint:0,jointNoSingle:0,swapRescues:0,swapStillBlocked:0};
 row.contexts++;row.atomic+=Number(atomic);row.joint+=Number(j);row.single+=Number(s);row.swap+=Number(w);row.atomicNoJoint+=Number(atomic&&!j);row.jointNoSingle+=Number(j&&!s);row.swapRescues+=Number(w&&!s);row.swapStillBlocked+=Number(j&&!w);
 for(const [k,cond] of [["atomicNoJoint",atomic&&!j],["jointNoSingle",j&&!s],["swapRescue",w&&!s],["swapStillBlocked",j&&!w]])if(cond&&!examples[k])examples[k]={rev,g,h,old:old.req,new:nw.req,x,l,f,floor,cap,atomicMasks:ms.filter(z=>(nw.valid&gate)&(1<<z)),jointMasks:ms.filter(z=>target&(1<<z)),singlePath:p,swapPath:q};
 }
 }
 }
}
return {status:"synthetic dependency migration reachability, no clinical outcomes",tally,strata,examples};
}
console.log(JSON.stringify(experiment(),null,2));
