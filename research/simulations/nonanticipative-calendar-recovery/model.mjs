// Nonanticipative scheduling under synthetic calendar disruption.
import {readFileSync,writeFileSync} from "node:fs";
const profiles=[[0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[3,3,3,3,3]],caps=[1,2,3,5];
function need(v,m){if(!v)throw Error(m)}

function cost(mask){return [2,2,3,3,2].reduce((s,c,i)=>s+((mask>>i)&1)*c,0)}

function fee(mask,p){let v=0;for(let i=0;i<5;i++)if((mask>>i)&1)v+=p[i];return v}

function parse(csv,d){
 const lines=csv.trim().split("\n"),header="scenario,early_mask,final_mask,delay,cost,arrivals_a,arrivals_b,completed_a,completed_b,stock_a,stock_b,assessment_a,assessment_b,boarding_a,boarding_b,ready_a,ready_b,terminal_a,terminal_b,prefix_completed_a,prefix_completed_b,prefix_stock_a,prefix_stock_b,max_occupancy,assessment_count,transfers";
 need(lines.shift()===header,"schema");const rows=Array.from({length:32},()=>new Map()),prefix=Array.from({length:32},()=>new Map());
 for(const line of lines){
  const v=line.split(",").map(Number);need(v.length===26&&v.every(x=>Number.isSafeInteger(x)&&x>=0),"row");
  const [s,e,f,delay,c,aa,ab,ca,cb,sa,sb,xa,xb,ba,bb,ra,rb,ta,tb,pa,pb,qa,qb]=v;
  need(s<32&&e<32&&f<32&&(e&f)===e&&delay===d&&c===cost(f),"schedule");need(aa===ca+ta&&ab===cb+tb,"conservation");need(pa<=ca&&pb<=cb&&qa<=sa&&qb<=sb,"prefix bounds");
  const key=e*32+f;need(!rows[s].has(key),"duplicate");rows[s].set(key,{s,e,f,c,ca,cb,sa,sb,ba,bb,ta,tb,pa,pb,qa,qb});
  const p=[pa,pb,qa,qb].join(":");if(prefix[s].has(e))need(prefix[s].get(e)===p,"future leakage");else prefix[s].set(e,p);
 }
 for(let s=0;s<32;s++)need(rows[s].size===243&&prefix[s].size===32,"missing rows");
 return rows;
}

function cells(rows,d,kind,t,noise){
 const n=kind==="joint"?4:2,out=[];
 for(let e=0;e<32;e++){
  const map=new Map();
  for(let s=0;s<32;s++){
   const r=rows[s].get(e*32+e),a=Number(r.qa+r.qb>=[20,30,40][t]*d),b=Number(r.pa+r.pb>=[16,20,24][t]*d),c=Number(Math.abs(r.qa-r.qb)>=[2,4,6][t]*d);
   const y=kind==="stock"?a:kind==="completion"?b:kind==="imbalance"?c:2*a+b,ys=[y];
   if(noise==="blind"){for(let j=0;j<=n;j++)ys.push(j);}
   else if(noise!=="exact"){
    if(s&1)ys.push(kind==="joint"?y^2:y^1);
    if(kind==="joint"&&(s&16))ys.push(y^1);
    if(noise==="missing"&&(s&17))ys.push(n);
   }
   for(const z of ys)map.set(z,((map.get(z)||0)|(1<<s))>>>0);
  }
  out.push([...map.entries()].sort((a,b)=>a[0]-b[0]));
 }
 return out;
}

function setup(rows,d,budget,tol,t,b,prefix){
 const grouped=Array.from({length:32},()=>[]),oracle=Array(32).fill(Infinity);
 for(let e=0;e<32;e++)for(let f=0;f<32;f++)if((e&f)===e&&cost(f)<=budget){
  const loss=[],ok=[];
  for(let s=0;s<32;s++){
   const r=rows[s].get(e*32+f),base=rows[s].get(0);
   const v=r.sa+r.sb+t*(r.ta+r.tb)+(b-1)*(r.ba+r.bb);
   const g=r.ca>=base.ca-tol&&r.cb>=base.cb-tol&&r.sa<=base.sa+28*tol&&r.sb<=base.sb+28*tol&&(!prefix||(r.pa>=base.pa-tol&&r.pb>=base.pb-tol&&r.qa<=base.qa+d*tol&&r.qb<=base.qb+d*tol));
   loss.push(v);ok.push(g);if(g)oracle[s]=Math.min(oracle[s],v);
  }
  grouped[e].push({f,c:cost(f),loss,ok});
 }
 need(oracle.every(Number.isFinite),"oracle");
 for(const a of grouped)for(const q of a)q.reg=q.loss.map((v,s)=>v-oracle[s]);
 return {grouped,oracle,budget,cellCache:new Map(),frontCache:new Map(),stats:{cellScans:0,partitionSteps:0,uniqueFrontiers:0,resourceSets:0,dominatedSets:0}};
}

function partition(matrix,stats){
 const full=matrix.length-1,n=Math.log2(matrix.length),memo=new Map();
 function solve(mask,k){
  if(!mask)return {r:0,parts:[]};
  if(!k)return {r:Infinity,parts:[]};
  if(k===1)return {r:matrix[mask].r,parts:[[mask,matrix[mask].f]]};
  const key=mask+":"+k;if(memo.has(key))return memo.get(key);
  let best={r:Infinity,parts:[]};const first=mask&-mask;
  for(let sub=mask;sub;sub=(sub-1)&mask){
   if(!(sub&first))continue;stats.partitionSteps++;
   const a=matrix[sub];if(!Number.isFinite(a.r))continue;
   const b=solve(mask^sub,k-1),r=Math.max(a.r,b.r);
   if(r<best.r)best={r,parts:[[sub,a.f],...b.parts]};
  }
  memo.set(key,best);return best;
 }
 return caps.map(k=>solve(full,Math.min(k,n)));
}

function optionReg(P,e,q,mask){
 const key=e+":"+q.f+":"+mask;if(P.cellCache.has(key))return P.cellCache.get(key);
 let r=0;for(let s=0;s<32;s++)if((mask>>>s)&1){P.stats.cellScans++;if(!q.ok[s]){r=Infinity;break;}r=Math.max(r,q.reg[s]);}
 P.cellCache.set(key,r);return r;
}

function frontier(P,e,entries,set){
 const key=e+":"+set.bits+":"+entries.map(x=>x[1]).join(":");
 if(P.frontCache.has(key))return P.frontCache.get(key);
 const N=1<<entries.length,matrix=Array(N),unions=Array(N).fill(0);matrix[0]={r:0,f:-1};
 for(let mask=1;mask<N;mask++){
  const bit=mask&-mask,i=31-Math.clz32(bit);unions[mask]=(unions[mask^bit]|entries[i][1])>>>0;
  let best={r:Infinity,f:-1};
  for(const q of set.qs){const r=optionReg(P,e,q,unions[mask]);if(r<best.r)best={r,f:q.f};}
  matrix[mask]=best;
 }
 const F=partition(matrix,P.stats);
 need(F[3].r===Math.max(...entries.map((_,i)=>matrix[1<<i].r)),"unrestricted cell optimum");
 P.stats.uniqueFrontiers++;P.frontCache.set(key,F);return F;
}



const phases=["early","prep","activate"];
const weights={
 early:[[3,2,1,1,2],[3,1,1,2,1]],
 prep:[[2,1,1,2,1],[2,1,1,1,1]],
 activate:[[2,2,3,2,2],[2,1,1,2,1]]
};
const levels=[
 [[20,20],[20,20],[20,20]],
 [[10,9],[8,7],[11,8]],
 [[6,5],[5,4],[7,5]],
 [[3,3],[3,3],[4,3]]
];
function calendar(total,layout){
 const slots=Array.from({length:6},()=>[0,0]);
 for(let role=0;role<2;role++)for(let i=0;i<total[role];i++){
  let j=layout===0?i%6:layout===1?(role===0?i%3:3+i%3):layout===2?(role===0?3+i%3:i%3):2*(i%3);
  slots[j][role]++;
 }
 return slots;
}
function chains(mask,phase){
 const w=weights[phase],out=[];
 for(let bit=0;bit<5;bit++)if((mask>>bit)&1){
  const c=Array(w[0][bit]).fill(0),t=Array(w[1][bit]).fill(1);
  out.push(phase==="prep"?c.concat(t):t.concat(c));
 }
 return out;
}
// Exact slot DP: a chain can execute at most its next unit per slot.
// Independent measurement units can fill unused capacity in any slots.
function sched(tasks,slots,m=0){
 const H=slots.length,n=tasks.length,suffix=Array.from({length:H+1},()=>[0,0]),memo=new Map();
 for(let t=H-1;t>=0;t--)suffix[t]=suffix[t+1].map((x,r)=>x+slots[t][r]);
 const total=[m,m];for(const q of tasks)for(const r of q)total[r]++;
 if(total.some((v,r)=>v>suffix[0][r]))return false;
 function visit(t,pos){
  if(pos.every((x,j)=>x===tasks[j].length))return true;
  if(t===H)return false;
  const key=t+":"+pos.join(",");if(memo.has(key))return memo.get(key);
  const remaining=[0,0];for(let j=0;j<n;j++){
   if(tasks[j].length-pos[j]>H-t){memo.set(key,false);return false;}
   for(let k=pos[j];k<tasks[j].length;k++)remaining[tasks[j][k]]++;
  }
  if(remaining.some((x,r)=>x>suffix[t][r])){memo.set(key,false);return false;}
  let ready=0;for(let j=0;j<n;j++)if(pos[j]<tasks[j].length)ready|=1<<j;
  for(let subset=ready;;subset=(subset-1)&ready){
   const use=[0,0],next=pos.slice();
   for(let j=0;j<n;j++)if((subset>>j)&1){use[tasks[j][pos[j]]]++;next[j]++;}
   if(use.every((x,r)=>x<=slots[t][r])&&visit(t+1,next)){memo.set(key,true);return true;}
   if(!subset)break;
  }
  memo.set(key,false);return false;
 }
 return visit(0,tasks.map(()=>0));
}
// Separate reference enumerates strictly increasing slot assignments for each chain.
function bruteSchedule(tasks,slots,m){
 const used=slots.map(()=>[0,0]);let work=0;
 function chain(j){
  if(j===tasks.length)return [0,1].every(r=>slots.reduce((s,v,t)=>s+v[r]-used[t][r],0)>=m);
  function unit(k,start){
   if(k===tasks[j].length)return chain(j+1);
   const r=tasks[j][k];
   for(let t=start;t<slots.length;t++){work++;if(used[t][r]>=slots[t][r])continue;used[t][r]++;const ok=unit(k+1,t+1);used[t][r]--;if(ok)return true;}
   return false;
  }
  return unit(0,0);
 }
 return {ok:chain(0),work};
}
function makeBanks(P,m,p,T){
 const banks=Array.from({length:32},()=>[]);
 for(let e=0;e<32;e++){
  if(!T[0][m][e])continue;
  const unique=new Map();
  for(let u=0;u<32;u++){
   if((u&e)!==e||!T[1][m][u&~e])continue;
   const charge=fee(u&~e,p);
   const qs=P.grouped[e].filter(q=>(q.f&u)===q.f&&q.c+m+charge<=P.budget&&T[2][m][q.f&~e]);
   if(!qs.length)continue;
   const bits=qs.reduce((s,q)=>(s|(1<<q.f))>>>0,0);
   if(!unique.has(bits))unique.set(bits,{bits,qs,u});
  }
  const all=[...unique.values()];
  banks[e]=all.filter(a=>!all.some(b=>a.bits!==b.bits&&((a.bits&b.bits)>>>0)===a.bits));
 }
 return banks;
}
function bankKey(B){return B.map(a=>a.map(x=>x.bits).sort((a,b)=>a-b).join(",")).join(";");}
function best(P,C,B){
 const out=caps.map(()=>({r:Infinity,e:-1,parts:[]}));
 for(let e=0;e<32;e++)for(const a of B[e]){
  const F=frontier(P,e,C[e],a);
  for(let k=0;k<4;k++)if(F[k].r<out[k].r)out[k]={...F[k],e,prepared:a.u};
 }
 return out;
}
function witness(P,C,m,p,T,R,K){
 need(Number.isFinite(R.r),"baseline");
 const entries=C[R.e],seen=new Set(),actions=new Set();let worst=0,u=R.e,maxCost=0,edges=0;
 for(const [subset,f] of R.parts){
  const q=P.grouped[R.e].find(x=>x.f===f);need(q&&(q.f&R.e)===R.e,"action");
  actions.add(f);u|=f;maxCost=Math.max(maxCost,q.c);
  for(let j=0;j<entries.length;j++)if((subset>>j)&1){
   need(!seen.has(j),"overlap");seen.add(j);
   for(let s=0;s<32;s++)if((entries[j][1]>>>s)&1){need(q.ok[s],"gate");worst=Math.max(worst,q.reg[s]);edges++;}
  }
 }
 need(seen.size===entries.length&&actions.size<=K&&worst===R.r&&maxCost+m+fee(u&~R.e,p)<=P.budget,"witness");
 need(T[0][m][R.e]&&T[1][m][u&~R.e]&&[...actions].every(f=>T[2][m][f&~R.e]),"schedule witness");
 return {edges,e:R.e,u,actions:[...actions]};
}

const modes=["nominal","clairvoyant","online","static"];
function scenarios(C,family){
 const out=[C.map(x=>x.slice())];
 const add=(positions,roles,all=false)=>{
  const D=C.map(x=>x.slice());
  for(const t of positions)for(const r of roles)D[t][r]=all?0:Math.max(0,D[t][r]-1);
  out.push(D);
 };
 if(family===0){add([3],[0]);add([3],[1]);}
 if(family===1){add([2,4],[0]);add([2,4],[1]);}
 if(family===2){add([4,5],[0],true);add([4,5],[1],true);}
 if(family===3){add([2,3],[0,1],true);add([4,5],[0,1],true);}
 return [...new Map(out.map(x=>[JSON.stringify(x),x])).values()];
}
function minimum(C){return C[0].map((v,t)=>v.map((_,r)=>Math.min(...C.map(c=>c[t][r]))));}
function tree(C){
 let serial=0;
 function build(cs,t){
  if(t===cs[0].length)return [];
  const groups=new Map();
  for(const c of cs){const k=c[t].join(":");if(!groups.has(k))groups.set(k,[]);groups.get(k).push(c);}
  return [...groups.values()].map(g=>({id:serial++,capacity:g[0][t],next:build(g,t+1)}));
 }
 return build(C,0);
}
function online(tasks,C,m){
 const roots=tree(C),n=tasks.length,memo=new Map();
 function visit(node,pos,left){
  const key=node.id+":"+pos.join(",")+":"+left.join(",");
  if(memo.has(key))return memo.get(key);
  let ready=0;
  for(let j=0;j<n;j++)if(pos[j]<tasks[j].length)ready|=1<<j;
  for(let s=ready;;s=(s-1)&ready){
   const use=[0,0],q=pos.slice();
   for(let j=0;j<n;j++)if((s>>j)&1){use[tasks[j][pos[j]]]++;q[j]++;}
   if(use.every((v,r)=>v<=node.capacity[r])){
    const l=left.map((v,r)=>Math.max(0,v-(node.capacity[r]-use[r])));
    if(node.next.length?node.next.every(child=>visit(child,q,l)):q.every((v,j)=>v===tasks[j].length)&&l.every(v=>v===0)){
     memo.set(key,true);return true;
    }
   }
   if(!s)break;
  }
  memo.set(key,false);return false;
 }
 return roots.every(node=>visit(node,tasks.map(()=>0),[m,m]));
}
// Independent exhaustive placement reference. Enumerate schedules for every leaf;
// compatibility requires the same actions at every common observed prefix.
function enumerate(tasks,C,m){
 const used=C.map(()=>[0,0]),dec=C.map(()=>0),out=[];
 function chain(j){
  if(j===tasks.length){
   if([0,1].every(r=>C.reduce((s,v,t)=>s+v[r]-used[t][r],0)>=m))out.push(dec.slice());
   return;
  }
  function unit(k,start){
   if(k===tasks[j].length){chain(j+1);return;}
   const r=tasks[j][k];
   for(let t=start;t<C.length;t++)if(used[t][r]<C[t][r]){
    used[t][r]++;dec[t]|=1<<j;unit(k+1,t+1);dec[t]^=1<<j;used[t][r]--;
   }
  }
  unit(0,0);
 }
 chain(0);return out;
}
function reference(tasks,C,m){
 const options=C.map(c=>enumerate(tasks,c,m)),prefix=C.map(c=>c.map((_,t)=>JSON.stringify(c.slice(0,t+1))));
 let assignments=0;
 function choose(i,selected){
  if(i===C.length){assignments++;return true;}
  for(const a of options[i]){
   let ok=true;for(let j=0;j<i&&ok;j++)for(let t=0;t<a.length;t++)if(prefix[i][t]===prefix[j][t]&&a[t]!==selected[j][t]){ok=false;break;}
   if(ok&&choose(i+1,[...selected,a]))return true;
  }
  return false;
 }
 return {ok:choose(0,[]),schedules:options.reduce((s,x)=>s+x.length,0),assignments};
}
function precompute(){
 const tables=[],counts={cases:0,nominal:0,clairvoyant:0,online:0,static:0,perfectInformationGap:0,adaptivityGain:0,disruptionLoss:0,referenceChecks:0,referenceSchedules:0,singleScenarioChecks:0},examples={};
 for(let l=0;l<4;l++){
  const layouts=[];
  for(let j=0;j<4;j++){
   const families=[];
   for(let f=0;f<4;f++){
    const T=modes.map(()=>phases.map(()=>Array.from({length:3},()=>Array(32).fill(false))));
    for(let i=0;i<3;i++){
     const C=scenarios(calendar(levels[l][i],j),f);
     for(let m=0;m<3;m++)for(let mask=0;mask<32;mask++){
      const task=chains(mask,phases[i]),extra=i===1?m:0;
      const nom=sched(task,C[0],extra),clair=C.every(c=>sched(task,c,extra)),adapt=clair&&online(task,C,extra),fixed=sched(task,minimum(C),extra);
      need(Number(fixed)<=Number(adapt)&&Number(adapt)<=Number(clair)&&Number(clair)<=Number(nom),"inclusion");
      if(C.length===1){need(nom===adapt&&adapt===fixed,"single calendar");counts.singleScenarioChecks++;}
      if(task.length<=1||(task.length===2&&m===0&&f===0)){
       const r=reference(task,C,extra);need(r.ok===adapt,"independent online oracle");counts.referenceChecks++;counts.referenceSchedules+=r.schedules;
      }
      const values=[nom,clair,adapt,fixed];values.forEach((v,k)=>{T[k][i][m][mask]=v;counts[modes[k]]+=Number(v);});
      counts.cases++;counts.perfectInformationGap+=Number(clair&&!adapt);counts.adaptivityGain+=Number(adapt&&!fixed);counts.disruptionLoss+=Number(nom&&!clair);
      const rec={l,j,f,phase:phases[i],m,mask,C,tasks:task,values};
      if(clair&&!adapt&&!examples.perfect)examples.perfect=rec;
      if(adapt&&!fixed&&!examples.adaptive)examples.adaptive=rec;
     }
    }
    families.push(T);
   }
   layouts.push(families);
  }
  tables.push(layouts);
 }
 return {tables,counts,examples};
}
function run(rows,d,tables){
 const sets=[];
 for(const kind of ["stock","completion","imbalance","joint"])for(let threshold=0;threshold<3;threshold++)for(const noise of ["exact","flip","missing","blind"])sets.push({kind,threshold,noise,C:cells(rows,d,kind,threshold,noise)});
 const counts={matched:0,disruptionSettings:0,onlineDecisions:0,comparisonDecisions:0,uniqueCalls:0,cacheHits:0,auditedWitnesses:0,edges:0,nestingChecks:0,nominalGap:0,clairvoyantGap:0,staticGap:0,onlineInformation:0,nominalInfeasible:0,clairvoyantInfeasible:0,onlineInfeasible:0,staticInfeasible:0,maxNominalGap:0,maxClairvoyantGap:0,maxStaticGap:0,partitionSteps:0,cellScans:0},by=Array.from({length:4},()=>({n:0,nominalGap:0,clairvoyantGap:0,staticGap:0,onlineInformation:0})),examples={};
 for(const budget of [3,5,7,9])for(const tol of [0,2])for(const t of [0,5])for(const b of [1,3])for(const prefix of [false,true]){
  const P=setup(rows,d,budget,tol,t,b,prefix);
  for(const m of [0,1,2]){
   const B=profiles.map(p=>tables.map(L=>L.map(J=>J.map(F=>F.map(T=>{const bank=makeBanks(P,m,p,T);return {bank,key:bankKey(bank),T};})))));
   for(const {kind,threshold,noise,C} of sets){
    counts.matched++;const memo=new Map(),audited=new Set();
    function opt(z,p){
     if(!memo.has(z.key)){counts.uniqueCalls++;memo.set(z.key,best(P,C,z.bank));}else counts.cacheHits++;
     const R=memo.get(z.key);need(R.every(x=>Number.isFinite(x.r))||R.every(x=>x.r===Infinity),"all caps feasibility");
     return R;
    }
    for(let i=0;i<4;i++)for(let l=0;l<4;l++)for(let j=0;j<4;j++)for(let f=0;f<4;f++){
     const z=B[i][l][j][f],R=z.map(v=>opt(v,profiles[i])),r=R.map(v=>v.map(x=>x.r));
     for(let k=0;k<4;k++){
      need(r[0][k]<=r[1][k]&&r[1][k]<=r[2][k]&&r[2][k]<=r[3][k],"information inclusion");counts.nestingChecks+=3;
      if(k)for(let mode=0;mode<4;mode++){need(r[mode][k]<=r[mode][k-1],"cap");counts.nestingChecks++;}
     }
     // Recheck actual schedule tables for each distinct witness and table context;
     // avoid counting repeated equivalent scenario-edge traversals as new checks.
     const onlineR=R[2][3],key=i+":"+z[2].key+":"+onlineR.e+":"+JSON.stringify(onlineR.parts);
     if(!Number.isFinite(onlineR.r)){}else if(!audited.has(key)){const w=witness(P,C,m,profiles[i],z[2].T,onlineR,5);counts.auditedWitnesses++;counts.edges+=w.edges;audited.add(key);}
     else {
      let u=onlineR.e,maxCost=0;const actions=onlineR.parts.map(x=>x[1]);
      for(const a of actions){u|=a;maxCost=Math.max(maxCost,cost(a));}
      const T=z[2].T;need(T[0][m][onlineR.e]&&T[1][m][u&~onlineR.e]&&actions.every(a=>T[2][m][a&~onlineR.e])&&maxCost+m+fee(u&~onlineR.e,profiles[i])<=P.budget,"reused schedule");
     }
     const finiteGap=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)?a-b:0;
     const a=finiteGap(r[2][3],r[0][3]),g=finiteGap(r[2][3],r[1][3]),s=finiteGap(r[3][3],r[2][3]),info=r[2][0]>r[2][3];
     for(let k=0;k<4;k++)counts[modes[k]+"Infeasible"]+=Number(!Number.isFinite(r[k][3]));
     counts.disruptionSettings++;counts.onlineDecisions+=4;counts.comparisonDecisions+=12;
     counts.nominalGap+=Number(r[2][3]>r[0][3]);counts.clairvoyantGap+=Number(r[2][3]>r[1][3]);counts.staticGap+=Number(r[3][3]>r[2][3]);counts.onlineInformation+=Number(info);
     counts.maxNominalGap=Math.max(counts.maxNominalGap,a);counts.maxClairvoyantGap=Math.max(counts.maxClairvoyantGap,g);counts.maxStaticGap=Math.max(counts.maxStaticGap,s);
     const v=by[f];v.n++;v.nominalGap+=Number(r[2][3]>r[0][3]);v.clairvoyantGap+=Number(r[2][3]>r[1][3]);v.staticGap+=Number(r[3][3]>r[2][3]);v.onlineInformation+=Number(info);
     for(const [name,value] of [["nominal",a],["clairvoyant",g],["static",s]])if(!examples[name]||value>examples[name].gap)examples[name]={gap:value,d,budget,tol,t,b,prefix,m,kind,threshold,noise,fee:i,level:l,layout:j,family:f,regrets:r};
    }
   }
  }
  counts.partitionSteps+=P.stats.partitionSteps;counts.cellScans+=P.stats.cellScans;
 }
 return {counts,by,examples};
}

const pre=precompute();
if(process.argv[2]==="reference"){
 const tasks=[[0,0],[0,1]],C=[[[1,0],[2,0],[0,1]],[[1,0],[1,1],[1,0]]];
 const counter={tasks,C,clairvoyant:C.every(c=>sched(tasks,c)),online:online(tasks,C,0),reference:reference(tasks,C,0)};
 need(counter.clairvoyant&&!counter.online&&!counter.reference.ok,"nonanticipativity counterexample");
 console.log(JSON.stringify({counts:pre.counts,examples:pre.examples,counter},null,2));
}
else {
 const d=Number(process.argv[2]);need([1,3,7,14].includes(d),"delay");
 const rows=parse(readFileSync(new URL("../staged-hospital-investment/pathway-delay-"+d+".csv",import.meta.url),"utf8"),d);
 const result=run(rows,d,pre.tables);
 writeFileSync(new URL("./summary-delay-"+d+".json",import.meta.url),JSON.stringify(result,null,2)+"\n");
 console.log(JSON.stringify(result.counts,null,2));
}
