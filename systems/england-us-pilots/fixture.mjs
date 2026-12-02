import {vocab} from "./ledger.mjs";
import {scenarios} from "./scenarios.mjs";

export function fixture(){
 const roster=[],events=[];
 for(const d of scenarios){
  const v=vocab[d.country],us=d.country==="us",id=d.id;
  const row=Object.fromEntries(Object.entries(d).filter(([k])=>!["challenge","expected","description"].includes(k)));
  roster.push(row);
  let n=0,revision=1,operation=id+"-op1",draftId=id+"-draft1";
  function event(type,time,role,actor,extra={}){
   const key=id+"-"+String(++n).padStart(3,"0");
   events.push({id:key,caseId:id,type,observed:time,recorded:time,actor,role,evidence:"fictional:"+key,version:d.version,synthetic:true,...extra});
  }
  function facts(t=1,status="verified",validUntil=40){event("facts",t,v.owner,"fact-owner",{revision,status,validUntil})}
  function draft(t=2,extra={}){event("draft",t,v.owner,"drafter",{revision,draftId,...extra})}
  function review(t=3,extra={}){event("review",t,v.review,"reviewer",{revision,draftId,status:"approved",expires:30,...extra})}
  function submit(t=4,extra={}){event("submit",t,v.owner,"submitter",{operation,draftId,...extra})}
  function receipt(t=5,status="received"){event("receipt",t,v.owner,"reconciler",{operation,status})}
  function decision(status=us?"approved":"advice",t=6,extra={}){event("decision",t,v.receiver,"receiver",{operation,status,...(us&&status==="approved"?{validUntil:30}:{}),...(us&&status==="denied"?{reason:"fictional-review-reason"}:{}),...extra})}
  function action(status=us?"treatment-booked":"advice-acted",t=9,extra={}){event("action",t,v.owner,"action-owner",{operation,status,...extra})}
  function service(t=10,status="delivered"){event("service",t,v.service,"care-provider",{operation,status})}
  function closure(t=11,status="verified",extra={}){event("closure",t,v.adjudicator,"adjudicator",{operation,status,...extra})}
  function choice(t=8,status="declined"){event("choice",t,v.owner,"choice-recorder",{status})}
  function invalidate(t=8){event("invalidate",t,v.review,"safety-owner",{status:"material-change"})}
  function appeal(t=7){event("appeal",t,v.owner,"appeal-owner",{operation,appealId:id+"-appeal"})}
  function appealDecision(status,t=8,extra={}){event("appeal-decision",t,v.receiver,"appeal-reviewer",{operation,appealId:id+"-appeal",status,...(status==="reversed"?{validUntil:30}:{}),...extra})}
  function prepared(){facts();draft();review();submit();receipt()}
  function good(status=us?"approved":"advice",act=us?"treatment-booked":"advice-acted"){prepared();decision(status);action(act);service();closure()}
  function revised(){revision++;operation=id+"-op2";draftId=id+"-draft2";facts(7);draft(8);review(9);submit(10);receipt(11);decision(us?"approved":"advice",12);action(us?"treatment-booked":"advice-acted",13);service(14);closure(15)}
  switch(d.challenge){
   case "advice-complete":case "approved-complete":good();break;
   case "referral-complete":good("referral-accepted","referral-booked");break;
   case "returned-alternative":good("returned","alternative-agreed");break;
   case "denied-alternative":good("denied","alternative-agreed");break;
   case "advice-only":case "approved-only":prepared();decision();break;
   case "referral-booked":prepared();decision("referral-accepted");action("referral-booked");break;
   case "more-info":prepared();decision("more-information");break;
   case "more-info-revised":prepared();decision("more-information");revised();break;
   case "more-info-stale":prepared();decision("more-information");operation=id+"-op2";submit(8);break;
   case "wrong-action":prepared();decision();action("referral-booked");break;
   case "unauthorized-conversion":prepared();decision("referral-accepted");action("referral-booked",9,{role:v.receiver});break;
   case "decline":prepared();choice();break;
   case "unverified-service":prepared();decision();action();service();break;
   case "no-receipt":facts();draft();review();submit();receipt(5,"unknown");decision();break;
   case "late-record":prepared();decision();action();service();closure(11,"verified",{recorded:30});break;
   case "retracted":good();closure(18,"retracted");break;
   case "invalidated":prepared();decision();invalidate();action();break;
   case "no-approval":facts();draft();submit();break;
   case "wrong-version":facts();draft(2,{version:"obsolete"});review();submit();break;
   case "expired-facts":facts(1,"verified",3);draft();review();submit();break;
   case "unknown-retry":facts();draft();review();submit();receipt(5,"unknown");operation=id+"-op2";submit(8);break;
   case "independent-negative":case "negative":prepared();decision(us?"denied":"returned");closure(20,"not-completed");break;
   case "pending":facts();break;
   case "denied-only":prepared();decision("denied");break;
   case "missing-denial-reason":prepared();decision("denied",6,{reason:""});break;
   case "missing-expiry":prepared();decision("approved",6,{validUntil:undefined});break;
   case "expired-approval":prepared();decision("approved",6,{validUntil:7});action();break;
   case "appeal-pending":prepared();decision("denied");appeal();break;
   case "appeal-upheld":prepared();decision("denied");appeal();appealDecision("upheld");action();break;
   case "appeal-reversed":prepared();decision("denied");appeal();appealDecision("reversed");action();service();closure();break;
   case "appeal-same-actor":prepared();decision("denied");appeal();appealDecision("reversed",8,{actor:"receiver"});action();break;
   case "appeal-without-denial":prepared();decision();appeal();break;
   case "known-no-receipt-retry":facts();draft();review();submit();receipt(5,"not-received");operation=id+"-op2";submit(7);receipt(8);decision("approved",9);action("treatment-booked",10);service(11);closure(12);break;
   case "withdrawn":prepared();decision();choice(8,"withdrawn");action();break;
   case "revised-after-review":facts();draft();review();revision++;facts(4);submit(5);break;
   case "wrong-receiver":prepared();decision("approved",6,{role:v.owner});break;
   case "same-closure-actor":prepared();decision();action();service();closure(11,"verified",{actor:"care-provider"});break;
   default:throw Error("unimplemented challenge "+d.challenge);
  }
 }
 return {roster,events};
}
