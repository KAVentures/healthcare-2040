// Synthetic scenario construction; no participant data.
function fixture(matrix){
 const plan={schema:1,id:"fictional-competence-comparison",matrixVersion:matrix.id,arms:["ordinary-teaching","structured-tutor"],reference:"ordinary-teaching",frozenAt:0,
 windows:{assisted:{earliest:1,latest:3},retained:{earliest:20,latest:25},practical:{earliest:6,latest:10},recovery:{earliest:12,latest:15}},cohort:[]};
 const records={schema:1,planId:plan.id,matrixVersion:matrix.id,observations:[]};
 let seq=0,learnerIndex=0;
 for(const role of matrix.roles)for(const arm of plan.arms)for(let j=0;j<4;j++){
  const learner={id:"synthetic-"+(++learnerIndex),role,arm,assignedAt:j===3?8:1,items:matrix.items.filter(i=>i.role===role).map(i=>i.id)};
  plan.cohort.push(learner);
  for(const [k,item] of learner.items.entries())for(const [di,dimension] of matrix.dimensions.entries()){
   const q=learnerIndex*7+k*3+di*5;
   if(q%13===0)continue; // Deliberately unresolved assessments.
   const observedAt=learner.assignedAt+plan.windows[dimension].latest;
   const recordedAt=observedAt+(q%11===0?10:1);
   const assisted=dimension==="assisted";
   // Stipulated patterns for a stress fixture, not sampled effects or realistic performance.
   let rating=q%9===0?"not-assessed":q%7===0?"not-demonstrated":q%3===0?"partial":"demonstrated";
   if(arm==="structured-tutor"&&assisted&&rating==="partial")rating="demonstrated";
   const critical=rating==="not-assessed"?"not-assessed":rating==="not-demonstrated"&&q%2===0?"present":"absent";
   const base={learner:learner.id,item,dimension,caseVersion:item+"-"+dimension+"-case-v1",configuration:assisted?"fictional-assessment-assistant-v1":null,observedAt,recordedAt};
   records.observations.push({id:"rating-"+(++seq),...base,assessor:"coder-a",rating,critical});
   if(q%5===0){
    const changed=q%2===0&&rating!=="not-assessed";
    const second=changed?(rating==="demonstrated"?"partial":"demonstrated"):rating;
    records.observations.push({id:"rating-"+(++seq),...base,recordedAt:recordedAt+2,assessor:"coder-b",rating:second,critical:second==="demonstrated"?"absent":critical});
   }
  }
 }
 return {plan,records};
}
export {fixture};
