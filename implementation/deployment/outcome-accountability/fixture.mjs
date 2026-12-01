// Invented abstract records only. No person, patient or institution data.
const registration={
 schema:1,studyId:"synthetic-outcome-demo",version:"v1",frozenAt:0,
 arms:["ordinary","candidate"],reference:"ordinary",
 endpoints:[{id:"completion",direction:"benefit",window:10,role:"primary"},
 {id:"adverse-event",direction:"harm",window:15,role:"balancing"}],
 sites:["site-a","site-b"],strata:["group-a","group-b"],cohort:[]
};
for(let i=0;i<24;i++)registration.cohort.push({id:"unit-"+i,
 arm:i<12?"ordinary":"candidate",site:i%2?"site-a":"site-b",
 stratum:i%3?"group-a":"group-b",assignedAt:i%4===0?8:1});
let seq=0;const events=[];
function outcome(u,endpoint,value,status,observedAt,recordedAt,supersedes){
 const ev={id:"event-"+(++seq),kind:"outcome",unit:u.id,endpoint,value,status,observedAt,recordedAt,evidence:"evidence-"+seq};
 if(supersedes)ev.supersedes=supersedes;
 events.push(ev);return ev.id;
}
for(let i=0;i<24;i++){
 const u=registration.cohort[i],k=i%12;
 if(k!==2)events.push({id:"event-"+(++seq),kind:"exposure",unit:u.id,arm:k===3?(u.arm==="ordinary"?"candidate":"ordinary"):u.arm,
 observedAt:u.assignedAt+1,recordedAt:u.assignedAt+1,evidence:"evidence-"+seq});
 if(k===4)events.push({id:"event-"+(++seq),kind:"exposure",unit:u.id,arm:u.arm==="ordinary"?"candidate":"ordinary",
 observedAt:u.assignedAt+2,recordedAt:u.assignedAt+2,evidence:"evidence-"+seq});
 if(k<(u.arm==="ordinary"?10:7)){
  const value=Number(k<(u.arm==="ordinary"?6:6));
  const first=outcome(u,"completion",value,k===5?"unverified":"adjudicated",u.assignedAt+9,u.assignedAt+10);
  if(k===5)outcome(u,"completion",value,"adjudicated",u.assignedAt+9,u.assignedAt+18,first);
  if(k===1&&u.arm==="candidate")outcome(u,"completion",null,"retracted",u.assignedAt+9,u.assignedAt+19,first);
 }
 if(k<9)outcome(u,"adverse-event",Number(k===0),"adjudicated",u.assignedAt+14,u.assignedAt+16);
}
events.sort((a,b)=>a.recordedAt-b.recordedAt||Number(a.id.slice(6))-Number(b.id.slice(6)));
export {registration,events};
