function store(){
  return {journal:[],obligations:{},outbox:{},conflicts:[],version:0};
}

function clone(x){return JSON.parse(JSON.stringify(x));}

function validate(e){
  if(!e||!/^o[0-9]+$/.test(e.obligation)||!/^e[0-9]+$/.test(e.id)||!Number.isSafeInteger(e.seq)||e.seq<1||!["open","complete","reopen"].includes(e.kind)||typeof e.proof!=="boolean"||!(e.ref===null||/^e[0-9]+$/.test(e.ref)))throw Error("event");
}

function signature(e){return JSON.stringify([e.obligation,e.id,e.seq,e.kind,e.proof,e.ref]);}

function reduce(s,e){
  if(!e.proof)return false;
  if(e.kind==="open"&&s.phase==="new"&&e.ref===null){s.phase="open";return true;}
  if(e.kind==="complete"&&s.phase==="open"&&e.ref===null){s.phase="complete";s.completion=e.id;s.completions++;return true;}
  if(e.kind==="reopen"&&s.phase==="complete"&&e.ref===s.completion){s.phase="open";s.completion=null;s.revision++;return true;}
  return false;
}

function transaction(db,e,expected,fail){
  validate(e);
  if(!["none","before","after"].includes(fail))throw Error("fault");
  if(db.version!==expected)return {db,status:"stale"};
  if(fail==="before")return {db,status:"lost-before-commit"};
  const next=clone(db),key=e.obligation;
  if(!next.obligations[key])next.obligations[key]={phase:"new",next:1,revision:0,completion:null,completions:0,frozen:false,events:{},ids:{}};
  const s=next.obligations[key],sig=signature(e),old=s.ids[e.id];
  let status="recorded";
  next.journal.push(clone(e));
  if(old!==undefined){
    if(old===sig)status="duplicate";
    else{s.frozen=true;next.conflicts.push({obligation:key,event:clone(e),reason:"id"});status="conflict";}
  }else if(s.events[e.seq]!==undefined){
    s.frozen=true;next.conflicts.push({obligation:key,event:clone(e),reason:"sequence"});status="conflict";
  }else{
    s.ids[e.id]=sig;s.events[e.seq]=clone(e);
    while(!s.frozen&&s.events[s.next]){
      const x=s.events[s.next];
      if(!reduce(s,x)){s.frozen=true;next.conflicts.push({obligation:key,event:clone(x),reason:"transition"});status="conflict";break;}
      // These are reconciliation notifications, not authorization for clinical care.
      if(x.kind==="complete"||x.kind==="reopen"){
        const k=key+":"+x.id;
        next.outbox[k]={key:k,obligation:key,event:x.id,kind:x.kind,seq:x.seq,revision:s.revision,status:"pending"};
      }
      s.next++;
    }
  }
  next.version++;
  return {db:next,status:fail==="after"?"unknown-after-commit":status};
}

function deliver(db,sink,key,fail,mode){
  if(!["none","before","after"].includes(fail)||!["idempotent","non-idempotent"].includes(mode))throw Error("fault/mode");
  const x=db.outbox[key],s=x&&db.obligations[x.obligation];
  if(!x||!s||s.frozen||x.status==="sent")return {db,sink,status:"blocked"};
  if(fail==="before")return {db,sink,status:"lost-before-delivery"};
  const result=clone(sink);
  if(mode==="non-idempotent"||!result.keys[key]){
    result.count++;result.keys[key]=(result.keys[key]??0)+1;
  }
  if(fail==="after")return {db,sink:result,status:"unknown-after-delivery"};
  const next=clone(db);next.outbox[key].status="sent";next.version++;
  return {db:next,sink:result,status:"sent"};
}

function assertDB(db){
  let checks=0;
  for(const [k,s] of Object.entries(db.obligations)){
    if(s.completions!==s.revision+(s.phase==="complete"?1:0))throw Error("revision count");checks++;
    if((s.phase==="complete")!==(s.completion!==null))throw Error("completion identity");checks++;
    for(let i=1;i<s.next;i++){
      const e=s.events[i];if(!e)throw Error("gap");checks++;
      if(["complete","reopen"].includes(e.kind)&&!db.outbox[k+":"+e.id])throw Error("lost outbox");checks++;
    }
  }
  for(const [k,o] of Object.entries(db.outbox)){
    const s=db.obligations[o.obligation],e=s?.events[o.seq];
    if(!e||e.id!==o.event||e.kind!==o.kind||o.seq>=s.next||k!==o.obligation+":"+o.event)throw Error("orphan outbox");checks++;
  }
  return checks;
}

function trace(k){
  return [{obligation:k,id:"e1",seq:1,kind:"open",proof:true,ref:null},{obligation:k,id:"e2",seq:2,kind:"complete",proof:true,ref:null},{obligation:k,id:"e3",seq:3,kind:"reopen",proof:true,ref:"e2"},{obligation:k,id:"e4",seq:4,kind:"complete",proof:true,ref:null}];
}

function permutations(n,visit){
  const a=Array.from({length:n},(_,i)=>i);
  function go(k){if(k===n){visit(a.slice());return;}for(let j=k;j<n;j++){[a[k],a[j]]=[a[j],a[k]];go(k+1);[a[k],a[j]]=[a[j],a[k]];}}
  go(0);
}

function experiment(){
  const stats={orders:0,policyRuns:0,attempts:0,checks:0,byMode:{idempotent:{runs:0,complete:0,duplicateEffects:0,missingEffects:0}, "non-idempotent":{runs:0,complete:0,duplicateEffects:0,missingEffects:0}}};
  const events=[...trace("o0"),...trace("o1")];
  // Every eight-event order, crossed with four fixed failure plans.
  permutations(8,order=>{
    stats.orders++;
    for(const pattern of [0,1,2,3]){
      let db=store();
      for(let pos=0;pos<order.length;pos++){
        const e=events[order[pos]],fail=pattern===1&&pos%2===0?"before":pattern===2&&pos%2===0?"after":pattern===3?(pos%3===0?"before":pos%3===1?"after":"none"):"none";
        const a=transaction(db,e,db.version,fail);db=a.db;stats.attempts++;
        if(fail!=="none"){db=transaction(db,e,db.version,"none").db;stats.attempts++;}
      }
      stats.checks+=assertDB(db);
      if(Object.values(db.obligations).some(s=>s.phase!=="complete"||s.next!==5||s.revision!==1)||Object.keys(db.outbox).length!==6)throw Error("convergence");
      for(const mode of ["idempotent","non-idempotent"]){
        let d=db,sink={keys:{},count:0};
        const keys=Object.keys(db.outbox).sort();
        for(let i=0;i<keys.length;i++){
          const fail=pattern===0?"none":pattern===1&&i%2===0?"before":pattern===2&&i%2===0?"after":pattern===3?(i%3===0?"after":i%3===1?"before":"none"):"none";
          let a=deliver(d,sink,keys[i],fail,mode);d=a.db;sink=a.sink;stats.attempts++;
          if(fail!=="none"){a=deliver(d,sink,keys[i],"none",mode);d=a.db;sink=a.sink;stats.attempts++;}
        }
        const q=stats.byMode[mode];q.runs++;stats.policyRuns++;
        const missing=keys.filter(k=>!sink.keys[k]).length;
        const duplicates=sink.count-Object.keys(sink.keys).length;
        q.missingEffects+=missing;q.duplicateEffects+=duplicates;
        if(!missing&&!duplicates&&keys.every(k=>d.outbox[k].status==="sent"))q.complete++;
        if(mode==="idempotent"&&(missing||duplicates))throw Error("idempotency");
        stats.checks+=assertDB(d);
      }
    }
  });
  return stats;
}

function audit(){
  let checks=0;
  const t=trace("o0");
  let db=store();
  const old=db.version;
  db=transaction(db,t[0],old,"none").db;
  if(transaction(db,t[1],old,"none").status!=="stale")throw Error("stale writer");checks++;
  for(const e of t.slice(1))db=transaction(db,e,db.version,"none").db;
  const c=transaction(db,{...t[1],proof:false},db.version,"none");
  if(!c.db.obligations.o0.frozen||c.db.conflicts.length!==1)throw Error("conflict");checks++;
  if(deliver(c.db,{keys:{},count:0},"o0:e2","none","idempotent").status!=="blocked")throw Error("frozen delivery");checks++;
  const b=transaction(db,{...t[1],id:"e9"},db.version,"none");
  if(!b.db.obligations.o0.frozen)throw Error("sequence conflict");checks++;
  for(let mask=0;mask<16;mask++){
    let d=store();for(const e of [...t].reverse())if(mask&(1<<(e.seq-1)))d=transaction(d,e,d.version,"none").db;
    let prefix=0;while(prefix<4&&(mask&(1<<prefix)))prefix++;
    if((d.obligations.o0?.next??1)!==prefix+1)throw Error("gap");checks+=assertDB(d)+1;
  }
  return checks;
}

export {store,transaction,deliver,assertDB,trace,experiment,audit};
