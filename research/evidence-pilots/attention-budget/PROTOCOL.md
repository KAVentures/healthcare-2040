# Prospective evaluation of attention allocation

**Draft for local approval.** No patient care changes until appropriate governance, clinical authorization and safety review. This is not a recommendation to suppress any particular warning or alter treatment.

## 1. Estimand and comparison

The principal question is whether adding context-aware AI to a well-designed alert service improves timely resolution of independently adjudicated actionable episodes without increasing missed/delayed necessary care, including care unrelated to alerts. Compare usual alerting (A), rule-based reform (B), and identical reform augmented by AI (C). B includes duplicate management, contextual rules and role-specific routing. C may suggest priority but cannot remove the protected safety channel. Use the same indication rubric, restoration pathway, staffing constraints and evaluation in B and C. C versus B tests incremental benefit, B versus A tests ordinary reform. Avoid attributing the entire package effect to the model. The comparator rationale is motivated by existing non-AI studies, not a transferable effect estimate.[^hc-e546][^hc-e549]

## 2. Units and assignment

Randomize at a service or operationally separable clinical-team level where feasible. Shared staff, cross-team queues and shift changes can cause interference; map these before allocation. Include all eligible episodes and independently sample unflagged episodes. Predefine alert episode identity, repeat events, related but distinct clinical changes, time windows, indication definitions and adjudicator rubric. Preserve assignment despite nonadherence. Avoid conditioning on alert delivery, opening, acknowledgment or adherence. If phased design is necessary use the existing [phased rollout protocol](../phased-rollout/PROTOCOL.md); distinguish calendar, exposure and version time.

## 3. Outcome hierarchy

| Domain | Numerator | Denominator | Key balancing consideration |
|---|---|---|---|
| Actionable episodes resolved on time | Independently verified correct action by approved deadline | All adjudicated actionable episodes including unflagged | Missed case ascertainment |
| Time-critical omissions | Required actions not performed within approved interval | All time-critical opportunities | Harm severity, rescue and late action separate |
| Appropriate non-action | Correctly adjudicated non-action | All non-actionable opportunities | Over-alerting, avoid intervention for its own sake |
| Unrelated necessary work | Independently measured timely completion | All sampled unrelated tasks | Displacement across roles and shifts |
| Delayed necessary treatment | Delays attributable or possibly attributable to workflow | All eligible treatment opportunities | Hard-stop bypass and rescue |
| Patient experience | Informed communication and timely human review | All invited, with response and missingness | Non-digital channels and language access |
| Workload | Review, escalation, handover, correction and rework minutes | All assigned opportunities and shifts | Include every affected staff role |
| Harm | Clinically material events, by severity | All eligible episodes and prespecified follow-up | Independent review, missingness, clustering |
| Equity | Each outcome by approved group | Each group denominator | Small cells, access gaps and uncertainty |

Prespecify local clinically meaningful safety margins, minimum observation time and event requirements, multiplicity, sequential monitoring and inferential methods. Select a primary patient-relevant endpoint and safety co-gates; report process endpoints separately. Obtain independent adjudication samples using known selection probabilities with stratification by flag, urgency, channel, shift and group. Record missing/uncertain labels explicitly; report conservative bounds. Do not infer safety from a non-significant difference or from absence of incident reports. Rare-harm uncertainty is addressed in the [safety frontier](../deimplementation/safety-frontier/README.md).

## 4. Operations and transitions

Shadow mode: no visible recommendations; compare with real trajectories. Review discordant cases including missed signals. Assistive mode: suggestions and source context, no automated suppression of protected alerts; maintain existing safety channels. Bounded operational changes require independent evidence gates, verified routing and staffed recovery. Explicitly approve any changed suppression rule. Monitor across shifts and receiving teams. A potentially severe missed-care signal triggers immediate clinical triage and review; pause affected deployment if routing, identity, data freshness, clinical override or response capacity fails. Hard-stop trial experience motivates measuring delay and rescue independently of desired clicks.[^hc-e547][^hc-e548]

At rollback, retain pending episodes and owner acknowledgment; reconcile queue entries against source systems, reissue affected tasks without creating unsafe duplication, record patient communication and verify closure. Do not discard work generated by the previous version. Retain control measures long enough to evaluate rebound. For model changes, preserve configuration, data schema, routing semantics, thresholds and staff training versions.

## 5. Statistical and operational analysis

Estimate assigned-arm effects with cluster-aware intervals and baseline adjustment. Treat repeated events per person and repeated shifts as dependent. Prespecify handling of staff crossover and interference; report both assigned intervention and descriptive exposure. Use measured all-role workload, not alert count times assumed duration alone. Estimate time distribution and tail delay; specify observation and censoring. Separate correct overrides, incorrect overrides, automated suppressions, unobserved episodes and delivery failures. Report absolute event counts, effect scales and subgroup denominators.

Evaluate capacity displacement by tracking unrelated queues before and after each shift; include externally referred tasks, escalation and rework. Measure staff time through approved sampling, not intrusive unnecessary surveillance. Retain patients who could not be contacted or whose care transferred; explicitly identify unknown outcome. Make code, synthetic examples and approved aggregate data reproducible without patient-identifiable records.

## 6. Review and decision

Clinical owner approves task semantics and deadlines; safety lead verifies severe-miss escalation; statistician approves analysis; patient partners approve communication and appeal; service manager verifies staffing and surge capacity; privacy lead approves data flows; independent reviewers examine harms and counterevidence. Record dissent, unresolved defects, review expiry and authority. If incremental AI value is uncertain, retain the simpler comparator; if necessary care cannot be measured or restored, remain research-only.

## References

[^hc-e546]: Ancker JS, Edwards A, Nosal S, Hauser D, Mauer E, Kaushal R. Effects of workload, work complexity, and repeated alerts on alert fatigue in a clinical decision support system. BMC Med Inform Decis Mak. 2017;17:36. https://doi.org/10.1186/s12911-017-0430-8 ; https://pubmed.ncbi.nlm.nih.gov/28395667/ [Source record E546](../../../evidence/SOURCES.md#e546).

[^hc-e547]: Strom BL, Schinnar R, Aberra F, Bilker W, Hennessy S, Leonard CE, Pifer E. Unintended effects of a computerized physician order entry nearly hard-stop alert to prevent a drug interaction: a randomized controlled trial. Arch Intern Med. 2010;170:1578–1583. https://doi.org/10.1001/archinternmed.2010.324 ; https://pubmed.ncbi.nlm.nih.gov/20876410/ [Source record E547](../../../evidence/SOURCES.md#e547).

[^hc-e548]: Powers EM et al. Efficacy and unintended consequences of hard-stop alerts in electronic health record systems: a systematic review. J Am Med Inform Assoc. 2018;25:1556–1566. https://doi.org/10.1093/jamia/ocy112 ; https://pubmed.ncbi.nlm.nih.gov/30239810/ [Source record E548](../../../evidence/SOURCES.md#e548).

[^hc-e549]: Bakker T, Klopotowska JE, Dongelmans DA et al. The effect of computerised decision support alerts tailored to intensive care on the administration of high-risk drug combinations, and their monitoring: a cluster randomised stepped-wedge trial. Lancet. 2024;403:439–449. https://doi.org/10.1016/S0140-6736(23)02465-0 ; https://pubmed.ncbi.nlm.nih.gov/38262430/ [Source record E549](../../../evidence/SOURCES.md#e549).
