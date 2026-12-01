// Invented abstract service pathway records, not patient data.
function fixture(){
 const plan={schema:1,id:"fictional-ed-pathways-v1",split:20*24,finalCutoff:35*24,followup:120,
 thresholds:{"arrival-assessment":4,"diagnostic-turnaround":8,boarding:6,"ward-to-readiness":36,"ready-to-departure":8,"departure-to-receiver":12},
 sites:["north","south"],cohort:[]};
 const records={schema:1,planId:plan.id,events:[],capacity:[]};
 let sequence=0;
 for(let day=0;day<30;day++)for(const [si,site] of plan.sites.entries())for(let j=0;j<5;j++){
  const q=day*17+si*13+j*7,weekend=day%7>=5,shift=day>=20;
  const entry=day*24+j*3+si,diag=q%3!==0,admit=q%4!==0,receiver=admit&&q%3===1;
  const route=receiver?"admitted-receiver":admit?"admitted":"ordinary-exit";
  const expected=["arrival","assessment",...(diag?["diagnostic-start","diagnostic-result"]:[]),...(admit?["admission-decision","ward-transfer","ready-discharge"]:[]),"departure",...(receiver?["receiver-confirmation"]:[])];
  const episode={id:"synthetic-"+day+"-"+si+"-"+j,site,entry,route,expected};plan.cohort.push(episode);
  let t=entry;
  for(const [k,stage] of expected.slice(1).entries()){
   const delta=stage==="assessment"?1+q%5+(weekend?2:0)+(shift?1:0):
     stage==="diagnostic-start"?1+q%3:
     stage==="diagnostic-result"?3+q%9+(shift&&weekend?3:0):
     stage==="admission-decision"?1+q%3:
     stage==="ward-transfer"?2+q%7+(weekend?3:0)+(shift?2:0):
     stage==="ready-discharge"?20+q%29:
     stage==="departure"?2+q%10:
     3+q%13+(shift?3:0);
   t+=delta;
   // Stipulated missing or late-recorded data; not actual clinical absence.
   if((q+k*11)%17===0)continue;
   if(t>entry+plan.followup)continue;
   const recordedAt=t+((q+k)%13===0?36:2);
   records.events.push({id:"event-"+(++sequence),episode:episode.id,stage,observedAt:t,recordedAt,evidence:"evidence-"+sequence});
  }
 }
 for(let day=0;day<35;day++)for(const [si,site] of plan.sites.entries()){
  if((day+si*5)%19===0)continue;
  const physicalBeds=50+si*10,staffedBeds=physicalBeds-(day%7>=5?12:6)-(day>=20?4:0);
  records.capacity.push({site,day,recordedAt:(day+1)*24+(day%11===0?28:1),assessmentSlots:day%13===0?null:21+si*4-(day%7>=5?5:0),diagnosticSlots:12+si*3,
   physicalBeds,staffedBeds:day%17===0?null:staffedBeds,occupiedBeds:staffedBeds-5+day%9,receiverSlots:day%8===0?null:5+si});
 }
 return {plan,records};
}
export {fixture};
