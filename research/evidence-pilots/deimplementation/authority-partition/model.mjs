const H=32, INF=1000;
const CHANNEL={"request":1,"response":2,"invalidation":4,"repair":8};
const PROFILES=[
  {
    "id": "none",
    "start": 0,
    "end": 0,
    "mask": 0
  },
  {
    "id": "all-early",
    "start": 0,
    "end": 5,
    "mask": 15
  },
  {
    "id": "all-middle",
    "start": 3,
    "end": 9,
    "mask": 15
  },
  {
    "id": "all-late",
    "start": 8,
    "end": 16,
    "mask": 15
  },
  {
    "id": "read-only",
    "start": 2,
    "end": 10,
    "mask": 1
  },
  {
    "id": "reply-only",
    "start": 2,
    "end": 10,
    "mask": 2
  },
  {
    "id": "invalidation-only",
    "start": 2,
    "end": 14,
    "mask": 4
  },
  {
    "id": "repair-only",
    "start": 2,
    "end": 14,
    "mask": 8
  },
  {
    "id": "source-check",
    "start": 5,
    "end": 18,
    "mask": 3
  },
  {
    "id": "revocation-repair",
    "start": 4,
    "end": 22,
    "mask": 12
  }
];
const MODES=["blind","local","ttl","remote","remote-ttl","atomic-reference","advisory"];

function reachable(profile,t,channel){
  return !(t>=profile.start&&t<profile.end&&(profile.mask&channel));
}

function firstReachable(profile,t,channel){
  return reachable(profile,t,channel)?t:profile.end;
}

function timeline(p){
  const read=p.request+p.readDelay;
  const reply=read+p.replyDelay;
  const effect=reply+p.useDelay;
  const corrected=p.correction>=0;
  const c=corrected?p.correction:INF;
  // Source read happens after any correction at that time. A reply
  // transports the revision observed at read, not a fresh read at reply.
  const readOK=reachable(p.profile,read,CHANNEL.request);
  const replyOK=reachable(p.profile,reply,CHANNEL.response);
  const remote=readOK&&replyOK?(read<c?"fresh":"obsolete"):"unavailable";
  const invalidation=corrected?firstReachable(p.profile,c+p.invalidateDelay,CHANNEL.invalidation):INF;
  const repair=corrected?firstReachable(p.profile,c+p.repairDelay,CHANNEL.repair):INF;
  const knowledge=Math.min(invalidation,repair)<=effect;
  const fresh=effect<c;
  const currentReachable=reachable(p.profile,effect,CHANNEL.request)&&reachable(p.profile,effect,CHANNEL.response);
  // TTL measures age since initial snapshot at time zero, not since a reply.
  const ageOK=effect<p.ttl;
  return {read,reply,effect,c,remote,invalidation,repair,knowledge,fresh,currentReachable,ageOK};
}

function allowed(t,mode){
  switch(mode){
    case "blind":return true;
    case "local":return !t.knowledge;
    case "ttl":return !t.knowledge&&t.ageOK;
    case "remote":return !t.knowledge&&t.remote==="fresh";
    case "remote-ttl":return !t.knowledge&&t.remote==="fresh"&&t.ageOK;
    case "atomic-reference":return t.currentReachable&&t.fresh;
    case "advisory":return false;
    default:throw Error("mode");
  }
}

function exposure(t,accept){
  if(!accept||t.c===INF)return {duration:0,residual:false};
  // Invalidation and repair happen before the use at equal time.
  // Only an event strictly AFTER use can clear a newly applied snapshot.
  const clear=Math.min(t.invalidation>t.effect?t.invalidation:INF,t.repair>t.effect?t.repair:INF,H);
  const start=Math.max(t.c,t.effect);
  return {duration:Math.max(0,clear-start),residual:clear===H&&start<H};
}

function exposureByClock(t,accept){
  let shown=false,duration=0;
  for(let day=0;day<H;day++){
    if(day===t.invalidation||day===t.repair)shown=false;
    if(day===t.effect&&accept)shown=true;
    if(day>=t.c&&shown)duration++;
  }
  return {duration,residual:shown&&t.c<H};
}

function evaluate(p,mode){
  const t=timeline(p),accept=allowed(t,mode);
  return {accept,fresh:t.fresh,remote:t.remote,...exposure(t,accept)};
}

function audit(){
  let checks=0,clockComparisons=0,indistinguishable=0;
  for(const profile of PROFILES)
  for(const correction of [-1,1,3,5,9])
  for(const request of [0,2,4])
  for(const readDelay of [0,2])
  for(const replyDelay of [0,2])
  for(const useDelay of [0,3])
  for(const invalidateDelay of [0,4])
  for(const repairDelay of [0,4])
  for(const ttl of [2,8]){
    const p={profile,correction,request,readDelay,replyDelay,useDelay,invalidateDelay,repairDelay,ttl};
    const t=timeline(p);
    for(const mode of MODES){
      const accept=allowed(t,mode),a=exposure(t,accept),b=exposureByClock(t,accept);
      if(a.duration!==b.duration||a.residual!==b.residual)throw Error("clock disagreement");
      if(a.duration<0||a.duration>H||(!accept&&a.duration))throw Error("exposure bounds");
      if(mode==="atomic-reference"&&accept&&!t.fresh)throw Error("atomic stale");
      if(mode==="advisory"&&accept)throw Error("advisory effect");
      clockComparisons++;checks+=4;
    }
    const clean=timeline({...p,correction:-1});
    if(!t.fresh&&t.remote==="fresh"&&!t.knowledge){
      if(clean.remote!=="fresh"||clean.knowledge||clean.ageOK!==t.ageOK)throw Error("observation pair");
      if(!allowed(t,"remote")||!allowed(clean,"remote"))throw Error("remote comparison");
      indistinguishable++;checks+=2;
    }
  }
  // Specific race, no race, source partition and stale-after-valid examples.
  const q={profile:PROFILES[0],correction:4,request:1,readDelay:1,replyDelay:1,useDelay:3,invalidateDelay:5,repairDelay:5,ttl:10};
  const t=timeline(q);
  if(t.remote!=="fresh"||t.fresh||!allowed(t,"remote")||allowed(t,"atomic-reference"))throw Error("check-use race");checks++;
  if(!evaluate({...q,correction:8},"remote").fresh)throw Error("future correction");checks++;
  const early=evaluate({...q,correction:8},"remote");
  if(early.duration!==5)throw Error("valid-at-use later stale");checks++;
  const blocked=evaluate({...q,profile:PROFILES[1]},"remote");
  if(blocked.accept||blocked.remote!=="unavailable")throw Error("partition");checks++;
  return {checks,clockComparisons,indistinguishable};
}

function experiment(){
  const stats={contexts:0,evaluations:0,freshContexts:0,obsoleteContexts:0,unavailableReads:0,checkUseRaceContexts:0,remoteIndistinguishablePairs:0,byMode:{},byProfile:{},byTTL:{},byRepair:{}};
  const fields=["runs","freshAccept","freshBlocked","staleAccept","staleBlocked","staleDuration","residual","exposureRuns","maxDuration","validAtUseLaterStale"];
  const empty=()=>Object.fromEntries(fields.map(k=>[k,0]));
  for(const m of MODES)stats.byMode[m]=empty();
  for(const p of PROFILES)stats.byProfile[p.id]={contexts:0,fresh:0,obsolete:0,remoteStale:0,remoteFreshBlocked:0,atomicFreshBlocked:0,remoteUnavailable:0};
  for(const ttl of [2,5,10])stats.byTTL[ttl]={contexts:0,fresh:0,obsolete:0,ttlStale:0,ttlFreshBlocked:0,remoteTTLStale:0,remoteTTLFreshBlocked:0};
  for(const delay of [0,2,6])stats.byRepair[delay]={contexts:0,remoteExposure:0,localExposure:0,atomicExposure:0};
  for(const profile of PROFILES)
  for(const request of [0,2,4,6])
  for(const readDelay of [0,1,3,5])
  for(const replyDelay of [0,1,3,5])
  for(const useDelay of [0,1,2,4,7])
  for(const correction of [-1,1,2,3,4,5,7,9,12,16,20])
  for(const invalidateDelay of [0,1,3,6])
  for(const repairDelay of [0,2,6])
  for(const ttl of [2,5,10]){
    // For no correction, invalidation/repair delays are unused.
    if(correction===-1&&(invalidateDelay!==0||repairDelay!==0))continue;
    const p={profile,request,readDelay,replyDelay,useDelay,correction,invalidateDelay,repairDelay,ttl};
    const t=timeline(p),g=stats.byProfile[profile.id],u=stats.byTTL[ttl],z=stats.byRepair[repairDelay];
    stats.contexts++;g.contexts++;u.contexts++;z.contexts++;
    if(t.fresh){stats.freshContexts++;g.fresh++;u.fresh++;}
    else{stats.obsoleteContexts++;g.obsolete++;u.obsolete++;}
    if(t.remote==="unavailable"){stats.unavailableReads++;g.remoteUnavailable++;}
    if(!t.fresh&&t.remote==="fresh")stats.checkUseRaceContexts++;
    if(!t.fresh&&t.remote==="fresh"&&!t.knowledge)stats.remoteIndistinguishablePairs++;
    for(const m of MODES){
      const q=stats.byMode[m],ok=allowed(t,m),x=exposure(t,ok);
      q.runs++;stats.evaluations++;
      if(t.fresh){if(ok)q.freshAccept++;else q.freshBlocked++;}
      else if(ok)q.staleAccept++;else q.staleBlocked++;
      q.staleDuration+=x.duration;
      if(x.duration){q.exposureRuns++;if(t.fresh)q.validAtUseLaterStale++;}
      if(x.residual)q.residual++;
      if(x.duration>q.maxDuration)q.maxDuration=x.duration;
      if(m==="remote"){
        if(ok&&!t.fresh)g.remoteStale++;
        if(!ok&&t.fresh)g.remoteFreshBlocked++;
        z.remoteExposure+=x.duration;
      }
      if(m==="local")z.localExposure+=x.duration;
      if(m==="atomic-reference"){if(!ok&&t.fresh)g.atomicFreshBlocked++;z.atomicExposure+=x.duration;}
      if(m==="ttl"){if(ok&&!t.fresh)u.ttlStale++;if(!ok&&t.fresh)u.ttlFreshBlocked++;}
      if(m==="remote-ttl"){if(ok&&!t.fresh)u.remoteTTLStale++;if(!ok&&t.fresh)u.remoteTTLFreshBlocked++;}
    }
  }
  for(const [m,q] of Object.entries(stats.byMode)){
    if(q.freshAccept+q.freshBlocked!==stats.freshContexts||q.staleAccept+q.staleBlocked!==stats.obsoleteContexts||q.runs!==stats.contexts)throw Error("count conservation");
    if((m==="atomic-reference"||m==="advisory")&&q.staleAccept)throw Error("forbidden stale");
  }
  if(stats.byMode.remote.staleAccept!==stats.remoteIndistinguishablePairs)throw Error("pair count");
  return stats;
}

export {H,INF,CHANNEL,PROFILES,MODES,timeline,allowed,exposure,exposureByClock,evaluate,audit,experiment};
