import {reconcile} from "./recovery-assurance-model.mjs";
const fixture={"cohorts":[{"id":"A","group":"role-a","arrival":0,"deadline":0,"count":6},{"id":"B","group":"role-b","arrival":0,"deadline":2,"count":8},{"id":"C","group":"role-a","arrival":1,"deadline":2,"count":4}],"periods":[{"capacity":[{"group":"role-a","count":2},{"group":"role-b","count":8}],"receipts":[{"id":"1","cohort":"A","count":2,"status":"verified"},{"id":"2","cohort":"B","count":8,"status":"verified"},{"id":"3","cohort":"A","count":4,"status":"unverified"}]},{"capacity":[{"group":"role-a","count":3},{"group":"role-b","count":10}],"receipts":[{"id":"4","cohort":"A","count":3,"status":"verified"}]},{"capacity":[{"group":"role-a","count":5}],"receipts":[{"id":"5","cohort":"A","count":1,"status":"verified"},{"id":"6","cohort":"C","count":4,"status":"verified"}]}]};
let n=0;
const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}));n++;};
const reject=(f)=>{let ok=false;try{f()}catch{ok=true}eq(ok,true)};
const result=reconcile(fixture);
eq(result.rows.map(x=>x.open),[4,5,0]);
eq(result.rows.map(x=>x.deadlineUnmet),[4,1,0]);
eq(result.rows.map(x=>x.verified),[10,13,18]);
eq(result.rows[0].unverifiedReceiptCount,4);
eq(result.rows[1].byGroup.find(g=>g.group==="role-b").unusedCapacity,10);
eq(result.lateVerified,4);
const copy=()=>JSON.parse(JSON.stringify(fixture));
let x=copy();x.periods[0].receipts.push({...x.periods[0].receipts[0]});reject(()=>reconcile(x));
x=copy();x.periods[0].receipts[0].count=3;reject(()=>reconcile(x));
x=copy();x.periods[0].receipts[0].cohort="C";reject(()=>reconcile(x));
x=copy();x.cohorts[0].deadline=-1;reject(()=>reconcile(x));
x=copy();x.periods[0].receipts[0].status="pending";reject(()=>reconcile(x));
x=copy();x.cohorts.push({...x.cohorts[0]});reject(()=>reconcile(x));
x=copy();x.periods[1].capacity.push({...x.periods[1].capacity[0]});reject(()=>reconcile(x));
x=copy();x.periods[0].receipts[0].count=0;reject(()=>reconcile(x));
x=copy();x.periods[0].receipts[0].count=Infinity;reject(()=>reconcile(x));
x=copy();x.periods[2].receipts[1].count=5;reject(()=>reconcile(x));
for(let size=1;size<=30;size++){
 for(let deadline=0;deadline<4;deadline++){
  for(let completed=0;completed<=size;completed++){
   const periods=Array.from({length:4},(_,t)=>({capacity:[{group:"g",count:size}],receipts:t===2&&completed?[{id:"r",cohort:"x",count:completed,status:"verified"}]:[]}));
   const res=reconcile({cohorts:[{id:"x",group:"g",arrival:0,deadline,count:size}],periods});
   eq(res.open,size-completed);
   eq(res.lateVerified,deadline<2?completed:0);
   eq(res.deadlineUnmet,size-completed);
   for(const row of res.rows){eq(row.open+row.verified,row.arrived);eq(row.deadlineUnmet,row.period>=deadline?row.open:0);}
  }
 }
}
console.log(n+" synthetic recovery assertions passed");
