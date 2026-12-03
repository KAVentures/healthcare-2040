// Descriptive arithmetic on published aggregates. No pooling or clinical inference.
import {requireThat,nat} from "./ledger.mjs";
const finite=x=>typeof x==="number"&&Number.isFinite(x);
const sum=xs=>xs.reduce((a,b)=>a+b,0);
export function validateExtraction(x){
 requireThat(x?.schema==="hc2040-service-continuity/0.1","wrong extraction");
 const {adjacentED:a,eventStudy:e,lab:l,incidentReports:i,guidance:g}=x;
 requireThat([a.source,e.source,l.source,i.source,g.source].join(",")==="E513,E514,E515,E516,E517","unexpected source identity");
 requireThat(nat(a.periodDays)&&a.periodDays>0&&a.measures.length===8&&new Set(a.measures.map(z=>z.id)).size===a.measures.length,"ED roster");
 for(const z of a.measures)requireThat(finite(z.before)&&z.before>0&&finite(z.during)&&z.during>=0&&finite(z.reportedRelativeChange)&&typeof z.unit==="string","ED measure");
 requireThat(e.contrasts.length===4,"event-study contrasts");
 for(const z of e.contrasts)requireThat(nat(z.week)&&z.week>0&&finite(z.percent)&&z.ci.length===2&&z.ci.every(finite)&&z.ci[0]<=z.percent&&z.percent<=z.ci[1],"event-study measure");
 requireThat(l.rows.length===l.reportedTestTypes&&new Set(l.rows.map(z=>z.id)).size===l.rows.length,"lab test roster");
 for(const z of l.rows)requireThat(nat(z.normal)&&nat(z.downtime)&&finite(z.percent)&&typeof z.markedSignificant==="boolean","laboratory row");
 requireThat(l.rows.filter(z=>z.percent>0).length===l.reportedDelayedTypes&&l.rows.filter(z=>z.markedSignificant).length===l.reportedSignificantDelayedTypes,"laboratory reconciliation");
 requireThat([i.allReports,i.identifiedDowntimeReports,i.labReports,i.medicationReports,i.procedureAbsentOrNotFollowed,i.procedureSuccessfullyExecuted].every(nat)&&i.allReports>0&&i.identifiedDowntimeReports>0&&i.identifiedDowntimeReports<=i.allReports,"report denominators");
 requireThat([i.labReports,i.medicationReports,i.procedureAbsentOrNotFollowed,i.procedureSuccessfullyExecuted].every(z=>z<=i.identifiedDowntimeReports),"report count");
 requireThat(i.procedureAbsentOrNotFollowed+i.procedureSuccessfullyExecuted<=i.identifiedDowntimeReports,"procedure counts");
 requireThat(a.clinicalHarm===null&&e.clinicalHarm===null&&l.actualReportingTime===null&&l.clinicalHarm===null&&i.clinicalIncidence===null&&g.underlyingPdfAppraised===false,"unknown evidence must remain unknown");
 return x;
}
export function summarizeEvidence(x){
 validateExtraction(x);
 const a=x.adjacentED,l=x.lab,i=x.incidentReports;
 return {adjacentED:{source:a.source,measures:a.measures.map(z=>({...z,rawChange:z.during-z.before,derivedRelativeChange:100*(z.during/z.before-1)})),clinicalHarm:null},
  eventStudy:{source:x.eventStudy.source,contrasts:x.eventStudy.contrasts,rawDisplacedVisits:null,clinicalHarm:null},
  lab:{source:l.source,normalRecordedTests:sum(l.rows.map(z=>z.normal)),downtimeRecordedTests:sum(l.rows.map(z=>z.downtime)),testTypes:l.rows.length,positiveContrasts:l.rows.filter(z=>z.percent>0).length,markedSignificant:l.rows.filter(z=>z.markedSignificant).length,
   simpleUnweightedMeanPercent:sum(l.rows.map(z=>z.percent))/l.rows.length,reportedMeanRelativeDelayPercent:l.reportedMeanRelativeDelayPercent,
   actualReportingTime:null,clinicalHarm:null,causalInference:false},
  incidentReports:{source:i.source,reportFraction:i.identifiedDowntimeReports/i.allReports,labFraction:i.labReports/i.identifiedDowntimeReports,medicationFraction:i.medicationReports/i.identifiedDowntimeReports,
   procedureAbsentOrNotFollowedFraction:i.procedureAbsentOrNotFollowed/i.identifiedDowntimeReports,procedureSuccessfullyExecutedFraction:i.procedureSuccessfullyExecuted/i.identifiedDowntimeReports,
   remainingProcedureRecords:i.identifiedDowntimeReports-i.procedureAbsentOrNotFollowed-i.procedureSuccessfullyExecuted,
   figureCategoryCount:i.figureCategoryCount,clinicalIncidence:null},
  clinicalAuthorization:false};
}
