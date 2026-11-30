function check(x,m){if(!x)throw Error(m)}

function nn(x){return Number.isSafeInteger(x)&&x>=0&&x<=1000000}

function compile(c){
 check(c&&Array.isArray(c.projects)&&c.projects.length>0&&c.projects.length<=10,"projects");
 check(Array.isArray(c.years)&&c.years.length>0&&c.years.length<=30&&c.years.every(y=>nn(y.year)&&nn(y.budget)&&nn(y.review)&&nn(y.install)),"years");
 check(c.years.every((y,i)=>!i||y.year===c.years[i-1].year+1),"consecutive years");
 check(nn(c.terminal_budget)&&Array.isArray(c.terminal_floor)&&c.terminal_floor.length===2&&c.terminal_floor.every(nn),"terminal constraints");
 const n=c.projects.length,ids=c.projects.map(x=>x.id),N=1<<n;
 check(new Set(ids).size===n&&ids.every(x=>typeof x==="string"&&/^[A-Z][A-Z0-9_]*$/.test(x)),"identities");
 const deps=c.projects.map((x,i)=>{
  check([x.capital,x.running,x.review,x.install,x.ready].every(nn)&&typeof x.eligible==="boolean"&&Array.isArray(x.output)&&x.output.length===2&&x.output.every(nn),"project data");
  check(Array.isArray(x.requires)&&new Set(x.requires).size===x.requires.length&&x.requires.every(k=>ids.includes(k)&&k!==ids[i]),"dependencies");
  return x.requires.reduce((m,k)=>m|(1<<ids.indexOf(k)),0)
 });
 let resolved=0;for(let pass=0;pass<n;pass++)for(let i=0;i<n;i++)if((deps[i]&resolved)===deps[i])resolved|=1<<i;
 check(resolved===N-1,"dependency cycle");
 const totals=Array.from({length:N},(_,m)=>{
  let capital=0,running=0,review=0,install=0,A=0,B=0;
  for(let i=0;i<n;i++)if(m&(1<<i)){const p=c.projects[i];capital+=p.capital;running+=p.running;review+=p.review;install+=p.install;A+=p.output[0];B+=p.output[1]}
  return {capital,running,review,install,A,B,output:A+B}
 });
 const starts=c.years.map((y,t)=>Array.from({length:N},(_,m)=>{
  let avail=0;for(let i=0;i<n;i++)if(!(m&(1<<i))&&c.projects[i].eligible&&y.year>=c.projects[i].ready&&(deps[i]&m)===deps[i])avail|=1<<i;
  const result=[];for(let sub=avail;;sub=(sub-1)&avail){
   const z=totals[sub],next=m|sub;
   if(totals[m].running+z.capital<=y.budget&&z.review<=y.review&&z.install<=y.install&&totals[next].running<=c.terminal_budget)result.push(sub);
   if(sub===0)break;
  }return result.sort((a,b)=>a-b)
 }));
 return {n,N,ids,deps,totals,starts}
}

function better(a,b){
 return b===null||a.value>b.value||(a.value===b.value&&(a.cost<b.cost||(a.cost===b.cost&&a.start<b.start)));
}

function solve(c,mode="exact"){
 check(["exact","myopic","dependency"].includes(mode),"mode");
 const d=compile(c),H=c.years.length,dp=Array.from({length:H+1},()=>Array(d.N).fill(null));
 for(let m=0;m<d.N;m++){const z=d.totals[m];if(z.running<=c.terminal_budget&&z.A>=c.terminal_floor[0]&&z.B>=c.terminal_floor[1])dp[H][m]={value:0,cost:0,start:0}}
 for(let t=H-1;t>=0;t--)for(let m=0;m<d.N;m++){
  const z=d.totals[m];let best=null;
  for(const s of d.starts[t][m]){
   const next=dp[t+1][m|s];if(!next)continue;
   const a={value:z.output+next.value,cost:z.running+d.totals[s].capital+next.cost,start:s};
   if(better(a,best))best=a
  }
  dp[t][m]=best;
 }
 if(!dp[0][0])return {feasible:false,mode,reason:"no feasible complete plan",rows:[],value:null,cost:null,terminal_running:null,terminal_A:null,terminal_B:null,mask:null};
 // Heuristics use only the immediate score and currently feasible starts, but retain
 // the exact viability filter so comparisons cannot attribute infeasible schedules to the heuristic.
 // This is a deliberately generous feasibility oracle, not an implementable greedy forecast.
 const descendants=d.deps.map((_,i)=>{let r=1<<i;for(let k=0;k<d.n;k++)for(let j=0;j<d.n;j++)if(d.deps[j]&r)r|=1<<j;return r});
 const potential=(m,s)=>{
  let reachable=0;
  for(let i=0;i<d.n;i++)if(s&(1<<i))reachable|=descendants[i];
  reachable&=~(m|s);let v=0;
  for(let j=0;j<d.n;j++)if((reachable&(1<<j))&&c.projects[j].eligible)v+=d.totals[1<<j].output;
  return d.totals[s].output*10+v
 };
 let m=0,value=0,cost=0;const rows=[];
 for(let t=0;t<H;t++){
  let s=dp[t][m].start;
  if(mode!=="exact"){
   let best=null;for(const k of d.starts[t][m]){
    if(!dp[t+1][m|k])continue;
    const score=mode==="myopic"?d.totals[k].output:potential(m,k);
    const a={value:score,cost:d.totals[k].capital,start:k};
    if(better(a,best))best=a
   }s=best.start
  }
  const active=d.totals[m],newly=d.totals[s],year=c.years[t],next=m|s;
  const expense=active.running+newly.capital;
  check(expense<=year.budget&&newly.review<=year.review&&newly.install<=year.install,"annual constraints");
  check((m&s)===0,"no restart");
  for(let i=0;i<d.n;i++)if(s&(1<<i))check((d.deps[i]&m)===d.deps[i]&&c.projects[i].eligible&&year.year>=c.projects[i].ready,"predecessor and gate");
  value+=active.output;cost+=expense;
  rows.push({year:year.year,active:d.ids.filter((_,i)=>m&(1<<i)).join("+")||"-",starts:d.ids.filter((_,i)=>s&(1<<i)).join("+")||"-",output_A:active.A,output_B:active.B,output:active.output,running:active.running,capital:newly.capital,expense,budget:year.budget,unused:year.budget-expense,review_used:newly.review,review_available:year.review,install_used:newly.install,install_available:year.install,cumulative_output:value,cumulative_cost:cost,committed_next_running:d.totals[next].running});m=next
 }
 const z=d.totals[m];check(z.running<=c.terminal_budget&&z.A>=c.terminal_floor[0]&&z.B>=c.terminal_floor[1],"terminal");
 if(mode==="exact")check(value===dp[0][0].value&&cost===dp[0][0].cost,"optimal witness");
 return {feasible:true,mode,reason:null,rows,value,cost,terminal_running:z.running,terminal_A:z.A,terminal_B:z.B,mask:m};
}

function brute(c){
 // Independent forward enumeration of small instances. No dynamic-programming table or compiled transitions.
 const H=c.years.length;let best=null;
 function walk(t,active,value,cost){
  const old=c.projects.filter(p=>active.includes(p.id)),running=old.reduce((n,p)=>n+p.running,0),A=old.reduce((n,p)=>n+p.output[0],0),B=old.reduce((n,p)=>n+p.output[1],0);
  if(t===H){if(running<=c.terminal_budget&&A>=c.terminal_floor[0]&&B>=c.terminal_floor[1]&&(best===null||value>best.value||(value===best.value&&cost<best.cost)))best={value,cost};return}
  const y=c.years[t],available=c.projects.filter(p=>!active.includes(p.id)&&p.eligible&&p.ready<=y.year&&p.requires.every(x=>active.includes(x)));
  for(let k=0;k<(1<<available.length);k++){
   const take=available.filter((_,i)=>k&(1<<i)),capital=take.reduce((n,p)=>n+p.capital,0);
   if(running+capital>y.budget||take.reduce((n,p)=>n+p.review,0)>y.review||take.reduce((n,p)=>n+p.install,0)>y.install)continue;
   walk(t+1,[...active,...take.map(p=>p.id)],value+A+B,cost+running+capital)
  }
 }
 walk(0,[],0,0);return best
}

function fixture(s){
 const p=(id,capital,running,review,install,output,requires,ready=2026,eligible=true)=>({id,capital,running:Math.round(running*s.running_pct/100),review,install,output,requires,ready,eligible});
 const profiles={
 balanced:{budget:36,foundation:14,capacity:16,review:1,install:2,terminal:25},
 capital_limited:{budget:27,foundation:17,capacity:18,review:2,install:2,terminal:22},
 review_limited:{budget:39,foundation:13,capacity:15,review:1,install:3,terminal:26},
 installation_limited:{budget:38,foundation:12,capacity:16,review:2,install:1,terminal:25},
 recurrent_limited:{budget:34,foundation:12,capacity:13,review:2,install:2,terminal:15}
 };
 const q=profiles[s.profile];check(q,"profile");
 const projects=[
 p("FOUNDATION",q.foundation,2,0,1,[0,0],[]),
 p("SHARED_REVIEW",8,1,1,0,[0,0],["FOUNDATION"]),
 p("RECEIVING",q.capacity,4,0,1,[0,0],[]),
 p("ORDINARY",12,3,0,1,[8,2],[]),
 p("LOCAL_A",16,5,1,1,[20,0],["SHARED_REVIEW","RECEIVING"],2027,true),
 p("LOCAL_B",15,5,1,1,[0,14],["SHARED_REVIEW","RECEIVING"],2028,s.gate_B)
 ];
 const years=Array.from({length:15},(_,t)=>{
  const pct=s.shock==="early"&&t>=1&&t<=3?65:s.shock==="late"&&t>=7&&t<=9?65:100;
  return {year:2026+t,budget:Math.floor((q.budget+Math.floor(t/3))*s.budget_pct*pct/10000),review:q.review*s.review_multiplier,install:q.install*s.install_multiplier}
 });
 return {projects,years,terminal_budget:Math.floor(q.terminal*s.budget_pct/100),terminal_floor:s.floor||[0,0]}
}

function summarize(s){
 const c=fixture(s),e=solve(c),m=solve(c,"myopic"),d=solve(c,"dependency");
 check(e.feasible===m.feasible&&e.feasible===d.feasible,"viability filter");
 if(e.feasible)check(e.value>=m.value&&e.value>=d.value,"exact bound");
 return {config:s,exact:e,myopic:m,dependency:d,summary:{...s,floor_A:c.terminal_floor[0],floor_B:c.terminal_floor[1],feasible:e.feasible,exact_output:e.value,exact_cost:e.cost,myopic_output:m.value,dependency_output:d.value,myopic_gap:e.feasible?e.value-m.value:null,dependency_gap:e.feasible?e.value-d.value:null,terminal_running:e.terminal_running,terminal_A:e.terminal_A,terminal_B:e.terminal_B}};
}

function grid(profile){
 const result=[];let i=0;
 for(const budget_pct of [75,100,125])for(const running_pct of [75,100,150])for(const review_multiplier of [1,2])for(const install_multiplier of [1,2])for(const gate_B of [false,true])for(const shock of ["none","early","late"]){
  const s={id:profile+"_"+String(++i).padStart(3,"0"),profile,budget_pct,running_pct,review_multiplier,install_multiplier,gate_B,shock};result.push(summarize(s))
 }return result
}

function csv(rows){check(rows.length>0,"empty CSV");const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>r[k]===null?"":String(r[k])).join(",")).join("\n")+"\n"}

function verify(){
 let n=0;const ck=(x,m)=>{check(x,m);n++};
 for(const budget of [0,2,4,6])for(const review of [0,1,2])for(const install of [0,1,2])for(const running of [0,1,2])for(const eligible of [false,true])for(const floor of [0,1]){
  const c={projects:[{id:"F",capital:1,running,review:0,install:1,ready:2026,eligible:true,output:[0,0],requires:[]},{id:"A",capital:2,running:1,review:1,install:1,ready:2026,eligible,output:[3,1],requires:["F"]},{id:"O",capital:1,running:1,review:0,install:1,ready:2026,eligible:true,output:[1,0],requires:[]}],years:[2026,2027,2028].map(year=>({year,budget,review,install})),terminal_budget:3,terminal_floor:[0,floor]};
  const e=solve(c),b=brute(c);ck(e.feasible===!!b,"independent enumeration feasibility");if(b){ck(e.value===b.value&&e.cost===b.cost,"independent enumeration objective");ck(solve(c,"myopic").value<=e.value,"heuristic bound")}
 }
 const s={id:"base",profile:"balanced",budget_pct:100,running_pct:100,review_multiplier:1,install_multiplier:1,gate_B:true,shock:"none"};
 const c=fixture(s),a=solve(c),more=solve({...c,years:c.years.map(y=>({...y,budget:y.budget+5})),terminal_budget:c.terminal_budget+5});ck(more.value>=a.value,"more budget");
 const blocked=solve(fixture({...s,gate_B:false}));ck(blocked.rows.every(r=>!r.starts.split("+").includes("LOCAL_B")),"blocked gate");
 const floor=solve(fixture({...s,gate_B:false,floor:[0,12]}));ck(!floor.feasible,"blocked floor");
 ck(a.rows.every((r,i)=>!i||r.cumulative_output===a.rows[i-1].cumulative_output+r.output),"cumulative");
 let bad=false;try{solve({...c,projects:c.projects.map(p=>p.id==="FOUNDATION"?{...p,requires:["SHARED_REVIEW"]}:p)})}catch(e){bad=true}ck(bad,"cycle");
 return n
}
export {solve,fixture,summarize,grid,csv,verify};
