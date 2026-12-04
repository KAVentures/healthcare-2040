const MODES=["review-first","ordinary-first","protected","reserved-access","surge-protected"];

function simulate(p,mode,trace=false){
 const q=[0,0,0,0],arr=[0,0,0,0],done=[0,0,0,0],late=[0,0,0,0],age=[[],[],[],[]],head=[0,0,0,0];
 let daysBlocked=0,actualCare=0,reviewed=0,unresolvedReference=0,ordinaryDisplaced=0,peak=0,reviewAfterCutoff=0,accessDone=0,exposure=0,reviewedAccess=0;
 const daily=[];
 // Four distinct work classes: ordinary care, initial independent review,
 // access-supported review, and verified recovery. Reviews can create recovery.
 for(let day=0;day<p.days+p.tail;day++){
  const intake=day<p.days;
  const outage=day>=1&&day<1+p.outage;
  const rc=Math.max(0,p.clinician-(outage?p.loss:0));
  const ac=Math.max(0,p.accessStaff-(outage&&p.shared?p.loss:0));
  let c=rc,a=ac;
  const add=(k,n)=>{for(let i=0;i<n;i++)age[k].push(day);q[k]+=n;arr[k]+=n;};
  if(intake){
   add(0,p.ordinary+(day===1?p.surge:0));
   add(1,p.review+(day===1?p.burst:0));
   add(2,p.accessReview);
  }
  function serve(k,max=Infinity){
   let n=0;
   while(q[k]&&c>0&&n<max&&(k!==2||a>0)){
    const born=age[k][head[k]++];q[k]--;done[k]++;c--;n++;
    if(k===2)a--;
    if(day-born>=p.deadline)late[k]++;
    if(k===1||k===2){
     reviewed++;if(k===2)reviewedAccess++;
     // Deterministic fictional unresolved-evidence schedule. A review
     // without sufficient evidence is kept explicitly unresolved, not negative.
     const key=done[k]+k;
     if(p.unknown>0&&key%p.unknown===0){unresolvedReference++;continue;}
     if(key%p.recoveryEvery===0)add(3,1);
    }
    if(k===3){actualCare++;}
   }
   return n;
  }
  if(mode==="review-first"){
   serve(1);serve(2);serve(3);serve(0);
  }else if(mode==="ordinary-first"){
   serve(0);serve(1);serve(2);serve(3);
  }else if(mode==="protected"){
   serve(0);serve(3);if(!q[0]&&!q[3]){serve(2);serve(1);serve(3);}else if(q[1]+q[2])daysBlocked++;
  }else if(mode==="reserved-access"){
   serve(0);serve(3);if(!q[0]&&!q[3]){serve(2,p.accessFloor);serve(1);serve(2);serve(3);}else if(q[1]+q[2])daysBlocked++;
  }else if(mode==="surge-protected"){
   // Extra independently staffed clinician time after the disruption;
   // never borrowed from ordinary work.
   if(!outage&&day>=1+p.outage)c+=p.surgeStaff;
   serve(0);serve(3);if(!q[0]&&!q[3]){serve(2);serve(1);serve(3);}else if(q[1]+q[2])daysBlocked++;
  }else throw Error("mode");
  if(q[0])ordinaryDisplaced+=q[0];
  if(!intake)reviewAfterCutoff+=q[1]+q[2];
  peak=Math.max(peak,q.reduce((x,y)=>x+y,0)+unresolvedReference);
  exposure+=q[1]+q[2]+q[3]+unresolvedReference;
  if(c<0||a<0)throw Error("negative resource");
  for(let k=0;k<4;k++)if(arr[k]!==done[k]+q[k])throw Error("queue conservation");
  if(trace)daily.push({day,remaining:[c,a],queue:q.slice(),unresolvedReference});
 }
 if(reviewed!==done[1]+done[2]||actualCare!==done[3]||reviewedAccess!==done[2])throw Error("completion");
 accessDone=done[2];
 return {arr,done,late,q,daysBlocked,actualCare,reviewed,unresolvedReference,ordinaryDisplaced,peak,reviewAfterCutoff,accessDone,exposure,reviewedAccess,ordinaryClear:q[0]===0&&late[0]===0,reconciliationClear:q[1]+q[2]+q[3]+unresolvedReference===0,clinicalGate:q[0]===0&&late[0]===0&&q[3]===0&&late[3]===0,daily};
}

function grid(){
 const s={contexts:0,evaluations:0,conservationChecks:0,byMode:{},matched:{protectedOrdinaryOnly:0,surgeRecoveryOnly:0,protectedAccessWorse:0}};
 for(const m of MODES)s.byMode[m]={ordinaryClear:0,reconciliationClear:0,clinicalGate:0,jointClear:0,ordinaryLate:0,ordinaryOpen:0,ordinaryBacklogUnits:0,reviewOpen:0,accessOpen:0,recoveryOpen:0,unknown:0,recovered:0,exposure:0};
 for(const clinician of [3,5,7,9])
 for(const accessStaff of [0,1,2])
 for(const ordinary of [1,3,5])
 for(const review of [1,2,4])
 for(const accessReview of [0,1,2])
 for(const surge of [0,2])
 for(const burst of [0,3])
 for(const outage of [0,2,4])
 for(const loss of [1,3])
 for(const shared of [0,1])
 for(const unknown of [0,3])
 for(const recoveryEvery of [2,3])
 for(const deadline of [2,4])
 for(const tail of [0,3])
 for(const surgeStaff of [1,3]){
  if(outage===0&&(loss!==1||shared!==0))continue;
  const p={days:5,tail,clinician,accessStaff,ordinary,review,accessReview,surge,burst,outage,loss,shared,unknown,recoveryEvery,deadline,accessFloor:1,surgeStaff};
  const v=MODES.map(m=>simulate(p,m));s.contexts++;
  for(let i=0;i<v.length;i++){
   const x=v[i],z=s.byMode[MODES[i]];s.evaluations++;s.conservationChecks+=4*(p.days+p.tail);
   if(x.ordinaryClear)z.ordinaryClear++;
   if(x.reconciliationClear)z.reconciliationClear++;
   if(x.clinicalGate)z.clinicalGate++;
   if(x.ordinaryClear&&x.reconciliationClear&&x.clinicalGate)z.jointClear++;
   z.ordinaryLate+=x.late[0];z.ordinaryOpen+=x.q[0];z.ordinaryBacklogUnits+=x.ordinaryDisplaced;z.reviewOpen+=x.q[1];z.accessOpen+=x.q[2];z.recoveryOpen+=x.q[3];z.unknown+=x.unresolvedReference;z.recovered+=x.actualCare;z.exposure+=x.exposure;
  }
  if(v[2].ordinaryClear&&!v[0].ordinaryClear)s.matched.protectedOrdinaryOnly++;
  if(v[4].reconciliationClear&&!v[2].reconciliationClear)s.matched.surgeRecoveryOnly++;
  if(v[2].q[2]>v[1].q[2])s.matched.protectedAccessWorse++;
 }
 return s;
}

function audit(){
 let n=0;const p={days:3,tail:3,clinician:4,accessStaff:1,ordinary:2,review:2,accessReview:1,surge:0,burst:0,outage:0,loss:0,shared:0,unknown:0,recoveryEvery:2,deadline:2,accessFloor:1,surgeStaff:2};
 for(const m of MODES)for(const clinician of [0,1,4,10])for(const accessStaff of [0,1,3])for(const unknown of [0,1,2]){
  const x=simulate({...p,clinician,accessStaff,unknown},m,true);
  for(let k=0;k<4;k++){if(x.arr[k]!==x.done[k]+x.q[k])throw Error("conservation");n++;}
  if(accessStaff===0&&x.done[2]!==0)throw Error("access");n++;
  if(unknown===1&&x.actualCare!==0)throw Error("unknown recovery");n++;
  if(x.daily.some(d=>d.remaining.some(z=>z<0)))throw Error("capacity");n++;
 }
 return n;
}

export {MODES,simulate,grid,audit};
