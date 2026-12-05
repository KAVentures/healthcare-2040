// Run node migration.mjs to reproduce the parsed summary.
function experiment(){
const check=(x,m)=>{if(!x)throw Error(m)};
const all=15,ms=Array.from({length:16},(_,i)=>i),bits=m=>[0,1,2,3].filter(i=>m&(1<<i)),edges=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function graph(g){const req=[0,0,0,0];for(let j=0;j<6;j++)if(g&(1<<j)){const [i,k]=edges[j];req[k]|=1<<i;}return req;}
function closed(x,req){return bits(x).every(i=>(x&req[i])===req[i]);}
function greatest(x,req){let v=0;for(let i=0;i<4;i++)if((x&(1<<i))&&(v&req[i])===req[i])v|=1<<i;return v;}
function hull(x,req){let v=x;for(let i=3;i>=0;i--)if(v&(1<<i))v|=req[i];return v;}
const gs=Array.from({length:64},(_,i)=>graph(i)),t={graphPairs:0,initialStates:0,immutableCases:0,invalidRevision:0,removePossible:0,addPossible:0,eitherPossible:0,mixedPossible:0,mixedOnly:0,noMigration:0,intersectionChecks:0,hullChecks:0,candidateChecks:0,transitionChecks:0,oldNewIntersectionChecks:0};
const examples=[],rows=[];
for(let g=0;g<64;g++)for(let h=0;h<64;h++){
 const old=gs[g],next=gs[h],both=old.map((v,i)=>v|next[i]);t.graphPairs++;let invalid=0,blocked=0,mixed=0;
 for(const x of ms.filter(x=>closed(x,old))){
 t.initialStates++;
 const low=greatest(x,next),high=hull(x,next),lowBoth=greatest(x,both),highBoth=hull(x,both);
 let union=0,inter=all,unionBoth=0,interBoth=all;
 for(const z of ms){
 if(closed(z,next)){if((z&x)===z)union|=z;if((z&x)===x)inter&=z;}
 if(closed(z,both)){if((z&x)===z)unionBoth|=z;if((z&x)===x)interBoth&=z;}
 t.candidateChecks++;
 }
 check(low===union&&closed(low,next),"greatest closed subset");check(high===inter&&closed(high,next),"least closed superset");t.intersectionChecks++;t.hullChecks++;
 check(lowBoth===unionBoth&&highBoth===interBoth,"joint-contract kernel");t.oldNewIntersectionChecks++;
 if(closed(x,next))continue;
 invalid++;t.invalidRevision++;
 // Locked active effects cannot be removed, and forbidden inactive effects cannot be added.
 // Enumerate all immutable masks and all forbidden-addition masks, including empty.
 for(const locked of ms.filter(z=>(z&x)===z))for(const forbidden of ms.filter(z=>!(z&x))){
 t.immutableCases++;
 const removal=(locked&lowBoth)===locked,addition=!(highBoth&forbidden);
 let has=false,witness=null;
 // Atomic switch permits an arbitrary final state valid under the new contract, but
 // respects locked active and forbidden inactive effects. No sequential feasibility inferred.
 for(const z of ms){
 const ok=closed(z,next)&&(z&locked)===locked&&!(z&forbidden);
 if(ok){has=true;if(witness===null)witness=z;}
 t.transitionChecks++;
 }
 const need=hull(locked,next);
 check(has===!(need&forbidden),"atomic final-state existence");
 if(removal){check(closed(lowBoth,old)&&closed(lowBoth,next)&&((lowBoth&locked)===locked),"remove witness");t.removePossible++;}
 if(addition){check(closed(highBoth,old)&&closed(highBoth,next)&&!(highBoth&forbidden),"add witness");t.addPossible++;}
 if(removal||addition)t.eitherPossible++;
 if(has){t.mixedPossible++;if(!removal&&!addition){t.mixedOnly++;mixed++;if(examples.length<8)examples.push({oldGraph:g,newGraph:h,initial:x,locked,forbidden,removeOnly:lowBoth,addOnly:highBoth,atomicWitness:witness,requiredHull:need});}}
 else{t.noMigration++;blocked++;}
 }
 }
 rows.push([g,h,invalid,mixed,blocked]);
}
return {status:"finite contract migration mathematics, abstract digital states only",totals:t,examples,columns:["oldGraph","newGraph","invalidInitialStates","atomicFeasibleWithoutMonotoneJointWitness","noAtomicFinalState"],rows};
}
console.log(JSON.stringify(experiment(),null,2));
