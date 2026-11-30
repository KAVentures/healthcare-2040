function check(x,m){if(!x)throw Error(m)}

function mask(x){return Number.isSafeInteger(x)&&x>0&&x<256}

function size(x){let n=0;for(;x;x&=x-1)n++;return n}

function relationship(a,b){
 check(mask(a)&&mask(b),"invalid concept");
 if(a===b)return "equal";
 if((a&b)===a)return "broader";
 if((a&b)===b)return "narrower";
 return (a&b)?"overlap":"disjoint";
}

function audit(path,declared){
 check(Array.isArray(path)&&path.length>=2&&path.length<=20&&path.every(mask),"invalid path");
 check(Array.isArray(declared)&&declared.length===path.length-1&&declared.every(x=>["equal","broader","narrower","overlap","disjoint","unknown"].includes(x)),"invalid declarations");
 const origin=path[0],steps=[];let everLost=0,everAdded=0,retained=origin,union=origin,wrong=0,unknown=0;
 for(let i=1;i<path.length;i++){
  const prior=path[i-1],target=path[i],actual=relationship(prior,target),claim=declared[i-1],lost=origin&~target,added=target&~origin;
  everLost|=lost;everAdded|=added;retained&=target;union|=target;
  if(claim==="unknown")unknown++;else if(claim!==actual)wrong++;
  steps.push({step:i,prior,target,declared:claim,actual,relative_to_origin:relationship(origin,target),lost_from_origin:size(lost),added_to_origin:size(added),edge_lost:size(prior&~target),edge_added:size(target&~prior),persistent_origin:size(retained),ever_lost:size(everLost),ever_added:size(everAdded)});
 }
 const end=path.at(-1),equalEnd=end===origin,allEqual=steps.every(x=>x.actual==="equal");
 return {origin,end,hops:steps.length,endpoint_relation:relationship(origin,end),endpoint_equal:equalEnd,all_edges_equal:allEqual,hidden_intermediate_change:equalEnd&&!allEqual,ever_lost:size(everLost),ever_added:size(everAdded),persistent_origin:size(retained),ever_seen:size(union),endpoint_lost:size(origin&~end),endpoint_added:size(end&~origin),wrong_declarations:wrong,unknown_declarations:unknown,strict_pass:allEqual&&wrong===0&&unknown===0,steps};
}

function independent(a,b){
 const s=Array.from({length:8},(_,i)=>i).filter(i=>a&(1<<i)),t=Array.from({length:8},(_,i)=>i).filter(i=>b&(1<<i));const sa=s.every(i=>t.includes(i)),ta=t.every(i=>s.includes(i));
 return sa&&ta?"equal":sa?"broader":ta?"narrower":s.some(i=>t.includes(i))?"overlap":"disjoint";
}

function grid(kind){
 check(["truthful","all_equal","unknown_second"].includes(kind),"kind");
 const rows=[];
 // Four distinct hypothetical atoms, three mapping edges, all nonempty sets.
 for(let a=1;a<16;a++)for(let b=1;b<16;b++)for(let c=1;c<16;c++)for(let d=1;d<16;d++){
  const path=[a,b,c,d],truth=[relationship(a,b),relationship(b,c),relationship(c,d)];
  const claims=kind==="truthful"?truth:kind==="all_equal"?["equal","equal","equal"]:[truth[0],"unknown",truth[2]];
  const z=audit(path,claims);const {steps,...summary}=z;rows.push({a,b,c,d,...summary});
 }
 return rows;
}

function compactGrid(kind){
 // Full three-hop enumeration restricted to equal endpoints; plus all two-hop endpoints.
 const rows=[];
 for(let a=1;a<16;a++)for(let b=1;b<16;b++)for(let c=1;c<16;c++){
  const path=kind==="closed"?[a,b,c,a]:[a,b,c];const claims=path.slice(1).map((x,i)=>relationship(path[i],x));
  const {steps,...z}=audit(path,claims);rows.push({path:path.join("-"),...z});
 }
 return rows;
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>String(r[k])).join(",")).join("\n")+"\n"}

function verify(){
 let n=0;const ck=(x,m)=>{check(x,m);n++};
 for(let a=1;a<64;a++)for(let b=1;b<64;b++){
  ck(relationship(a,b)===independent(a,b),"independent set relation");
  const rel=relationship(a,b),rev=relationship(b,a);ck(rev===({broader:"narrower",narrower:"broader",equal:"equal",overlap:"overlap",disjoint:"disjoint"})[rel],"inverse direction");
 }
 for(let a=1;a<16;a++)for(let b=1;b<16;b++)for(let c=1;c<16;c++){
  const z=audit([a,b,c,a],[relationship(a,b),relationship(b,c),relationship(c,a)]);
  ck(z.endpoint_equal&&z.endpoint_lost===0&&z.endpoint_added===0,"closed endpoint");
  ck(z.hidden_intermediate_change===(a!==b||a!==c),"closed hidden change");
  ck(z.persistent_origin+z.ever_lost===size(a),"persistent partition");
  ck(z.ever_seen===size(a)+z.ever_added,"union partition");
  ck(z.strict_pass===(a===b&&b===c),"strict exactness");
 }
 const wrong=audit([1,3,1],["equal","equal"]);ck(wrong.wrong_declarations===2&&!wrong.strict_pass,"wrong labels");
 const unknown=audit([1,1],["unknown"]);ck(!unknown.strict_pass&&unknown.unknown_declarations===1,"unknown");
 for(const bad of [[0,1],[1,256],[1]]){let failed=false;try{audit(bad,["equal"])}catch(e){failed=true}ck(failed,"invalid path")}
 return n;
}
export {relationship,audit,grid,compactGrid,csv,verify};
