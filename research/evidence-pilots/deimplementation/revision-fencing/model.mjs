function state(){return {rev:0,fence:0,lease:null,phase:0,receiverRev:0,receiverPhase:0,receiverFence:0,seen:0,effects:0,duplicates:0,regressions:0,staleAtEffect:0,expiredAtEffect:0,blocked:0,unknown:0,ack:0,claims:[],sent:[],attempts:0,conflict:false};}

function snapshot(s){return {rev:s.rev,phase:s.phase,fence:s.fence};}

function check(s){
  if(s.rev<0||s.receiverRev<0||s.receiverRev>s.rev||s.receiverFence>s.fence||s.ack>s.effects+s.blocked+s.duplicates)throw Error("state");
  if(s.lease&&s.lease.fence!==s.fence)throw Error("lease");
  if(s.phase!==s.rev%2||s.receiverPhase!==s.receiverRev%2)throw Error("phase revision");
}

function claim(s,worker,day,ttl){
  if(s.conflict||s.lease&&day<s.lease.until)return null;
  s.fence++;s.lease={worker,fence:s.fence,until:day+ttl};
  const m={...snapshot(s),worker,until:day+ttl,key:s.rev};
  s.claims[worker]=m;
  return m;
}

function correction(s){
  s.rev++;s.phase=s.rev%2;
}

function send(s,m,day,policy,unknown){
  if(!m)return;
  s.attempts++;
  const current=s.lease&&s.lease.fence===m.fence&&s.lease.worker===m.worker&&day<s.lease.until;
  const older=m.rev<s.receiverRev;
  const stale=m.rev!==s.rev;
  const used=(s.seen&(1<<m.key))!==0;
  // Receiver-only monotonic fencing is not the same as checking source
  // revision and claim at the instant of effect.
  if(policy!=="blind"&&used){s.duplicates++;return;}
  if((policy==="monotone"||policy==="authoritative")&&(older||m.fence<s.receiverFence)){s.blocked++;return;}
  if(policy==="authoritative"&&(!current||stale||s.conflict)){s.blocked++;return;}
  if(older)s.regressions++;
  if(stale)s.staleAtEffect++;
  if(!current)s.expiredAtEffect++;
  s.receiverRev=m.rev;s.receiverPhase=m.phase;
  s.receiverFence=Math.max(s.receiverFence,m.fence);
  s.seen|=1<<m.key;s.effects++;
  if(unknown){s.unknown++;return;}
  s.ack++;
}

function simulate(p,policy,order){
  const s=state();
  // Initial source state is open (revision 0); first update marks complete.
  correction(s);
  // 8 abstract operations, permutations represent delivery/interleaving
  // schedules; claim/retry may be unavailable, never invented.
  for(let i=0;i<order.length;i++){
    const op=order[i],day=Math.floor(i/p.rate);
    if(op===0)claim(s,0,day,p.ttl);
    if(op===1)claim(s,1,day,p.ttl);
    if(op===2)send(s,s.claims[0],day,policy,p.ack===1);
    if(op===3)send(s,s.claims[1],day,policy,p.ack===2);
    if(op===4)correction(s);
    if(op===5)send(s,s.claims[0],day,policy,false);
    if(op===6){if(p.conflict)s.conflict=true;else correction(s);}
    if(op===7)send(s,s.claims[1],day,policy,false);
    check(s);
  }
  // Controlled reconciliation after all scheduled interleavings:
  // only conflict-free source state can issue a fresh administrative snapshot.
  const day=Math.ceil(order.length/p.rate)+p.ttl;
  if(!s.conflict){const fresh=claim(s,0,day,p.ttl);send(s,fresh,day,policy,false);check(s);}
  const finalMatch=s.receiverRev===s.rev&&s.receiverPhase===s.phase;
  return {effects:s.effects,duplicates:s.duplicates,regressions:s.regressions,staleAtEffect:s.staleAtEffect,expiredAtEffect:s.expiredAtEffect,blocked:s.blocked,unknown:s.unknown,attempts:s.attempts,finalMatch,conflict:s.conflict};
}

function permutations(n,visit){
  const a=Array.from({length:n},(_,i)=>i);
  function go(k){if(k===n){visit(a);return;}for(let j=k;j<n;j++){[a[k],a[j]]=[a[j],a[k]];go(k+1);[a[k],a[j]]=[a[j],a[k]];}}
  go(0);
}

function experiment(){
  const modes=["blind","dedup","monotone","authoritative"];
  const byMode=Object.fromEntries(modes.map(m=>[m,{runs:0,attempts:0,effects:0,duplicates:0,regressions:0,staleAtEffect:0,expiredAtEffect:0,blocked:0,unknown:0,finalMatch:0,conflictRuns:0,conflictFreeMatch:0}]));
  let orders=0,contexts=0,runs=0,checks=0;
  const matched={dedupStaleAuthoritativeNot:0,monotoneStaleAuthoritativeNot:0,monotoneExpiredAuthoritativeNot:0};
  // Every ordering of eight distinct operations crossed with 24 parameter settings.
  permutations(8,order=>{
    orders++;
    for(const ttl of [1,3])for(const rate of [1,2])for(const ack of [0,1,2])for(const conflict of [false,true]){
      const p={ttl,rate,ack,conflict};contexts++;
      const results=modes.map(m=>simulate(p,m,order));
      for(let j=0;j<modes.length;j++){
        const x=results[j],q=byMode[modes[j]];
        q.runs++;runs++;checks+=8+(conflict?0:1);
        for(const k of ["attempts","effects","duplicates","regressions","staleAtEffect","expiredAtEffect","blocked","unknown"])q[k]+=x[k];
        if(x.finalMatch)q.finalMatch++;
        if(conflict)q.conflictRuns++;else if(x.finalMatch)q.conflictFreeMatch++;
      }
      const a=results[3];
      if(a.staleAtEffect||a.expiredAtEffect||a.regressions)throw Error("authoritative fence");
      if(!conflict&&!a.finalMatch)throw Error("fresh reconciliation");
      if(results[2].regressions)throw Error("monotone regression");
      if(results[1].staleAtEffect&&!a.staleAtEffect)matched.dedupStaleAuthoritativeNot++;
      if(results[2].staleAtEffect&&!a.staleAtEffect)matched.monotoneStaleAuthoritativeNot++;
      if(results[2].expiredAtEffect&&!a.expiredAtEffect)matched.monotoneExpiredAuthoritativeNot++;
    }
  });
  return {orders,contexts,runs,checks,byMode,matched};
}

function focused(){
  let checks=0;
  for(const policy of ["blind","dedup","monotone","authoritative"]){
    const s=state();correction(s);
    const old=claim(s,0,0,1);
    correction(s);
    const next=claim(s,1,1,2);
    send(s,next,1,policy,true);
    send(s,next,1,policy,false);
    send(s,old,1,policy,false);
    check(s);checks++;
    if(policy==="monotone"||policy==="authoritative"){if(s.receiverRev!==2)throw Error("regression");checks++;}
    if(policy==="authoritative"&&(s.staleAtEffect||s.expiredAtEffect))throw Error("fence");
    checks++;
  }
  const s=state();correction(s);const m=claim(s,0,0,3);s.conflict=true;send(s,m,0,"authoritative",false);
  if(s.effects!==0||s.blocked!==1)throw Error("conflict");checks++;
  return checks;
}

export {state,claim,correction,send,simulate,experiment,focused};
