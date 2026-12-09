// Synthetic planning tool only. Integer minor currency units, no clinical decisions.
const integer=(n,label)=>{if(!Number.isSafeInteger(n)||n<0)throw new TypeError(label+" must be a nonnegative safe integer");return n;};
const signed=(n,label)=>{if(!Number.isSafeInteger(n))throw new RangeError(label+" overflow");return n;};
export function plan({openingCash,reserve,periods}){
  integer(openingCash,"openingCash");integer(reserve,"reserve");
  if(!Array.isArray(periods)||periods.length===0)throw new TypeError("periods required");
  let cash=openingCash, minCash=cash, maxGap=Math.max(0,reserve-cash);
  const rows=periods.map((p,i)=>{
    const fields=["committedFunding","realizedCashSaving","operatingCost","transitionCost","receivingCost"];
    for(const k of fields)integer(p[k],k);
    const inflow=signed(p.committedFunding+p.realizedCashSaving,"inflow");
    const outflow=signed(p.operatingCost+p.transitionCost+p.receivingCost,"outflow");
    cash=signed(cash+inflow-outflow,"cash");
    minCash=Math.min(minCash,cash);
    const gap=signed(Math.max(0,reserve-cash),"gap");
    maxGap=Math.max(maxGap,gap);
    return {period:i+1,inflow,outflow,closingCash:cash,reserveGap:gap};
  });
  return {rows,closingCash:cash,minCash,minimumUpfrontBridge:maxGap,reserveMaintained:maxGap===0};
}
export function delaySavings(periods,delay){
  integer(delay,"delay");
  if(!Array.isArray(periods)||!periods.length)throw new TypeError("periods required");
  for(const p of periods)integer(p.realizedCashSaving,"realizedCashSaving");
  const shifted=periods.map((p,i)=>({...p,realizedCashSaving:i>=delay?periods[i-delay].realizedCashSaving:0}));
  const deferredBeyondHorizon=periods.slice(Math.max(0,periods.length-delay)).reduce((a,p)=>signed(a+p.realizedCashSaving,"deferred"),0);
  return {periods:shifted,deferredBeyondHorizon};
}
