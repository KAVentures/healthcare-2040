// Structural extraction checks. Never assigns scientific certainty or performs meta-analysis.
const id=x=>typeof x==="string"&&x.length>0;
const arr=Array.isArray;
const num=x=>typeof x==="number"&&Number.isFinite(x);
const int=x=>Number.isSafeInteger(x)&&x>=0;
const check=(v,m)=>{if(!v)throw Error(m)};
const unique=(xs,label)=>{check(new Set(xs).size===xs.length,"Duplicate "+label);return xs};
function validate(d,registeredSources){
 check(d.schema===1&&id(d.id)&&/^\d{4}-\d{2}-\d{2}$/.test(d.date)&&id(d.question)&&id(d.scope)&&id(d.synthesis),"Header");
 check(d.search&&id(d.search.engine)&&arr(d.search.queries)&&d.search.queries.length>0&&d.search.queries.every(id)&&id(d.search.limitations),"Search provenance");
 check(arr(d.reports)&&arr(d.trials)&&arr(d.context),"Extraction arrays");
 const byReport=new Map();
 for(const x of d.reports){
  check(id(x.id)&&!byReport.has(x.id)&&id(x.family)&&id(x.reason)&&id(x.sections),"Report identity or provenance");
  check(/^https:\/\//.test(x.locator),"Missing report locator");
  check(["include","context-only","related-only","exclude","defer"].includes(x.decision),"Invalid disposition");
  check(["primary-trial","review","related-report","development","qualitative"].includes(x.role),"Invalid report role");
  check(["primary-html","abstract-only","indexed-only","unavailable"].includes(x.access),"Invalid access status");
  if(x.source!==null)check(registeredSources.has(x.source),"Unknown canonical source "+x.source);
  if(["include","context-only","related-only"].includes(x.decision))check(x.source!==null,"Selected source lacks canonical record");
  if(x.decision==="include")check(x.role==="primary-trial"&&x.access==="primary-html","Primary extraction requires full article HTML in this pilot");
  if(x.decision==="context-only")check(x.role==="review","Context-only review");
  if(x.decision==="related-only")check(x.role==="related-report","Related report classification");
  byReport.set(x.id,x);
 }
 const included=d.reports.filter(x=>x.decision==="include");
 unique(included.map(x=>x.family),"included study family");
 const includedFamilies=new Set(included.map(x=>x.family));
 for(const x of d.reports.filter(x=>x.decision==="related-only"))check(includedFamilies.has(x.family),"Unlinked related report");
 check(d.trials.length===included.length,"Included report extraction coverage");
 unique(d.trials.map(t=>t.report),"trial extraction");
 const armSummaries=[];
 const contrasts=[];
 function interval(c){
  check(["risk-ratio","odds-ratio","percentage-point-difference"].includes(c.metric),"Unsupported metric");
  check([c.estimate,c.lower,c.upper].every(num)&&c.lower<=c.estimate&&c.estimate<=c.upper&&c.confidence===95,"Invalid interval");
  if(c.metric!=="percentage-point-difference")check(c.lower>0,"Ratio interval not positive");
  else check(c.lower>=-100&&c.upper<=100,"Difference interval outside scale");
  check(id(c.locator)&&id(c.interpretation),"Missing contrast provenance");
  const nullValue=c.metric==="percentage-point-difference"?0:1;
  return {nullValue,containsNull:c.lower<=nullValue&&c.upper>=nullValue};
 }
 for(const t of d.trials){
  const rep=byReport.get(t.report);
  check(rep?.decision==="include","Trial not included");
  check(t.trialId===null||id(t.trialId),"Trial registration");
  check([t.country,t.randomizationUnit,t.analysisPopulation,t.period,t.endpoint,t.horizon].every(id)&&int(t.clusters)&&t.clusters>1,"Trial methods");
  check(arr(t.arms)&&t.arms.length>=2&&arr(t.contrasts)&&t.contrasts.length>0,"Trial arms and contrasts");
  check(arr(t.limitations)&&t.limitations.length>=2&&t.limitations.every(id)&&arr(t.reviewQuestions)&&t.reviewQuestions.length>0&&t.reviewQuestions.every(id),"Review limits");
  const arms=new Map();
  for(const a of t.arms){
   check(id(a.id)&&!arms.has(a.id),"Arm identifier");
   check(a.n===null||int(a.n)&&a.n>0,"Arm denominator");
   check(a.events===null||int(a.events)&&a.n!==null&&a.events<=a.n,"Arm events");
   check(a.rate===null||num(a.rate)&&a.rate>=0&&a.rate<=100,"Arm rate");
   check(["reported-raw-percent","adjusted-percent","not-extracted"].includes(a.rateKind),"Rate type");
   if(a.rateKind==="reported-raw-percent"){
    check(a.n!==null&&a.events!==null&&a.rate!==null,"Raw rate requires count and denominator");
    check(Math.abs(a.events/a.n*100-a.rate)<=0.051,"Raw rate inconsistent with counts and one-decimal rounding");
   }else if(a.rateKind==="adjusted-percent")check(a.events===null&&a.rate!==null,"Do not manufacture counts from adjusted rate");
   else check(a.rate===null&&a.events===null,"Unextracted rate must remain unknown");
   arms.set(a.id,a);
   armSummaries.push({report:t.report,source:rep.source,arm:a.id,n:a.n,events:a.events,rate:a.rate,rateKind:a.rateKind});
  }
  for(const c of t.contrasts){
   check(arms.has(c.candidate)&&arms.has(c.reference)&&c.candidate!==c.reference,"Unknown comparison arms");
   check(["reported","reported-adjusted","reported-estimated"].includes(c.kind),"Contrast kind");
   const u=interval(c),a=arms.get(c.candidate),b=arms.get(c.reference);
   const arithmeticDifference=a.events!==null&&b.events!==null?100*(a.events/a.n-b.events/b.n):null;
   contrasts.push({report:t.report,source:rep.source,family:rep.family,endpoint:t.endpoint,horizon:t.horizon,candidate:c.candidate,reference:c.reference,
    metric:c.metric,estimate:c.estimate,lower:c.lower,upper:c.upper,confidence:c.confidence,kind:c.kind,...u,
    rawArithmeticDifferencePercentagePoints:arithmeticDifference,locator:c.locator,interpretation:c.interpretation});
  }
 }
 for(const c of d.context){
  const r=byReport.get(c.report);check(r?.decision==="context-only","Review not context only");
  check(int(c.studies)&&c.studies>0&&int(c.n)&&c.n>0&&id(c.outcome),"Review subset");
  interval(c);
 }
 return {reports:d.reports.length,dispositions:Object.fromEntries(["include","context-only","related-only","exclude","defer"].map(k=>[k,d.reports.filter(x=>x.decision===k).length])),
  primaryStudyFamilies:includedFamilies.size,contrasts,armSummaries,reviewSubsets:d.context.length,notice:"Structural extraction only; no pooled estimate, independent appraisal or certainty rating."};
}
function render(d,registeredSources){
 const v=validate(d,registeredSources);
 const out=["# Extracted comparison ledger","","Date: "+d.date+". "+d.status+".","",d.question,"",
  "**Scope:** "+d.scope,"","## Selected randomized reports","",
  "| Source | Family | Unit | Clusters | Primary or reported follow-up endpoint | Horizon |","|---|---|---|---:|---|---|"];
 for(const t of d.trials){const r=d.reports.find(x=>x.id===t.report);out.push("| ["+r.source+"](../../../evidence/SOURCES.md#"+r.source.toLowerCase()+") | "+r.family+" | "+t.randomizationUnit+" | "+t.clusters+" | "+t.endpoint+" | "+t.horizon+" |")}
 out.push("","## Reported estimates (not pooled)","","| Source | Candidate / comparator | Measure | Estimate (95% interval) | Null in interval |","|---|---|---|---|---|");
 for(const c of v.contrasts)out.push("| "+c.source+" | "+c.candidate+" / "+c.reference+" | "+c.metric+" | "+c.estimate+" ("+c.lower+" to "+c.upper+") | "+(c.containsNull?"yes":"no")+" |");
 out.push("","An interval containing the null is not evidence of equivalence. Reported adjusted contrasts must not be reconstructed from raw percentages. The numeric rows do not establish clinical benefit.","","## Denominator and method review","");
 for(const t of d.trials){const r=d.reports.find(x=>x.id===t.report);out.push("### "+r.source+" — "+r.family,"",t.analysisPopulation+".","",...t.limitations.map(x=>"- "+x),"","Independent review questions:","",...t.reviewQuestions.map(x=>"- "+x),"")}
 out.push("## Candidate decisions","","| Record | Role | Decision | Access | Reason |","|---|---|---|---|---|");
 for(const r of d.reports)out.push("| ["+r.id+"]("+r.locator+") | "+r.role+" | "+r.decision+" | "+r.access+" | "+r.reason+" |");
 out.push("","## Search limitations","",d.search.limitations,"","## Interpretation","",d.synthesis,"","## References","");
 for(const r of d.reports.filter(x=>x.source))out.push("- ["+r.source+"](../../../evidence/SOURCES.md#"+r.source.toLowerCase()+") — [retrieved or indexed record]("+r.locator+"); "+r.sections+".");
 return out.join("\n")+"\n";
}
export {validate,render};
