// Synthetic restricted proof wire and atomic state transition model.
import {writeFileSync} from "node:fs";
function need(v,m){if(!v)throw Error(m)}

function int(v,lo,hi){return Number.isSafeInteger(v)&&!Object.is(v,-0)&&v>=lo&&v<=hi}

function ascii(v,max){return typeof v==="string"&&v.length>0&&v.length<=max&&!/[^\x20-\x7e]/.test(v)}

function fields(v,keys){
 need(v!==null&&typeof v==="object"&&!Array.isArray(v),"object");
 const actual=Object.keys(v).sort(),expected=keys.slice().sort();
 need(actual.length===expected.length&&actual.every((k,i)=>k===expected[i]),"fields");
}

function encode(v,depth=0){
 need(depth<=16,"depth");
 if(typeof v==="number"){need(int(v,0,Number.MAX_SAFE_INTEGER),"integer");return String(v);}
 if(typeof v==="boolean")return v?"true":"false";
 if(typeof v==="string"){need(ascii(v,2000000),"ASCII string");return JSON.stringify(v);}
 if(Array.isArray(v))return "["+v.map(x=>encode(x,depth+1)).join(",")+"]";
 need(v!==null&&typeof v==="object","object value");
 return "{"+Object.keys(v).sort().map(k=>{need(ascii(k,128),"key");return JSON.stringify(k)+":"+encode(v[k],depth+1)}).join(",")+"}";
}

function decode(s,max=2000000){
 need(ascii(s,max),"wire bytes");
 // Preflight lexical nesting before JSON.parse; ignore brackets in quoted strings.
 let d=0,quoted=false,escaped=false;
 for(const c of s){
  if(quoted){if(escaped)escaped=false;else if(c==="\\")escaped=true;else if(c==='"')quoted=false;}
  else if(c==='"')quoted=true;
  else if(c==="{"||c==="["){d++;need(d<=16,"depth");}
  else if(c==="}"||c==="]"){d--;need(d>=0,"depth");}
 }
 need(!quoted&&d===0,"unterminated");
 const v=JSON.parse(s);
 // Exact canonical byte equality rejects duplicate properties, alternative escapes,
 // noncanonical ordering, whitespace, exponent/fraction spellings and negative zero.
 need(encode(v)===s,"noncanonical");
 return v;
}

function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n-k+i)/BigInt(i);return c}

function gt(a,b){return a[0]*b[1]>b[0]*a[1]}

function product(a,b){return [a[0]*b[0],a[1]*b[1]]}

function prepare(raw){
 fields(raw,["schema","scope","reference","groups","weights","cap","a","mix","mode"]);
 need(raw.schema===2&&ascii(raw.scope,128)&&ascii(raw.reference,128),"design identity");
 need(Array.isArray(raw.groups)&&raw.groups.length>=1&&raw.groups.length<=8&&Array.isArray(raw.weights)&&raw.weights.length===raw.groups.length,"group count");
 need(int(raw.cap,0,16)&&int(raw.a,2,10000)&&["uniform","low"].includes(raw.mix)&&["predictable","all-prefix"].includes(raw.mode),"risk design");
 let max=0,local=0;
 const opts=raw.groups.map((g,i)=>{
  fields(g,["N","n","x","r"]);
  need(int(g.N,0,24)&&int(g.n,0,g.N)&&int(g.x,0,g.n)&&int(g.r,0,g.n)&&int(raw.weights[i],0,100),"group");
  max+=g.N*raw.weights[i];local+=g.r;
  const out=[];
  for(let z=Math.max(0,g.x-g.r);z<=Math.min(g.n,g.x+g.r);z++){
   const e=Math.abs(z-g.x);if(e>raw.cap)continue;
   for(let k=z;k<=g.N-g.n+z;k++){
    const Z=BigInt(g.n+1)*choose(g.n,z),P=Z*choose(g.N-g.n,k-z),Q=choose(g.N,k);
    out.push({e,s:raw.weights[i]*k,p:raw.mix==="uniform"?[P,Q]:[2n*P,Q*(1n+(z===0?Z:0n))]});
   }
  }
  return out;
 });
 need(raw.cap<=local,"noncanonical cap");
 const den=BigInt(raw.a)*(raw.mode==="all-prefix"?raw.groups.reduce((p,g)=>p*BigInt(g.N+1),1n):1n);
 return {raw,key:encode(raw),opts,max,cap:raw.cap,den};
}

function tickMeter(limit){
 need(int(limit,0,10000000),"work limit");
 let used=0;return {tick(){need(used<limit,"work exhausted");used++},used(){return used}};
}

function pathState(D,path,m){
 need(Array.isArray(path)&&path.length<=D.opts.length,"path");
 let e=0,s=0,p=[1n,1n];
 for(let i=0;i<path.length;i++){
  m.tick();const j=path[i];need(int(j,0,D.opts[i].length-1),"option");
  const o=D.opts[i][j];e+=o.e;s+=o.s;p=product(p,o.p);
 }
 need(e<=D.cap,"reference cap");
 return {e,s,p};
}

function suffix(D,m){
 const H=D.opts.length,B=D.cap,lik=Array(H+1),score=Array(H+1);
 lik[H]=Array.from({length:B+1},()=>[1n,1n]);score[H]=Array(B+1).fill(0);
 for(let i=H-1;i>=0;i--){
  lik[i]=Array(B+1).fill(null);score[i]=Array(B+1).fill(-1);
  for(let b=0;b<=B;b++)for(const o of D.opts[i]){
   m.tick();if(o.e>b||!lik[i+1][b-o.e])continue;
   const p=product(o.p,lik[i+1][b-o.e]);
   if(!lik[i][b]||gt(p,lik[i][b]))lik[i][b]=p;
   score[i][b]=Math.max(score[i][b],o.s+score[i+1][b-o.e]);
  }
 }
 return {lik,score};
}

function check(D,C,limit=1000000){
 fields(C,["schema","design","revision","lower","upper","exact","cut","witness"]);
 need(C.schema===2&&C.design===D.key&&int(C.revision,0,1000000000)&&int(C.lower,0,D.max)&&int(C.upper,0,D.max)&&typeof C.exact==="boolean","proof schema");
 need(Array.isArray(C.cut)&&C.cut.length>=1&&C.cut.length<=10000,"cut size");
 const m=tickMeter(limit),W=pathState(D,C.witness,m);
 need(C.witness.length===D.opts.length&&D.den*W.p[0]>W.p[1]&&W.s===C.lower,"witness");
 const root={leaf:false,kids:new Map()};
 for(const path of C.cut){
  pathState(D,path,m);let t=root;
  for(const j of path){m.tick();need(!t.leaf,"ancestor overlap");if(!t.kids.has(j))t.kids.set(j,{leaf:false,kids:new Map()});t=t.kids.get(j);}
  need(!t.leaf&&!t.kids.size,"duplicate or overlap");t.leaf=true;
 }
 const P=suffix(D,m);let U=W.s;
 function walk(t,i,e,s,p){
  m.tick();
  if(t.leaf){
   const b=D.cap-e,q=P.lik[i][b];
   if(q){const z=product(p,q);if(D.den*z[0]>z[1])U=Math.max(U,s+P.score[i][b]);}
   return;
  }
  need(i<D.opts.length,"uncovered terminal");let count=0;
  for(let j=0;j<D.opts[i].length;j++){
   m.tick();const o=D.opts[i][j];if(e+o.e>D.cap)continue;
   const c=t.kids.get(j);need(c,"missing subtree");count++;walk(c,i+1,e+o.e,s+o.s,product(p,o.p));
  }
  need(count===t.kids.size&&count>0,"extra subtree");
 }
 walk(root,0,0,0,[1n,1n]);
 need(U===C.upper&&C.exact===(W.s===U),"upper/exact");
 return {lower:W.s,upper:U,work:m.used()};
}

function request(D,id,epoch,revision,proof){
 return encode({schema:2,id,design:D.key,epoch,revision,proof});
}

function unpack(D,wire,limit){
 const r=decode(wire);
 fields(r,["schema","id","design","epoch","revision","proof"]);
 need(r.schema===2&&ascii(r.id,128)&&r.design===D.key&&int(r.epoch,1,1000000000)&&int(r.revision,0,999999999),"request");
 check(D,r.proof,limit);
 need(r.proof.revision===r.revision+1,"successor");
 return r;
}

function init(D,C){
 check(D,C);need(C.revision===0,"initial revision");
 return {design:D.key,epoch:1,seq:0,head:encode(C),receipts:new Map()};
}

function anchor(S){return {design:S.design,epoch:S.epoch,seq:S.seq,head:S.head}}

function inspect(D,S,A,limit=1000000){
 need(S.design===D.key&&int(S.epoch,1,1000000000)&&int(S.seq,0,1000000000)&&S.receipts instanceof Map,"store");
 // The anchor is an independently supplied trusted minimum snapshot, not a local checksum.
 if(A){need(A.design===D.key&&S.seq>=A.seq&&S.epoch>=A.epoch,"rollback");if(S.seq===A.seq)need(S.head===A.head&&S.epoch===A.epoch,"equivocation");}
 const C=decode(S.head);check(D,C,limit);return C;
}

function submit(D,S,wire,point="none",limit=1000000){
 const r=unpack(D,wire,limit),current=inspect(D,S,null,limit),existing=S.receipts.get(r.id);
 if(existing){
  need(existing.request===wire,"idempotency conflict");
  const old=decode(existing.proof);check(D,old,limit);
  need(encode(r.proof)===existing.proof&&old.revision<=current.revision,"receipt mismatch");
  return {state:S,status:"historical-commit",revision:old.revision};
 }
 if(r.epoch!==S.epoch||r.revision!==current.revision)return {state:S,status:"stale"};
 if(r.proof.lower<current.lower||r.proof.upper>current.upper)return {state:S,status:"widening"};
 need(S.seq<1000000000,"sequence exhausted");
 const proof=encode(r.proof),receipts=new Map(S.receipts);
 receipts.set(r.id,{request:wire,proof});
 // A new state is constructed in isolation. Atomic replacement is assumed.
 const next={design:S.design,epoch:S.epoch,seq:S.seq+1,head:proof,receipts};
 if(point==="before-commit")return {state:S,status:"unknown"};
 if(point==="after-commit")return {state:next,status:"unknown"};
 need(point==="none","fault point");
 return {state:next,status:"committed",revision:r.proof.revision};
}

function fence(S){
 need(S.epoch<1000000000&&S.seq<1000000000,"fence exhausted");
 return {...S,epoch:S.epoch+1,seq:S.seq+1};
}

function fixture(seed,mix,mode,cap){
 const H=2+seed%3;
 const groups=Array.from({length:H},(_,i)=>{const N=2+(seed+i*3)%5,n=(seed+i)% (N+1);return {N,n,x:(seed+i*2)%(n+1),r:Math.min(1,n)}});
 const d={schema:2,scope:"synthetic-"+seed,reference:"r1",groups,weights:groups.map((_,i)=>(seed+i)%4),cap:Math.min(cap,groups.reduce((s,g)=>s+g.r,0)),a:20,mix,mode};
 const D=prepare(d),paths=[];let best=null,w=null,logical=0;
 function visit(i,e,s,p,path){
  if(i===H){
   logical=Math.max(logical,s);paths.push(path);
   if(D.den*p[0]>p[1]){
    if(!best||s>best.s)best={s,path,p};
    if(!w||gt(p,w.p))w={s,path,p};
   }
   return;
  }
  for(let j=0;j<D.opts[i].length;j++){const o=D.opts[i][j];if(e+o.e<=D.cap)visit(i+1,e+o.e,s+o.s,product(p,o.p),[...path,j]);}
 }
 visit(0,0,0,[1n,1n],[]);
 need(best&&w,"fixture");
 const c=(revision,cut,witness,upper)=>({schema:2,design:D.key,revision,cut,witness:witness.path,lower:witness.s,upper,exact:witness.s===upper});
 return {D,old:c(0,[[]],w,logical),next:c(1,paths,best,best.s),oracle:best.s,assignments:paths.length};
}

function rejected(fn){try{fn();return false}catch{return true}}

function run(){
 const totals={designs:0,assignments:0,proofs:0,work:0,wireChecks:0,proofRejections:0,limitChecks:0,publicationChecks:0,replayChecks:0,anchorChecks:0,noncanonicalRejections:0},samples=[];
 for(let seed=1;seed<=96;seed++)for(const mix of ["uniform","low"])for(const mode of ["predictable","all-prefix"])for(const cap of [0,1,2]){
  const {D,old,next,oracle,assignments}=fixture(seed,mix,mode,cap);
  totals.designs++;totals.assignments+=assignments;
  for(const C of [old,next]){
   const r=check(D,C);need(r.lower<=oracle&&oracle<=r.upper,"oracle");totals.proofs++;totals.work+=r.work;
   const s=encode(C);need(encode(decode(s))===s,"wire roundtrip");totals.wireChecks++;
   for(const max of [0,Math.max(0,r.work-1)]){need(rejected(()=>check(D,C,max)),"limit accepted");totals.limitChecks++}
   need(check(D,C,r.work).upper===C.upper,"exact limit");totals.limitChecks++;
  }
  const wire=request(D,"op1",1,0,next);
  const variants=[" "+wire,wire+" ",wire.replace('"schema":2','"schema":2,"schema":2'),wire.replace('"schema":2','"schema":2.0'),wire.replace('"schema":2','"schema":2e0'),wire.replace('"schema":2','"schema":-0'),wire.replace('"schema":2','"schema":9007199254740993'),wire.replace('"schema":2','"schema":null'),wire.replace('"id":"op1"','"id":"op\\u0031"'),"[".repeat(18)+"0"+"]".repeat(18),wire.slice(0,-1),wire.replace('"id":"op1"','"id":"é"')];
  for(const v of variants){need(v!==wire&&rejected(()=>decode(v)),"noncanonical accepted");totals.noncanonicalRejections++}
  for(const mutate of [c=>({...c,upper:c.upper+1}),c=>({...c,exact:!c.exact}),c=>({...c,witness:[]}),c=>({...c,cut:c.cut.slice(1)}),c=>({...c,cut:[...c.cut,c.cut[0]]}),c=>({...c,design:c.design+"x"}),c=>({...c,extra:1}),c=>({...c,revision:true}),c=>({...c,cut:[...c.cut,[]]})]){
   need(rejected(()=>check(D,mutate(next))),"invalid proof accepted");totals.proofRejections++;
  }
  const S=init(D,old),A=anchor(S);
  for(const point of ["none","before-commit","after-commit"]){
   const a=submit(D,S,wire,point),expected=point==="before-commit"?0:1;
   need(inspect(D,a.state,A).revision===expected,"commit visibility");totals.publicationChecks++;
   const retry=submit(D,a.state,wire);
   need(retry.status===(expected?"historical-commit":"committed")&&inspect(D,retry.state,null).revision===1,"retry");totals.replayChecks++;
   need(rejected(()=>submit(D,retry.state,request(D,"op1",2,0,next))),"conflicting id");totals.replayChecks++;
   const newer=submit(D,retry.state,request(D,"op2",1,1,{...next,revision:2}));
   need(newer.status==="committed","successor");totals.publicationChecks++;
   const historic=submit(D,newer.state,wire);need(historic.status==="historical-commit"&&historic.revision===1&&inspect(D,historic.state,null).revision===2,"historical/current distinction");totals.replayChecks++;
   need(rejected(()=>inspect(D,S,anchor(newer.state))),"rollback accepted");totals.anchorChecks++;
  }
  const F=fence(S);
  need(submit(D,F,wire).status==="stale","epoch");totals.publicationChecks++;
  need(rejected(()=>inspect(D,S,anchor(F))),"epoch rollback");totals.anchorChecks++;
  need(rejected(()=>submit(D,S,wire,"none",0)),"exhaustion accepted");totals.limitChecks++;
  if(samples.length<12)samples.push({design:D.raw,old:old.lower+":"+old.upper,next:next.lower+":"+next.upper,assignments});
 }
 return {totals,samples};
}
const result=run();
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify(result,null,2)+"\n");
console.log(JSON.stringify(result.totals,null,2));
