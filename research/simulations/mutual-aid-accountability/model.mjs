export const H=128;
export const T=12;
export const demands=["steady","source-surge","receiver-surge","regional-surge"];
export const durations=[8,20,40];
export const lags=[1,3,7];
export const permissions=["full","delayed","revoked"];
export const receiverCaps=[4,7,10];
export const fallbackCaps=[0,2,4];
export const dispatchCaps=[1,3,6];
export const inherited=[12,36,72];
export const reserves=[0,2,4];
export const policies=["local","open-ordinary","open-protected","spare-ordinary","spare-protected","bounded-ordinary","bounded-protected","combined-protected"];
export const summaryFields=["arr0","arr1","c0","c1","done0","done1","o0","o1","r0","a0","r1","a1","out","back","area0","area1","areaH","peakH","sent","accepted","returned","returnArrived","redone","refused","work0","work1","restored","ordinaryAtRestore0","ordinaryAtRestore1"];
export const traceFields=["config","tick","newOrdinary0","newOrdinary1","newInherited","permission","sourceCap","receiverCap","priorReceiverSpare","dispatch","outboundArrival","accepted","refused","recallR","recallA","returnArrival","ordinary0","ordinary1","review0","review1","action0","action1","used0","used1","openO0","openO1","openR0","openA0","openR1","openA1","outbound","returning","cumulativeO0","cumulativeO1","cumulativeH0","cumulativeH1","restored"];
export const comparisonFields=["context","policy","deltaOrdinary0","deltaOrdinary1","deltaInherited","deltaArea0","deltaArea1","deltaAreaH","sent","accepted","returned","redone","refused","doneAtReceiver","unresolved","restore","baselineRestore","preserveAll","strictGain","receiverOrdinaryLoss","restoredWithOrdinaryBacklog"];

export function* contexts(demand=null){for(const d of demands){if(demand!==null&&d!==demand)continue;for(const u of durations)for(const l of lags)for(const a of permissions)for(const r of receiverCaps)for(const f of fallbackCaps)for(const x of dispatchCaps)for(const h of inherited)for(const v of reserves)yield {d,u,l,a,r,f,x,h,v,id:[d,u,l,a,r,f,x,h,v].join("/")};}}

export function config(c,p){return {...c,p,id:c.id+"/"+p};}

export function valid(q){return demands.includes(q.d)&&durations.includes(q.u)&&lags.includes(q.l)&&permissions.includes(q.a)&&receiverCaps.includes(q.r)&&fallbackCaps.includes(q.f)&&dispatchCaps.includes(q.x)&&inherited.includes(q.h)&&reserves.includes(q.v)&&policies.includes(q.p);}

export function arrivals(d,t){const surge=t>=T&&t<T+30;return [surge&&(d==="source-surge"||d==="regional-surge")?10:4,surge&&(d==="receiver-surge"||d==="regional-surge")?10:4];}

export function permission(q,t){return t>=T&&(q.a==="full"||q.a==="delayed"&&t>=T+q.u/2||q.a==="revoked"&&t<T+q.u/2);}

export function localFlow(o,r,a,c){const oc=Math.min(o,c);c-=oc;const ac=Math.min(a,c);c-=ac;const rc=Math.min(r,Math.floor(c/2));return [oc,rc,ac];}

export function receiverFlow(p,o,r,a,c,reserve){
 if(!p.endsWith("-protected"))return localFlow(o,r,a,c);
 const floor=Math.min(o,reserve,c);c-=floor;
 const ac=Math.min(a,c);c-=ac;const rc=Math.min(r,Math.floor(c/2));c-=2*rc;
 return [floor+Math.min(o-floor,c),rc,ac];
}

export function dispatchLimit(q,t,permissionNow,sourceR,remote,priorSpare){
 if(q.p==="local"||!permissionNow||t<T||t>=T+q.u)return 0;
 let cap=q.x;
 if(q.p.startsWith("spare-")||q.p.startsWith("combined-"))cap=Math.min(cap,Math.floor(priorSpare/3));
 if(q.p.startsWith("bounded-")||q.p.startsWith("combined-"))cap=Math.min(cap,Math.max(0,Math.floor(q.h/3)-remote));
 return Math.min(sourceR,cap);
}

export function run(q,onRow=null){
 if(!valid(q))throw Error("bad configuration");
 let o0=0,o1=0,r0=0,a0=0,r1=0,a1=0,out=0,back=0,arr0=0,arr1=0,c0=0,c1=0,done0=0,done1=0,area0=0,area1=0,areaH=0,peakH=0,sent=0,accepted=0,returned=0,returnArrived=0,redone=0,refused=0,work0=0,work1=0,priorSpare=0,restored=-1,ordinaryAtRestore0=-1,ordinaryAtRestore1=-1,checks=0;
 const outbound=new Int32Array(8),returning=new Int32Array(8);
 const ck=(ok,msg)=>{checks++;if(!ok)throw Error(q.id+": "+msg);};
 for(let t=0;t<H;t++){
 const ix=t%8,due=(t+q.l)%8,[new0,new1]=arrivals(q.d,t),newH=t===T?q.h:0;
 const perm=permission(q,t),sourceCap=t>=T&&t<T+q.u?q.f:8,receiverCap=q.r;
 const oldO0=o0,oldO1=o1,oldR0=r0,oldA0=a0,oldR1=r1,oldA1=a1,oldOut=out,oldBack=back;
 const arrivedOut=outbound[ix],arrivedBack=returning[ix];outbound[ix]=0;returning[ix]=0;out-=arrivedOut;back-=arrivedBack;
 o0+=new0;o1+=new1;arr0+=new0;arr1+=new1;r0+=newH+arrivedBack;returnArrived+=arrivedBack;
 let admitted=0,refusedNow=0,recallR=0,recallA=0;
 if(perm){r1+=arrivedOut;admitted=arrivedOut;accepted+=admitted;}else{refusedNow=arrivedOut;recallR=r1;recallA=a1;r1=0;a1=0;}
 const returningNow=refusedNow+recallR+recallA;
 if(returningNow){returning[due]+=returningNow;back+=returningNow;returned+=returningNow;refused+=refusedNow;redone+=recallA;}
 const remote=out+r1+a1;
 const dispatch=dispatchLimit(q,t,perm,r0,remote,priorSpare);
 if(dispatch){outbound[due]+=dispatch;out+=dispatch;r0-=dispatch;sent+=dispatch;}
 const preR0=r0,preA0=a0,preR1=r1,preA1=a1;
 const [oc0,rev0,ac0]=localFlow(o0,r0,a0,sourceCap),[oc1,rev1,ac1]=receiverFlow(q.p,o1,r1,a1,receiverCap,q.v);
 const use0=oc0+2*rev0+ac0,use1=oc1+2*rev1+ac1;
 o0-=oc0;o1-=oc1;r0-=rev0;a0+=rev0-ac0;r1-=rev1;a1+=rev1-ac1;c0+=oc0;c1+=oc1;done0+=ac0;done1+=ac1;work0+=use0;work1+=use1;
 const beforeSpare=priorSpare;priorSpare=receiverCap-use1;
 const unresolved=r0+a0+r1+a1+out+back;
 area0+=o0;area1+=o1;areaH+=unresolved;peakH=Math.max(peakH,unresolved);
 if(restored<0&&t>=T+q.u&&unresolved===0){restored=t;ordinaryAtRestore0=o0;ordinaryAtRestore1=o1;}
 // Independent arithmetic reference for source/recipient stock transitions and policy restrictions.
 const refPerm=t>=12&&(q.a==="full"||(q.a==="delayed"&&2*(t-12)>=q.u)||(q.a==="revoked"&&2*(t-12)<q.u));
 ck(perm===refPerm&&sourceCap===(t<12||t>=12+q.u?8:q.f),"route availability");
 ck(admitted===(refPerm?arrivedOut:0)&&returningNow===(refPerm?0:arrivedOut+oldR1+oldA1),"acceptance and revocation");
 ck(out===oldOut-arrivedOut+dispatch&&back===oldBack-arrivedBack+returningNow,"transit balances");
 ck(dispatch>=0&&dispatch<=q.x&&dispatch<=oldR0+newH+arrivedBack&&(!dispatch||refPerm&&t>=12&&t<12+q.u&&q.p!=="local"),"dispatch constraint");
 const sparePolicy=q.p.startsWith("spare-")||q.p.startsWith("combined-"),boundPolicy=q.p.startsWith("bounded-")||q.p.startsWith("combined-");
 let expectedDispatch=0;if(q.p!=="local"&&refPerm&&t>=12&&t<12+q.u){expectedDispatch=Math.min(q.x,oldR0+newH+arrivedBack);if(sparePolicy)expectedDispatch=Math.min(expectedDispatch,Math.floor(beforeSpare/3));if(boundPolicy)expectedDispatch=Math.min(expectedDispatch,Math.max(0,Math.floor(q.h/3)-remote));}
 ck(dispatch===expectedDispatch,"nonanticipative dispatch oracle");
 ck(o0===oldO0+new0-oc0&&o1===oldO1+new1-oc1&&r0===oldR0+newH+arrivedBack-dispatch-rev0&&a0===oldA0+rev0-ac0,"source and ordinary stocks");
 ck(r1===(refPerm?oldR1+arrivedOut:0)-rev1&&a1===(refPerm?oldA1:0)+rev1-ac1,"recipient stock");
 ck(ac0<=preA0&&ac1<=preA1&&rev0<=preR0&&rev1<=preR1&&(!refPerm?rev1+ac1===0:true),"stage precedence and scope");
 ck(use0<=sourceCap&&use1<=receiverCap&&Math.min(o0,o1,r0,a0,r1,a1,out,back)>=0,"shared resources and nonnegative stocks");
 ck(oc0===Math.min(oldO0+new0,sourceCap)&&oc1>=Math.min(oldO1+new1,q.p.endsWith("-protected")?Math.min(q.v,receiverCap):receiverCap),"ordinary allocation floor");
 const refO0=oldO0+new0,refO1=oldO1+new1,expectedA0=Math.min(preA0,sourceCap-oc0),expectedR0=Math.min(preR0,Math.floor((sourceCap-oc0-expectedA0)/2));
 const protectedFloor=q.p.endsWith("-protected")?Math.min(refO1,q.v,receiverCap):Math.min(refO1,receiverCap),expectedA1=Math.min(preA1,receiverCap-protectedFloor),expectedR1=Math.min(preR1,Math.floor((receiverCap-protectedFloor-expectedA1)/2)),expectedO1=protectedFloor+Math.min(refO1-protectedFloor,receiverCap-protectedFloor-expectedA1-2*expectedR1);
 ck(ac0===expectedA0&&rev0===expectedR0&&ac1===expectedA1&&rev1===expectedR1&&oc1===expectedO1,"independent allocation formula");
 ck(arr0===c0+o0&&arr1===c1+o1&&unresolved+done0+done1===(t<T?0:q.h),"whole-system conservation");
 ck(sent===out+accepted+refused&&returned===back+returnArrived,"dispatch and return ledgers");
 // Accepted obligations are either still at recipient, completed there, or recalled before/after review.
 ck(accepted===r1+a1+done1+returned-refused,"recipient custody ledger");
 ck(restored<0||restored>=T+q.u,"restoration time");
 if(onRow)onRow([q.id,t,new0,new1,newH,+perm,sourceCap,receiverCap,beforeSpare,dispatch,arrivedOut,admitted,refusedNow,recallR,recallA,arrivedBack,oc0,oc1,rev0,rev1,ac0,ac1,use0,use1,o0,o1,r0,a0,r1,a1,out,back,c0,c1,done0,done1,restored]);
 }
 ck(outbound.reduce((a,b)=>a+b,0)===out&&returning.reduce((a,b)=>a+b,0)===back,"terminal transit calendar");
 ck(q.p!=="local"||sent+accepted+returned+done1===0,"local no remote work");
 return {arr0,arr1,c0,c1,done0,done1,o0,o1,r0,a0,r1,a1,out,back,area0,area1,areaH,peakH,sent,accepted,returned,returnArrived,redone,refused,work0,work1,restored,ordinaryAtRestore0,ordinaryAtRestore1,checks};
}

export function summary(q,x){return [q.id,...summaryFields.map(k=>x[k])];}

export function compare(c,p,x,b){
 const d0=x.c0-b.c0,d1=x.c1-b.c1,dh=x.done0+x.done1-b.done0-b.done1,preserve=+(d0>=0&&d1>=0&&dh>=0);
 return [c.id,p,d0,d1,dh,x.area0-b.area0,x.area1-b.area1,x.areaH-b.areaH,x.sent,x.accepted,x.returned,x.redone,x.refused,x.done1,x.r0+x.a0+x.r1+x.a1+x.out+x.back,x.restored,b.restored,preserve,+(preserve&&(d0>0||d1>0||dh>0)),+(d1<0),+(x.restored>=0&&x.ordinaryAtRestore0+x.ordinaryAtRestore1>0)];
}

export function csv(header,rows){return [header.join(","),...rows.map(r=>r.join(","))].join("\n")+"\n";}

export function aggregateAdd(m,c,p,r){
 const key=[c.a,c.u,c.r,p].join("/"),v=m.get(key)||{permission:c.a,duration:c.u,receiverCapacity:c.r,policy:p,contexts:0,preserve:0,strictGain:0,receiverLoss:0,inheritedGain:0,receiverAreaIncrease:0,returnedCases:0,reworkCases:0,restored:0,baselineRestored:0,restoredWithBacklog:0,sent:0,accepted:0,returned:0,receiverDone:0};
 v.contexts++;v.preserve+=r[17];v.strictGain+=r[18];v.receiverLoss+=r[19];v.inheritedGain+=+(r[4]>0);v.receiverAreaIncrease+=+(r[6]>0);v.returnedCases+=+(r[10]>0);v.reworkCases+=+(r[11]>0);v.restored+=+(r[15]>=0);v.baselineRestored+=+(r[16]>=0);v.restoredWithBacklog+=r[20];v.sent+=r[8];v.accepted+=r[9];v.returned+=r[10];v.receiverDone+=r[13];m.set(key,v);
}

export function partition(d,{onSummary=null,onTrace=null,onComparison=null}={}){
 let checks=0,nctx=0,runs=0,periods=0,ncomparisons=0;const sampled=[[],[],[]],selected=[],ag=new Map();
 for(const c of contexts(d)){
 nctx++;const keep=c.u===40&&c.l===7&&c.a==="revoked"&&c.r===7&&c.f===2&&c.x===3&&c.h===72;
 const q0=config(c,"local"),b=run(q0,keep||onTrace?r=>{if(keep)selected.push(r);if(onTrace)onTrace(r);}:null);checks+=b.checks;runs++;periods+=H;if(onSummary)onSummary(summary(q0,b));
 for(const p of policies.slice(1)){const q=config(c,p),x=run(q,keep||onTrace?r=>{if(keep)selected.push(r);if(onTrace)onTrace(r);}:null);checks+=x.checks;runs++;periods+=H;
 const r=compare(c,p,x,b);ncomparisons++;aggregateAdd(ag,c,p,r);if(c.l===3)sampled[permissions.indexOf(c.a)].push(r);if(onComparison)onComparison(r);if(onSummary)onSummary(summary(q,x));}
 }
 if(nctx!==6561||runs!==52488||periods!==6718464||ncomparisons!==45927||sampled.some(a=>a.length!==5103)||selected.length!==3072)throw Error("partition size "+[nctx,runs,periods,ncomparisons,...sampled.map(x=>x.length),selected.length].join("/"));
 const aggregate=[...ag.values()],fields=Object.keys(aggregate[0]);return {checks,runs,periods,ncomparisons,aggregate,sampleCsvs:sampled.map(a=>csv(comparisonFields,a)),selectedCsv:csv(traceFields,selected),aggregateCsv:csv(fields,aggregate.map(v=>fields.map(k=>v[k])))};
}

export function selfTest(){
 let n=0;const ck=(b,m)=>{n++;if(!b)throw Error(m);};
 const c={d:"steady",u:20,l:3,a:"full",r:10,f:0,x:6,h:36,v:2,id:"named"};
 const b=run(config(c,"local")),x=run(config(c,"open-ordinary"));n+=b.checks+x.checks;
 ck(b.sent===0&&b.done1===0,"local comparator");ck(x.sent>0&&x.done1>0,"remote service can complete actual action");
 const r=run(config({...c,a:"revoked",l:7,r:4,h:72},"open-protected"));n+=r.checks;ck(r.returned>0&&r.refused>0,"revocation returns in-flight work");
 const rd=run(config({...c,a:"revoked",u:20,l:1,r:4,h:72,x:6,v:0},"open-protected"));n+=rd.checks;ck(rd.redone>0,"revocation invalidates unfinished review");
 const rows=[];const a=run(config({...c,a:"delayed"},"open-protected"),v=>rows.push(v));n+=a.checks;ck(rows.filter(v=>v[1]<T+c.u/2).every(v=>v[9]===0),"no transfer before permission");
 const f=receiverFlow("open-protected",9,9,9,5,4);ck(f[0]>=4&&f[0]+2*f[1]+f[2]<=5,"protected local floor");
 const seq=receiverFlow("open-protected",0,1,0,3,0);ck(seq[1]===1&&seq[2]===0,"review cannot act same tick");
 ck(dispatchLimit(config(c,"spare-ordinary"),T,true,20,0,2)===0,"spare guard uses past capacity");
 ck(dispatchLimit(config(c,"bounded-protected"),T,true,20,12,10)===0,"outstanding guard");
 const rr=[];const t=run(config(c,"open-protected"),v=>rr.push(v));n+=t.checks;const first=rr.find(v=>v[9]>0);ck(rr.slice(first[1],first[1]+c.l).every(v=>v[10]===0)&&rr[first[1]+c.l][10]>0,"transit lag");
 let rejected=false;try{run(config({...c,l:0},"local"));}catch{rejected=true;}ck(rejected,"bad lag rejected");
 return n;
}
