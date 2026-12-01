// Structural roadmap validation only; no issue closure, appraisal or deployment authorization.
const expectedNumbers=[...Array.from({length:20},(_,i)=>i+1),22,23,24,25,26];
const nonempty=x=>typeof x==="string"&&x.trim().length>0;
const safePath=x=>typeof x==="string"&&/^[A-Za-z0-9._/-]+\.(?:md|mjs|json|py)$/.test(x)&&!x.startsWith("/")&&x.split("/").every(p=>p&&p!=="."&&p!=="..");
function check(ok,msg){if(!ok)throw Error(msg)}
function validate(data){
 check(data&&data.schema===1&&/^\d{4}-\d{2}-\d{2}$/.test(data.asOf)&&/^[a-f0-9]{40}$/.test(data.baseRevision)&&nonempty(data.notice),"Invalid roadmap metadata");
 check(Array.isArray(data.issues)&&data.issues.length===25,"Expected all 25 roadmap workstreams");
 const numbers=new Set(),ids=new Set();
 for(const [index,i] of data.issues.entries()){
  const expected="HC2040-"+String(index+1).padStart(2,"0");
  check(i.workstreamId===expected&&!ids.has(i.workstreamId),"Missing, duplicated or out-of-order workstream");ids.add(i.workstreamId);
  check(i.githubIssue===expectedNumbers[index]&&!numbers.has(i.githubIssue),"Incorrect GitHub issue number");numbers.add(i.githubIssue);
  check(i.url==="https://github.com/KAVentures/healthcare-2040/issues/"+i.githubIssue,"Incorrect issue link");
  check(i.observedIssueState==="open-query-match","Expected open-query snapshot");
  check(["P0","P1","P2"].includes(i.priority),"Invalid editorial priority");
  for(const k of ["title","deliverables","workstream","nextAction","externalBlocker"])check(nonempty(i[k]),"Missing "+k+" for "+i.workstreamId);
  check(safePath(i.primaryArtifact),"Invalid primary path");
  check(Array.isArray(i.companionArtifacts)&&i.companionArtifacts.length>0&&i.companionArtifacts.every(safePath),"Invalid companion path");
  check(new Set([i.primaryArtifact,...i.companionArtifacts]).size===1+i.companionArtifacts.length,"Duplicate artifact path");
  check(i.artifactStatus==="primary-artifact-presence-confirmed","Unknown artifact status");
  check(i.closureStatus==="open-review-and-evaluation-pending","Cannot automatically close issue");
 }
 return {issues:data.issues.length,priorities:Object.fromEntries(["P0","P1","P2"].map(p=>[p,data.issues.filter(i=>i.priority===p).length])),
  primaryArtifacts:new Set(data.issues.map(i=>i.primaryArtifact)).size,
  artifactPaths:[...new Set(data.issues.flatMap(i=>[i.primaryArtifact,...i.companionArtifacts]))].sort()};
}
function render(data){
 const v=validate(data);
 const out=["# Roadmap issue deliverables and next actions","",
  "Snapshot: "+data.asOf+". Pinned base revision: `"+data.baseRevision+"`.","",data.notice,"",
  "**"+v.issues+" open-query matches; "+v.primaryArtifacts+" confirmed primary draft paths.** "+v.priorities.P0+" P0 editorial priorities; "+v.priorities.P1+" P1; "+v.priorities.P2+" P2. All issues remain open for substantive review and evaluation.","",
  "## Highest-priority shared prerequisites","",
  ...data.issues.filter(i=>i.priority==="P0").map(i=>"- ["+i.workstreamId+"]("+i.url+") — "+i.workstream+": "+i.nextAction),"",
  "## Workstream-by-workstream register",""];
 for(const i of data.issues){
  out.push("### "+i.workstreamId+" — "+i.title,"",
   "**GitHub:** [#"+i.githubIssue+"]("+i.url+") · **Editorial priority:** "+i.priority,"",
   "**Requested deliverables:** "+i.deliverables,"",
   "**Primary draft artifact:** ["+i.primaryArtifact+"](../../../"+i.primaryArtifact+"). Presence confirmed; substantive completion not established.","",
   "**Companions identified for verification:** "+i.companionArtifacts.map(p=>"["+p+"](../../../"+p+")").join(" · "),"",
   "**Next action:** "+i.nextAction,"",
   "**External dependency / closure blocker:** "+i.externalBlocker,"");
 }
 out.push("## Interpretation","",
  "The issue search is a dated snapshot, not an automatic synchronization. Workstream HC2040-21 is GitHub issue #22, and the final four workstream IDs likewise differ from GitHub issue numbers. Do not infer completion from file count, line count, simulation count or primary artifact presence. All issue closure decisions require the actual definition of done and accountable human review. See [methodology](../../../METHODOLOGY.md) and [external review protocol](../EXTERNAL_REVIEW_PROTOCOL.md).","");
 return out.join("\n");
}
export {validate,render};
