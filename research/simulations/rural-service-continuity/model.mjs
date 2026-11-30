export function settings(){return [{id:"remote_catchment",demand:[65,35],contact:120,review:65,local:70,receive:35,transport:25,supply:70,travel:[.95,.55],reviewShare:[.35,.5],refer:[.25,.4]},{id:"district_network",demand:[80,40],contact:145,review:85,local:90,receive:65,transport:55,supply:95,travel:[.95,.7],reviewShare:[.3,.45],refer:[.2,.35]},{id:"mobile_service",demand:[45,55],contact:105,review:60,local:70,receive:40,transport:30,supply:60,travel:[.8,.65],reviewShare:[.4,.55],refer:[.25,.35]}];}

export function configs(){const out=[];for(const s of settings())for(const mode of ["conventional","cloud","offline","combined"])for(const connectivity of ["stable","intermittent","outage"])for(const receiving of [.7,1,1.3])for(const staff of [.8,1.2])for(const transport of [.7,1.3])out.push({id:`${s.id}-${mode}-${connectivity}-${receiving}-${staff}-${transport}`,setting:s.id,mode,connectivity,receiving,staff,transport,weeks:26});return out;}

export function simulate(config){
 const s=settings().find(x=>x.id===config.setting);if(!s)throw Error("unknown setting");
 const {mode,connectivity,receiving,staff,transport,weeks}=config;
 if(!["conventional","cloud","offline","combined"].includes(mode)||!["stable","intermittent","outage"].includes(connectivity)||![receiving,staff,transport].every(x=>Number.isFinite(x)&&x>=0)||!Number.isInteger(weeks)||weeks<1||weeks>104)throw Error("invalid configuration");
 const stages=["contact","review","local","refer","receive"],groups=["near","far"];
 const q=Object.fromEntries(stages.map(k=>[k,[0,0]])),cumulative=groups.map(()=>({arrivals:0,completed:0,localDone:0,receivedDone:0}));const rows=[];let checks=0;
 const ck=(ok,msg)=>{checks++;if(!ok)throw Error(msg)};
 const sum=a=>a.reduce((x,y)=>x+y,0);
 function service(k,cap,eligible=[1,1]){
  const available=q[k].map((x,i)=>x*eligible[i]),total=sum(available),amount=Math.min(total,cap);
  const served=available.map(x=>total?amount*x/total:0);
  for(let i=0;i<2;i++){q[k][i]-=served[i];ck(q[k][i]>=-1e-8,"negative stock");}
  ck(sum(served)<=cap+1e-8,"capacity");return served;
 }
 for(let w=1;w<=weeks;w++){
  const online=connectivity==="stable"||connectivity==="intermittent"&&w%4!==0||connectivity==="outage"&&!(w>=8&&w<=15);
  const conventional=mode==="conventional",offline=mode==="offline"||mode==="combined",combined=mode==="combined";
  // Stipulated service capacity equivalents, not rates estimated from trials.
  const contactCap=s.contact*staff*(conventional?1:online?1.25:offline?1.1:.55);
  const reviewCap=s.review*staff*(conventional?1:online?1.2:combined?.8:offline?.45:.2);
  const localCap=Math.min(s.local*staff*(combined?1.15:1),s.supply*(combined?1.15:1));
  const referralCap=s.transport*transport*(combined?1.15:1);
  const receiveCap=s.receive*receiving*(combined?1.1:1);
  // Only existing stock is served; all handoffs reach the next stock after service.
  const received=service("receive",receiveCap);
  const referred=service("refer",referralCap,s.travel);
  const local=service("local",localCap);
  const reviewed=service("review",reviewCap);
  const contacted=service("contact",contactCap);
  for(let i=0;i<2;i++){
   const arrivals=s.demand[i],toReview=contacted[i]*s.reviewShare[i],direct=contacted[i]-toReview;
   const routed=direct+reviewed[i],toRefer=routed*s.refer[i],toLocal=routed-toRefer;
   q.contact[i]+=arrivals;q.review[i]+=toReview;q.local[i]+=toLocal;q.refer[i]+=toRefer;q.receive[i]+=referred[i];
   const c=cumulative[i];c.arrivals+=arrivals;c.localDone+=local[i];c.receivedDone+=received[i];c.completed+=local[i]+received[i];
   const pending=sum(stages.map(k=>q[k][i]));ck(Math.abs(c.arrivals-c.completed-pending)<1e-7*Math.max(1,c.arrivals),"group conservation");
   ck(stages.every(k=>Number.isFinite(q[k][i])&&q[k][i]>=-1e-8),"stock validity");
   rows.push({week:w,group:groups[i],online:online?1:0,arrivals,contacted:contacted[i],reviewed:reviewed[i],localDone:local[i],referred:referred[i],receivedDone:received[i],...Object.fromEntries(stages.map(k=>[k+"Stock",q[k][i]])),pending,cumulativeArrivals:c.arrivals,cumulativeCompleted:c.completed});
  }
 }
 return {checks,rows,summary:cumulative.map((c,i)=>({group:groups[i],...c,pending:sum(stages.map(k=>q[k][i])),...Object.fromEntries(stages.map(k=>[k+"Stock",q[k][i]])),meanStock:sum(rows.filter(r=>r.group===groups[i]).map(r=>r.pending))/weeks}))};
}

export function verify(){let checks=0;const ck=(ok,msg)=>{checks++;if(!ok)throw Error(msg)};const config={setting:"remote_catchment",mode:"cloud",connectivity:"outage",receiving:1,staff:1,transport:1,weeks:26};const a=simulate(config),b=simulate({...config,mode:"offline"});ck(a.rows.length===52,"row count");ck(b.rows.length===52,"row count");ck(a.rows.filter(r=>!r.online).length===16,"outage window");ck(simulate({...config,receiving:0}).summary.every(r=>r.receivedDone===0),"zero receiving");ck(simulate({...config,transport:0}).summary.every(r=>r.receivedDone===0),"zero transport");ck(simulate({...config,staff:0}).summary.every(r=>r.completed===0),"zero staff");for(const s of settings()){const r=simulate({...config,setting:s.id,weeks:1});ck(r.summary.every(x=>x.completed===0&&x.pending===x.arrivals),"period lag");}for(const bad of [{...config,staff:-1},{...config,weeks:0},{...config,mode:"invalid"},{...config,setting:"invalid"}]){let caught=false;try{simulate(bad)}catch{caught=true}ck(caught,"invalid config");}for(const c of configs()){const r=simulate(c);ck(r.summary.every(x=>Math.abs(x.arrivals-x.completed-x.pending)<1e-6),"all group conservation");ck(r.summary.every(x=>x.completed<=x.arrivals),"no invented exits");}return checks;}

export function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>typeof r[k]==="number"?String(Math.round(r[k]*1e6)/1e6):String(r[k])).join(",")).join("\n")+"\n";}
