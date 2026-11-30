// Synthetic educational mechanisms only.
function check(x,msg){if(!x)throw Error(msg)}

function fraction(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0&&x<=1}

function nn(x){return typeof x==="number"&&Number.isFinite(x)&&x>=0}

function nextSkill(k,d,g){check([k,d,g].every(fraction),"invalid skill inputs");return k*(1-d)+(1-k*(1-d))*g}

function gain(lambda,e){check(nn(lambda)&&nn(e),"invalid learning inputs");return -Math.expm1(-lambda*e)}

function equilibrium(d,g){check(fraction(d)&&fraction(g),"invalid inputs");const z=d+g-d*g;return z?g/z:null}

function requiredEffort(q,d,lambda){check(fraction(q)&&fraction(d)&&nn(lambda),"invalid floor");if(q===0||d===0)return 0;if(q===1||lambda===0)return null;return -Math.log1p(-d*q/(1-q+d*q))/lambda}

function assisted(k,r,h,a){check([k,r,h,a].every(fraction),"invalid proxy");const p=k*(1-h)+(1-k)*r;return {available:p,mixed:(1-a)*k+a*p}}

function run(c,s){
 check(Number.isSafeInteger(c.months)&&c.months>0&&c.months<=1200,"invalid horizon");
 check(Array.isArray(c.domains)&&c.domains.length>0&&new Set(c.domains.map(d=>d.id)).size===c.domains.length,"invalid domains");
 check(nn(s.budget)&&fraction(s.independent_share)&&fraction(s.transfer_multiplier)&&fraction(s.availability)&&nn(s.decay_multiplier),"invalid scenario");
 check(Number.isSafeInteger(s.outage_start)&&Number.isSafeInteger(s.outage_end)&&s.outage_start>=1&&s.outage_end>=s.outage_start,"invalid outage");
 for(const w of [s.independent_weights,s.guided_weights])check(Array.isArray(w)&&w.length===c.domains.length&&w.every(fraction)&&Math.abs(w.reduce((a,b)=>a+b,0)-1)<1e-10,"invalid weights");
 for(const d of c.domains)check(typeof d.id==="string"&&d.id.length&&[d.initial,d.decay,d.transfer,d.rescue,d.induced,d.floor].every(fraction)&&nn(d.lambda)&&d.decay*s.decay_multiplier<=1,"invalid domain");
 const k=c.domains.map(d=>d.initial),rows=[];
 for(let m=1;m<=c.months;m++){
  const outage=m>=s.outage_start&&m<=s.outage_end,availability=outage?0:s.availability;let allocated=0;
  for(let i=0;i<c.domains.length;i++){
   const d=c.domains[i],a=s.budget*s.independent_share*s.independent_weights[i],b=s.budget*(1-s.independent_share)*s.guided_weights[i],transfer=d.transfer*s.transfer_multiplier,e=a+transfer*b,decay=d.decay*s.decay_multiplier,g=gain(d.lambda,e),previous=k[i];
   k[i]=nextSkill(previous,decay,g);allocated+=a+b;const p=assisted(k[i],d.rescue,d.induced,availability);
   check(fraction(k[i])&&fraction(p.available)&&fraction(p.mixed),"state bounds");
   rows.push({scenario:s.id,month:m,domain:d.id,outage,availability,independent:a,guided:b,effective:e,decay,gain:g,previous,retained:k[i],assisted_available:p.available,availability_weighted:p.mixed,illustrative_floor:d.floor,meets_floor:k[i]>=d.floor});
  }check(Math.abs(allocated-s.budget)<1e-8,"practice budget");
 }return rows;
}

function summarize(rows){const month=rows.at(-1).month,last=rows.filter(r=>r.month===month),avg=(a,k)=>a.reduce((n,r)=>n+r[k],0)/a.length,outage=rows.filter(r=>r.outage);return {scenario:rows[0].scenario,terminal_independent_mean:avg(last,"retained"),terminal_minimum:Math.min(...last.map(r=>r.retained)),terminal_assisted_mean:avg(last,"assisted_available"),terminal_availability_weighted_mean:avg(last,"availability_weighted"),terminal_domains_below_floor:last.filter(r=>!r.meets_floor).length,domain_months_below_floor:rows.filter(r=>!r.meets_floor).length,outage_mean:outage.length?avg(outage,"availability_weighted"):null}}

function grid(c){const b=c.scenarios.find(s=>s.id==="structured");check(b,"missing baseline");const out=[];for(const budget of [4,8,12,16])for(const independent_share of [.1,.3,.5,.7,.9,1])for(const transfer_multiplier of [.2,.5,.8,1])for(const decay_multiplier of [.5,1,1.5,2])for(const rare_weight of [.15,.3]){
 const s={...b,id:"grid",budget,independent_share,transfer_multiplier,decay_multiplier,independent_weights:[(1-rare_weight)*.6,rare_weight,(1-rare_weight)*.4]};
 const r=summarize(run(c,s));delete r.scenario;out.push({budget,independent_share,transfer_multiplier,decay_multiplier,rare_weight,...r})}return out}

function inverse(c){const rows=[];for(const d of c.domains)for(const decay_multiplier of [.5,1,1.5,2])for(const floor of [.5,.6,.7,.8,.9])rows.push({domain:d.id,decay_multiplier,floor,required_effective_effort:requiredEffort(floor,d.decay*decay_multiplier,d.lambda)});return rows}

function csv(rows){const keys=Object.keys(rows[0]);return keys.join(",")+"\n"+rows.map(r=>keys.map(k=>r[k]===null?"":typeof r[k]==="number"?r[k].toFixed(8):String(r[k])).join(",")).join("\n")+"\n"}

function verify(c){let n=0;const ck=(x,msg)=>{check(x,msg);n++};
 ck(nextSkill(.5,0,0)===.5,"no change");ck(nextSkill(.5,1,0)===0,"full decay");ck(nextSkill(.5,.4,1)===1,"full learning");ck(equilibrium(0,0)===null,"nonunique");ck(requiredEffort(1,.1,.2)===null,"unattainable");ck(requiredEffort(.5,0,.2)===0,"no decay");ck(assisted(.6,.5,.1,0).mixed===.6,"outage");
 for(const d of [.01,.05,.1,.2,.4])for(const q of [.2,.4,.6,.8,.95])for(const l of [.01,.05,.2]){const e=requiredEffort(q,d,l),g=gain(l,e);ck(Math.abs(nextSkill(q,d,g)-q)<1e-10,"floor inversion");ck(Math.abs(equilibrium(d,g)-q)<1e-10,"fixed point");ck(nextSkill(q,d,gain(l,e*.5))<q,"below effort")}
 for(const s of c.scenarios){const rows=run(c,s);ck(rows.length===c.months*c.domains.length,"row count");for(const r of rows){ck(Math.abs(r.retained-nextSkill(r.previous,r.decay,r.gain))<1e-12,"recurrence");if(r.outage)ck(r.retained===r.availability_weighted,"outage proxy")}}
 let rejected=false;try{run(c,{...c.scenarios[0],independent_share:2})}catch(e){rejected=true}ck(rejected,"bad share");return n}
export {nextSkill,gain,equilibrium,requiredEffort,assisted,run,summarize,grid,inverse,csv,verify};
