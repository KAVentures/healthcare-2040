import {contexts,gates} from "./model.mjs";

// All records are invented. The shared Germany pair is deliberately designed
// to demonstrate structural comparison, not equivalence of real sites.
export function fixture(){
 const studies=[],roster=[],evidence=[],events=[];
 const constructs={
  germany:"discharge-reconciliation",
  singapore:"preventive-follow-through",
  japan:"medication-continuity",
  india:"appropriate-referral",
  "remote-catchment":"offline-continuity",
  "district-hub":"district-care-completion"
 };
 for(const context of contexts){
  for(const site of context==="germany"?["a","b"]:["a"]){
   const id=context+"-"+site,construct=constructs[context];
   const s={id,context,site:"fictional-"+site,version:"research-0.1",owner:id+"-owner",workflow:construct,comparator:"ordinary-plus",arms:["ordinary-plus","candidate"],synthetic:true,endpoint:{construct,unit:"episode",cohort:construct+"-eligible",origin:"independent-entry",horizon:10,reference:construct+"-reference",intercurrent:"retain-unknown",missingness:"logical-bounds",direction:"benefit"}};
   studies.push(s);
   for(const gate of gates){
    const key=id+":"+gate;
    evidence.push({id:key+":1",study:id,gate,version:s.version,actor:id+"-preparer",reviewer:id+"-independent-reviewer",ref:"fictional:"+key,observed:2,recorded:2,validUntil:30,kind:"local-independent-review",status:site==="b"&&gate==="receiving-capacity"?"insufficient":"pass",supersedes:null,synthetic:true});
   }
   for(const arm of s.arms)for(let i=0;i<16;i++){
    const caseId=id+":"+arm+":"+i,opened=i<12?0:15;
    roster.push({id:caseId,study:id,arm,stratum:i%2?"access-barrier":"standard",opened,synthetic:true});
    const base={caseId,version:s.version,actor:id+"-outcome-source",reviewer:id+"-independent-adjudicator",ref:"fictional:"+caseId,synthetic:true,supersedes:null};
    if(i%4===0)events.push({...base,id:caseId+":p",status:"positive",observed:opened+6,recorded:opened+7});
    if(i%4===1)events.push({...base,id:caseId+":n",status:"negative",observed:opened+10,recorded:opened+10});
    if(i%4===2)events.push({...base,id:caseId+":late",status:"positive",observed:opened+8,recorded:opened+18});
    if(i===3&&arm==="candidate"){
     events.push({...base,id:caseId+":p",status:"positive",observed:opened+5,recorded:opened+6});
     events.push({...base,id:caseId+":retract",status:"retracted",observed:opened+8,recorded:opened+14,supersedes:caseId+":p"});
    }
   }
  }
 }
 const base=evidence.find(x=>x.study==="germany-a"&&x.gate==="technical-integrity");
 evidence.push({...base,id:"technical-retraction",status:"retracted",observed:12,recorded:14,supersedes:base.id});
 const cap=evidence.find(x=>x.study==="germany-b"&&x.gate==="receiving-capacity");
 evidence.push({...cap,id:"policy-as-proof",status:"pass",kind:"national-policy",observed:8,recorded:8,supersedes:cap.id});
 evidence.push({...cap,id:"capacity-local-review",status:"pass",observed:9,recorded:12,supersedes:cap.id});
 const law=evidence.find(x=>x.study==="india-a"&&x.gate==="information-permissions");
 evidence.push({...law,id:"wrong-version",version:"obsolete",observed:8,recorded:8,supersedes:law.id});
 const stale=evidence.find(x=>x.study==="japan-a"&&x.gate==="finance-sustainability");
 evidence.push({...stale,id:"finance-expiring",observed:9,recorded:9,validUntil:11,supersedes:stale.id});
 const independent=evidence.find(x=>x.study==="singapore-a"&&x.gate==="independent-safety");
 evidence.push({...independent,id:"self-review",actor:independent.reviewer,observed:9,recorded:9,supersedes:independent.id});
 return {studies,roster,evidence,events};
}
