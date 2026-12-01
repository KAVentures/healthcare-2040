// Research inventory validation. Deliberately no cross-study model ranking.
export function validate(data, knownSources = null) {
  const issues = [];
  if (data?.schemaVersion !== 1 || !Array.isArray(data.records)) return ["Invalid register"];
  const ids = new Set();
  for (const record of data.records) {
    const prefix = record.id || "(missing id)";
    const check = (condition, message) => { if (!condition) issues.push(prefix + ": " + message); };
    check(/^EV\d{3}$/.test(record.id), "invalid identifier");
    check(!ids.has(record.id), "duplicate identifier"); ids.add(record.id);
    check(/^E\d+$/.test(record.source), "invalid source");
    if (knownSources) check(knownSources.has(record.source), "unregistered source");
    for (const field of ["family","access","locator","design","configuration","setting","reviewStatus"])
      check(typeof record[field] === "string" && record[field].trim().length > 0, "missing " + field);
    check(["benchmark","simulated-clinician-performance","clinical-outcome"].includes(record.evidenceClass), "unknown evidence class");
    check(record.clinicalOutcome === (record.evidenceClass === "clinical-outcome"), "clinical outcome classification inconsistent");
    check(typeof record.snapshotKnown === "boolean", "snapshot status missing");
    for (const field of ["publicationDate","evaluationDate"])
      check(record[field] === null || typeof record[field] === "string", "invalid " + field);
    check(Array.isArray(record.limitations) && record.limitations.length > 0, "limitations required");
    check(Array.isArray(record.metrics), "metrics missing");
    const keys = new Set();
    for (const metric of Array.isArray(record.metrics) ? record.metrics : []) {
      const key = metric.panel + "|" + metric.metric;
      check(!keys.has(key), "duplicate metric " + key); keys.add(key);
      check(typeof metric.panel === "string" && typeof metric.metric === "string", "metric context missing");
      check(["higher","lower"].includes(metric.direction), "metric direction missing");
      check(Number.isInteger(metric.n) && metric.n > 0, "invalid panel size");
      check(typeof metric.unit === "string", "metric unit missing");
      const values = Object.entries(metric.values || {});
      check(values.length >= 2, "comparison requires multiple reported values");
      for (const [label, value] of values) {
        check(Number.isFinite(value) && value >= 0, "invalid value " + label);
        if (metric.unit === "percent") check(value <= 100, "percentage outside range");
        if (metric.denominators) {
          const n = metric.denominators[label];
          check(Number.isInteger(n) && n > 0 && value <= n, "invalid event denominator " + label);
        }
      }
      if (metric.denominators) check(Object.values(metric.denominators).reduce((a,b)=>a+b,0) === metric.n, "endpoint denominator mismatch");
      for (const effect of [metric.effect, ...(metric.effects || [])].filter(Boolean))
        check([effect.lower,effect.estimate,effect.upper].every(Number.isFinite) && effect.lower <= effect.estimate && effect.estimate <= effect.upper, "invalid effect interval");
    }
  }
  return issues;
}
export function summarize(data) {
  const counts = {};
  for (const record of data.records) counts[record.evidenceClass] = (counts[record.evidenceClass] || 0) + 1;
  return {records:data.records.length, families:new Set(data.records.map(r=>r.family)).size, byEvidenceClass:counts,
    clinicalOutcomeRecords:data.records.filter(r=>r.clinicalOutcome).length,
    exactSnapshotKnown:data.records.filter(r=>r.snapshotKnown).length,
    missingEvaluationDate:data.records.filter(r=>r.evaluationDate===null).map(r=>r.id),
    missingPublicationDate:data.records.filter(r=>r.publicationDate===null).map(r=>r.id),
    scorelessRecords:data.records.filter(r=>r.metrics.length===0).map(r=>r.id),
    metrics:data.records.reduce((n,r)=>n+r.metrics.length,0)};
}
export function withinPanel(data, id, panel, metricName, left, right) {
  const record = data.records.find(r=>r.id===id);
  if (!record) throw new Error("Unknown evaluation");
  const metric = record.metrics.find(m=>m.panel===panel && m.metric===metricName);
  if (!metric) throw new Error("Unknown within-study panel/metric");
  if (left===right || !Object.hasOwn(metric.values,left) || !Object.hasOwn(metric.values,right)) throw new Error("Require two distinct reported labels");
  return {id,panel,metric:metricName,unit:metric.unit,left,right,arithmeticDifference:metric.values[left]-metric.values[right],
    interpretation:"Descriptive difference in one reported panel; not a new effect estimate, significance test, matched-configuration claim, clinical ranking, or authorization."};
}
