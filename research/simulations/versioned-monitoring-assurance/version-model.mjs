// Synthetic complete-cohort scope and risk allocation checks.
function experiment(){
const ck=(x,m)=>{if(!x)throw Error(m)};
const tally={cohorts:0,thresholdContexts:0,pooledPass:0,newPass:0,pooledFalseReassurance:0,pooledFalseAlarm:0,identicalRateAgreement:0,weightedIdentityChecks:0};
let example=null,reverse=null;
for(let a=1;a<=20;a++)for(let b=1;b<=20;b++)for(let x=0;x<=a;x++)for(let y=0;y<=b;y++){
 tally.cohorts++;
 for(const t of [5,10,20,30,50]){
  const old=100*x<=t*a,now=100*y<=t*b,pooled=100*(x+y)<=t*(a+b);
  tally.thresholdContexts++;tally.pooledPass+=Number(pooled);tally.newPass+=Number(now);
  if(pooled&&!now){tally.pooledFalseReassurance++;if(!example&&old)example={a,b,x,y,t};}
  if(!pooled&&now){tally.pooledFalseAlarm++;if(!reverse)reverse={a,b,x,y,t};}
  ck(!(old&&now)||pooled,"weighted rate");ck(!(!old&&!now)||!pooled,"weighted rate");tally.weightedIdentityChecks+=2;
  if(x*b===y*a){ck(pooled===now,"equal rate");tally.identicalRateAgreement++;}
 }
}
const epochs=Array.from({length:12},(_,i)=>{const v=i+1;return {v,riskDenominator:20*v*(v+1),cumulativeRisk:v/(20*(v+1)),remainingRisk:1/(20*(v+1))};});
return {status:"synthetic complete-cohort version pooling counterexamples and telescoping risk allocation",tally,example,reverse,worked:{old:{N:1000,adverse:10},new:{N:100,adverse:20},pooled:{N:1100,adverse:30},threshold:0.05},epochs};
}
console.log(JSON.stringify(experiment(),null,2));
