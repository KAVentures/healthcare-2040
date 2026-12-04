function state(){return {phase:"origin",owner:"origin",attempt:0,dest:null,revision:0,completion:null,completedCount:0};}

function event(id,seq,type,attempt,dest=null,proof=false,ref=null){return {id,seq,type,attempt,dest,proof,ref};}

function signature(e){return [e.seq,e.type,e.attempt,e.dest??"",e.proof?1:0,e.ref??""].join("|");}

function validEvent(e){
  if(!e||typeof e.id!=="string"||!e.id||e.id.includes("|")||!Number.isSafeInteger(e.seq)||e.seq<1||!Number.isSafeInteger(e.attempt)||e.attempt<0||!["accept","depart","arrive","cancel","interrupt","reconcile","complete","reopen"].includes(e.type)||![null,"A","B"].includes(e.dest)||typeof e.proof!=="boolean"||!(e.ref===null||typeof e.ref==="string"&&!e.ref.includes("|")))throw Error("invalid event");
}

function reduce(s,e){
  if(e.type==="reopen"){
    if(s.phase!=="completed"||!e.proof||e.ref!==s.completion||e.attempt!==s.attempt||e.dest!==null)return false;
    s.phase="origin";s.owner="origin";s.dest=null;s.completion=null;s.revision++;return true;
  }
  if(s.phase==="completed")return false;
  if(e.type==="accept"){
    if(s.phase!=="origin"||e.attempt!==s.attempt+1||!["A","B"].includes(e.dest)||!e.proof)return false;
    s.attempt=e.attempt;s.dest=e.dest;s.phase="accepted";return true;
  }
  if(e.attempt!==s.attempt)return false;
  if(e.type==="depart"&&s.phase==="accepted"&&e.dest===s.dest&&e.proof){s.phase="transit";s.owner="transport";return true;}
  if(e.type==="arrive"&&s.phase==="transit"&&e.dest===s.dest&&e.proof){s.phase="receiver";s.owner=s.dest;return true;}
  if(e.type==="cancel"&&s.phase==="accepted"&&e.dest===s.dest&&e.proof){s.phase="origin";s.dest=null;return true;}
  if(e.type==="interrupt"&&s.phase==="transit"&&e.dest===s.dest&&e.proof){s.phase="reconciliation";return true;}
  if(e.type==="reconcile"&&s.phase==="reconciliation"&&e.dest===s.dest&&e.proof){s.phase="origin";s.owner="origin";s.dest=null;return true;}
  if(e.type==="complete"&&e.proof&&((s.phase==="origin"&&e.dest===null)||(s.phase==="receiver"&&e.dest===s.dest))){
    s.phase="completed";s.completion=e.id;s.completedCount++;return true;
  }
  return false;
}

function invariant(s){
  if((s.phase==="completed")!==(s.completion!==null))throw Error("terminal evidence");
  if(s.completedCount!==s.revision+(s.phase==="completed"?1:0))throw Error("revision count");
  if(["origin","accepted"].includes(s.phase)&&s.owner!=="origin")throw Error("origin owner");
  if(["transit","reconciliation"].includes(s.phase)&&s.owner!=="transport")throw Error("transport owner");
  if(s.phase==="receiver"&&s.owner!==s.dest)throw Error("receiver owner");
}

function ledger(mode){
  if(!["ordered","direct"].includes(mode))throw Error("mode");
  return {mode,s:state(),next:1,byId:new Map(),bySeq:new Map(),frozen:false,reason:null,applied:0,rejected:0,duplicates:0,conflicts:0,buffered:0};
}

function freeze(l,reason){l.frozen=true;l.reason=reason;l.conflicts++;return "conflict";}

function ingest(l,e){
  validEvent(e);const sig=signature(e),old=l.byId.get(e.id);
  if(old!==undefined){if(old===sig){l.duplicates++;return "duplicate";}return freeze(l,"id-conflict");}
  if(l.bySeq.has(e.seq)&&l.bySeq.get(e.seq).id!==e.id)return freeze(l,"sequence-conflict");
  // Store every first-seen structurally valid event before projection, including
  // events received while frozen. No automatic release from a conflict.
  l.byId.set(e.id,sig);l.bySeq.set(e.seq,e);
  if(l.frozen)return "frozen";
  if(l.mode==="direct"){
    if(!reduce(l.s,e)){l.rejected++;return "rejected";}
    l.applied++;return "applied";
  }
  if(e.seq>l.next)l.buffered++;
  while(l.bySeq.has(l.next)){
    const x=l.bySeq.get(l.next);
    if(!reduce(l.s,x)){l.rejected++;return freeze(l,"invalid-ordered-transition");}
    l.applied++;l.next++;
  }
  return e.seq<l.next?"applied":"buffered";
}

function projection(l){
  return {state:{...l.s},next:l.next,frozen:l.frozen,reason:l.reason,applied:l.applied,rejected:l.rejected,duplicates:l.duplicates,conflicts:l.conflicts,buffered:l.buffered,usable:!l.frozen};
}

function reconstruct(mode,journal){
  const l=ledger(mode);
  for(const e of journal){ingest(l,e);invariant(l.s);}
  return l;
}

function traces(){
  const E=(i,t,a,d=null,p=true,ref=null)=>event("e"+i,i,t,a,d,p,ref);
  return [
    [E(1,"accept",1,"A"),E(2,"cancel",1,"A"),E(3,"accept",2,"B"),E(4,"depart",2,"B"),E(5,"arrive",2,"B"),E(6,"complete",2,"B"),E(7,"reopen",2,null,true,"e6"),E(8,"complete",2)],
    [E(1,"accept",1,"A"),E(2,"depart",1,"A"),E(3,"interrupt",1,"A"),E(4,"reconcile",1,"A"),E(5,"accept",2,"B"),E(6,"depart",2,"B"),E(7,"arrive",2,"B"),E(8,"complete",2,"B")],
    [E(1,"complete",0),E(2,"reopen",0,null,true,"e1"),E(3,"accept",1,"A"),E(4,"depart",1,"A"),E(5,"arrive",1,"A"),E(6,"complete",1,"A"),E(7,"reopen",1,null,true,"e6"),E(8,"complete",1)],
    [E(1,"accept",1,"A"),E(2,"cancel",1,"A"),E(3,"accept",2,"B"),E(4,"cancel",2,"B"),E(5,"accept",3,"A"),E(6,"depart",3,"A"),E(7,"arrive",3,"A"),E(8,"complete",3,"A")]
  ];
}

function permutations(n,visit){
  const a=Array.from({length:n},(_,i)=>i);
  function go(k){if(k===n){visit(a);return;}for(let j=k;j<n;j++){[a[k],a[j]]=[a[j],a[k]];go(k+1);[a[k],a[j]]=[a[j],a[k]];}}
  go(0);
}

function experiment(){
  const stats={orders:0,policyRuns:0,applications:0,invariantChecks:0,byMode:{ordered:{runs:0,exact:0,terminal:0,duplicates:0,rejected:0,buffered:0},direct:{runs:0,exact:0,terminal:0,duplicates:0,rejected:0,buffered:0}},byTrace:[]};
  const all=traces();
  for(let ti=0;ti<all.length;ti++){
    const t=all[ti],expected=reconstruct("ordered",t).s;
    const eq=s=>s.phase===expected.phase&&s.owner===expected.owner&&s.attempt===expected.attempt&&s.dest===expected.dest&&s.revision===expected.revision&&s.completion===expected.completion&&s.completedCount===expected.completedCount;
    const local={trace:ti+1,orders:0,orderedExact:0,directExact:0};
    permutations(t.length,order=>{
      stats.orders++;local.orders++;
      for(const mode of ["ordered","direct"]){
        const l=ledger(mode);stats.policyRuns++;
        for(const i of order){
          ingest(l,t[i]);invariant(l.s);stats.applications++;stats.invariantChecks++;
          if(ingest(l,t[i])!=="duplicate")throw Error("exact replay");invariant(l.s);stats.applications++;stats.invariantChecks++;
        }
        const q=stats.byMode[mode];q.runs++;
        if(eq(l.s)){q.exact++;local[mode+"Exact"]++;}
        if(l.s.phase==="completed")q.terminal++;
        q.duplicates+=l.duplicates;q.rejected+=l.rejected;q.buffered+=l.buffered;
        if(mode==="ordered"&&(!eq(l.s)||l.next!==t.length+1||l.frozen))throw Error("ordered convergence");
      }
    });
    stats.byTrace.push(local);
  }
  return stats;
}

function audit(){
  let gapCases=0,crashCuts=0,conflictCases=0,invalidCases=0,checks=0;
  for(const t of traces()){
    // Every subset in both forward and reverse order: a gap can never be skipped.
    for(let mask=0;mask<2**t.length;mask++)for(const reverse of [false,true]){
      const chosen=t.filter((_,i)=>mask&(1<<i));
      if(reverse)chosen.reverse();
      const l=reconstruct("ordered",chosen);
      let prefix=0;while(prefix<t.length&&(mask&(1<<prefix)))prefix++;
      const expected=reconstruct("ordered",t.slice(0,prefix));
      if(JSON.stringify(l.s)!==JSON.stringify(expected.s)||l.next!==prefix+1)throw Error("gap skipped");
      gapCases++;checks++;
    }
    // A restart rebuilds projection from the acknowledged input journal,
    // including duplicates. This models replay, not real storage atomicity.
    for(const order of [t,[...t].reverse(),[...t.slice(4),...t.slice(0,4)]]){
      const journal=order.flatMap(x=>[x,x]);
      for(let cut=0;cut<=journal.length;cut++){
        const first=journal.slice(0,cut),rest=journal.slice(cut);
        const before=reconstruct("ordered",first),after=reconstruct("ordered",first);
        if(JSON.stringify(projection(before))!==JSON.stringify(projection(after)))throw Error("restart prefix");
        for(const e of rest){ingest(after,e);invariant(after.s);}
        if(JSON.stringify(projection(after))!==JSON.stringify(projection(reconstruct("ordered",journal))))throw Error("restart divergence");
        crashCuts++;checks+=2;
      }
    }
    for(let i=0;i<t.length;i++){
      const prefix=t.slice(0,i+1),l=reconstruct("ordered",prefix),before=JSON.stringify(l.s);
      const bad={...t[i],proof:!t[i].proof};
      if(ingest(l,bad)!=="conflict"||!l.frozen||JSON.stringify(l.s)!==before)throw Error("ID conflict");
      for(const e of t.slice(i+1))ingest(l,e);
      if(JSON.stringify(l.s)!==before||projection(l).usable)throw Error("frozen progression");
      const m=reconstruct("ordered",prefix),b={...t[i],id:"conflicting-seq"};
      if(ingest(m,b)!=="conflict"||!m.frozen)throw Error("sequence conflict");
      conflictCases+=2;checks+=3;
      const invalid=t.map((e,j)=>j===i?{...e,proof:false}:e);
      const x=reconstruct("ordered",invalid);
      if(!x.frozen||x.next!==i+1)throw Error("invalid transition did not freeze");
      invalidCases++;checks++;
    }
  }
  return {gapCases,crashCuts,conflictCases,invalidCases,checks};
}

export {state,event,reduce,invariant,ledger,ingest,projection,reconstruct,traces,experiment,audit};
