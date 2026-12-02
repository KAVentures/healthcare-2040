# Whole-panel accountability and follow-up audit

Research-only proposal and deterministic JavaScript prototype. No patient data, clinical eligibility inference, automated outreach, actions, follow-up intervals or safety certification. A reference string is not authentication or external verification. The model records current declared states, not event history.

## Evidence and service design

A 2023 four-arm randomized trial across 44 primary-care practices with 11,980 patients overdue for follow-up of abnormal screening results reported adjusted 120-day completion of 22.9% usual care, 22.7% EHR reminders alone, 31.0% reminders plus outreach, and 31.4% reminders, outreach and navigation. The last versus usual-care difference was 8.5 percentage points (95% CI 4.8–12.0). Source: https://pubmed.ncbi.nlm.nih.gov/37815566/ . A 2024 stepped-wedge randomized collaborative did not demonstrate improved abnormal-result follow-up: https://pubmed.ncbi.nlm.nih.gov/39476237/ . These are not AI trials or mortality results. Compare strengthened ordinary outreach and patient navigation with bounded intelligence and an actual receiving service. [^hc-e456][^hc-e457]

A 2026 continuity scoping review discusses the predominance of relational measures, including usual-provider indices: https://pubmed.ncbi.nlm.nih.gov/42087764/ . A 2024 methods article explains how measures differ by perspective, purpose and visit frequency: https://pubmed.ncbi.nlm.nih.gov/38160391/ . The four references are now registered as E456–E459; access limitations and independent appraisal remain explicit. [^hc-e458][^hc-e459]

A primary-care panel is a roster, not just digital users. Separate people, contacts, and independently established eligible obligations. Retain noncontact and missingness. Distinguish relational, informational and management continuity. A reminder, contact or scheduled visit is not a completion. Respect patient decline, document withdrawal and uncertainty, verify actual receiving work, and do not infer clinical urgency from a due date. A person with no known obligations is not necessarily a person with no needs.

## Contract

People have a unique ID, group, enrollment day, optional departure day and optional declared usual provider. Contacts occur while enrolled and no later than cutoff. Each declares route, whether it qualifies for the continuity measure and provider. Obligations opened while enrolled have a declared owner, source, due day and current status. Completed, declined and withdrawn require a dated separate evidence reference; open and unknown do not carry closure evidence. Closure after departure is allowed to preserve responsibility. The strict uniqueness of closure references is a toy constraint; real evidence can cover multiple obligations.

The report separates historical roster and currently enrolled subcohort; neither uses person-time adjustment. The usual-provider measures condition on contacts with known provider and declared usual provider. Missing counts remain explicit. Completion metrics use all known obligations including declined and withdrawn in the denominator, reporting their distinct statuses; a real clinical estimand may define competing events differently. Overdue means due day strictly earlier than cutoff and unresolved. No clinical urgency inferred.

## Reproduction

    node implementation/primary-community-2040/panel-audit/cli.mjs
    node implementation/primary-community-2040/panel-audit/test_model.mjs

The model functions were executed directly in JavaScript during preparation, including 21 explicit assertions and negative cases. Node filesystem wrapper execution remains pending. The [fixture](fixture.json) and [report](example-report.json) are invented. The sample has 6 people, 2 without contacts, 12 obligations and 5 declared completions. No empirical effect or independent validation.

## Research protocol concept

Select an established local follow-up process. Independently define eligible obligations and adjudicate samples of both flagged and unflagged cases. Compare improved conventional outreach and navigation against a defined AI-assisted service. Prespecify clinically meaningful outcomes, timely appropriate completion, adverse outcomes, patient choice, workload, costs, missingness and statistical methods. Include nondigital routes, nonusers and external completion. Test whether whole-panel denominators and separate continuity constructs reveal important limitations obscured by digital-participant metrics. These are untested research hypotheses; no site, records, approvals or research authorization.

If detection is poor, outreach burdensome, receiving capacity insufficient, ordinary improvement superior or outcomes worsen, revise or abandon the candidate. A structural audit does not establish clinical quality.

## Strong conventional follow-up comparators

See the [bounded comparative extraction pilot](../../../research/evidence-pilots/follow-up/README.md) and [comparison ledger](../../../research/evidence-pilots/follow-up/EXTRACTION.md). Four selected randomized trial reports distinguish reminders, active outreach, trigger-based manual review, organizational quality improvement and an active comparison. Both positive and null process findings are retained. The studies do not establish generative-AI efficacy, mortality effects, or the costs and capacity of an actual local programme. Independent appraisal and broader search remain pending.

## Whole-source-roster prospective extension

The [closed-loop research protocol](../../deployment/closed-loop-contracts/PROTOCOL.md) compares strengthened ordinary follow-up, deterministic support and a bounded candidate with independently reviewed flagged, unflagged and unknown-flag strata. The [logical bounds](../../deployment/closed-loop-contracts/ASCERTAINMENT.md) preserve uncertainty about eligibility and completion; they do not supply sampling inference or actual clinical rates. The [conventional evidence recheck](../../deployment/closed-loop-contracts/EVIDENCE.md) preserves distinct trial endpoints and positive and null findings. No new clinical authorization or AI effect is implied.

## References

Source identities are registered; independent full-text appraisal remains pending.

[^hc-e456]: Atlas SJ et al. A Multilevel Primary Care Intervention to Improve Follow-Up of Overdue Abnormal Cancer Screening Test Results: A Cluster Randomized Clinical Trial. JAMA. 2023;330(14):1348–1358. https://doi.org/10.1001/jama.2023.18755 ; https://pubmed.ncbi.nlm.nih.gov/37815566/ [Source record E456](../../../evidence/SOURCES.md#e456).

[^hc-e457]: Zubkoff L et al. A Virtual Breakthrough Series Collaborative for Missed Test Results: A Stepped-Wedge Cluster-Randomized Clinical Trial. JAMA Netw Open. 2024;7(10):e2440269. https://doi.org/10.1001/jamanetworkopen.2024.40269 ; https://pubmed.ncbi.nlm.nih.gov/39476237/ [Source record E457](../../../evidence/SOURCES.md#e457).

[^hc-e458]: Continuity of care in UK primary care: a scoping review of measures, challenges, and future interventions. Primary Health Care Research & Development. 2026;27:e55. https://doi.org/10.1017/S1463423626101212 ; https://pubmed.ncbi.nlm.nih.gov/42087764/ [Source record E458](../../../evidence/SOURCES.md#e458).

[^hc-e459]: Hersch D, Klemenhagen K, Adam P. Measuring continuity in primary care: how it is done and why it matters. Fam Pract. 2024;41(1):60–64. https://doi.org/10.1093/fampra/cmad122 ; https://pubmed.ncbi.nlm.nih.gov/38160391/ [Source record E459](../../../evidence/SOURCES.md#e459).
