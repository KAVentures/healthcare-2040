// Synthetic accounting only. No empirical parameter or clinical decision.
export const categories = ["documentation","review","directCare","otherClinical","administration","relief","unobserved"];
export function validateShift(row) {
  if (!row || typeof row.id !== "string" || !row.id || typeof row.role !== "string" || !row.role) throw new Error("identity required");
  if (!Number.isSafeInteger(row.minutes) || row.minutes < 0) throw new Error("invalid shift duration");
  if (!row.time || Object.keys(row.time).length !== categories.length || categories.some(k=>!Number.isSafeInteger(row.time[k]) || row.time[k]<0)) throw new Error("invalid or missing exclusive minutes");
  if (categories.reduce((s,k)=>s+row.time[k],0)!==row.minutes) throw new Error("time not conserved");
  return row;
}
export function summarize(rows) {
  if(!Array.isArray(rows)||!rows.length) throw new Error("nonempty roster required");
  const seen=new Set(), roles=Object.create(null);
  for(const row of rows) {
    validateShift(row);
    if(seen.has(row.id)) throw new Error("duplicate shift");
    seen.add(row.id);
    const role=roles[row.role]??={shifts:0,minutes:0,time:Object.fromEntries(categories.map(k=>[k,0]))};
    role.shifts++;role.minutes+=row.minutes;
    for(const k of categories)role.time[k]+=row.time[k];
  }
  return roles;
}
export function compare(before,after) {
  const b=summarize(before),a=summarize(after);
  if(JSON.stringify(Object.keys(b).sort())!==JSON.stringify(Object.keys(a).sort()))throw new Error("role rosters differ");
  return Object.fromEntries(Object.keys(b).map(role=>{
    if(b[role].shifts!==a[role].shifts||b[role].minutes!==a[role].minutes)throw new Error("unmatched exposure");
    const delta=Object.fromEntries(categories.map(k=>[k,a[role].time[k]-b[role].time[k]]));
    const uncertain=b[role].time.unobserved>0||a[role].time.unobserved>0;
    return [role,{delta,uncertain,documentationReduction:0-delta.documentation,reviewIncrease:delta.review,netDocumentationAndReviewReduction:uncertain?null:-delta.documentation-delta.review}];
  }));
}
export function ledgerGrid(){
  const rows=[];
  for(const savings of [0,5,15,30])for(const rework of [0,5,15,30])for(const transfer of [0,5,15])for(const missing of [0,5])for(const relief of [0,5,15]){
    const before=[{id:"b-p",role:"clinician",minutes:480,time:{documentation:80,review:20,directCare:220,otherClinical:100,administration:40,relief:20,unobserved:0}},{id:"b-n",role:"receiving",minutes:480,time:{documentation:40,review:20,directCare:260,otherClinical:100,administration:40,relief:20,unobserved:0}}];
    const after=[{id:"a-p",role:"clinician",minutes:480,time:{documentation:80-savings,review:20+rework,directCare:220+savings-rework-relief-missing,otherClinical:100,administration:40,relief:20+relief,unobserved:missing}},{id:"a-n",role:"receiving",minutes:480,time:{documentation:40,review:20+transfer,directCare:260-transfer,otherClinical:100,administration:40,relief:20,unobserved:0}}];
    const result=compare(before,after);
    rows.push({savings,rework,transfer,missing,relief,result,netKnownDocumentationReview:missing?null:savings-rework-transfer});
  }
  return rows;
}
