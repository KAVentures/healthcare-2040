export function settings(){return [{id:"urban_primary",demand:[70,30],intake:105,ordinary:65,digital:100,support:55,reassess:45,specialist:32,access:[.9,.55],consent:[.8,.7]},{id:"district",demand:[55,45],intake:90,ordinary:58,digital:75,support:38,reassess:35,specialist:24,access:[.8,.45],consent:[.75,.65]},{id:"community_network",demand:[45,55],intake:100,ordinary:75,digital:65,support:44,reassess:42,specialist:28,access:[.85,.65],consent:[.8,.75]}];}

export function configs(){let out=[];for(const s of settings())for(const mode of ["ordinary","digital_offer","guided","combined"])for(const uptake of [.45,.75,1])for(const attrition of [.04,.15])for(const support of [.65,1.3])for(const specialty of [.7,1.3])for(const demand of [1,1.2])out.push({id:`${s.id}-${mode}-${uptake}-${attrition}-${support}-${specialty}-${demand}`,setting:s.id,mode,uptake,attrition,support,specialty,demand,weeks:52});return out;}

export function simulate(c){
 const s=settings().find(x=>x.id===c.setting);if(!s||!["ordinary","digital_offer","guided","combined"].includes(c.mode)||![c.uptake,c.attrition].every(x=>Number.isFinite(x)&&x>=0&&x<=1)||![c.support,c.specialty,c.demand].every(x=>Number.isFinite(x)&&x>=0)||!Number.isInteger(c.weeks)||c.weeks<1||c.weeks>104)throw Error("invalid config");
 const stages=["intake","ordinary","start","active","reassess","specialist"],q=Object.fromEntries(stages.map(k=>[k,[0,0]])),tot=[0,1].map(()=>({arrivals:0,closed:0,ordinaryClosed:0,digitalClosed:0,specialistClosed:0,offered:0,started:0,returned:0,escalated:0})),rows=[];let checks=0;const ck=(b,m)=>{checks++;if(!b)throw Error(m)},sum=a=>a.reduce((x,y)=>x+y,0);
 function take(k,cap){let n=sum(q[k]),v=Math.min(n,cap),served=q[k].map(x=>n?v*x/n:0);for(let i=0;i<2;i++){q[k][i]-=served[i];ck(q[k][i]>=-1e-8,"stock");}ck(sum(served)<=cap+1e-8,"cap");return served;}
 const guided=c.mode==="guided"||c.mode==="combined",combined=c.mode==="combined",digital=c.mode!=="ordinary";
 for(let w=1;w<=c.weeks;w++){
  const specialist=take("specialist",s.specialist*c.specialty*(combined?1.15:1));
  const reassessed=take("reassess",s.reassess*(combined?1.2:1));
  const ordinary=take("ordinary",s.ordinary*(combined?1.15:1));
  const activeCap=digital?Math.min(s.digital,guided?s.support*c.support*(combined?1.25:1)/.5:Infinity):0;
  const processed=take("active",activeCap),started=take("start",digital?s.digital*.4:0),assessed=take("intake",s.intake*(combined?1.1:1));
  for(let i=0;i<2;i++){
   const arrivals=s.demand[i]*c.demand,offer=digital?assessed[i]*.65*s.access[i]*s.consent[i]*c.uptake:0;
   const returned=processed[i]*c.attrition,finished=(processed[i]-returned)*.25,continuing=processed[i]-returned-finished;
   const ordinaryEsc=ordinary[i]*.25,reassessEsc=reassessed[i]*.3,ordinaryClosed=ordinary[i]-ordinaryEsc,digitalClosed=reassessed[i]-reassessEsc;
   q.intake[i]+=arrivals;q.ordinary[i]+=assessed[i]-offer+returned;q.start[i]+=offer;q.active[i]+=started[i]+continuing;q.reassess[i]+=finished;q.specialist[i]+=ordinaryEsc+reassessEsc;
   let t=tot[i];t.arrivals+=arrivals;t.ordinaryClosed+=ordinaryClosed;t.digitalClosed+=digitalClosed;t.specialistClosed+=specialist[i];t.closed+=ordinaryClosed+digitalClosed+specialist[i];t.offered+=offer;t.started+=started[i];t.returned+=returned;t.escalated+=ordinaryEsc+reassessEsc;
   let pending=sum(stages.map(k=>q[k][i]));ck(Math.abs(t.arrivals-t.closed-pending)<1e-7*Math.max(1,t.arrivals),"conservation");ck(stages.every(k=>Number.isFinite(q[k][i])&&q[k][i]>=-1e-8),"stock validity");ck(offer<=assessed[i]+1e-8,"choice");ck(Math.abs(processed[i]-returned-finished-continuing)<1e-8,"active balance");
   rows.push({week:w,group:["higher_access","lower_access"][i],arrivals,assessed:assessed[i],offered:offer,started:started[i],participation:processed[i],supportContacts:guided?processed[i]*.5:0,returned,finished,reassessed:reassessed[i],ordinaryClosed,digitalClosed,specialistClosed:specialist[i],...Object.fromEntries(stages.map(k=>[k+"Stock",q[k][i]])),pending,cumulativeArrivals:t.arrivals,cumulativeClosed:t.closed});
  }
 }
 return {checks,rows,summary:tot.map((t,i)=>({group:["higher_access","lower_access"][i],...t,pending:sum(stages.map(k=>q[k][i])),...Object.fromEntries(stages.map(k=>[k+"Stock",q[k][i]])),meanStock:sum(rows.filter(r=>r.group===["higher_access","lower_access"][i]).map(r=>r.pending))/c.weeks}))};
}

export function verify(){let n=0;const ck=(x,m)=>{n++;if(!x)throw Error(m)};const c={setting:"urban_primary",mode:"guided",uptake:1,attrition:.04,support:1,specialty:1,demand:1,weeks:52};ck(simulate(c).rows.length===104,"rows");ck(simulate({...c,mode:"ordinary"}).summary.every(r=>r.offered===0&&r.started===0&&r.digitalClosed===0),"ordinary");ck(simulate({...c,uptake:0}).summary.every(r=>r.offered===0),"no opt-in");ck(simulate({...c,support:0}).summary.every(r=>r.digitalClosed===0),"no guided capacity");ck(simulate({...c,specialty:0}).summary.every(r=>r.specialistClosed===0),"no specialty");ck(simulate({...c,weeks:1}).summary.every(r=>r.pending===r.arrivals),"lag");ck(simulate({...c,demand:0}).summary.every(r=>r.pending===0&&r.closed===0),"zero demand");for(const p of [{...c,attrition:2},{...c,weeks:0},{...c,mode:"x"},{...c,specialty:-1}]){let caught=false;try{simulate(p)}catch{caught=true}ck(caught,"invalid");}for(const x of configs()){const r=simulate(x);ck(r.summary.every(g=>Math.abs(g.arrivals-g.closed-g.pending)<1e-6),"grid conservation");ck(r.summary.every(g=>g.closed<=g.arrivals&&g.returned<=g.started+1e-8),"grid bounds");}return n;}

export function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>typeof r[k]==="number"?String(Math.round(r[k]*1e6)/1e6):String(r[k])).join(",")).join("\n")+"\n";}
