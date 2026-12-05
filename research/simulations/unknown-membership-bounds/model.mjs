// Aggregate-only finite-cohort sensitivity. No individual attribute assignment.
function bounds(A,B,M,minA=0,maxA=M.reduce((s,n)=>s+n,0)){
 const sum=v=>v.reduce((s,n)=>s+n,0);
 if(![A,B,M].every(v=>Array.isArray(v)&&v.length===3&&v.every(n=>Number.isSafeInteger(n)&&n>=0)))throw Error("expected three nonnegative integer counts per category");
 const a=sum(A),d=sum(B),m=sum(M);
 if(a+d+m>1000000||![minA,maxA].every(Number.isSafeInteger)||minA<0||maxA>m||minA>maxA)throw Error("invalid domain (total cap 1,000,000)");
 // Only completions with both groups nonempty define a disparity.
 const lo=Math.max(minA,a===0?1:0),hi=Math.min(maxA,d===0?m-1:m);
 if(lo>hi)return null;
 const cmp=(x,y)=>{const z=BigInt(x.num)*BigInt(y.den)-BigInt(y.num)*BigInt(x.den);return z<0n?-1:z>0n?1:0;};
 function make(k,split,successA,successB){
  const nA=a+k,nB=d+m-k;
  return {num:successA*nB-successB*nA,den:nA*nB,k,split,successA,successB,nA,nB};
 }
 let lower=null,upper=null;
 for(let k=lo;k<=hi;k++){
  // For largest gap, known successes go A first, then unknown outcomes, then failures.
  const y=Math.min(k,M[0]),u=Math.min(k-y,M[2]),f=k-y-u;
  const high=make(k,[y,f,u],A[0]+A[2]+y+u,B[0]+M[0]-y);
  // For smallest gap, known failures go A first, then unknown outcomes, then successes.
  const fl=Math.min(k,M[1]),ul=Math.min(k-fl,M[2]),yl=k-fl-ul;
  const low=make(k,[yl,fl,ul],A[0]+yl,B[0]+B[2]+M[0]-yl+M[2]-ul);
  if(!upper||cmp(high,upper)>0)upper=high;
  if(!lower||cmp(low,lower)<0)lower=low;
 }
 return {lower,upper,feasibleK:[lo,hi],conditionalOnNonempty:a===0||d===0};
}
function experiment(){
 const sum=v=>v.reduce((s,n)=>s+n,0),check=(v,m)=>{if(!v)throw Error(m)};
 const cmp=(x,y)=>{const z=BigInt(x.num)*BigInt(y.den)-BigInt(y.num)*BigInt(x.den);return z<0n?-1:z>0n?1:0;};
 function direct(A,B,M,lo,hi,full){
  let lower=null,upper=null,visits=0;
  for(let y=0;y<=M[0];y++)for(let f=0;f<=M[1];f++)for(let u=0;u<=M[2];u++){
   const k=y+f+u,nA=sum(A)+k,nB=sum(B)+sum(M)-k;
   if(k<lo||k>hi||!nA||!nB)continue;
   const a=A[0]+y,b=B[0]+M[0]-y,ua=A[2]+u,ub=B[2]+M[2]-u;
   const make=(i,j)=>({num:(a+i)*nB-(b+j)*nA,den:nA*nB});
   const pairs=full?Array.from({length:ua+1},(_,i)=>Array.from({length:ub+1},(_,j)=>[i,j])).flat():[[0,ub],[ua,0]];
   for(const [i,j] of pairs){const z=make(i,j);visits++;if(!lower||cmp(z,lower)<0)lower=z;if(!upper||cmp(z,upper)>0)upper=z;}
  }
  return {lower,upper,visits};
 }
 const tally={tables:0,rangeChecks:0,defined:0,undefined:0,referenceVisits:0,fullOutcomeChecks:0,zeroMembershipChecks:0,swapChecks:0,rangeNestingChecks:0,strictSignLost:0,examples:{}};
 for(let id=0;id<3**9;id++){
  let v=id;const z=Array.from({length:9},()=>{const n=v%3;v=Math.floor(v/3);return n;});
  const A=z.slice(0,3),B=z.slice(3,6),M=z.slice(6),m=sum(M),full=z.every(n=>n<2);
  tally.tables++;
  const unrestricted=bounds(A,B,M);
  for(const [lo,hi] of [[0,m],[0,Math.floor(m/2)],[Math.ceil(m/2),m],[Math.floor(m/2),Math.floor(m/2)]]){
   const q=bounds(A,B,M,lo,hi),ref=direct(A,B,M,lo,hi,full);
   tally.rangeChecks++;tally.referenceVisits+=ref.visits;tally.fullOutcomeChecks+=Number(full);
   check(!!q===!!ref.lower,"definedness");
   if(!q){tally.undefined++;continue;}
   tally.defined++;check(cmp(q.lower,ref.lower)===0&&cmp(q.upper,ref.upper)===0,"exact endpoint");
   const swapped=bounds(B,A,M,m-hi,m-lo);
   check(cmp(q.lower,{num:-swapped.upper.num,den:swapped.upper.den})===0&&cmp(q.upper,{num:-swapped.lower.num,den:swapped.lower.den})===0,"swap");tally.swapChecks++;
   check(cmp(q.lower,unrestricted.lower)>=0&&cmp(q.upper,unrestricted.upper)<=0,"nesting");tally.rangeNestingChecks++;
   for(const [side,w] of Object.entries({lower:q.lower,upper:q.upper})){
    check(sum(w.split)===w.k&&w.split.every((x,i)=>x>=0&&x<=M[i])&&w.k>=lo&&w.k<=hi,"witness membership");
    const [y,f,u]=w.split;
    check(w.nA===sum(A)+w.k&&w.nB===sum(B)+m-w.k&&w.den===w.nA*w.nB&&w.num===w.successA*w.nB-w.successB*w.nA,"witness accounting");
    check(w.successA>=A[0]+y&&w.successA<=A[0]+y+A[2]+u&&w.successB>=B[0]+M[0]-y&&w.successB<=B[0]+M[0]-y+B[2]+M[2]-u,"witness outcomes");
   }
   if(!m){check(cmp(q.lower,{num:A[0]*sum(B)-(B[0]+B[2])*sum(A),den:sum(A)*sum(B)})===0,"known memberships");tally.zeroMembershipChecks++;}
  }
  if(m&&sum(A)&&sum(B)){
   const known=bounds(A,B,[0,0,0]);
   if((known.lower.num>0||known.upper.num<0)&&unrestricted.lower.num<=0&&unrestricted.upper.num>=0){tally.strictSignLost++;if(!tally.examples.signLost)tally.examples.signLost={A,B,M,known,unrestricted};}
  }
 }
 const example={A:[72,18,10],B:[35,50,15],M:[20,20,10]};
 return {status:"synthetic finite cohort identification, not observed clinical outcomes",tally,worked:{...example,unrestricted:bounds(example.A,example.B,example.M),restricted:bounds(example.A,example.B,example.M,20,30)}};
}
console.log(JSON.stringify(experiment(),null,2));
