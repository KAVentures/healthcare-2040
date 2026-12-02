import {CONTRACT,ORIENTATION,clone} from "./schema.mjs";

export function fixture(){
 const source="fictional-source-a",subject="fictional-subject",actor="fictional-reviewer",category="abstract-observation",purpose="fictional-review";
 const code={system:"fictional:local",version:"1",code:"concept-a"};
 const target={system:"fictional:canonical",version:"1",code:"concept-b"};
 const ref={source,id:"record-a",version:"v1"};
 const record={synthetic:true,ref,subject,category,code,value:{kind:"quantity",number:3,unit:"abstract-unit",system:"fictional:unit",version:"1"},effective:1,recorded:2,status:"current",supersedes:null,labels:["local-review"],provenance:{actor:"fictional-source-worker",sourceRef:"fixture-a",activity:"observe",recorded:3}};
 const revised={...clone(record),ref:{...ref,version:"v2"},value:{...record.value,number:4},recorded:5,status:"corrected",supersedes:clone(ref),provenance:{...record.provenance,sourceRef:"fixture-b",activity:"correct",recorded:6}};
 return {synthetic:true,request:{contract:CONTRACT,orientation:ORIENTATION,synthetic:true,id:"request-a",subject,actor,purpose,cutoff:12,mappingRevision:"map-1",needs:[{source,category,required:true,maxAge:6}]},
 responses:[{synthetic:true,request:"request-a",source,category,state:"complete",asOf:10,recorded:11,records:[record,revised],limitations:[]}],
 grants:[{synthetic:true,id:"grant-a",revision:1,subject,actor,purpose,source,categories:[category],allowedLabels:["local-review","no-reuse"],from:0,until:20,recorded:1,status:"active",supersedes:null}],
 mappings:[{synthetic:true,id:"map-a",source:code,target,relation:"equal",reviewed:true,revision:"map-1",context:category}]};
}
export function alter(kind){
 const p=fixture(),r=p.responses[0],g=p.grants[0],m=p.mappings[0],n=p.request.needs[0];
 switch(kind){
 case "unchanged":break;
 case "wrong-subject":r.records[0].subject="other-subject";break;
 case "wrong-source":r.records[0].ref.source="other-source";break;
 case "wrong-category":r.records[0].category="abstract-plan";break;
 case "no-grant":p.grants=[];break;
 case "wrong-purpose":g.purpose="fictional-reconciliation";break;
 case "expired-grant":g.until=10;break;
 case "future-grant":g.recorded=13;break;
 case "revoked-grant":p.grants.push({...g,revision:2,supersedes:1,status:"revoked",recorded:9});break;
 case "revocation-after-cutoff":p.grants.push({...g,revision:2,supersedes:1,status:"revoked",recorded:13});break;
 case "revoked-reused":p.grants.push({...g,revision:2,supersedes:1,status:"revoked",recorded:7},{...g,revision:3,supersedes:2,recorded:9});break;
 case "changed-grant-actor":p.grants.push({...g,revision:2,supersedes:1,actor:"other-actor",recorded:9});break;
 case "ambiguous-grant":p.grants.push({...g,id:"grant-b"});break;
 case "grant-gap":p.grants.push({...g,revision:3,supersedes:2,recorded:9});break;
 case "grant-category-removed":p.grants.push({...g,revision:2,supersedes:1,categories:["abstract-plan"],recorded:9});break;
 case "label-denied":r.records[0].labels=["restricted"];break;
 case "no-reuse-label":r.records[1].labels=["no-reuse","local-review"];break;
 case "no-response":p.responses=[];break;
 case "future-response":r.recorded=13;break;
 case "stale-response":n.maxAge=1;break;
 case "ambiguous-response":p.responses.push({...clone(r),recorded:12});break;
 case "unsolicited-response":p.responses.push({...clone(r),request:"other-request"});break;
 case "future-provenance":r.records[1].provenance.recorded=11;break;
 case "partial-response":r.state="partial";r.limitations=["incomplete"];break;
 case "explicit-empty":r.state="empty";r.records=[];break;
 case "unavailable":r.state="unavailable";r.records=[];r.limitations=["outage"];break;
 case "restricted":r.state="restricted";r.records=[];r.limitations=["scope"];break;
 case "unknown":r.state="unknown";r.records=[];r.limitations=["unresolved"];break;
 case "missing-map":p.mappings=[];break;
 case "wrong-map-revision":m.revision="map-2";break;
 case "unreviewed-map":m.reviewed=false;break;
 case "wider-map":m.relation="wider";break;
 case "narrower-map":m.relation="narrower";break;
 case "related-map":m.relation="related";break;
 case "unmapped":m.relation="unmapped";m.target=null;break;
 case "ambiguous-map":p.mappings.push({...m,id:"map-b"});break;
 case "absent-value":r.records[1].value={kind:"absent",reason:"not-asked"};break;
 case "zero-value":r.records[1].value.number=0;break;
 case "coded-value-missing-map":r.records[1].value={kind:"code",coding:{system:"fictional:local",version:"1",code:"unmapped-value"}};break;
 case "coded-value-mapped":r.records[1].value={kind:"code",coding:clone(m.source)};break;
 case "retraction":r.records[1].status="retracted";break;
 case "missing-predecessor":r.records.shift();break;
 case "duplicate-version":r.records.push(clone(r.records[0]));break;
 case "fork":r.records.push({...clone(r.records[1]),ref:{...r.records[1].ref,version:"v3"},recorded:7,provenance:{...r.records[1].provenance,recorded:8}});break;
 case "wrong-record-order":r.records.reverse();break;
 case "optional-only":n.required=false;break;
 case "optional-unavailable":p.request.needs.push({source:"fictional-source-b",category:"abstract-plan",required:false,maxAge:6});break;
 default:throw Error("unknown fixture challenge");
 }
 return p;
}
export const contextCases=[
 ["unchanged",true,null],["wrong-subject",false,"identity-or-scope-mismatch"],["wrong-source",false,"identity-or-scope-mismatch"],["wrong-category",false,"identity-or-scope-mismatch"],
 ["no-grant",false,"no-grant"],["wrong-purpose",false,"no-grant"],["expired-grant",false,"grant-outside-window"],["future-grant",false,"no-grant"],
 ["revoked-grant",false,"grant-revoked"],["revocation-after-cutoff",true,null],["revoked-reused",false,"revoked-grant-reused"],["changed-grant-actor",false,"grant-identity-changed"],
 ["ambiguous-grant",false,"ambiguous-grant"],["grant-gap",false,"invalid-grant-chain"],["grant-category-removed",false,"grant-category-removed"],["label-denied",false,"label-not-permitted"],["no-reuse-label",true,null],
 ["no-response",false,"no-current-response"],["future-response",false,"no-current-response"],["stale-response",false,"stale-response"],["ambiguous-response",false,"ambiguous-response"],["unsolicited-response",false,null],
 ["future-provenance",false,"record-not-known-at-response"],["partial-response",false,null],["explicit-empty",true,null],["unavailable",false,null],["restricted",false,null],["unknown",false,null],
 ["missing-map",false,null],["wrong-map-revision",false,null],["unreviewed-map",false,null],["wider-map",false,null],["narrower-map",false,null],["related-map",false,null],["unmapped",false,null],["ambiguous-map",false,null],
 ["absent-value",false,null],["zero-value",true,null],["coded-value-missing-map",false,null],["coded-value-mapped",true,null],["retraction",false,null],
 ["missing-predecessor",false,"missing-or-ambiguous-root"],["duplicate-version",false,"duplicate-record-version"],["fork",false,"revision-fork"],["wrong-record-order",true,null],["optional-only",false,null],["optional-unavailable",true,null]
];
export function recoveryFixture(){
 const rows=[],events=[];
 const scenarios=["applied","sent-only","unknown-retry","confirmed-retry","stale-approval","correction-then-retry","late-receipt","fallback-only","invalidation","unauthorized-receiver","applied-without-receipt","duplicate-attempt","denied-approval","expired-approval","transport-failed"];
 for(const id of scenarios){
  const row={synthetic:true,id,version:"research-1",subject:"subject-"+id,owner:id+"-owner",reviewer:id+"-reviewer",receiver:id+"-receiver",fallbackOwner:id+"-fallback",opened:0};
  rows.push(row);
  let i=0,operation="op-1",revision="r1";
  function event(type,actor,status,t,extra={}){
   events.push({synthetic:true,id:id+"-"+String(++i).padStart(2,"0"),caseId:id,version:row.version,type,actor:row[actor],observed:t,recorded:t,operation,revision,status,evidence:"fixture-"+id+"-"+i,validUntil:type==="approval"?20:null,...extra});
  }
  const approve=(t=1,status="approved",extra={})=>event("approval","reviewer",status,t,extra);
  const attempt=(t=2,extra={})=>event("attempt","owner","attempted",t,extra);
  const transport=(status="sent",t=3)=>event("transport","owner",status,t);
  const receipt=(status="received",t=4,extra={})=>event("receipt","receiver",status,t,extra);
  const application=(status="applied",t=5,extra={})=>event("application","receiver",status,t,extra);
  const change=(t=6)=>{revision="r2";event("correction","owner","changed",t)};
  const retry=(t=7)=>{operation="op-2";approve(t);attempt(t+1)};
  const fallback=(status,t)=>event("fallback","fallbackOwner",status,t);
  if(id==="denied-approval"){approve(1,"denied");attempt();continue}
  if(id==="expired-approval"){approve(1,"approved",{validUntil:1});attempt();continue}
  if(id==="stale-approval"){approve();change(2);attempt(3);continue}
  approve();attempt();
  if(id==="duplicate-attempt"){attempt(3);continue}
  if(id==="sent-only"){transport();continue}
  if(id==="unknown-retry"){transport("unknown");receipt("unknown");application("unknown");retry();continue}
  if(id==="confirmed-retry"){transport("unknown");receipt("not-received");application("not-applied");retry();transport("sent",9);receipt("received",10);application("applied",11);continue}
  if(id==="correction-then-retry"){transport("unknown");application("not-applied",4);change();retry();transport("sent",9);receipt("received",10);application("applied",11);continue}
  if(id==="late-receipt"){transport();receipt("received",4,{recorded:9});application("applied",5,{recorded:10});continue}
  if(id==="fallback-only"){transport("failed");fallback("started",4);fallback("completed",5);continue}
  if(id==="invalidation"){transport();event("invalidate","reviewer","blocked",4);receipt("received",5);application("applied",6);retry();continue}
  if(id==="unauthorized-receiver"){transport();receipt("received",4,{actor:row.owner});application();continue}
  if(id==="applied-without-receipt"){transport();application();continue}
  if(id==="transport-failed"){transport("failed");retry();continue}
  transport();receipt();application();
 }
 return {rows,events};
}
