// Fictional service accounting; no clinical decisions.
function requireThat(x,msg){if(!x)throw Error(msg)}

function simulate(c,s){
  const stages=["digital","alternative","review","physical","specialist","community","followup"];
  const finite=x=>typeof x==="number"&&Number.isFinite(x)&&x>=0;
  const fraction=x=>finite(x)&&x<=1;
  requireThat(Number.isInteger(c.weeks)&&c.weeks>0&&c.weeks<=10000,"invalid horizon");
  requireThat(c.groups.length===2&&c.groups[0].id==="A"&&c.groups[1].id==="B"&&c.groups.every(g=>finite(g.arrivals)),"invalid groups");
  requireThat(stages.every(k=>finite(c.capacity[k])&&finite(s.multipliers[k])),"invalid capacity");
  requireThat(s.shares.length===2&&s.shares.every(fraction)&&fraction(s.repeat)&&fraction(c.followup_fraction),"invalid fractions");
  requireThat(["direct","physical","specialist","community"].every(k=>fraction(c.branches[k]))&&Math.abs(Object.values(c.branches).reduce((a,b)=>a+b,0)-1)<1e-10,"invalid branching");
  requireThat([s.arrivals,s.outage_digital,s.outage_alternative,c.surge.multiplier].every(finite),"invalid multiplier");
  for(const event of [c.surge,c.outage])requireThat(Number.isInteger(event.start)&&Number.isInteger(event.end)&&event.start>=1&&event.end>=event.start,"invalid event period");
  const q=Object.fromEntries(stages.map(k=>[k,[0,0]])),totalA=[0,0],totalE=[0,0],rows=[];
  const sum=a=>a[0]+a[1],stock=i=>stages.reduce((v,k)=>v+q[k][i],0),near=(a,b)=>Math.abs(a-b)<=1e-7*Math.max(1,Math.abs(a),Math.abs(b));
  for(let week=1;week<=c.weeks;week++){
    const opening=[stock(0),stock(1)],exit=[0,0],arr=[0,0],rerouted=[0,0],surge=week>=c.surge.start&&week<=c.surge.end,outage=week>=c.outage.start&&week<=c.outage.end;
    const cap=Object.fromEntries(stages.map(k=>[k,c.capacity[k]*s.multipliers[k]]));
    if(outage){cap.digital*=s.outage_digital;cap.alternative*=s.outage_alternative}
    const served={};
    const add=(k,i,n)=>{q[k][i]+=n};
    const finish=(i,n)=>{add("followup",i,n*c.followup_fraction);exit[i]+=n*(1-c.followup_fraction)};
    const branch=(i,n)=>{finish(i,n*c.branches.direct);for(const k of ["physical","specialist","community"])add(k,i,n*c.branches[k])};
    // Reverse topological ordering: transferred work becomes eligible in the next period.
    for(const k of [...stages].reverse()){
      const n=sum(q[k]),rate=n?Math.min(n,cap[k])/n:0;
      const take=q[k].map(x=>x*rate);served[k]=sum(take);
      for(let i=0;i<2;i++){
        q[k][i]-=take[i];
        if(k==="followup")exit[i]+=take[i];
        else if(["physical","specialist","community"].includes(k))finish(i,take[i]);
        else if(k==="review"||k==="alternative")branch(i,take[i]);
        else{add("review",i,take[i]*s.repeat);branch(i,take[i]*(1-s.repeat))}
      }
      requireThat(served[k]<=cap[k]+1e-7,"capacity exceeded "+k);
    }
    for(let i=0;i<2;i++){
      arr[i]=c.groups[i].arrivals*s.arrivals*(surge?c.surge.multiplier:1);
      const digital=arr[i]*s.shares[i];
      rerouted[i]=outage?digital*(1-Math.min(1,s.outage_digital)):0;
      add("digital",i,digital-rerouted[i]);add("alternative",i,arr[i]-digital+rerouted[i]);
      totalA[i]+=arr[i];totalE[i]+=exit[i];
      requireThat(near(opening[i]+arr[i]-exit[i],stock(i)),"weekly group conservation");
      requireThat(near(totalA[i]-totalE[i],stock(i)),"cumulative group conservation");
    }
    requireThat(stages.every(k=>q[k].every(x=>x>=-1e-8)),"negative stock");
    rows.push({scenario:s.id,week,surge,outage,arrivals_A:arr[0],arrivals_B:arr[1],exits_A:exit[0],exits_B:exit[1],
      cumulative_arrivals_A:totalA[0],cumulative_arrivals_B:totalA[1],cumulative_exits_A:totalE[0],cumulative_exits_B:totalE[1],
      unresolved_A:stock(0),unresolved_B:stock(1),unresolved_total:stock(0)+stock(1),fallback_A:rerouted[0],fallback_B:rerouted[1],
      ...Object.fromEntries(stages.map(k=>["served_"+k,served[k]])),...Object.fromEntries(stages.map(k=>["queued_"+k,sum(q[k])])),...Object.fromEntries(stages.map(k=>["capacity_"+k,cap[k]]))});
  }
  return rows;
}

function summarize(rows){
  const z=rows.at(-1),rate=(e,a)=>a?e/a:null;
  return {scenario:z.scenario,weeks:rows.length,arrivals:z.cumulative_arrivals_A+z.cumulative_arrivals_B,exits:z.cumulative_exits_A+z.cumulative_exits_B,
    unresolved:z.unresolved_total,unresolved_A:z.unresolved_A,unresolved_B:z.unresolved_B,
    fraction_A:rate(z.cumulative_exits_A,z.cumulative_arrivals_A),fraction_B:rate(z.cumulative_exits_B,z.cumulative_arrivals_B),
    peak_stock:Math.max(...rows.map(r=>r.unresolved_total)),stock_snapshot_sum:rows.reduce((v,r)=>v+r.unresolved_total,0),
    extra_review:rows.reduce((v,r)=>v+r.served_review,0),fallback_routed:rows.reduce((v,r)=>v+r.fallback_A+r.fallback_B,0)};
}

function grid(c){
  const b=c.scenarios.find(s=>s.id==="integrated"),rows=[];
  for(const digital of [1,1.4,1.8])for(const alternative of [1,1.2,1.4])for(const specialist of [1,1.25,1.5])for(const community of [1,1.25,1.5])for(const repeat of [.12,.25]){
    const s={...b,id:"grid",multipliers:{...b.multipliers,digital,alternative,specialist,community},repeat};
    const v=summarize(simulate(c,s));delete v.scenario;rows.push({digital,alternative,specialist,community,repeat,...v});
  }return rows;
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>typeof r[k]==="number"?r[k].toFixed(8):r[k]===null?"":String(r[k])).join(",")).join("\n")+"\n"}

function verify(c){
  let n=0;const ck=(x,msg)=>{requireThat(x,msg);n++};
  for(const s of c.scenarios){const rows=simulate(c,s),z=summarize(rows);ck(rows.length===c.weeks,"horizon");ck(Math.abs(z.arrivals-z.exits-z.unresolved)<1e-6,"summary conservation");
    for(const r of rows){ck(Math.abs(r.unresolved_A+r.unresolved_B-r.unresolved_total)<1e-7,"group sum");ck(Object.entries(r).filter(([k])=>k.startsWith("queued_")).every(([,v])=>v>=-1e-8),"nonnegative queues")}
  }
  const b=c.scenarios[0];ck(summarize(simulate(c,{...b,arrivals:0})).unresolved===0,"zero demand");ck(summarize(simulate(c,{...b,repeat:0})).extra_review===0,"no repeat");
  ck(simulate(c,{...b,multipliers:{...b.multipliers,digital:0}}).every(r=>r.served_digital===0),"zero digital");
  let rejected=false;try{simulate(c,{...b,repeat:2})}catch(e){rejected=true}ck(rejected,"invalid fraction");ck(grid(c).length===162,"grid size");return n;
}
export {simulate,summarize,grid,csv,verify};
