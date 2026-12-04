function valid(q){
 for(const k of ["M","a","b","lo","hi","recovered"])if(!Number.isSafeInteger(q[k])||q[k]<0)throw Error(k);
 if(q.a>q.M||q.b>q.M||q.lo>q.hi||q.hi>Math.min(q.a,q.b))throw Error("invalid list");
 if(!Number.isFinite(q.orLo)||!Number.isFinite(q.orHi)||q.orLo<0||q.orLo>q.orHi)throw Error("invalid OR");
}

function candidate(q,m,x){
 const u=q.a+q.b-m;
 if(m<q.lo||m>q.hi||u>q.M||q.recovered>u||x<0||u+x>q.M)return false;
 const d=(q.a-m)*(q.b-m);
 // Closed cross-product inequality; zero cells are retained, not assigned an OR.
 return m*x+1e-10>=q.orLo*d&&m*x<=q.orHi*d+1e-10;
}

function bounds(q,restrict=true){
 valid(q);
 let nMin=Infinity,nMax=-Infinity,xMin=Infinity,xMax=-Infinity,uMin=Infinity,uMax=-Infinity,feasible=0;
 for(let m=q.lo;m<=q.hi;m++){
  const u=q.a+q.b-m;if(u>q.M||q.recovered>u)continue;
  const d=(q.a-m)*(q.b-m);
  let l=0,h=q.M-u;
  if(restrict&&m===0){if(q.orLo*d>1e-10)continue;}
  if(restrict&&m>0){l=Math.max(l,Math.ceil((q.orLo*d-1e-10)/m));h=Math.min(h,Math.floor((q.orHi*d+1e-10)/m));}
  if(l>h)continue;
  feasible+=h-l+1;nMin=Math.min(nMin,u+l);nMax=Math.max(nMax,u+h);xMin=Math.min(xMin,l);xMax=Math.max(xMax,h);uMin=Math.min(uMin,u);uMax=Math.max(uMax,u);
 }
 if(!feasible)return {status:"incompatible",feasible:0};
 return {status:"bounded",nMin,nMax,xMin,xMax,uMin,uMax,feasible,openMin:nMin-q.recovered,openMax:nMax-q.recovered,coverageLower:nMax?q.recovered/nMax:null,coverageUpper:nMin?q.recovered/nMin:null};
}

function brute(q,restrict){
 valid(q);const rows=[];
 for(let m=q.lo;m<=q.hi;m++){
  const u=q.a+q.b-m;
  for(let x=0;x<=q.M-u;x++)if(q.recovered<=u&&(!restrict||candidate(q,m,x)))rows.push({u,x,n:u+x});
 }
 if(!rows.length)return {status:"incompatible",feasible:0};
 const min=k=>Math.min(...rows.map(r=>r[k])),max=k=>Math.max(...rows.map(r=>r[k]));
 const nMin=min("n"),nMax=max("n");
 return {status:"bounded",nMin,nMax,xMin:min("x"),xMax:max("x"),uMin:min("u"),uMax:max("u"),feasible:rows.length,openMin:nMin-q.recovered,openMax:nMax-q.recovered,coverageLower:nMax?q.recovered/nMax:null,coverageUpper:nMin?q.recovered/nMin:null};
}

function logChoose(n,k){if(k<0||k>n)return -Infinity;let z=0;for(let i=1;i<=Math.min(k,n-k);i++)z+=Math.log(n-i+1)-Math.log(i);return z;}

function hyperCDF(M,D,n,k){
 if(k<Math.max(0,n-(M-D)))return 0;
 if(k>=Math.min(n,D))return 1;
 let sum=0;const den=logChoose(M,n);
 for(let i=Math.max(0,n-(M-D));i<=Math.min(k,n,D);i++)sum+=Math.exp(logChoose(D,i)+logChoose(M-D,n-i)-den);
 return Math.min(1,sum);
}

function auditUpper(M,n,k,alpha=.05){
 if(![M,n,k].every(Number.isSafeInteger)||M<0||n<0||n>M||k<0||k>n||!(alpha>1e-10&&alpha<1))throw Error("audit input");
 let lo=k,hi=M-(n-k);
 while(lo<hi){const d=Math.ceil((lo+hi)/2);if(hyperCDF(M,d,n,k)>=alpha-1e-12)lo=d;else hi=d-1;}
 return lo;
}

function auditBound(M,n,yes,unknown,alpha=.05){
 if(![yes,unknown].every(Number.isSafeInteger)||yes<0||unknown<0||yes+unknown>n)throw Error("reference");
 return {lower:yes,logicalUpper:M-n+yes+unknown,upper:auditUpper(M,n,yes+unknown,alpha)};
}

function combined(q,n,yes,unknown,alpha=.05){
 const base=bounds(q,false);if(base.status!=="bounded")return {status:"incompatible"};
 // Every compatible overlap has a different off-list frame. The observed audit
 // is valid only when the independently verified overlap is exact.
 if(q.lo!==q.hi)throw Error("audit frame must be fixed");
 const u=q.a+q.b-q.lo,off=q.M-u;
 const audit=auditBound(off,n,yes,unknown,alpha);
 return {status:"bounded",u,off,audit,totalLower:u+audit.lower,totalUpper:u+audit.upper,openUpper:u+audit.upper-q.recovered,coverageLower:u+audit.upper?q.recovered/(u+audit.upper):null};
}

function grid(){
 const s={contexts:0,evaluations:0,compatible:0,orIncompatible:0,orNarrower:0,optimisticUnion:0,overlapAmbiguity:0,chapmanUnder:0,chapmanOver:0,byBand:{},examples:[]};
 const bands=[[0,1e9],[.25,4],[.5,2],[1,1],[2,8],[.125,.5]];
 for(const [lo,hi] of bands)s.byBand[lo+":"+hi]={contexts:0,compatible:0,narrower:0,meanWidth:0};
 for(const M of [40,80,120,200,400,800])
 for(const fa of [.05,.1,.2,.3,.45,.6,.75])
 for(const fb of [.05,.1,.2,.3,.45,.6,.75])
 for(const overlapFraction of [0,.05,.1,.2,.4,.6,.8,1])
 for(const err of [0,1,2,4,8])
 for(const closeFraction of [0,.25,.5,.75,1]){
  const a=Math.round(M*fa),b=Math.round(M*fb),m=Math.round(Math.min(a,b)*overlapFraction);
  if(a+b-m>M)continue;
  const recovered=Math.floor((a+b-m)*closeFraction),q={M,a,b,lo:Math.max(0,m-err),hi:Math.min(a,b,m+err),recovered,orLo:0,orHi:1e9};
  const logical=bounds(q,false);if(logical.status!=="bounded")continue;
  s.contexts++;
  if(logical.nMax>recovered&&recovered===a+b-m)s.optimisticUnion++;
  if(logical.uMin!==logical.uMax)s.overlapAmbiguity++;
  for(const [lo,hi] of bands){
   const z=bounds({...q,orLo:lo,orHi:hi}),g=s.byBand[lo+":"+hi];s.evaluations++;g.contexts++;
   if(z.status!=="bounded"){s.orIncompatible++;continue;}
   s.compatible++;g.compatible++;g.meanWidth+=z.nMax-z.nMin;
   if(z.nMax-z.nMin<logical.nMax-logical.nMin){s.orNarrower++;g.narrower++;}
   if(z.nMin<logical.nMin||z.nMax>logical.nMax)throw Error("sensitivity outside logical bounds");
  }
  if(M===80&&fa===.3&&fb===.45&&overlapFraction===.4&&err===2&&closeFraction===1)s.examples.push({q,logical,conditional:bands.map(([lo,hi])=>({lo,hi,...bounds({...q,orLo:lo,orHi:hi})}))});
 }
 for(const g of Object.values(s.byBand))g.meanWidth=g.compatible?g.meanWidth/g.compatible:null;
 return s;
}

function auditGrid(){
 const out={contexts:0,exactAuditNarrower:0,unknownWider:0,censusExact:0,zeroSampleLogical:0,byFraction:{},examples:[]};
 for(const M of [0,10,20,40,80,120,200])
 for(const frac of [0,.05,.1,.25,.5,.75,1])
 for(const Dfrac of [0,.02,.05,.1,.2,.4,.6,.8,1])
 for(const unknownFrac of [0,.1,.25,.5,1])
 for(const alpha of [.01,.025,.05,.1]){
  const n=Math.floor(M*frac),D=Math.round(M*Dfrac),k=Math.min(n,D,Math.max(0,Math.round(n*Dfrac)));
  if(k<Math.max(0,n-(M-D)))continue;
  const u=Math.min(n-k,Math.floor(n*unknownFrac));
  const z=auditBound(M,n,k,u,alpha),complete=auditBound(M,n,k,0,alpha);
  if(z.upper>z.logicalUpper||z.lower>z.upper||z.upper<complete.upper)throw Error("audit bounds");
  out.contexts++;
  if(z.upper<z.logicalUpper)out.exactAuditNarrower++;
  if(z.upper>complete.upper)out.unknownWider++;
  if(n===M&&u===0&&z.upper===k)out.censusExact++;
  if(n===0&&z.upper===M)out.zeroSampleLogical++;
  const g=out.byFraction[frac]??(out.byFraction[frac]={contexts:0,narrower:0,unknownWider:0});
  g.contexts++;if(z.upper<z.logicalUpper)g.narrower++;if(z.upper>complete.upper)g.unknownWider++;
 }
 return out;
}

function verify(){
 let checks=0,comparisons=0,coverageCases=0,maxCoverageViolation=0;
 const bands=[[0,4],[.25,4],[1,1],[2,8]];
 for(let M=0;M<=12;M++)for(let a=0;a<=M;a++)for(let b=0;b<=M;b++)for(let m=0;m<=Math.min(a,b);m++){
  const u=a+b-m;if(u>M)continue;
  for(const err of [0,1])for(const [orLo,orHi] of bands){
   const q={M,a,b,lo:Math.max(0,m-err),hi:Math.min(a,b,m+err),recovered:Math.floor(u/2),orLo,orHi};
   for(const flag of [false,true]){
    const x=bounds(q,flag),y=brute(q,flag);if(JSON.stringify(x)!==JSON.stringify(y))throw Error("enumeration disagreement");
    comparisons++;checks++;
   }
  }
 }
 for(let M=0;M<=28;M++)for(let n=0;n<=M;n++)for(let D=0;D<=M;D++)for(const alpha of [.01,.025,.05,.1]){
  let rejection=0,mass=0;
  for(let k=Math.max(0,n-M+D);k<=Math.min(n,D);k++){
   const p=Math.exp(logChoose(D,k)+logChoose(M-D,n-k)-logChoose(M,n));
   mass+=p;if(auditUpper(M,n,k,alpha)<D)rejection+=p;
  }
  if(Math.abs(mass-1)>1e-9||rejection>alpha+1e-9)throw Error("coverage");
  maxCoverageViolation=Math.max(maxCoverageViolation,rejection-alpha);coverageCases++;checks+=2;
 }
 const q={M:100,a:30,b:25,lo:10,hi:10,recovered:40,orLo:1,orHi:1};
 const z=combined(q,20,0,0);
 if(z.u!==45||z.off!==55||z.totalLower!==45||z.openUpper!==z.totalUpper-40)throw Error("combination");checks++;
 return {checks,comparisons,coverageCases,maxCoverageViolation};
}

export {bounds,brute,hyperCDF,auditUpper,auditBound,combined,grid,auditGrid,verify};
