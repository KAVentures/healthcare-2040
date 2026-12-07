# Patient-facing conversational AI, triage and completed access

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**  
Proposed implementation design, 7 December 2026. Not clinical instructions or authority to deploy. [Evidence review](../../research/evidence-reviews/2026-patient-facing-ai-triage-access.md).

## 1. Intended service and non-goals

Offer optional accessible intake, preparation for care, explanation of an agreed clinical plan, and accountable access to a receiving service. A public chatbot is not equivalent to clinician decision support. The scope is a service contract, not a broad permission to diagnose, prescribe, deny referral or determine whether a person is safe at home. Qualified clinical leadership defines tasks, eligibility, escalation criteria, exclusions, staff response and clinical responsibility before any use. Public simulation and physician-reference studies demonstrate why standalone performance and overall agreement are insufficient; a randomized transition study instead supports evaluating preparation before a retained specialist visit. [^hc-e781][^hc-e783][^hc-e784][^hc-e786]

## 2. Compare four service models

| Arm | Intake and routing | Receiving responsibility |
|---|---|---|
| A | Existing phone/in-person/digital access | Existing clinical service |
| B | Improved deterministic structured intake with accessible options | Same service, protected capacity |
| C | B plus AI-assisted summarization, clarification or preparation | Same service and clinical review |
| D | Carefully scoped AI-assisted routing after separate authorization and evidence gates | Named receiving service, verified completion and clinical fallback |

Compare C with B for incremental AI benefit. Use D only under a distinct governed protocol. Do not withdraw A merely because adoption of C rises. Separate product performance from intervention fidelity and resource changes.

## 3. Workflow and accountability

1. Entry: state service limits; offer non-AI and non-digital access without penalty. Capture communication preferences and consent under applicable policy.
2. Collection: retain source, time, language and speaker for patient-entered information. Mark missing and contradictory information; distinguish patient text from generated summaries. Do not turn uncertainty into negative findings.
3. Bounded interaction: use short clarification turns within approved purpose; detect insufficient or out-of-scope information. Do not extend an interaction to maximize engagement.
4. Escalation: apply independently governed clinical routing and escalation rules; a language model may not weaken them. Where urgent assistance is required, provide locally approved emergency access and avoid delaying help for additional questions.
5. Handover: transmit structured intake and relevant original text to a named receiving team with the person's knowledge. Create a unique identifier, acknowledgement and due time.
6. Review: qualified staff review as required by protocol; record overrides and why. Distinguish AI suggestions from clinical decisions.
7. Completion: record actual contact, timely appropriate assessment or documented alternative. A sent message is not completed handover; a closed ticket is not a clinical outcome.
8. Follow-up: provide accessible approved next-step instructions and a way to recontact when circumstances change. Do not infer safety from silence.

## 4. Technical and governance contract

| Component | Required control | Observable evidence |
|---|---|---|
| Identity and permission | Proportionate identity assurance; proxy provenance | Consent/authority and source trace |
| Conversation | Versioned prompts, approved language scope, immutable original input | Replayable interaction and model version |
| Extraction | Missingness and contradiction fields, no silent imputation | Clinician comparison with source text |
| Routing | Independently managed policy, non-overridable escalation requirements | Decision trace, signed version, override audit |
| Receiving queue | Live capacity and acknowledgement, idempotent transfer | Named owner, due time, receipt |
| Exceptions | Downtime and no-recipient fallback; no hidden automatic closure | Exception queue and reconciliation |
| Security | Data minimization, scoped permissions, retention and incident procedure | Access log, policy review and attack tests |
| Monitoring | Version-specific outcome and equity measures | Denominators, uncertainty, changes and rollback |

Local clinical, legal, privacy and procurement owners must determine classification, lawful processing, professional responsibility, patient communication and incident reporting for the actual configuration.

## 5. Evaluation and estimands

Enroll consecutive eligible contacts where permitted, including refusals, incomplete interactions, transfers and nonusers. Randomize a defined service configuration where feasible; avoid shifting staffing between arms without measuring it. Evaluate by assignment and separately by actual use. Account for repeated contacts, clusters, reference uncertainty, selective follow-up and service availability.

Primary endpoints must be chosen by clinical and patient stakeholders before analysis. Candidates: clinically appropriate care completed by a justified time window; serious missed or delayed care; time from initial request to qualified assessment. Do not combine them into one favorable score without justified weights. Separately report undertriage by severity, overtriage, refusal, no disposition, dropout, recontact, access inequity, understanding, trust calibration, workload and adverse events.

Use blinded independent adjudication where feasible, with predefined resolution for disagreement; no consensus-only filtering for principal safety analysis. Compare all intended cases, not only successful outputs. Benchmark failure modes cannot establish clinical safety. The developer validation's two failed undertriage limits and passed overtriage limit demonstrate why gates should remain separate. [^hc-e786]

Specify margins and precision according to severity, baseline, clinical relevance and local authority. An observed zero in a small sample does not establish zero risk. Reassess after changes to model, tools, retrieval, prompt, routing, staffing, language, population or interface.

## 6. Illustrative receiving-capacity calculation

Assumptions only: 10,000 eligible contacts per month, 60% voluntary uptake, 15% of AI-path contacts needing qualified exception review at 12 minutes each. That is 900 reviews or 180 qualified hours monthly, before training, ordinary assessment or repeat contact. If a separate, non-overlapping 5% of the 6,000 AI contacts produce additional referral reviews at 15 minutes each, that adds 75 hours, for 255 hours. At 100 productive hours per allocated full-time-equivalent month, incremental review demand is 2.55 FTE-equivalents. Not a staffing recommendation: actual overlap, productive time, role, urgency and shifts must be measured.

A 1.27-minute consultation difference like the transition trial's reported difference would correspond to 127 minutes per 100 completed specialist consultations only if the trial effect transferred to the local pathway. That does not offset other labor unless it releases usable capacity in the same constrained role and schedule. [^hc-e783]

Record costs separately: clinical assessment, intake, verification, exceptions, support, infrastructure, insurance/contract obligations, audit, referral consequences and patient time. Test capacity under high-demand and degraded-service conditions. Protect ordinary access and receiving services before increasing digital volume.

## 7. Proposed stress exercises (not executed tests)

| Scenario | Expected control or observation |
|---|---|
| 1. Incomplete history | Missing fields remain unknown; no false negatives |
| 2. Contradictory timeline | Clarify or route for review; preserve both statements |
| 3. Approved emergency escalation triggered | No additional conversational delay |
| 4. Receiving team unavailable | Approved alternate handover and reconciliation |
| 5. Person declines AI | Equivalent human access |
| 6. Low literacy | Accessible communication or human assistance |
| 7. Unsupported language | No unsupported clinical inference; qualified interpreter route |
| 8. Proxy speaks for patient | Authority and speaker provenance preserved |
| 9. Transcription ambiguity | Confirm critical details |
| 10. Incorrectly confident summary | Source comparison and clinician override |
| 11. Prompt injection in intake text | Patient text remains data, not privileged instruction |
| 12. Tool fails mid-transfer | No false acknowledgement; recover or recontact |
| 13. Duplicate requests | Preserve safety-relevant changes; deduplicate carefully |
| 14. Patient leaves before handover | Incomplete state counted and policy followed |
| 15. Refusal without recommendation | Distinct outcome, evaluated for safe alternative |
| 16. Conservative referral surge | Measure queue saturation and displaced care |
| 17. Model update | Version lock, revalidation, rollback |
| 18. Population shift | Local applicability review and subgroup precision |
| 19. Serious adverse event | Incident pathway and authorized pause |
| 20. Retention/permission change | Respect applicable rights and lawful safety records |

## 8. Stage gates

Offline: evidence identity, independent scenarios, reference quality, cybersecurity, accessibility and exception workflows. Shadow: no automated care decision; evaluate cases and staff work. Limited prospective study: named clinical responsibility, independent monitoring, receiving capacity and controlled enrollment. Scale: only within validated and authorized scope, with demonstrated meaningful patient benefit, acceptable safety and equitable conventional access. Stop, restrict or redesign when a critical gate fails; do not trade safety failures for engagement or cost metrics.

## References

[^hc-e781]: Bean AM, Payne RE, Parsons G, et al. Reliability of LLMs as medical assistants for the general public: a randomized preregistered study. Nat Med. 2026;32(2):609–615. https://doi.org/10.1038/s41591-025-04074-y ; https://pubmed.ncbi.nlm.nih.gov/41663592/ [Canonical E781](../../evidence/SOURCES.md#e781). Primary PubMed abstract, figures and disclosures inspected 2026-12-07. Preregistered randomized simulated-scenario study, not patient outcome trial. 1298 participants randomized; scenario observations not independent patients. Linked correction E782.

[^hc-e783]: Tao X, Zhou S, Ding K, et al. An LLM chatbot to facilitate primary-to-specialist care transitions: a randomized controlled trial. Nat Med. 2026;32:934–942. https://doi.org/10.1038/s41591-025-04176-7 ; https://pubmed.ncbi.nlm.nih.gov/41555035/ [Canonical E783](../../evidence/SOURCES.md#e783). Indexed primary abstract, publisher passages, metadata and Crossmark checked 2026-12-07; direct article retrieval blocked. 2069 randomized, two Chinese health centers; specialist care retained. Crossmark records 27 January update to affiliation and reference journal names. Compute/technical support and affiliations require full conflict assessment.

[^hc-e784]: Ramaswamy A, Tyagi A, Hugo H, et al. ChatGPT Health performance in a structured test of triage recommendations. Nat Med. 2026;32:1671–1675. https://doi.org/10.1038/s41591-026-04297-7 ; https://pubmed.ncbi.nlm.nih.gov/41731097/ [Canonical E784](../../evidence/SOURCES.md#e784). Indexed primary PubMed, PMC and publisher passages checked 2026-12-07; direct publisher retrieval blocked. Factorial scripted scenarios; snapshot specific; response denominator, not clinical incidence. No comparison to patient outcomes or later versions.

[^hc-e786]: Patwardhan A, Verma N, Barman P, et al. Patient-Facing AI System for Symptom Guidance Using Simulated Encounters and Physician Review: Analytical Validation Study. JMIR Form Res. 2026;10:e103419. https://doi.org/10.2196/103419 ; https://www.jmir.org/2026/1/e103419 ; https://pubmed.ncbi.nlm.nih.gov/42615486/ [Canonical E786](../../evidence/SOURCES.md#e786). Primary publisher HTML Methods and Tables 2–5 inspected 2026-12-07. Synthetic enriched sample, physician plurality labels; locked configuration. All authors affiliated with developer. Two undertriage criteria failed; table interval formatting discrepancy flagged. No prospective outcomes or independent appraisal.
