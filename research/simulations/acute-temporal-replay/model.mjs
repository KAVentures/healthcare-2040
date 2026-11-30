function check(x,m){if(!x)throw Error(m)}

function tick(x){return Number.isSafeInteger(x)&&x>=0}

function id(x){return typeof x==="string"&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,127}$/.test(x)}

function validate(input){
 check(input&&Array.isArray(input.records)&&Array.isArray(input.cutoffs)&&Array.isArray(input.encounters),"invalid collections");
 const encounters=new Set(input.encounters);check(encounters.size===input.encounters.length&&input.encounters.every(id),"invalid encounters");
 check(input.cutoffs.every(tick)&&new Set(input.cutoffs).size===input.cutoffs.length,"invalid cutoff");
 const versions=new Map(),chains=new Map();
 for(const r of input.records){
  check(r&&[r.id,r.observation,r.encounter,r.source].every(id)&&encounters.has(r.encounter),"invalid identity");
  check(!versions.has(r.id),"duplicate record");versions.set(r.id,r);
  check(tick(r.event)&&tick(r.available)&&r.event<=r.available,"invalid timestamps");
  check(Number.isSafeInteger(r.revision)&&r.revision>=1,"invalid revision");
  check(r.previous===null||id(r.previous),"invalid predecessor");
  check(["usable","uncertain","withdrawn"].includes(r.status),"invalid status");
  check(r.status==="usable"?id(r.token):r.token===null,"invalid token");
  const key=r.observation;
  if(!chains.has(key))chains.set(key,[]);
  chains.get(key).push(r);
 }
 for(const chain of chains.values()){
  chain.sort((a,b)=>a.revision-b.revision);
  for(let i=0;i<chain.length;i++){
   const r=chain[i],prior=chain[i-1];
   check(r.revision===i+1,"missing or duplicate revision");
   if(!prior)check(r.previous===null,"first revision predecessor");
   else{
    check(r.previous===prior.id&&r.encounter===prior.encounter&&r.source===prior.source,"cross-chain correction");
    check(r.available>prior.available,"non-increasing revision availability");
   }
  }
 }
 return chains;
}

function replayValidated(chains,encounter,cutoff,mode){
 check(tick(cutoff)&&["as_of","event_only"].includes(mode),"invalid replay");
 const result=[];
 for(const chain of chains.values()){
  if(chain[0].encounter!==encounter)continue;
  // event_only is an intentionally invalid counterfactual, allowing retrospective leakage.
  const visible=chain.filter(r=>r.event<=cutoff&&(mode==="event_only"||r.available<=cutoff));
  if(!visible.length)continue;
  const r=visible.at(-1);
  result.push({observation:r.observation,record:r.id,revision:r.revision,event:r.event,available:r.available,source:r.source,status:r.status,token:r.token});
 }
 return result.sort((a,b)=>a.observation.localeCompare(b.observation));
}

function replay(input,encounter,cutoff,mode="as_of"){
 const chains=validate(input);
 check(input.encounters.includes(encounter),"unknown encounter");
 return replayValidated(chains,encounter,cutoff,mode);
}

function compare(input){
 const chains=validate(input),rows=[];
 for(const encounter of input.encounters)for(const cutoff of [...input.cutoffs].sort((a,b)=>a-b)){
  const asof=replayValidated(chains,encounter,cutoff,"as_of"),event=replayValidated(chains,encounter,cutoff,"event_only"),m=new Map(asof.map(x=>[x.observation,x])),n=new Map(event.map(x=>[x.observation,x]));
  let future=0,added=0,replaced=0,changed=0,withdrawn=0;
  for(const x of event){
   const y=m.get(x.observation);
   if(x.available>cutoff)future++;
   if(!y)added++;
   else if(y.record!==x.record){replaced++;if(y.status!==x.status||y.token!==x.token)changed++;if(x.status==="withdrawn"&&y.status!=="withdrawn")withdrawn++}
  }
  check(asof.every(x=>x.available<=cutoff),"future as-of record");
  check(asof.every(x=>n.has(x.observation)),"retrospective subset invariant");
  check(future===added+replaced,"leakage partition");
  rows.push({encounter,cutoff,as_of_records:asof.length,event_only_records:event.length,as_of_usable:asof.filter(x=>x.status==="usable").length,event_only_usable:event.filter(x=>x.status==="usable").length,future_records:future,added_observations:added,replaced_revisions:replaced,changed_content:changed,future_withdrawals:withdrawn});
 }
 return rows;
}

function makeScenario(s){
 check(Number.isSafeInteger(s.encounters)&&s.encounters>0&&s.encounters<=1000,"encounters");
 check(Number.isSafeInteger(s.observations)&&s.observations>0&&s.observations<=100,"observations");
 check(tick(s.delay)&&tick(s.correction_delay)&&s.correction_delay>=1,"delay");
 check(Number.isSafeInteger(s.correct_every)&&s.correct_every>0,"frequency");
 const input={notice:"Invented source tokens; no patient or physiological data.",encounters:[],records:[],cutoffs:[0,5,10,15,20,25,30,40]};
 for(let i=0;i<s.encounters;i++){
  const encounter="X"+i;input.encounters.push(encounter);
  for(let j=0;j<s.observations;j++){
   const observation=encounter+"-O"+j,event=(j*3+i*7)%29,available=event+((i+j)%3)*s.delay,source="S"+(j%3);
   const r={id:observation+"-r1",observation,encounter,source,event,available,revision:1,previous:null,status:"usable",token:"token-"+(j%5)};
   input.records.push(r);
   if((i+j)%s.correct_every===0){
    const status=(i+j)%4===0?"withdrawn":(i+j)%4===1?"uncertain":"usable";
    input.records.push({...r,id:observation+"-r2",revision:2,previous:r.id,available:available+s.correction_delay,status,token:status==="usable"?"corrected-"+(j%5):null});
   }
  }
 }
 return input;
}

function summarize(rows){
 const sum=k=>rows.reduce((n,x)=>n+x[k],0);
 return {snapshots:rows.length,as_of_records:sum("as_of_records"),future_records:sum("future_records"),added_observations:sum("added_observations"),replaced_revisions:sum("replaced_revisions"),changed_content:sum("changed_content"),future_withdrawals:sum("future_withdrawals"),snapshots_with_leakage:rows.filter(r=>r.future_records>0).length};
}

function grid(){
 const rows=[];
 for(const delay of [0,1,3,6,12])for(const correction_delay of [1,4,8,16])for(const correct_every of [1,2,4,8])for(const observations of [4,8,12]){
  const s={encounters:6,observations,delay,correction_delay,correct_every},result=compare(makeScenario(s));
  rows.push({...s,...summarize(result)});
 }
 return rows;
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>String(r[k])).join(",")).join("\n")+"\n"}

function fixture(){
 return {notice:"Fictional tokens only.",encounters:["A","B"],cutoffs:[0,3,5,7,9,10,12,20],records:[
 {id:"r1",observation:"O1",encounter:"A",source:"S1",event:1,available:5,revision:1,previous:null,status:"usable",token:"alpha"},
 {id:"r2",observation:"O1",encounter:"A",source:"S1",event:1,available:10,revision:2,previous:"r1",status:"withdrawn",token:null},
 {id:"r3",observation:"O2",encounter:"A",source:"S2",event:4,available:4,revision:1,previous:null,status:"usable",token:"beta"},
 {id:"r4",observation:"O3",encounter:"B",source:"S1",event:2,available:2,revision:1,previous:null,status:"uncertain",token:null},
 {id:"r5",observation:"O2",encounter:"A",source:"S2",event:4,available:12,revision:2,previous:"r3",status:"usable",token:"corrected"}
 ]};
}

function verify(){
 let n=0;const ck=(x,m)=>{check(x,m);n++};const a=fixture();
 ck(replay(a,"A",3).length===0,"late observation absent");
 ck(replay(a,"A",3,"event_only")[0].record==="r2","retrospective future correction");
 ck(replay(a,"A",5).find(x=>x.observation==="O1").record==="r1","inclusive availability");
 ck(replay(a,"A",9).find(x=>x.observation==="O1").status==="usable","past state retained");
 ck(replay(a,"A",10).find(x=>x.observation==="O1").status==="withdrawn","visible withdrawal");
 ck(replay(a,"A",12).find(x=>x.observation==="O2").token==="corrected","visible correction");
 ck(replay(a,"B",20).every(x=>x.observation==="O3"),"encounter isolation");
 const c=compare(a),rev={...a,records:[...a.records].reverse()};
 ck(JSON.stringify(c)===JSON.stringify(compare(rev)),"permutation invariant");
 const changed=JSON.parse(JSON.stringify(a));changed.records.find(r=>r.id==="r2").status="uncertain";
 ck(JSON.stringify(replay(a,"A",7))===JSON.stringify(replay(changed,"A",7)),"future correction noninterference");
 const invalid=[
 x=>x.records.push(x.records[0]),x=>x.records[0].available=0,x=>x.records[1].previous="r3",
 x=>x.records[1].encounter="B",x=>x.records[1].source="S2",x=>x.records[1].available=5,
 x=>x.records[1].revision=3,x=>x.records[0].token=null,x=>x.records[0].encounter="missing",
 x=>x.records[1].status="unknown",x=>x.records[0].event=-1,x=>x.cutoffs.push(x.cutoffs[0])
 ];
 for(const mutate of invalid){const x=JSON.parse(JSON.stringify(a));mutate(x);let bad=false;try{compare(x)}catch(e){bad=true}ck(bad,"invalid ledger")}
 for(const r of grid()){
  ck(r.future_records===r.added_observations+r.replaced_revisions,"grid partition");
  ck(r.changed_content<=r.replaced_revisions,"grid changes");
  ck(r.snapshots_with_leakage<=r.snapshots,"grid snapshots");
 }
 return n;
}
export {replay,compare,makeScenario,summarize,grid,csv,fixture,verify};
