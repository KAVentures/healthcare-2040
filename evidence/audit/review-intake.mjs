// Structural intake only. This module cannot establish reviewer identity, truth, or independent appraisal.
function validateReview(record,canonical){
 const errors=[];
 const fail=(field,msg)=>errors.push({field,message:msg});
 const nonempty=v=>typeof v==="string"&&v.trim().length>0;
 const required=["record_id","claim_id","claim_wording","source_version","source_access","review_date","reviewer_id","qualification","independence","conflicts","method","judgment","certainty","rationale","scope","remaining_work"];
 if(!record||typeof record!=="object"||Array.isArray(record))return [{field:"record",message:"expected object"}];
 for(const k of required)if(!nonempty(record[k]))fail(k,"required nonempty text");
 const allowed=["record_id","claim_id","claim_wording","source_ids","source_version","source_access","source_locator","review_date","reviewer_id","qualification","independence","conflicts","method","judgment","certainty","rationale","scope","remaining_work","revised_wording","contrary_evidence","affected_passages","editorial_disposition"];
 for(const k of Object.keys(record))if(!allowed.includes(k))fail(k,"unknown field; avoid private or extraneous data");
 if(nonempty(record.record_id)&&!/^AR-[A-Z0-9-]+$/.test(record.record_id))fail("record_id","expected AR- identifier");
 const claim=canonical.find(c=>c.id===record.claim_id);
 if(!claim)fail("claim_id","unknown canonical claim");
 else{
  if(record.claim_wording!==claim.text)fail("claim_wording","claim wording differs from current canonical proposition; review must be rebased or recorded against historical revision");
  if(!Array.isArray(record.source_ids)||record.source_ids.length===0||record.source_ids.some(s=>!claim.sources.includes(s))||new Set(record.source_ids).size!==record.source_ids.length)fail("source_ids","must contain unique registered sources for this claim");
 }
 if(!["full_text","abstract_only","official_document","unavailable","other_partial"].includes(record.source_access))fail("source_access","invalid access classification");
 if(record.source_access!=="unavailable"&&!nonempty(record.source_locator))fail("source_locator","state exact retrieved locator or section");
 if(record.source_access==="unavailable"&&record.judgment!=="not_assessable")fail("judgment","unavailable source cannot support a completed substantive judgment");
 if(!["supported","needs_qualification","incorrect","not_assessable","disputed"].includes(record.judgment))fail("judgment","invalid appraisal judgment");
 if(!["not_assessed","very_low","low","moderate","high","not_applicable"].includes(record.certainty))fail("certainty","invalid outcome certainty");
 if(["unavailable","abstract_only","other_partial"].includes(record.source_access)&&!["not_assessed","not_applicable"].includes(record.certainty))fail("certainty","partial or unavailable material cannot receive a final certainty grade through this intake");
 if(record.independence!=="declared_independent"&&record.independence!=="not_independent"&&record.independence!=="unclear")fail("independence","invalid declaration");
 if(!/^\d{4}-\d{2}-\d{2}$/.test(record.review_date??""))fail("review_date","expected ISO date");
 else{const d=new Date(record.review_date+"T00:00:00Z");if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==record.review_date)fail("review_date","invalid calendar date");}
 for(const k of ["contrary_evidence","affected_passages"]){
  if(!Array.isArray(record[k])||record[k].some(x=>!nonempty(x)))fail(k,"expected array of nonempty text; empty means none recorded");
 }
 if(record.judgment==="needs_qualification"||record.judgment==="incorrect")if(!nonempty(record.revised_wording))fail("revised_wording","proposed correction or qualification required");
 if(record.editorial_disposition!=="pending")fail("editorial_disposition","review intake must not set an editorial decision");
 return errors;
}

function verifyReview(){
 const claims=[{id:"C900",text:"Synthetic proposition for testing only.",sources:["E900","E901"]}];
 const sample={record_id:"AR-FIXTURE-1",claim_id:"C900",claim_wording:claims[0].text,source_ids:["E900"],source_version:"fictional revision",source_access:"full_text",source_locator:"fictional page 1",review_date:"2026-11-30",reviewer_id:"synthetic test reviewer",qualification:"test only",independence:"unclear",conflicts:"fictional",method:"fixture",judgment:"not_assessable",certainty:"not_assessed",rationale:"test",scope:"test",remaining_work:"test",contrary_evidence:[],affected_passages:[],editorial_disposition:"pending"};
 let checks=0;
 const assert=(x,m)=>{checks++;if(!x)throw Error(m)};
 assert(validateReview(sample,claims).length===0,"valid fixture");
 const cases=[
 ["missing record",()=>null],
 ["array",()=>[]],
 ["claim missing",x=>({...x,claim_id:"C999"})],
 ["changed wording",x=>({...x,claim_wording:"changed"})],
 ["missing sources",x=>({...x,source_ids:[]})],
 ["duplicate sources",x=>({...x,source_ids:["E900","E900"]})],
 ["foreign source",x=>({...x,source_ids:["E902"]})],
 ["unknown access",x=>({...x,source_access:"magic"})],
 ["missing locator",x=>({...x,source_locator:""})],
 ["unavailable supported",x=>({...x,source_access:"unavailable",judgment:"supported"})],
 ["partial certainty",x=>({...x,source_access:"abstract_only",certainty:"high"})],
 ["invalid date",x=>({...x,review_date:"2026-02-30"})],
 ["bad ID",x=>({...x,record_id:"not-an-id"})],
 ["blank rationale",x=>({...x,rationale:" "})],
 ["invalid judgment",x=>({...x,judgment:"approved"})],
 ["invalid certainty",x=>({...x,certainty:"perfect"})],
 ["invalid independence",x=>({...x,independence:"automatic"})],
 ["incorrect without replacement",x=>({...x,judgment:"incorrect"})],
 ["qualified without replacement",x=>({...x,judgment:"needs_qualification"})],
 ["bad contrary evidence",x=>({...x,contrary_evidence:[null]})],
 ["bad passages",x=>({...x,affected_passages:"page 1"})],
 ["automatic promotion",x=>({...x,editorial_disposition:"approved"})],
 ["extra data",x=>({...x,patient_data:"not permitted"})]
 ];
 for(const [name,mutate] of cases)assert(validateReview(mutate(sample),claims).length>0,name);
 assert(validateReview({...sample,judgment:"needs_qualification",revised_wording:"Synthetic correction."},claims).length===0,"qualification allowed");
 assert(validateReview({...sample,source_access:"unavailable",source_locator:""},claims).length===0,"unavailable documented");
 return checks;
}

export {validateReview,verifyReview};
