// Research-only arithmetic. No translation, clinical instructions or patient data.
export const need=(v,m)=>{if(!v)throw Error(m)};
export const nat=x=>Number.isSafeInteger(x)&&x>=0;
const finite=x=>typeof x==="number"&&Number.isFinite(x);
const distinct=x=>new Set(x).size===x.length;
const pct=x=>finite(x)&&x>=0&&x<=100;
export function bounds(n,p,q){
 need([n,p,q].every(nat)&&p<=n&&q<=n-p,"invalid counts");
 return {n,positive:p,negative:q,unknown:n-p-q,range:n?[p/n,(n-q)/n]:null};
}
export function difference(a,b){
 need(a.range&&b.range,"nonempty cohorts required");
 return [b.range[0]-a.range[1],b.range[1]-a.range[0]];
}
export function marginReadout([point,lower,upper],margin){
 need([point,lower,upper,margin].every(finite)&&lower<=point&&point<=upper&&margin>0,"invalid interval");
 return {point,lower,upper,margin,state:upper<margin?"displayed-upper-below-margin":lower>margin?"displayed-lower-above-margin":upper===margin||lower===margin?"displayed-boundary":"crosses-margin",clinicalSafetyEstablished:false};
}
export function summarize(x){
 need(x?.schema==="hc2040-language-access/0.1","invalid extraction");
 const {historical:h,comparison:c,professional:p,later:l,interpretation:i,errors:e}=x;
 need([h.source,c.source,p.source,l.source,i.source,e.source].join(",")==="E526,E527,E528,E529,E530,E531","source mismatch");
 need(nat(h.sentences)&&h.sentences>0&&nat(h.sets)&&h.sets>0,"historical denominator");
 for(const y of h.rows)need(nat(y.errors)&&nat(y.potentialHarm)&&y.potentialHarm<=y.errors&&y.errors<=h.sentences,"historical count");
 need(c.sets===50&&c.sentences===316&&c.rows.length===6&&distinct(c.rows.map(y=>y.language+":"+y.tool)),"comparison roster");
 for(const y of c.rows)need([y.sentenceAccuracy,y.setError,y.setPotentialHarm].every(pct)&&y.setPotentialHarm<=y.setError,"comparison percentages");
 need(p.sets===34&&p.sections===148&&p.domains.length===4&&p.rows.length===4&&p.differenceDirection==="professional minus AI","professional roster");
 need(l.sets*3*3===l.translations&&l.numericIntervals===null,"later study");
 need(i.arms.length===2&&i.arms.reduce((n,a)=>n+a.assigned,0)===i.enrolled&&i.enrolled<=i.approached,"participant reconciliation");
 for(const a of i.arms)need([a.assigned,a.survey,a.diagnosisKnown,a.correct,a.lapses].every(nat)&&a.correct<=a.diagnosisKnown&&a.diagnosisKnown<=a.survey&&a.survey<=a.assigned&&a.lapses<=a.survey,"outcome denominator");
 need(e.professional+e.adHoc+e.none===e.encounters&&pct(e.potentialConsequencePercent),"error roster");
 need(x.actualPatientHarm===null&&x.pooledEffect===null,"unknown evidence");
 const arms=i.arms.map(a=>({...a,surveyFraction:a.survey/a.assigned,observedDiagnosisFraction:a.correct/a.diagnosisKnown,allAssignedDiagnosis:bounds(a.assigned,a.correct,a.diagnosisKnown-a.correct),observedLapseFraction:a.lapses/a.survey}));
 return {historical:{source:h.source,rows:h.rows.map(y=>({...y,sentenceErrorFraction:y.errors/h.sentences,potentialHarmPerSentence:y.potentialHarm/h.sentences,potentialHarmPerError:y.potentialHarm/y.errors}))},
 comparison:{source:c.source,rows:c.rows.map(y=>({...y,setErrorMinusSentenceErrorPP:y.setError-(100-y.sentenceAccuracy)})),independentSentenceAssumption:false},
 professional:{source:p.source,rows:p.rows.map(y=>{need(y.values.length===p.domains.length,"domain roster");return {language:y.language,domains:y.values.map((v,j)=>({domain:p.domains[j],...marginReadout(v,p.margin)}))}})},
 later:{source:l.source,translations:l.translations,margin:l.margin,numericIntervals:null,noninferiorityReported:l.noninferiorityReported},
 interpretation:{source:i.source,arms,observedVideoMinusTelephone:arms[1].observedDiagnosisFraction-arms[0].observedDiagnosisFraction,conditionalAllAssignedDifference:difference(arms[0].allAssignedDiagnosis,arms[1].allAssignedDiagnosis)},
 errors:{source:e.source,encounters:e.encounters,reportedErrors:e.errors,potentialConsequencePercent:e.potentialConsequencePercent,patientIncidence:null},
 actualPatientHarm:null,pooledEffect:null,clinicalAuthorization:false};
}
