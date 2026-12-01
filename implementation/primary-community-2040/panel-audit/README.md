# Whole-panel accountability and follow-up audit

Research-only proposal and deterministic JavaScript prototype. No patient data, clinical eligibility inference, automated outreach, actions, follow-up intervals or safety certification. A reference string is not authentication or external verification. The model records current declared states, not event history.

## Evidence and service design

A 2023 four-arm randomized trial across 44 primary-care practices with 11,980 patients overdue for follow-up of abnormal screening results reported adjusted 120-day completion of 22.9% usual care, 22.7% EHR reminders alone, 31.0% reminders plus outreach, and 31.4% reminders, outreach and navigation. The last versus usual-care difference was 8.5 percentage points (95% CI 4.8–12.0). Source: https://pubmed.ncbi.nlm.nih.gov/37815566/ . A 2024 stepped-wedge randomized collaborative did not demonstrate improved abnormal-result follow-up: https://pubmed.ncbi.nlm.nih.gov/39476237/ . These are not AI trials or mortality results. Compare strengthened ordinary outreach and patient navigation with bounded intelligence and an actual receiving service. [^hc-local-001][^hc-local-002]

A 2026 continuity scoping review discusses the predominance of relational measures, including usual-provider indices: https://pubmed.ncbi.nlm.nih.gov/42087764/ . A 2024 methods article explains how measures differ by perspective, purpose and visit frequency: https://pubmed.ncbi.nlm.nih.gov/38160391/ . The four references were consulted via indexed abstracts or excerpts and remain supplemental pending canonical extraction and independent appraisal. [^hc-local-003][^hc-local-004]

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

## References

Existing source locators are provisional; this editorial pass does not independently verify them.

[^hc-local-001]: Trial of follow-up of overdue abnormal cancer screening results (2023), PMID 37815566. <https://pubmed.ncbi.nlm.nih.gov/37815566/>. Descriptive locator copied from existing panel programme; canonical identity and independent appraisal pending; no fresh primary retrieval in this pass.

[^hc-local-002]: Stepped-wedge randomized collaborative on abnormal-result follow-up (2024), PMID 39476237. <https://pubmed.ncbi.nlm.nih.gov/39476237/>. Descriptive locator copied from existing panel programme; canonical identity and independent appraisal pending; no fresh primary retrieval in this pass.

[^hc-local-003]: Continuity measurement scoping review (2026), PMID 42087764. <https://pubmed.ncbi.nlm.nih.gov/42087764/>. Descriptive locator copied from existing panel programme; canonical identity and independent appraisal pending; no fresh primary retrieval in this pass.

[^hc-local-004]: Continuity measurement methods article (2024), PMID 38160391. <https://pubmed.ncbi.nlm.nih.gov/38160391/>. Descriptive locator copied from existing panel programme; canonical identity and independent appraisal pending; no fresh primary retrieval in this pass.
