export function solve(input){
 const {groups,sites,links}=input, G=groups.length,S=sites.length,source=G+S,sink=source+1,N=sink+1;
 const adj=Array.from({length:N},()=>[]);let checks=0;
 const check=(v,m)=>{checks++;if(!v)throw Error(m)};
 const int=x=>Number.isSafeInteger(x)&&x>=0;
 check(G>0&&S>0,"empty network");check(new Set(groups.map(g=>g.id)).size===G,"duplicate group");check(new Set(sites.map(s=>s.id)).size===S,"duplicate site");
 for(const g of groups)check(int(g.demand)&&int(g.floor)&&g.floor<=g.demand,"invalid demand/floor");
 for(const s of sites)check(int(s.capacity),"capacity");
 const sum=groups.reduce((a,g)=>a+g.demand,0);check(Number.isSafeInteger(sum),"total demand");
 function edge(u,v,cap){const f={to:v,rev:adj[v].length,cap,original:cap};const b={to:u,rev:adj[u].length,cap:0,original:0};adj[u].push(f);adj[v].push(b);return f;}
 const supply=groups.map((g,i)=>edge(source,i,g.floor));const receive=sites.map((s,j)=>edge(G+j,sink,s.capacity));
 const seenLinks=new Set(),routes=[];
 for(const l of links){const i=groups.findIndex(g=>g.id===l.group),j=sites.findIndex(s=>s.id===l.site);check(i>=0&&j>=0&&int(l.capacity),"invalid link");const key=i+":"+j;check(!seenLinks.has(key),"duplicate link");seenLinks.add(key);routes.push({group:l.group,site:l.site,e:edge(i,G+j,l.capacity)});}
 function reach(){const pred=Array(N).fill(null),q=[source];pred[source]=[-1,-1];for(let k=0;k<q.length;k++){const u=q[k];for(let z=0;z<adj[u].length;z++){const e=adj[u][z];if(e.cap>0&&pred[e.to]===null){pred[e.to]=[u,z];q.push(e.to);}}}return pred;}
 function augment(){let added=0;for(;;){const p=reach();if(p[sink]===null)return added;let d=Infinity;for(let v=sink;v!==source;){const [u,z]=p[v];d=Math.min(d,adj[u][z].cap);v=u;}for(let v=sink;v!==source;){const [u,z]=p[v],e=adj[u][z];e.cap-=d;adj[v][e.rev].cap+=d;v=u;}added+=d;}}
 const floorTotal=groups.reduce((a,g)=>a+g.floor,0),floorFlow=augment(),floorFeasible=floorFlow===floorTotal;
 function cut(){const p=reach(),reachable=p.map(x=>x!==null);let capacity=0;for(let u=0;u<N;u++)if(reachable[u])for(const e of adj[u])if(!reachable[e.to])capacity+=e.original;return {capacity,groups:groups.filter((g,i)=>reachable[i]).map(g=>g.id).join("+")||"-",sites:sites.filter((s,j)=>reachable[G+j]).map(s=>s.id).join("+")||"-"};}
 const floorCut=cut();check(floorCut.capacity===floorFlow,"floor cut certificate");
 // If infeasible, return the maximum floor-only flow, not a purported feasible plan.
 let total=floorFlow;
 if(floorFeasible){for(let i=0;i<G;i++){const extra=groups[i].demand-groups[i].floor;supply[i].cap+=extra;supply[i].original+=extra;}total+=augment();}
 const finalCut=cut();check(finalCut.capacity===total,"final cut certificate");
 const allocations=routes.map(({group,site,e})=>({group,site,flow:e.original-e.cap,routeCapacity:e.original}));
 const groupRows=groups.map((g,i)=>({group:g.id,demand:g.demand,floor:g.floor,served:supply[i].original-supply[i].cap,unserved:g.demand-(supply[i].original-supply[i].cap)}));
 const siteRows=sites.map((s,j)=>({site:s.id,capacity:s.capacity,used:receive[j].original-receive[j].cap,unused:receive[j].cap}));
 for(const g of groupRows){check(g.served>=0&&g.served<=g.demand,"group bound");check(!floorFeasible||g.served>=g.floor,"floor lost");check(allocations.filter(a=>a.group===g.group).reduce((a,r)=>a+r.flow,0)===g.served,"group conservation");}
 for(const s of siteRows){check(s.used>=0&&s.used<=s.capacity,"site capacity");check(allocations.filter(a=>a.site===s.site).reduce((a,r)=>a+r.flow,0)===s.used,"site conservation");}
 for(const a of allocations)check(a.flow>=0&&a.flow<=a.routeCapacity,"route bound");
 check(groupRows.reduce((a,g)=>a+g.served,0)===total&&siteRows.reduce((a,s)=>a+s.used,0)===total,"total conservation");
 return {floorFeasible,floorFlow,floorTotal,total,unserved:sum-total,floorCut,finalCut,groupRows,siteRows,allocations,checks};
}

export function scenario(params={}){
 const {hub=100,local=40,remote=35,digital=45,access=1,floor=0,mode="pooled",surge=0}=params;
 const groups=[{id:"urban",demand:90+surge},{id:"town",demand:65+surge},{id:"remote",demand:45+surge}].map(g=>({...g,floor:Math.ceil(g.demand*floor)}));
 const sites=[{id:"hub",capacity:hub},{id:"town",capacity:local},{id:"remote",capacity:remote},{id:"virtual",capacity:digital}];
 const edges=[["urban","hub",130],["town","town",85],["remote","remote",65]];
 if(mode!=="isolated")edges.push(["town","hub",Math.floor(45*access)],["remote","hub",Math.floor(15*access)],["urban","town",25],["remote","town",Math.floor(20*access)]);
 if(mode==="pooled"||mode==="virtual")edges.push(["urban","virtual",45],["town","virtual",35],["remote","virtual",Math.floor(25*access)]);
 return {groups,sites,links:edges.map(([group,site,capacity])=>({group,site,capacity}))};
}

export function principal(){return [
["isolated",{mode:"isolated"}],["pooled_physical",{mode:"physical"}],["pooled",{mode:"pooled"}],["limited_access",{access:.35}],["limited_access_floor",{access:.35,floor:.85}],["full_access_floor",{floor:.85}],["hub_outage",{hub:20,floor:.75}],["virtual_outage",{digital:0,floor:.75}],["remote_outage",{remote:0,floor:.75}],["surge",{surge:20,floor:.75}],["expanded_hub",{hub:160,access:.35,floor:.85}],["expanded_local",{remote:65,local:65,access:.35,floor:.85}],["joint",{hub:130,local:65,remote:60,digital:60,floor:.9}],["all_closed",{hub:0,local:0,remote:0,digital:0,floor:.5}]
].map(([id,params])=>({id,params}));}

export function grid(){const out=[];for(const hub of [60,100,140])for(const local of [25,50,75])for(const remote of [15,35,55])for(const digital of [0,30,60])for(const access of [.35,1])for(const floor of [0,.75,.9]){const params={hub,local,remote,digital,access,floor};out.push({id:`grid-${out.length+1}`,params});}return out;}

export function verify(){
 let checks=0;const check=(x,m)=>{checks++;if(!x)throw Error(m);};
 for(const {params} of principal()){const c=scenario(params),r=solve(c);const unrestricted=solve({...c,groups:c.groups.map(g=>({...g,floor:0}))});check(!r.floorFeasible||r.total===unrestricted.total,"feasible floors preserve max total");check(r.floorFeasible||r.floorFlow<r.floorTotal,"infeasible floor");}
 const base=scenario(),a=solve(base);check(a.total===solve({...base,groups:[...base.groups].reverse(),sites:[...base.sites].reverse(),links:[...base.links].reverse()}).total,"order invariant objective");
 check(solve(scenario({mode:"isolated"})).total<=a.total,"pooling monotonic");
 const c={groups:[{id:"a",demand:2,floor:1},{id:"b",demand:2,floor:2}],sites:[{id:"x",capacity:2},{id:"y",capacity:2}],links:[{group:"a",site:"x",capacity:2},{group:"a",site:"y",capacity:2},{group:"b",site:"x",capacity:2}]};
 check(solve(c).total===4,"rerouting residual arcs");check(solve({...c,sites:[{id:"x",capacity:1},{id:"y",capacity:3}]}).floorFeasible===false,"isolated floor infeasible");
 for(let d1=0;d1<=3;d1++)for(let d2=0;d2<=3;d2++)for(let c1=0;c1<=3;c1++)for(let c2=0;c2<=3;c2++){
 const z={groups:[{id:"a",demand:d1,floor:Math.min(d1,1)},{id:"b",demand:d2,floor:Math.min(d2,1)}],sites:[{id:"x",capacity:c1},{id:"y",capacity:c2}],links:c.links};
 let best=-1;for(let ax=0;ax<=Math.min(d1,2);ax++)for(let ay=0;ay<=Math.min(d1-ax,2);ay++)for(let bx=0;bx<=Math.min(d2,2);bx++)if(ax+ay>=z.groups[0].floor&&bx>=z.groups[1].floor&&ax+bx<=c1&&ay<=c2)best=Math.max(best,ax+ay+bx);
 const r=solve(z);check(r.floorFeasible===(best>=0),"brute force floor");if(best>=0)check(r.total===best,"brute force maximum");}
 for(const invalid of [{...base,links:[...base.links,base.links[0]]},{...base,sites:base.sites.map(s=>({...s,capacity:-1}))},{...base,groups:base.groups.map(g=>({...g,floor:g.demand+1}))}]){let caught=false;try{solve(invalid)}catch{caught=true}check(caught,"invalid rejected");}
 return checks;
}

export function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>String(r[k])).join(",")).join("\n")+"\n";}
