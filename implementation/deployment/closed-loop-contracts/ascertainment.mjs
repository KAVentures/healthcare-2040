// Finite-roster accounting; no sample representativeness or clinical estimate assumed.
export function assertModel(c,m){if(!c)throw new Error(m)}

export function validCount(n){return Number.isSafeInteger(n)&&n>=0}

export function ratio(a,b){return b?a/b:null}

export function range(a,b){return [a,b]}

export function ascertain(strata){
 assertModel(Array.isArray(strata)&&strata.length>0,"strata required");
 const seen=new Set(), totals={population:0,flagged:0,reviewed:0,knownEligible:0,knownIneligible:0,knownCompleted:0,knownNotCompleted:0,unknownOutcomeEligible:0,unknownEligibility:0,flagEligible:0,flagUnknown:0,unflagEligible:0,unflagUnknown:0,unknownFlagEligible:0,unknownFlagUnknown:0};
 for(const s of strata){
  assertModel(s&&typeof s.id==="string"&&s.id.length&&!seen.has(s.id),"unique stratum required");seen.add(s.id);
  assertModel(["flagged","unflagged","flag-unknown"].includes(s.flag),"invalid flag state");
  for(const k of ["population","reviewed","eligible","ineligible","completed","notCompleted","outcomeUnknown"])assertModel(validCount(s[k]),"invalid "+k);
  assertModel(s.reviewed<=s.population,"review outside roster");
  assertModel(s.eligible+s.ineligible<=s.reviewed,"adjudication outside reviewed");
  assertModel(s.completed+s.notCompleted+s.outcomeUnknown===s.eligible,"outcome denominator mismatch");
  const unknown=s.population-s.eligible-s.ineligible;
  const prefix=s.flag==="flagged"?"flag":s.flag==="unflagged"?"unflag":"unknownFlag";
  totals.population+=s.population;totals.reviewed+=s.reviewed;totals.knownEligible+=s.eligible;totals.knownIneligible+=s.ineligible;
  totals.knownCompleted+=s.completed;totals.knownNotCompleted+=s.notCompleted;totals.unknownOutcomeEligible+=s.outcomeUnknown;totals.unknownEligibility+=unknown;
  totals[prefix+"Eligible"]+=s.eligible;totals[prefix+"Unknown"]+=unknown;
  if(s.flag==="flagged")totals.flagged+=s.population;
 }
 const t=totals, eligibleMin=t.knownEligible,eligibleMax=t.knownEligible+t.unknownEligibility;
 // Logical worst-case bounds without representativeness assumptions.
 // If no person is known or potentially eligible, the denominator is undefined.
 const completion=eligibleMax?[
  t.knownCompleted/eligibleMax,
  (t.knownCompleted+t.unknownOutcomeEligible+t.unknownEligibility)/eligibleMax
 ]:null;
 // When eligibility may be zero, the bounds are conditional on nonempty actual eligible set.
 // For eligible known non-flagged cases, sensitivity is worst when all unknown other strata are eligible.
 const dMin=t.flagEligible+t.unflagEligible+t.unknownFlagEligible+t.unflagUnknown+t.unknownFlagUnknown;
 const dMax=t.flagEligible+t.flagUnknown+t.unflagEligible+t.unknownFlagEligible;
 // flag-unknown is not counted as known system detection; sensitivity range refers to documented flags.
 const detectionMin=eligibleMax?(dMin?t.flagEligible/dMin:1):null;
 const detectionMax=eligibleMax?(dMax?(t.flagEligible+t.flagUnknown)/dMax:0):null;
 const flagPPV=t.flagged?[t.flagEligible/t.flagged,(t.flagEligible+t.flagUnknown)/t.flagged]:null;
 assertModel(!completion||completion[0]<=completion[1],"completion bound inversion");
 assertModel(detectionMin===null||detectionMin<=detectionMax,"detection bound inversion");
 return {totals:t,eligibleRange:[eligibleMin,eligibleMax],completionRange:completion,documentedDetectionRange:eligibleMax?[detectionMin,detectionMax]:null,flagEligibilityRange:flagPPV,reviewCoverage:ratio(t.reviewed,t.population),knownEligibilityCoverage:ratio(t.knownEligible+t.knownIneligible,t.population),knownOutcomeAmongKnownEligible:ratio(t.knownCompleted+t.knownNotCompleted,t.knownEligible),knownCompletionAmongKnownEligible:ratio(t.knownCompleted,t.knownEligible),denominatorMayBeEmpty:eligibleMin===0,interpretation:"Finite roster logical bounds conditional on a nonempty eligible population. No weighting, sampling inference, clinical risk estimate or causal comparison."};
}

export function pairDifference(a,b){
 assertModel(a&&b&&"completionRange" in a&&"completionRange" in b,"reports required");
 return {completionDifference:a.completionRange&&b.completionRange?[b.completionRange[0]-a.completionRange[1],b.completionRange[1]-a.completionRange[0]]:null,documentedDetectionDifference:a.documentedDetectionRange&&b.documentedDetectionRange?[b.documentedDetectionRange[0]-a.documentedDetectionRange[1],b.documentedDetectionRange[1]-a.documentedDetectionRange[0]]:null,interpretation:"Descriptive logical identification region, not a confidence interval or causal effect."};
}

export function enumerateTiny(strata){
 // Exhaustive truth assignments for at most 12 unknown eligibility/outcome states.
 // Each uncertain eligibility unit is either not eligible, eligible and completed, or eligible and not completed.
 const base=ascertain(strata),t=base.totals;
 assertModel(t.unknownEligibility+t.unknownOutcomeEligible<=12,"tiny verifier only");
 const states=[];
 for(const s of strata){
  for(let i=0;i<s.population-s.eligible-s.ineligible;i++)states.push({type:"eligibility",flag:s.flag});
  for(let i=0;i<s.outcomeUnknown;i++)states.push({type:"outcome",flag:s.flag});
 }
 let lo=Infinity,hi=-Infinity,dl=Infinity,dh=-Infinity,count=0;
 function visit(i,eligible,completed,flagged){
  if(i===states.length){
   if(!eligible)return;
   count++;lo=Math.min(lo,completed/eligible);hi=Math.max(hi,completed/eligible);
   dl=Math.min(dl,flagged/eligible);dh=Math.max(dh,flagged/eligible);return;
  }
  const s=states[i];
  if(s.type==="outcome"){visit(i+1,eligible,completed,flagged);visit(i+1,eligible,completed+1,flagged);return}
  visit(i+1,eligible,completed,flagged);
  const f=Number(s.flag==="flagged");
  visit(i+1,eligible+1,completed,flagged+f);
  visit(i+1,eligible+1,completed+1,flagged+f);
 }
 visit(0,t.knownEligible,t.knownCompleted,t.flagEligible);
 return {count,completion:count?[lo,hi]:null,detection:count?[dl,dh]:null};
}

export function syntheticGrid(){
 const scenarios=[];
 for(const coverage of [0,25,50,75,100])for(const flagFraction of [10,30,50])for(const eligibilityFlag of [20,60,90])for(const eligibilityOther of [5,20,50])for(const outcomeCoverage of [25,75,100])for(const trueCompletion of [20,60,90]){
  const n=1000,flagged=n*flagFraction/100,other=n-flagged;
  // Fictional adjudication allocation and outcome observations. The underlying
  // invented truth is not used in ascertain(), only for fixture verification.
  const truth=[];
  for(const [id,flag,pop,elig] of [["p","flagged",flagged,eligibilityFlag],["n","unflagged",other,eligibilityOther]]){
   const allEligible=Math.floor(pop*elig/100);
   const reviewed=Math.floor(pop*coverage/100);
   const knownEligible=Math.floor(allEligible*coverage/100),knownIneligible=reviewed-knownEligible;
   const actualCompleted=Math.floor(allEligible*trueCompletion/100);
   const knownCompleted=Math.floor(actualCompleted*coverage*outcomeCoverage/10000);
   const knownNotCompleted=Math.floor((allEligible-actualCompleted)*coverage*outcomeCoverage/10000);
   const outcomeUnknown=knownEligible-knownCompleted-knownNotCompleted;
   truth.push({id,flag,population:pop,reviewed,eligible:knownEligible,ineligible:knownIneligible,completed:knownCompleted,notCompleted:knownNotCompleted,outcomeUnknown,allEligible,actualCompleted});
  }
  const report=ascertain(truth);
  const e=truth.reduce((s,x)=>s+x.allEligible,0),completed=truth.reduce((s,x)=>s+x.actualCompleted,0);
  scenarios.push({coverage,flagFraction,eligibilityFlag,eligibilityOther,outcomeCoverage,trueCompletion,truth:{eligible:e,completion:completed/e,detection:truth[0].allEligible/e},report});
 }
 return scenarios;
}
