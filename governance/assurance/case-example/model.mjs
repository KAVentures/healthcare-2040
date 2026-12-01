// Structural checks only. This example cannot confer deployment permission.
export function assess(d) {
  const issues=[];
  const need=(condition,message)=>{if(!condition) issues.push(message);};
  if(!d || d.schemaVersion!==1) return {issues:["Invalid dossier"],disposition:"do not deploy"};
  need(d.status==="hypothetical worked example","Example status must remain hypothetical");
  need(d.authorization==="not authorized","Authorization must not be inferred");
  need(d.scope?.actionMode==="draft-only","Scope must remain draft-only");
  need(Array.isArray(d.scope?.prohibited)&&d.scope.prohibited.includes("send messages autonomously")&&d.scope.prohibited.includes("determine urgency or interval"),"Prohibited clinical and execution actions missing");
  need(d.configuration?.id==="example-config-v1","Unexpected configuration identifier");
  for(const key of ["modelSnapshot","promptVersion","retrievalVersion","policyVersion","interfaceVersion","permissionVersion"])
    need(d.configuration?.[key]===null,"Hypothetical configuration must not assert verified "+key);
  const checks=[
    ["claims",7,"SC",["statement","evidenceRequired","evidence","status"]],
    ["hazards",10,"H",["failure","consequence","control","verification","ownerRole"]],
    ["gates",7,"G",["requirement","status","reason"]]
  ];
  for(const [key,count,prefix,fields] of checks){
    const rows=d[key];
    need(Array.isArray(rows)&&rows.length===count,"Unexpected "+key+" inventory");
    if(!Array.isArray(rows))continue;
    const ids=new Set();
    for(const row of rows){
      need(new RegExp("^"+prefix+"\\d{2}$").test(row.id)&&!ids.has(row.id),"Invalid or duplicate "+key+" identifier");
      ids.add(row.id);
      for(const field of fields)need(Object.hasOwn(row,field),"Missing "+row.id+" "+field);
      if(key==="claims"){
        need(row.status==="unsubstantiated","Unsupported example claim must remain unsubstantiated");
        need(Array.isArray(row.evidence)&&row.evidence.length===0,"Example must not assert actual evidence");
        need(Array.isArray(row.evidenceRequired)&&row.evidenceRequired.length>0,"Evidence requirements missing");
      }
      if(key==="gates")need(row.status==="blocked"&&typeof row.reason==="string"&&row.reason.length>0,"Every example gate must remain blocked");
    }
  }
  need(Array.isArray(d.comparators)&&["usual","reminder","active","candidate"].every(id=>d.comparators.some(c=>c.id===id)),"Required comparator missing");
  need(Array.isArray(d.outcomes)&&d.outcomes.some(o=>o.type==="clinical-safety")&&d.outcomes.some(o=>o.type==="equity"),"Clinical safety or equity outcome missing");
  need(d.decision?.disposition==="do not deploy"&&d.decision?.reviewer===null&&d.decision?.decisionDate===null,"No actual approval or reviewer may be asserted");
  return {issues,disposition:"do not deploy",blockedGates:Array.isArray(d.gates)?d.gates.filter(g=>g.status==="blocked").map(g=>g.id):[],unsubstantiatedClaims:Array.isArray(d.claims)?d.claims.filter(c=>c.status==="unsubstantiated").map(c=>c.id):[]};
}
