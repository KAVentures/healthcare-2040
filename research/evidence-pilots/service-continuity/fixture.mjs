// Invented roster and event history, not patient records.
export function fixture(){
 const reg={synthetic:true,id:"fictional-continuity",configuration:"fictional-v1",owner:"owner",reviewers:["reviewer"],senders:["sender"],
  obligations:[
   {id:"a",site:"local",version:"v1",receiver:"local-receiver",opened:0,due:5},
   {id:"b",site:"local",version:"v1",receiver:"local-receiver",opened:0,due:12},
   {id:"c",site:"neighbor",version:"v1",receiver:"neighbor-receiver",opened:0,due:14},
   {id:"d",site:"local",version:"v1",receiver:"local-receiver",opened:10,due:22},
   {id:"e",site:"neighbor",version:"v1",receiver:"neighbor-receiver",opened:20,due:28}
  ]};
 const events=[];
 const add=(type,at,actor,fields={},recorded=at)=>events.push({id:"event-"+String(events.length+1).padStart(2,"0"),type,at,recorded,actor,...fields});
 const register=(at,obligation,attempt,channel,version="v1",receiver="local-receiver")=>add("register",at,"sender",{obligation,version,attempt,channel,receiver});
 const send=(at,attempt)=>add("send",at,"sender",{attempt});
 const receipt=(at,attempt,evidence,actor="local-receiver")=>add("receipt",at,actor,{attempt,evidence});
 const handle=(at,attempt,evidence,actor="local-receiver")=>add("handle",at,actor,{attempt,evidence});
 const verify=(at,attempt,handling,evidence,recorded=at)=>add("verify",at,"reviewer",{attempt,handling,evidence},recorded);
 register(0,"a","a1","candidate");send(1,"a1");send(1,"a1");
 receipt(2,"a1","a-receipt");handle(3,"a1","a-handle");verify(4,"a1","a-handle","a-verification");
 register(4,"b","b1","candidate");
 add("suspend",5,"owner");
 send(5,"b1"); // blocked
 register(5,"b","b2","ordinary");send(6,"b2");
 receipt(6,"b2","b-receipt","neighbor-receiver"); // wrong recipient
 receipt(7,"b2","b-receipt");handle(8,"b2","b-handle");
 verify(9,"b2","b-handle","b-verification");
 add("restore",10,"owner");
 register(10,"c","c1","candidate","v1","neighbor-receiver");send(10,"c1"); // blocked
 add("reconcile",10,"owner",{roster:[]}); // not independent
 const roster=[{id:"a",version:"v1",open:false},{id:"b",version:"v1",open:false},{id:"c",version:"v1",open:true},{id:"d",version:"v1",open:true}];
 add("reconcile",11,"reviewer",{roster});const firstReconciliation=events.at(-1).id;
 add("revise",12,"owner",{obligation:"b",previous:"v1",version:"v2"});
 add("reopen",12,"owner",{reconciliation:firstReconciliation}); // revision invalidated
 receipt(12,"b2","stale-receipt"); // old revision
 register(12,"b","b3","ordinary","v2");send(12,"b3");receipt(13,"b3","b2-receipt");handle(14,"b3","b2-handle");verify(15,"b3","b2-handle","b2-verification");
 const current=roster.map(x=>x.id==="b"?{...x,version:"v2"}:x);
 add("reconcile",16,"reviewer",{roster:current});const secondReconciliation=events.at(-1).id;
 add("reopen",16,"owner",{reconciliation:secondReconciliation});
 send(17,"c1");receipt(18,"c1","c-receipt","neighbor-receiver");
 handle(19,"c1","c-handle","neighbor-receiver");verify(19,"c1","c-handle","c-verification");
 register(20,"d","d1","candidate");send(20,"d1");receipt(21,"d1","d-receipt");handle(22,"d1","d-handle");verify(22,"d1","d-handle","d-verification",25);
 return {reg,events};
}
