import {plan,delaySavings} from "./liquidity-model.mjs";
const periods=[
  {
    "committedFunding": 100,
    "realizedCashSaving": 0,
    "operatingCost": 40,
    "transitionCost": 50,
    "receivingCost": 20
  },
  {
    "committedFunding": 0,
    "realizedCashSaving": 0,
    "operatingCost": 40,
    "transitionCost": 25,
    "receivingCost": 20
  },
  {
    "committedFunding": 0,
    "realizedCashSaving": 70,
    "operatingCost": 40,
    "transitionCost": 0,
    "receivingCost": 20
  },
  {
    "committedFunding": 0,
    "realizedCashSaving": 100,
    "operatingCost": 40,
    "transitionCost": 0,
    "receivingCost": 20
  },
  {
    "committedFunding": 0,
    "realizedCashSaving": 120,
    "operatingCost": 40,
    "transitionCost": 0,
    "receivingCost": 20
  },
  {
    "committedFunding": 0,
    "realizedCashSaving": 120,
    "operatingCost": 40,
    "transitionCost": 0,
    "receivingCost": 20
  }
];
const base={openingCash:120,reserve:30,periods};
const equal=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}));};
let count=0;const check=(a,b)=>{equal(a,b);count++;};
const normal=plan(base);
check(normal.rows.map(r=>r.closingCash),[110,25,35,75,135,195]);
check(normal.minimumUpfrontBridge,5);
check(normal.reserveMaintained,false);
const delayed=delaySavings(periods,2);
check(delayed.deferredBeyondHorizon,240);
check(delayed.periods.map(p=>p.realizedCashSaving),[0,0,0,0,70,100]);
check(plan({...base,periods:delayed.periods}).minimumUpfrontBridge,125);
check(plan({...base,periods:periods.map(p=>({...p,realizedCashSaving:0}))}).minimumUpfrontBridge,245);
check(delaySavings(periods,0).deferredBeyondHorizon,0);
check(delaySavings(periods,20).deferredBeyondHorizon,410);
check(plan({...base,openingCash:125}).reserveMaintained,true);
for(const invalid of [-1,0.5,NaN,Infinity,"5"]){let failed=false;try{plan({...base,openingCash:invalid});}catch{failed=true;}check(failed,true);}
for(let openingCash=0;openingCash<=200;openingCash+=10){
 for(let reserve=0;reserve<=60;reserve+=10){
  for(let lag=0;lag<=6;lag++){
   const ps=delaySavings(periods,lag).periods;const input={openingCash,reserve,periods:ps};const p=plan(input);
   check(p.reserveMaintained,p.minimumUpfrontBridge===0);
   check(plan({...input,openingCash:openingCash+p.minimumUpfrontBridge}).reserveMaintained,true);
   if(p.minimumUpfrontBridge>0)check(plan({...input,openingCash:openingCash+p.minimumUpfrontBridge-1}).reserveMaintained,false);
   check(p.closingCash,openingCash+p.rows.reduce((a,r)=>a+r.inflow-r.outflow,0));
  }
 }
}
console.log(count+" synthetic assertions passed");
