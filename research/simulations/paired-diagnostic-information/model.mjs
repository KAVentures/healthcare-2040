function check(x,m){if(!x)throw Error(m)}

function frac(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0&&x<=1}

function near(a,b){return Math.abs(a-b)<1e-10}

function joint(a,b,k){
 check([a,b,k].every(frac),"invalid probability");
 const lo=Math.max(0,a+b-1),hi=Math.min(a,b),both=lo+k*(hi-lo);
 return {both,baseline_only:a-both,augmented_only:b-both,neither:1-a-b+both};
}

function stratum(c,s){
 check(frac(c.weight)&&frac(c.baseline)&&frac(c.augmented)&&frac(c.coverage)&&frac(c.overlap)&&frac(s.resolution)&&frac(s.capacity),"invalid input");
 // Availability is assumed independent of paired correctness within each stratum.
 const j=joint(c.baseline,c.augmented,c.overlap),w=c.weight,v=c.coverage;
 const discordant=w*v*(j.baseline_only+j.augmented_only);
 // An abstract independent reference resolver can restore correctness on discordant pairs.
 // The assumption is deliberately idealized: the unresolved cases follow the augmented output.
 const reviewed=discordant*s.capacity;
 const gain=w*v*(j.augmented_only-j.baseline_only)+w*v*j.baseline_only*s.capacity*s.resolution;
 return {weight:w,baseline_correct:w*c.baseline,augmented_correct:w*c.baseline+gain,available:w*v,discordant,reviewed,unreviewed:discordant-reviewed,helped:w*v*j.augmented_only,harmed:w*v*j.baseline_only*(1-s.capacity*s.resolution),joint_error:w*v*j.neither};
}

function run(c,s){
 check(Array.isArray(c.groups)&&c.groups.length>0&&near(c.groups.reduce((n,g)=>n+g.weight,0),1),"group weights");
 const groups=c.groups.map(g=>stratum({...g,coverage:g.coverage*s.coverage_multiplier,overlap:s.overlap},s));
 const result={};for(const k of Object.keys(groups[0]))result[k]=groups.reduce((n,g)=>n+g[k],0);
 result.increment=result.augmented_correct-result.baseline_correct;
 check(near(result.increment,result.helped-result.harmed),"paired gain identity");
 check(result.augmented_correct>=-1e-10&&result.augmented_correct<=1+1e-10,"correctness bound");
 check(result.reviewed<=result.discordant+1e-10,"capacity");
 return {...result,groups};
}

function summary(c,s){const {groups,...z}=run(c,s);return {scenario:s.id,coverage_multiplier:s.coverage_multiplier,overlap:s.overlap,capacity:s.capacity,resolution:s.resolution,...z,group_A_correct:groups[0].augmented_correct/groups[0].weight,group_B_correct:groups[1].augmented_correct/groups[1].weight}}

function grid(c){
 const rows=[];
 for(const coverage_multiplier of [.25,.5,.75,1])for(const overlap of [0,.25,.5,.75,1])for(const capacity of [0,.25,.5,.75,1])for(const resolution of [0,.5,1]){
  const r=summary(c,{id:"grid",coverage_multiplier,overlap,capacity,resolution});delete r.scenario;rows.push(r)
 }return rows;
}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>typeof r[k]==="number"?Number(r[k].toFixed(9)).toString():String(r[k])).join(",")).join("\n")+"\n"}

function verify(c){let n=0;const ck=(x,m)=>{check(x,m);n++};
 for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)for(let k=0;k<=10;k++){
  const j=joint(a/10,b/10,k/10);ck(Object.values(j).every(x=>x>=-1e-10),"nonnegative cells");ck(near(Object.values(j).reduce((u,v)=>u+v,0),1),"joint mass");ck(near(j.both+j.baseline_only,a/10),"baseline marginal");ck(near(j.both+j.augmented_only,b/10),"augmented marginal");
 }
 for(const s of c.scenarios){const z=summary(c,s);ck(near(z.increment,z.helped-z.harmed),"paired balance");ck(z.reviewed<=z.discordant+1e-10,"review bound")}
 const s=c.scenarios[0],none=summary(c,{...s,coverage_multiplier:0});ck(near(none.increment,0)&&near(none.discordant,0),"no source");
 const a=summary(c,{...s,overlap:0,capacity:0}),b=summary(c,{...s,overlap:1,capacity:0});ck(near(a.increment,b.increment),"marginal gain invariant without resolution");ck(a.discordant>=b.discordant,"overlap changes disagreement");
 const full=summary(c,{...s,capacity:1,resolution:1});ck(near(full.harmed,0),"ideal rescue");
 const rows=grid(c);ck(rows.length===300,"grid size");for(const r of rows){ck(near(r.increment,r.helped-r.harmed),"grid balance");ck(r.augmented_correct<=1+1e-10&&r.augmented_correct>=0,"grid bounds")}
 let invalid=false;try{joint(.5,.5,2)}catch(e){invalid=true}ck(invalid,"bad overlap");return n;
}
export {joint,run,summary,grid,csv,verify};
