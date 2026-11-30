function check(x,m){if(!x)throw Error(m)}

function mask(x){return Number.isSafeInteger(x)&&x>=0&&x<16}

function count(x){let n=0;for(;x;x&=x-1)n++;return n}

function fixture(truth,mode){
 check(mask(truth)&&["full","partial","unavailable","restricted","false_empty","stale","extra","unknown"].includes(mode),"fixture");
 switch(mode){
 case "full":return {state:truth?"complete":"empty",bits:truth,version:2};
 case "partial":return {state:"partial",bits:truth&5,version:2};
 case "unavailable":case "restricted":case "unknown":return {state:mode,bits:0,version:null};
 case "false_empty":return {state:"empty",bits:0,version:2};
 case "stale":return {state:truth?"complete":"empty",bits:truth,version:1};
 case "extra":return {state:"complete",bits:truth|8,version:2};
 }
}

function inspect(x){
 check(x&&typeof x.id==="string"&&/^[A-Z][A-Z0-9_]*$/.test(x.id)&&mask(x.truth)&&typeof x.permitted==="boolean","source");
 const r=x.response;check(r&&["complete","empty","partial","unavailable","restricted","unknown"].includes(r.state)&&mask(r.bits),"response");
 const present=["complete","empty","partial"].includes(r.state);
 check(present?Number.isSafeInteger(r.version)&&r.version>=1:r.version===null&&r.bits===0,"version or nonresponse payload");
 check(r.state!=="empty"||r.bits===0,"empty payload");
 const unauthorized=present&&!x.permitted,stale=present&&r.version!==2;
 const visible=present&&x.permitted&&!stale;
 const bits=visible?r.bits:0;
 const claimedComplete=visible&&["complete","empty"].includes(r.state);
 // The ground truth below is an independently supplied synthetic reference, not
 // available to an operational consumer merely because a response was received.
 const missing=visible?x.truth&~bits:x.truth,extra=bits&~x.truth;
 const complete=claimedComplete&&missing===0&&extra===0;
 const falseEmpty=claimedComplete&&r.state==="empty"&&x.truth!==0;
 const falseComplete=claimedComplete&&!complete;
 return {source:x.id,reference:count(x.truth),received:count(r.bits),usable:count(bits),state:r.state,permitted:x.permitted,version:r.version,unauthorized,stale,claimed_complete:claimedComplete,reference_complete:complete,false_empty:falseEmpty,false_complete:falseComplete,missing:count(missing),extra:count(extra),reference_bits:x.truth,usable_bits:bits};
}

function audit(sources){
 check(Array.isArray(sources)&&sources.length>0&&sources.length<=20&&new Set(sources.map(x=>x.id)).size===sources.length,"sources");
 const details=sources.map(inspect),allPermitted=details.filter(x=>x.permitted);
 // Strict source-aware assessment: each independently requested permitted
 // source must provide a current, independently verified complete response.
 // Restricted sources remain visible in the whole-request denominator.
 const truth=details.reduce((n,x)=>n|x.reference_bits,0),usable=details.reduce((n,x)=>n|x.usable_bits,0);
 const permittedTruth=allPermitted.reduce((n,x)=>n|x.reference_bits,0);
 const claimedComplete=details.every(x=>x.claimed_complete);
 const referenceComplete=details.every(x=>x.reference_complete);
 const permittedComplete=allPermitted.length>0&&allPermitted.every(x=>x.reference_complete);
 const naiveEmpty=usable===0,verifiedEmpty=referenceComplete&&truth===0;
 return {sources:details.length,permitted_sources:allPermitted.length,usable_union:count(usable),reference_union:count(truth),permitted_reference_union:count(permittedTruth),missing_union:count(truth&~usable),extra_union:count(usable&~truth),claimed_complete:claimedComplete,reference_complete:referenceComplete,permitted_complete:permittedComplete,naive_empty:naiveEmpty,verified_empty:verifiedEmpty,naive_false_empty:naiveEmpty&&truth!==0,naive_unjustified_empty:naiveEmpty&&!verifiedEmpty,union_equal:truth===usable,union_hides_source_gap:truth===usable&&!referenceComplete,unauthorized_responses:details.filter(x=>x.unauthorized).length,stale_responses:details.filter(x=>x.stale).length,false_source_empty:details.filter(x=>x.false_empty).length,false_source_complete:details.filter(x=>x.false_complete).length,details};
}

function make(a,b,c,ma,mb,mc,scope){
 const truth=[a,b,c],modes=[ma,mb,mc];
 return truth.map((x,i)=>({id:["A","B","C"][i],truth:x,permitted:!!(scope&(1<<i)),response:fixture(x,modes[i])}));
}

function grid(profile){
 const profiles={empty:[0,0,0],distinct:[1,2,4],overlap:[3,6,5],mixed:[0,3,5],redundant:[7,7,7],asymmetric:[1,0,7]};
 check(Object.hasOwn(profiles,profile),"profile");
 const modes=["full","partial","unavailable","restricted","false_empty","stale","extra","unknown"],rows=[],details=[];let n=0;
 for(const ma of modes)for(const mb of modes)for(const mc of modes)for(const scope of [7,5]){
  const id=profile+"_"+String(++n).padStart(4,"0"),s=make(...profiles[profile],ma,mb,mc,scope),{details:d,...z}=audit(s);
  rows.push({id,profile,ma,mb,mc,scope,...z});for(const x of d)details.push({id,...x})
 }
 return {rows,details}
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(x=>keys.map(k=>x[k]===null?"":String(x[k])).join(",")).join("\n")+"\n"}

function verify(){
 let n=0;const ck=(x,m)=>{check(x,m);n++};
 for(let a=0;a<16;a++)for(let b=0;b<16;b++){
  const z=audit([{id:"A",truth:a,permitted:true,response:{state:"complete",bits:b,version:2}}]);
  ck(z.reference_complete===(a===b),"independent equality");
  ck(z.naive_false_empty===(b===0&&a!==0),"empty reference");
  ck(z.union_equal===(a===b),"single union");
 }
 for(const profile of ["empty","distinct","overlap","mixed","redundant","asymmetric"]){
  const g=grid(profile);ck(g.rows.length===1024&&g.details.length===3072,"factorial size");
  for(const z of g.rows){
   ck(!z.reference_complete||z.claimed_complete,"complete implies claimed");
   ck(!z.verified_empty||z.naive_empty,"verified empty");
   ck(!z.reference_complete||z.union_equal,"complete implies exact union");
   ck(!z.naive_false_empty||z.naive_unjustified_empty,"false empty subset");
   ck(z.missing_union<=z.reference_union,"missing bound");
  }
 }
 const z=audit(make(7,7,7,"full","unavailable","full",7));ck(z.union_equal&&z.union_hides_source_gap,"redundant source hidden");
 ck(audit(make(0,0,0,"full","full","full",7)).verified_empty,"verified empty");
 ck(!audit(make(0,0,0,"full","unavailable","full",7)).verified_empty,"unavailable not empty");
 ck(audit(make(1,2,4,"full","full","full",5)).unauthorized_responses===1,"scope violation");
 let bad=false;try{audit([{id:"A",truth:1,permitted:true,response:{state:"unavailable",bits:1,version:null}}])}catch(e){bad=true}ck(bad,"nonresponse payload rejected");
 return n
}
export {audit,fixture,grid,csv,verify};
