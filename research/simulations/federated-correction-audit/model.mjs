// Synthetic correction audit. No actual medical records or authority.
export const profiles=[
  {
    "id": "amendment",
    "current": 2,
    "used": [
      1,
      1,
      1
    ],
    "responsible": [
      true,
      true,
      true
    ]
  },
  {
    "id": "second-amendment",
    "current": 3,
    "used": [
      1,
      2,
      3
    ],
    "responsible": [
      true,
      true,
      true
    ]
  },
  {
    "id": "mixed-dependency",
    "current": 3,
    "used": [
      1,
      0,
      2
    ],
    "responsible": [
      true,
      false,
      false
    ]
  }
];
export const scopes=[
  {
    "id": "all",
    "allowed": [
      true,
      true,
      true
    ]
  },
  {
    "id": "one",
    "allowed": [
      true,
      false,
      false
    ]
  },
  {
    "id": "none",
    "allowed": [
      false,
      false,
      false
    ]
  }
];
export const modes=[
  "none",
  "received",
  "reviewed",
  "completed",
  "stale",
  "out-of-order",
  "conflicting",
  "late",
  "duplicate",
  "unlinked-completion"
];
export function fixture(profile,mode) {
 const v=profile.current, current={kind:"receipt",time:5,version:v,digest:"canonical-"+v}, old={kind:"receipt",time:6,version:v-1,digest:"canonical-"+(v-1)}, review={kind:"review",time:7,version:v,digest:"canonical-"+v}, complete={kind:"completion",time:8,version:v,digest:"canonical-"+v};
 switch(mode){
 case "none":return [];
 case "received":return [current];
 case "reviewed":return [current,review];
 case "completed":return [current,review,complete];
 case "stale":return [old];
 case "out-of-order":return [current,old];
 case "conflicting":return [current,{...current,time:6,digest:"conflict-"+v},review,complete];
 case "late":return [{...current,time:10}];
 case "duplicate":return [current,{...current,time:6},review,complete];
 case "unlinked-completion":return [current,complete];
 default:throw Error("Unknown mode");
 }
}

export function auditReceiver(reference, receiver, allowed, events, cutoff=9) {
 if(!Number.isSafeInteger(cutoff)||cutoff<0||!Number.isSafeInteger(reference.current)||reference.current<2||!Number.isInteger(receiver)||receiver<0||receiver>2||typeof allowed!=="boolean")throw Error("invalid audit input");
 const v=reference.current;
 const used=reference.used[receiver];
 if(!Number.isInteger(used)||used<0||used>v||typeof reference.responsible[receiver]!=="boolean")throw Error("invalid reference");
 if(!Array.isArray(events))throw Error("invalid events");
 for(const e of events)if(!["receipt","review","completion"].includes(e.kind)||!Number.isSafeInteger(e.time)||e.time<0||!Number.isInteger(e.version)||e.version<1||typeof e.digest!=="string"||!e.digest)throw Error("invalid event");
 const observed=events.filter(e=>e.time<=cutoff);
 const receipts=observed.filter(e=>e.kind==="receipt");
 const canonical=e=>e.version===v&&e.digest==="canonical-"+v;
 const currentReceipts=receipts.filter(canonical);
 const conflict=receipts.some(e=>e.version===v&&!canonical(e));
 const unexpected=receipts.some(e=>e.version>v);
 const unauthorized=(!allowed)&&observed.length>0;
 const distinct=new Set(receipts.map(e=>e.version+":"+e.digest));
 const duplicateCount=receipts.length-distinct.size;
 const latestVersion=receipts.reduce((max,e)=>Math.max(max,e.version),0);
 const lastReceipt=receipts.length?receipts.reduce((a,b)=>a.time>b.time?a:b):null;
 const fresh=allowed&&currentReceipts.length>0&&!conflict&&!unexpected;
 const receiptTime=fresh?Math.min(...currentReceipts.map(e=>e.time)):null;
 // Strict order rather than array ordering: same-time claims have no established causal order.
 const reviews=fresh?observed.filter(e=>e.kind==="review"&&canonical(e)&&e.time>receiptTime):[];
 const reviewTime=reviews.length?Math.min(...reviews.map(e=>e.time)):null;
 const completions=reviewTime===null?[]:observed.filter(e=>e.kind==="completion"&&canonical(e)&&e.time>reviewTime);
 const linkedCompletion=completions.length>0;
 const affected=used>0&&used<v;
 const duty=affected&&reference.responsible[receiver];
 // Restricted access never by itself discharges an independently assigned obligation.
 const outstanding=duty&&!linkedCompletion;
 return {receiver,allowed,used,affected,duty,observedCount:observed.length,lateCount:events.length-observed.length,receiptCount:receipts.length,duplicateCount,latestVersion,lastVersion:lastReceipt?.version??0,conflict,unexpected,unauthorized,fresh,reviewed:reviewTime!==null,linkedCompletion,outstanding,receiptTime,reviewTime,completionTime:linkedCompletion?Math.min(...completions.map(e=>e.time)):null};
}

export function auditCase(profile,scope,modeNames,cutoff=9){
 if(modeNames.length!==3||scope.allowed.length!==3)throw Error("expected three receivers");
 const receivers=modeNames.map((mode,i)=>auditReceiver(profile,i,scope.allowed[i],fixture(profile,mode),cutoff));
 const duties=receivers.filter(r=>r.duty);
 const permitted=receivers.filter(r=>r.allowed);
 const count=key=>receivers.filter(r=>r[key]).length;
 return {receivers,affected:count("affected"),duties:duties.length,fresh:count("fresh"),reviewed:count("reviewed"),completed:count("linkedCompletion"),outstanding:count("outstanding"),unauthorized:count("unauthorized"),conflicts:count("conflict"),permitted:permitted.length,allPermittedFresh:permitted.length>0&&permitted.every(r=>r.fresh),allDutiesLinked:duties.length>0&&duties.every(r=>r.linkedCompletion),noOutstanding:duties.every(r=>!r.outstanding),naiveReceiptComplete:receivers.every(r=>r.receiptCount>0)};
}

export function* grid(profile,scope){
 for(const a of modes)for(const b of modes)for(const c of modes){
 const names=[a,b,c];
 yield {id:[profile.id,scope.id,...names].join("/"),names, ...auditCase(profile,scope,names)};
 }
}

export function cell(x){return x===null?"":typeof x==="boolean"?(x?"1":"0"):String(x);}

export function csvRow(values){return values.map(cell).join(",");}

export function exportGrid(profile,scope){
 const cases=[csvRow(["case_id","mode_0","mode_1","mode_2",...caseFields])];
 const details=[csvRow(["case_id","mode",...receiverFields])];
 let totals={cases:0,receivers:0,anyOutstanding:0,naiveWithOutstanding:0,anyUnauthorized:0,anyConflict:0,allPermittedFresh:0,allDutiesLinked:0,noOutstanding:0};
 for(const c of grid(profile,scope)){
 cases.push(csvRow([c.id,...c.names,...caseFields.map(k=>c[k])]));
 for(const r of c.receivers)details.push(csvRow([c.id,c.names[r.receiver],...receiverFields.map(k=>r[k])]));
 totals.cases++;totals.receivers+=c.receivers.length;
 totals.anyOutstanding+=Number(c.outstanding>0);totals.naiveWithOutstanding+=Number(c.naiveReceiptComplete&&c.outstanding>0);totals.anyUnauthorized+=Number(c.unauthorized>0);totals.anyConflict+=Number(c.conflicts>0);totals.allPermittedFresh+=Number(c.allPermittedFresh);totals.allDutiesLinked+=Number(c.allDutiesLinked);totals.noOutstanding+=Number(c.noOutstanding);
 }
 return {cases:cases.join("\n")+"\n",details:details.join("\n")+"\n",totals};
}

export function selfTest(){
 let assertions=0;
 function check(condition,label){assertions++;if(!condition)throw Error(label);}
 const freshModes=new Set(["received","reviewed","completed","out-of-order","duplicate","unlinked-completion"]);
 const reviewModes=new Set(["reviewed","completed","duplicate"]);
 const completionModes=new Set(["completed","duplicate"]);
 for(const p of profiles)for(const s of scopes){
 let count=0; const ids=new Set();
 for(const c of grid(p,s)){
 count++;check(!ids.has(c.id),"unique case");ids.add(c.id);
 check(c.outstanding<=c.duties,"duty bound");
 check(c.completed<=c.reviewed&&c.reviewed<=c.fresh,"stage monotonicity");
 check(c.noOutstanding===(c.outstanding===0),"outstanding identity");
 check(c.allDutiesLinked===(c.duties>0&&c.outstanding===0),"nonvacuous duty completion");
 check(c.receivers.length===3,"receiver count");
 for(const r of c.receivers){
 const mode=c.names[r.receiver], permitted=s.allowed[r.receiver];
 check(r.fresh===(permitted&&freshModes.has(mode)),"independent mode freshness oracle");
 check(r.reviewed===(permitted&&reviewModes.has(mode)),"independent review oracle");
 check(r.linkedCompletion===(permitted&&completionModes.has(mode)),"independent completion oracle");
 check(r.affected===(p.used[r.receiver]>0&&p.used[r.receiver]<p.current),"affected reference");
 check(r.duty===(r.affected&&p.responsible[r.receiver]),"duty reference");
 check(r.outstanding===(r.duty&&!r.linkedCompletion),"open responsibility");
 check(r.unauthorized===(!permitted&&!["none","late"].includes(mode)),"scope oracle");
 check(r.duplicateCount===(mode==="duplicate"?1:0),"duplicate oracle");
 check(r.conflict===(mode==="conflicting"),"conflict oracle");
 check(r.lateCount===(mode==="late"?1:0),"cutoff oracle");
 }
 }
 check(count===1000,"factorial cardinality");
 }
 const p=profiles[0], receipt={kind:"receipt",time:5,version:2,digest:"canonical-2"}, review={kind:"review",time:6,version:2,digest:"canonical-2"}, complete={kind:"completion",time:7,version:2,digest:"canonical-2"};
 check(auditReceiver(p,0,true,[complete,review,receipt]).linkedCompletion,"array order independent");
 check(!auditReceiver(p,0,true,[receipt,{...review,time:5},complete]).linkedCompletion,"same-time causal order unproved");
 check(!auditReceiver(p,0,true,[receipt,review,{...complete,digest:"wrong"}]).linkedCompletion,"completion must match digest");
 check(!auditReceiver(p,0,true,[receipt,review,complete,{...receipt,time:8,version:3}]).fresh,"unexpected future version");
 check(!auditReceiver(p,0,true,[receipt,review,complete],6).linkedCompletion,"cutoff excludes later completion");
 check(auditReceiver(p,0,true,fixture(p,"late"),10).fresh,"late arrival eventually observable");
 check(auditReceiver(p,0,true,fixture(p,"out-of-order")).lastVersion===1,"stale final arrival");
 check(auditReceiver(p,0,true,fixture(p,"out-of-order")).latestVersion===2,"max version not last arrival");
 let rejected=false;try{auditReceiver(p,0,true,[{...receipt,time:-1}]);}catch{rejected=true;}check(rejected,"reject malformed timestamp");
 rejected=false;try{auditReceiver(p,0,true,[{...receipt,kind:"unknown"}]);}catch{rejected=true;}check(rejected,"reject malformed kind");
 return assertions;
}
export const caseFields=["affected","duties","fresh","reviewed","completed","outstanding","unauthorized","conflicts","permitted","allPermittedFresh","allDutiesLinked","noOutstanding","naiveReceiptComplete"];
export const receiverFields=["receiver","allowed","used","affected","duty","observedCount","lateCount","receiptCount","duplicateCount","latestVersion","lastVersion","conflict","unexpected","unauthorized","fresh","reviewed","linkedCompletion","outstanding","receiptTime","reviewTime","completionTime"];
