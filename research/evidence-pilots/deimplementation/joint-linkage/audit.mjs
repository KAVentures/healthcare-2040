function choose(n,k){
 if(k<0||k>n)return 0n;let z=1n;
 for(let i=1;i<=Math.min(k,n-k);i++)z=z*BigInt(n-i+1)/BigInt(i);
 return z;
}

function tail(M,D,n,k){
 let num=0n;for(let i=Math.max(0,n-M+D);i<=Math.min(k,n,D);i++)num+=choose(D,i)*choose(M-D,n-i);
 return num;
}

function upper(M,n,k,alphaNum,alphaDen){
 if(![M,n,k,alphaNum,alphaDen].every(Number.isSafeInteger)||M<0||M>1000||n<0||n>M||k<0||k>n||alphaNum<=0||alphaNum>=alphaDen)throw Error("audit input");
 const den=choose(M,n),threshold=BigInt(alphaNum)*den,ad=BigInt(alphaDen);
 let lo=k,hi=M-n+k;
 while(lo<hi){const d=Math.ceil((lo+hi)/2);if(tail(M,d,n,k)*ad>=threshold)lo=d;else hi=d-1;}
 return lo;
}

function auditStratum(s){
 const {M,n,y,u,fp,fn,alphaNum,alphaDen}=s;
 if(![M,n,y,u,fp,fn,alphaNum,alphaDen].every(Number.isSafeInteger)||M<0||n<0||n>M||y<0||u<0||y+u>n||fp<0||fp>y||fn<0||fn>n-y-u)throw Error("stratum");
 const sampleLower=y-fp,sampleUpper=y+u+fn;
 return {sampleLower,sampleUpper,logicalLower:sampleLower,logicalUpper:M-n+sampleUpper,upper:upper(M,n,sampleUpper,alphaNum,alphaDen)};
}

function auditCombined(strata,outside){
 if(!Array.isArray(strata)||!strata.length||!(outside===null||Number.isSafeInteger(outside)&&outside>=0))throw Error("frames");
 const names=new Set();let logicalLower=0,logicalUpper=0,U=0;
 // Alpha budget exact rational with BigInt (not assuming independent strata).
 let num=0n,den=1n;
 for(const s of strata){
  if(typeof s.id!=="string"||!s.id||names.has(s.id))throw Error("frame id");names.add(s.id);
  const z=auditStratum(s);logicalLower+=z.logicalLower;logicalUpper+=z.logicalUpper;U+=z.upper;
  num=num*BigInt(s.alphaDen)+BigInt(s.alphaNum)*den;den*=BigInt(s.alphaDen);
 }
 if(num>=den)throw Error("alpha budget");
 return {logicalLower,logicalUpper:outside===null?null:logicalUpper+outside,upper:outside===null?null:U+outside,coveredFrameUpper:U,alphaBudget:{numerator:num.toString(),denominator:den.toString()},outside};
}

function verifyAudit(){
 let cases=0,checks=0,errorCases=0;
 for(let M=0;M<=24;M++)for(let n=0;n<=M;n++)for(let D=0;D<=M;D++)for(const [an,ad] of [[1,20],[1,40],[1,10]]){
  const den=choose(M,n);let reject=0n,mass=0n;
  for(let k=Math.max(0,n-M+D);k<=Math.min(n,D);k++){
   const weight=choose(D,k)*choose(M-D,n-k);mass+=weight;
   const U=upper(M,n,k,an,ad);if(U<D)reject+=weight;
   // Worst-case true sampled count at most y+u+fn when supplied error budget valid.
   for(const fn of [0,Math.min(1,k)]){const y=k-fn,z=auditStratum({M,n,y,u:0,fp:0,fn,alphaNum:an,alphaDen:ad});if(z.upper!==U)throw Error("error budget");errorCases++;checks++;}
  }
  if(mass!==den||reject*BigInt(ad)>BigInt(an)*den)throw Error("coverage");cases++;checks+=2;
 }
 return {cases,errorCases,checks};
}

function auditGrid(){
 const o={settings:0,evaluations:0,errorWidened:0,unresolvedWidened:0,upperNarrower:0,byFraction:{}};
 for(const M of [10,20,40,80,120,200])for(const f of [.05,.1,.25,.5,.75,1])for(const risk of [0,.02,.1,.25,.5,.8,1]){
  const n=Math.floor(M*f),y=Math.floor(n*risk),g=o.byFraction[f]??(o.byFraction[f]={settings:0,errorWidened:0,unknownWidened:0});
  for(const uf of [0,.1,.3,.6])for(const ef of [0,.05,.2])for(const ad of [20,40,100]){
   const u=Math.floor((n-y)*uf),fn=Math.floor((n-y-u)*ef),fp=Math.floor(y*ef),s={M,n,y,u,fp,fn,alphaNum:1,alphaDen:ad};
   const z=auditStratum(s),noError=auditStratum({...s,fp:0,fn:0}),complete=auditStratum({...s,fp:0,fn:0,u:0});
   o.settings++;o.evaluations+=3;g.settings++;
   if(z.upper>noError.upper){o.errorWidened++;g.errorWidened++;}
   if(noError.upper>complete.upper){o.unresolvedWidened++;g.unknownWidened++;}
   if(z.upper<z.logicalUpper)o.upperNarrower++;
   if(z.upper<noError.upper||noError.upper<complete.upper||z.upper>z.logicalUpper)throw Error("audit monotonicity");
  }
 }
 return o;
}

export {choose,tail,upper,auditStratum,auditCombined,verifyAudit,auditGrid};
