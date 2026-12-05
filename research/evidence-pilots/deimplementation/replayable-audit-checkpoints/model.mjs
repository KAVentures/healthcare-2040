// Synthetic proof-cut and atomic-publication model. No real durable storage.
// Run node model.mjs [--csv].
import {writeFileSync,openSync,writeSync,closeSync} from "node:fs";
import {pathToFileURL} from "node:url";
function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n-k+i)/BigInt(i);return c;}

function cmp(a,b){const x=a[0]*b[1],y=b[0]*a[1];return x<y?-1:x>y?1:0;}

function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return a;}

function product(a,b){const x=gcd(a[0],b[1]),y=gcd(b[0],a[1]);return [a[0]/x*(b[0]/y),a[1]/y*(b[1]/x)];}

function localRatio(g,k,z,mix){const c=BigInt(g.n+1)*choose(g.n,z),p=c*choose(g.N-g.n,k-z),q=choose(g.N,k);return mix==="uniform"?[p,q]:[2n*p,q*(1n+(z===0?c:0n))];}

function canonical(raw){
 if(!raw||!Array.isArray(raw.groups)||!raw.groups.length||!Array.isArray(raw.weights)||raw.weights.length!==raw.groups.length||!Number.isSafeInteger(raw.cap)||raw.cap<0||!Number.isSafeInteger(raw.a)||raw.a<2||!["uniform","low"].includes(raw.mix)||!["predictable","all-prefix"].includes(raw.mode)||typeof raw.scope!=="string"||!raw.scope||typeof raw.reference!=="string"||!raw.reference)throw Error("invalid design");
 let max=0,cap=0;
 const groups=raw.groups.map((g,i)=>{
  if(![g.N,g.n,g.x,g.r,raw.weights[i]].every(Number.isSafeInteger)||g.N<0||g.N>=Number.MAX_SAFE_INTEGER||g.n<0||g.n>g.N||g.x<0||g.x>g.n||g.r<0||g.r>g.n||raw.weights[i]<0)throw Error("invalid group");
  max+=g.N*raw.weights[i];cap+=g.r;if(!Number.isSafeInteger(max)||!Number.isSafeInteger(cap))throw Error("overflow");
  return {N:g.N,n:g.n,x:g.x,r:g.r};
 });
 return {schema:1,scope:raw.scope,reference:raw.reference,groups,weights:[...raw.weights],cap:Math.min(raw.cap,cap),a:raw.a,mix:raw.mix,mode:raw.mode};
}

function prepare(raw){
 const d=canonical(raw),den=BigInt(d.a)*(d.mode==="all-prefix"?d.groups.reduce((p,g)=>p*BigInt(g.N+1),1n):1n);
 // Deliberately use uncompressed local options. The proof checker defines the full raw tree.
 const opts=d.groups.map((g,i)=>{
  const out=[];
  for(let z=Math.max(0,g.x-g.r);z<=Math.min(g.n,g.x+g.r);z++){
   const e=Math.abs(z-g.x);if(e>d.cap)continue;
   for(let k=z;k<=g.N-g.n+z;k++)out.push({k,z,e,s:k*d.weights[i],p:localRatio(g,k,z,d.mix)});
  }
  return out;
 });
 return {d,key:JSON.stringify(d),den,opts};
}

function valid(p,den){return den*p[0]>p[1];}

function profile(D){
 const H=D.opts.length,B=D.d.cap,A=Array(H+1),S=Array(H+1);
 A[H]=Array.from({length:B+1},()=>({p:[1n,1n],s:0,path:[]}));S[H]=Array(B+1).fill(0);
 for(let i=H-1;i>=0;i--){
  A[i]=Array(B+1).fill(null);S[i]=Array(B+1).fill(-1);
  for(let b=0;b<=B;b++)for(let j=0;j<D.opts[i].length;j++){
   const o=D.opts[i][j];if(o.e>b)continue;const t=A[i+1][b-o.e];if(!t)continue;
   const p=product(o.p,t.p),s=o.s+t.s;
   if(!A[i][b]||cmp(p,A[i][b].p)>0||(cmp(p,A[i][b].p)===0&&s>A[i][b].s))A[i][b]={p,s,path:[j,...t.path]};
   S[i][b]=Math.max(S[i][b],o.s+S[i+1][b-o.e]);
  }
 }
 return {A,S};
}

function describe(D,path){
 let e=0,s=0,p=[1n,1n];
 if(!Array.isArray(path)||path.length>D.opts.length)throw Error("invalid path");
 for(let i=0;i<path.length;i++){
  const j=path[i];if(!Number.isSafeInteger(j)||j<0||j>=D.opts[i].length)throw Error("bad option");
  const o=D.opts[i][j];e+=o.e;s+=o.s;p=product(p,o.p);
 }
 if(e>D.d.cap)throw Error("over budget path");
 return {e,s,p,i:path.length};
}

function bound(D,P,path){
 const n=describe(D,path),b=D.d.cap-n.e,t=P.A[n.i][b];
 if(!t||!valid(product(n.p,t.p),D.den))return {possible:false,upper:-1};
 return {possible:true,upper:n.s+P.S[n.i][b],lower:n.s+t.s,witness:[...path,...t.path]};
}

function certificate(D,cut,witness,revision){
 const P=profile(D),w=describe(D,witness);
 if(w.i!==D.opts.length||!valid(w.p,D.den))throw Error("invalid initial witness");
 let upper=w.s;
 for(const path of cut){const n=bound(D,P,path);if(n.possible)upper=Math.max(upper,n.upper);}
 return {schema:1,design:D.key,revision,cut:cut.map(p=>[...p]),witness:[...witness],lower:w.s,upper,exact:w.s===upper};
}

function initial(D){
 const P=profile(D),w=P.A[0][D.d.cap];if(!w||!valid(w.p,D.den))throw Error("empty region");
 return certificate(D,[[]],w.path,0);
}

function advance(D,C,steps){
 if(!Number.isSafeInteger(steps)||steps<0)throw Error("invalid budget");
 let cut=C.cut.map(p=>[...p]),w=[...C.witness],lower=C.lower;
 const P=profile(D);let expanded=0;
 while(expanded<steps){
  let j=-1,highest=lower;
  for(let i=0;i<cut.length;i++){
   const b=bound(D,P,cut[i]);
   if(b.possible&&b.upper>highest&&cut[i].length<D.opts.length){j=i;highest=b.upper;}
  }
  if(j<0)break;
  const path=cut[j],state=describe(D,path),children=[];
  for(let k=0;k<D.opts[state.i].length;k++){
   if(state.e+D.opts[state.i][k].e>D.d.cap)continue;
   const child=[...path,k],b=bound(D,P,child);children.push(child);
   if(b.possible&&b.lower>lower){w=b.witness;lower=b.lower;}
  }
  if(!children.length)throw Error("nonterminal without children");
  // Retain every feasible child, including pruned subtrees, in the proof cut.
  cut.splice(j,1,...children);expanded++;
 }
 return certificate(D,cut,w,C.revision+1);
}

function verifierProfiles(D){
 // Alternative profile implementation: exact-error profiles then prefix maxima.
 const H=D.opts.length,B=D.d.cap,lik=Array(H+1),score=Array(H+1);
 lik[H]=Array(B+1).fill(null);lik[H][0]=[1n,1n];
 score[H]=Array(B+1).fill(-1);score[H][0]=0;
 for(let i=H-1;i>=0;i--){
  lik[i]=Array(B+1).fill(null);score[i]=Array(B+1).fill(-1);
  for(const o of D.opts[i])for(let b=0;b+o.e<=B;b++){
   if(!lik[i+1][b])continue;const e=b+o.e,p=product(o.p,lik[i+1][b]);
   if(!lik[i][e]||cmp(p,lik[i][e])>0)lik[i][e]=p;
   score[i][e]=Math.max(score[i][e],o.s+score[i+1][b]);
  }
 }
 for(let i=0;i<=H;i++)for(let b=1;b<=B;b++){
  if(lik[i][b-1]&&(!lik[i][b]||cmp(lik[i][b-1],lik[i][b])>0))lik[i][b]=lik[i][b-1];
  score[i][b]=Math.max(score[i][b],score[i][b-1]);
 }
 return {lik,score};
}

function verify(D,C){
 if(!C||C.schema!==1||C.design!==D.key||!Number.isSafeInteger(C.revision)||C.revision<0||!Array.isArray(C.cut)||!C.cut.length||!Number.isSafeInteger(C.lower)||!Number.isSafeInteger(C.upper)||typeof C.exact!=="boolean")throw Error("malformed certificate");
 const W=describe(D,C.witness);
 if(W.i!==D.opts.length||!valid(W.p,D.den)||W.s!==C.lower)throw Error("forged witness");
 // Trie verifies a complete disjoint cut of all budget-feasible raw assignments.
 const root={leaf:false,children:new Map()};
 for(const path of C.cut){
  describe(D,path);let t=root;
  for(const j of path){
   if(t.leaf)throw Error("prefix overlap");
   if(!t.children.has(j))t.children.set(j,{leaf:false,children:new Map()});
   t=t.children.get(j);
  }
  if(t.leaf||t.children.size)throw Error("duplicate or overlap");t.leaf=true;
 }
 const P=verifierProfiles(D);let upper=W.s,nodes=0,leaves=0;
 function walk(t,i,e,s,p){
  nodes++;
  if(t.leaf){
   leaves++;const b=D.d.cap-e,q=P.lik[i][b];
   if(q&&valid(product(p,q),D.den))upper=Math.max(upper,s+P.score[i][b]);
   return;
  }
  if(i===D.opts.length)throw Error("uncovered terminal");
  let count=0;
  for(let j=0;j<D.opts[i].length;j++){
   const o=D.opts[i][j];if(e+o.e>D.d.cap)continue;
   const c=t.children.get(j);if(!c)throw Error("uncovered feasible child");count++;
   walk(c,i+1,e+o.e,s+o.s,product(p,o.p));
  }
  if(t.children.size!==count||!count)throw Error("extraneous child");
 }
 walk(root,0,0,0,[1n,1n]);
 if(upper!==C.upper||C.lower>C.upper||C.exact!==(C.lower===C.upper))throw Error("incorrect upper or exact flag");
 return {lower:W.s,upper,nodes,leaves};
}

function brute(D){
 let upper=-1,leaves=0;
 function walk(i,e,s,p,q){
  if(i===D.d.groups.length){leaves++;if(D.den*p>q)upper=Math.max(upper,s);return;}
  const g=D.d.groups[i];
  for(let z=Math.max(0,g.x-g.r);z<=Math.min(g.n,g.x+g.r);z++){
   const f=Math.abs(z-g.x);if(e+f>D.d.cap)continue;
   for(let k=z;k<=g.N-g.n+z;k++){
    const Z=BigInt(g.n+1)*choose(g.n,z),P=Z*choose(g.N-g.n,k-z),Q=choose(g.N,k);
    walk(i+1,e+f,s+k*D.d.weights[i],p*P*(D.d.mix==="low"?2n:1n),q*Q*(D.d.mix==="low"&&z===0?1n+Z:1n));
   }
  }
 }
 walk(0,0,0,1n,1n);return {upper,leaves};
}

function clone(x){return JSON.parse(JSON.stringify(x));}

function store(D,C){
 verify(D,C);return {epoch:1,head:0,records:new Map([[0,JSON.stringify(C)]]),next:1,design:D.key};
}

function stage(S,C){
 const id=S.next++;S.records.set(id,JSON.stringify(C));return id;
}

function recover(D,S){
 try{
  if(S.design!==D.key||!Number.isSafeInteger(S.epoch)||S.epoch<1||!Number.isSafeInteger(S.head)||!S.records.has(S.head))return null;
  const C=JSON.parse(S.records.get(S.head));verify(D,C);return C;
 }catch{return null;}
}

function publish(D,S,ticket,id){
 if(S.design!==D.key||ticket.epoch!==S.epoch||ticket.head!==S.head||!S.records.has(id))return false;
 const old=recover(D,S);if(!old)return false;
 let next;try{next=JSON.parse(S.records.get(id));verify(D,next);}catch{return false;}
 if(next.revision!==old.revision+1||next.lower<old.lower||next.upper>old.upper)return false;
 S.head=id;return true;
}

function fence(S){S.epoch++;}

function rng(seed){let x=seed>>>0;return n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return Math.floor(x/4294967296*n);};}

function design(seed,H,Nmax,mix,mode,cap){
 const r=rng(seed);
 const groups=Array.from({length:H},()=>{
  const N=1+r(Nmax),n=seed%3===0?Math.floor(N*3/4):r(N+1),x=seed%3===0?0:r(n+1);
  return {N,n,x,r:Math.min(n,r(3))};
 });
 return {scope:"synthetic-"+seed+"-"+H,reference:"v1",groups,weights:groups.map((_,i)=>(i+seed)%5),cap,a:20,mix,mode};
}

function faults(D,old,next,emit){
 const labels=["before-stage","after-stage","after-commit","torn-stage","missing-stage","stale-epoch","stale-head","duplicate-publish","corrupt-head","missing-head","wrong-reference","forged-upper","forged-witness","dropped-cut","duplicate-cut","wrong-design","wrong-revision","wrong-exact","overlap-cut","out-of-range-option"];
 let checks=0,rejections=0,oldRecovered=0,newRecovered=0,unavailable=0;
 for(const label of labels){
  const S=store(D,old),ticket={epoch:S.epoch,head:S.head};let ok=false,result;
  if(label==="before-stage"){}
  else if(label==="after-stage"){stage(S,next);}
  else if(label==="after-commit"){const id=stage(S,next);ok=publish(D,S,ticket,id);if(!ok)throw Error("commit failed");}
  else if(label==="torn-stage"){const id=stage(S,next);S.records.set(id,"{");ok=publish(D,S,ticket,id);}
  else if(label==="missing-stage"){const id=stage(S,next);S.records.delete(id);ok=publish(D,S,ticket,id);}
  else if(label==="stale-epoch"){const id=stage(S,next);fence(S);ok=publish(D,S,ticket,id);}
  else if(label==="stale-head"||label==="duplicate-publish"){
   const id=stage(S,next);if(!publish(D,S,ticket,id))throw Error("first publish failed");
   ok=publish(D,S,ticket,label==="stale-head"?stage(S,next):id);
  }else if(label==="corrupt-head"){S.records.set(S.head,"{}");}
  else if(label==="missing-head"){S.records.delete(S.head);}
  else if(label==="wrong-reference"){const wrong=prepare({...D.d,reference:"v2"});result=recover(wrong,S);}
  else{
   const c=clone(next);
   if(label==="forged-upper")c.upper++;
   if(label==="forged-witness")c.witness=[];
   if(label==="dropped-cut")c.cut.pop();
   if(label==="duplicate-cut")c.cut.push([...c.cut[0]]);
   if(label==="wrong-design")c.design+="x";
   if(label==="wrong-revision")c.revision++;
   if(label==="wrong-exact")c.exact=!c.exact;
   if(label==="overlap-cut")c.cut.push([]);
   if(label==="out-of-range-option")c.cut[0]=[D.opts[0].length];
   const id=stage(S,c);ok=publish(D,S,ticket,id);
  }
  if(label!=="wrong-reference")result=recover(D,S);
  const expected=label==="after-commit"||label==="stale-head"||label==="duplicate-publish"?"new":["corrupt-head","missing-head","wrong-reference"].includes(label)?"unavailable":"old";
  const actual=result===null?"unavailable":result.revision===old.revision?"old":result.revision===next.revision?"new":"unexpected";
  if(actual!==expected||ok!==(label==="after-commit"))throw Error("fault failed "+label);
  checks++;if(!ok&&label!=="before-stage"&&label!=="after-stage"&&!["corrupt-head","missing-head","wrong-reference"].includes(label))rejections++;
  if(actual==="old")oldRecovered++;if(actual==="new")newRecovered++;if(actual==="unavailable")unavailable++;
  emit([label,expected,actual,ok?1:0,old.revision,next.revision,result?.revision??"",result?.lower??"",result?.upper??""].join(","));
 }
 return {checks,rejections,oldRecovered,newRecovered,unavailable};
}

function run(emit=()=>{}){
 const total={designs:0,oracleLeaves:0,certificates:0,proofNodes:0,proofLeaves:0,exactCertificates:0,monotoneChecks:0,faultChecks:0,rejections:0,oldRecovered:0,newRecovered:0,unavailable:0};
 for(let seed=1;seed<=64;seed++)for(const mix of ["uniform","low"])for(const mode of ["predictable","all-prefix"])for(const cap of [0,2]){
  const D=prepare(design(seed,2+seed%3,6,mix,mode,cap)),o=brute(D);
  total.designs++;total.oracleLeaves+=o.leaves;let C=initial(D);
  for(const steps of [0,1,3,12]){
   const next=advance(D,C,steps),a=verify(D,C),b=verify(D,next);
   if(a.lower>o.upper||a.upper<o.upper||b.lower>o.upper||b.upper<o.upper||b.lower<a.lower||b.upper>a.upper)throw Error("interval mismatch");
   if(next.exact&&next.upper!==o.upper)throw Error("false exact");
   total.certificates++;total.proofNodes+=b.nodes;total.proofLeaves+=b.leaves;total.monotoneChecks++;if(next.exact)total.exactCertificates++;
   const r=faults(D,C,next,line=>emit([seed,D.d.groups.length,mix,mode,cap,steps,o.upper,line].join(",")));
   total.faultChecks+=r.checks;for(const k of ["rejections","oldRecovered","newRecovered","unavailable"])total[k]+=r[k];
   C=next;
  }
 }
 return total;
}
export {prepare, initial, advance, design, verify, brute};
if(process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href){
let summary;
if(process.argv.includes("--csv")){
 const fd=openSync(new URL("./fault-matrix.csv",import.meta.url),"w");
 try{writeSync(fd,"seed,groups,mixture,coverage,requested_cap,expansion_increment,oracle_max,fault,expected,recovered,publish_accepted,old_revision,new_revision,recovered_revision,recovered_lower,recovered_upper\n");let buffer=[];const flush=()=>{if(buffer.length){writeSync(fd,buffer.join("\n")+"\n");buffer=[];}};
 summary=run(line=>{buffer.push(line);if(buffer.length===1000)flush();});flush();}finally{closeSync(fd);}
}else summary=run();
writeFileSync(new URL("./summary.json",import.meta.url),JSON.stringify(summary,null,2)+"\n");
console.log(JSON.stringify(summary,null,2));

}
