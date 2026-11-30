export function simulate(config) {
 const groups=config.groups, n=groups.length, stages=["prepare","accept","receive","recover"];
 const q=Object.fromEntries(stages.map(s=>[s,Array(n).fill(0)]));
 const cum=groups.map(()=>({arrivals:0,done:0,rejected:0,rework:0,returns:0}));
 const rows=[]; let checks=0;
 function assert(b,m){checks++;if(!b)throw Error(m)}
 function finite(x){return typeof x==="number"&&Number.isFinite(x)}
 function rate(x){return finite(x)&&x>=0&&x<=1}
 assert(Number.isInteger(config.weeks)&&config.weeks>0,"weeks");
 assert(n>0&&new Set(groups.map(g=>g.id)).size===n,"groups");
 for(const g of groups){assert(finite(g.arrivals)&&g.arrivals>=0,"arrivals");for(const k of ["reject","return","extra"])assert(rate(g[k]),k);}
 for(const s of stages)assert(finite(config.capacity[s])&&config.capacity[s]>=0,"capacity");
 for(const event of config.events||[]){assert(Number.isInteger(event.start)&&Number.isInteger(event.end)&&event.start>=1&&event.end>=event.start&&event.end<=config.weeks,"event dates"); for(const v of Object.values(event.capacity||{}))assert(finite(v)&&v>=0,"capacity multiplier");assert(finite(event.arrivals??1)&&(event.arrivals??1)>=0,"arrival multiplier");}
 for(let week=1;week<=config.weeks;week++){
  const factor=Object.fromEntries(stages.map(s=>[s,1]));let demand=1;
  for(const event of config.events||[])if(week>=event.start&&week<=event.end){for(const s of stages)factor[s]*=event.capacity?.[s]??1; demand*=event.arrivals??1;}
  const flows=groups.map(()=>({arrivals:0,prepared:0,reviewed:0,accepted:0,rejected:0,received:0,completed:0,recovered:0,returned:0,extra:0}));
  const next=Object.fromEntries(stages.map(s=>[s,Array(n).fill(0)]));
  for(const s of stages){
   const total=q[s].reduce((a,b)=>a+b,0), cap=config.capacity[s]*factor[s], service=Math.min(total,cap);
   assert(finite(cap)&&cap>=0,"effective cap");
   let used=0;
   for(let i=0;i<n;i++){
    const f=flows[i],g=groups[i],amount=total===0?0:service*q[s][i]/total;
    q[s][i]-=amount; used+=amount;
    if(s==="prepare"){f.prepared=amount;next.accept[i]+=amount;}
    if(s==="accept"){f.reviewed=amount;f.rejected=amount*g.reject;f.accepted=amount-f.rejected;next.recover[i]+=f.rejected;next.receive[i]+=f.accepted;}
    if(s==="receive"){f.received=amount;f.returned=amount*g.return;f.extra=amount*(1-g.return)*g.extra;f.completed=amount-f.returned-f.extra;next.recover[i]+=f.returned+f.extra;}
    if(s==="recover"){f.recovered=amount;next.prepare[i]+=amount;}
   }
   assert(Math.abs(used-service)<1e-7*Math.max(1,service),"service conservation");
  }
  for(let i=0;i<n;i++){
   const f=flows[i], g=groups[i], c=cum[i]; f.arrivals=g.arrivals*demand; next.prepare[i]+=f.arrivals;
   for(const s of stages){q[s][i]+=next[s][i];assert(q[s][i]>=-1e-8&&finite(q[s][i]),"stock");}
   c.arrivals+=f.arrivals;c.done+=f.completed;c.rejected+=f.rejected;c.returns+=f.returned;c.rework+=f.extra;
   const pending=stages.reduce((sum,s)=>sum+q[s][i],0);
   assert(Math.abs(c.arrivals-c.done-pending)<1e-7*Math.max(1,c.arrivals),"group conservation");
   rows.push({week,group:g.id,...f,...Object.fromEntries(stages.map(s=>[s,q[s][i]])),pending,cumulativeArrivals:c.arrivals,cumulativeDone:c.done});
  }
 }
 return {rows,checks,summary:groups.map((g,i)=>({group:g.id,...cum[i],pending:stages.reduce((a,s)=>a+q[s][i],0),...Object.fromEntries(stages.map(s=>[s,q[s][i]])),meanStock:rows.filter(r=>r.group===g.id).reduce((a,r)=>a+r.pending,0)/config.weeks}))};
}

export function configurations(){
 const base={weeks:104,groups:[{id:"A",arrivals:70,reject:.08,return:.06,extra:.04},{id:"B",arrivals:30,reject:.18,return:.12,extra:.08}],capacity:{prepare:120,accept:120,receive:115,recover:35},events:[]};
 const variant=(id,cap={},patch={},events=[])=>({id,config:{...base,capacity:{...base.capacity,...cap},groups:base.groups.map(g=>({...g,...(patch[g.id]||{})})),events}});
 return [variant("baseline"),variant("prepare_only",{prepare:180}),variant("accept_only",{accept:180}),variant("receive_only",{receive:165}),variant("recovery_only",{recover:65}),variant("lower_rejection",{}, {A:{reject:.04},B:{reject:.09}}),variant("lower_return",{}, {A:{return:.03,extra:.02},B:{return:.06,extra:.04}}),variant("joint",{prepare:160,accept:160,receive:145,recover:55},{A:{reject:.04,return:.03,extra:.02},B:{reject:.09,return:.06,extra:.04}}),variant("receiving_outage",{}, {},[{start:35,end:42,capacity:{receive:.25}}]),variant("outage_recovery",{}, {},[{start:35,end:42,capacity:{receive:.25}},{start:43,end:54,capacity:{receive:1.75,recover:1.5}}]),variant("demand_surge",{}, {},[{start:35,end:50,arrivals:1.4}]),variant("surge_joint",{prepare:160,accept:160,receive:145,recover:55},{A:{reject:.04,return:.03,extra:.02},B:{reject:.09,return:.06,extra:.04}},[{start:35,end:50,arrivals:1.4}])];
}

export function grid(){
 const base=configurations()[0].config, out=[];
 for(const prepare of [90,120,150,180])for(const accept of [90,120,150,180])for(const receive of [85,115,145,175])for(const recover of [15,30,45,60]){
  const config={...base,capacity:{prepare,accept,receive,recover}};
  const r=simulate(config); for(const s of r.summary)out.push({prepareCapacity:prepare,acceptCapacity:accept,receiveCapacity:receive,recoverCapacity:recover,...s});
 }
 return out;
}

export function csv(rows){if(!rows.length)return "";const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>typeof r[k]==="number"?String(Math.round(r[k]*1e8)/1e8):String(r[k])).join(",")).join("\n")+"\n"}

export function verify(){
 let checks=0;const assert=(x,m)=>{checks++;if(!x)throw Error(m)};
 const cases=configurations();for(const {config} of cases){const r=simulate(config);assert(r.rows.length===config.weeks*config.groups.length,"row count");for(const s of r.summary){assert(Math.abs(s.arrivals-s.done-s.pending)<1e-6,"summary conservation");assert(s.done<=s.arrivals+1e-7,"no invented completions");}}
 const c=cases[0].config;
 const blocked=simulate({...c,capacity:{...c.capacity,receive:0}});assert(blocked.summary.every(s=>s.done===0),"receiving necessary");
 const zero=simulate({...c,groups:c.groups.map(g=>({...g,arrivals:0}))});assert(zero.summary.every(s=>s.pending===0&&s.done===0),"zero inflow");
 const noReject=simulate({...c,groups:c.groups.map(g=>({...g,reject:0,return:0,extra:0}))});assert(noReject.summary.every(s=>s.rejected===0&&s.returns===0&&s.rework===0),"no feedback");
 const allReject=simulate({...c,groups:c.groups.map(g=>({...g,reject:1}))});assert(allReject.summary.every(s=>s.done===0),"all reject");
 const perm=simulate({...c,groups:[...c.groups].reverse()});for(const s of perm.summary)assert(Math.abs(s.done-simulate(c).summary.find(x=>x.group===s.group).done)<1e-6,"permutation");
 for(const bad of [{...c,weeks:0},{...c,capacity:{...c.capacity,accept:-1}},{...c,groups:c.groups.map(g=>({...g,reject:2}))}]){let caught=false;try{simulate(bad)}catch{caught=true}assert(caught,"invalid input");}
 return checks;
}
