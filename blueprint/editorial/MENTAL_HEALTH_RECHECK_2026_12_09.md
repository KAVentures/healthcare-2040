# Core recheck: mental-health symptom outcomes, human oversight and comparative uncertainty

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.** 9 December 2026. Targeted extraction and proposed implementation requirements, not independent review, a clinical guideline or deployment authorization.

## Evidence that changes the design

The earlier Therabot trial randomized 210 selected adults (106 intervention, 104 waitlist) and reported symptom improvement at weeks 4 and 8. This does not constitute a comparison with an active therapist or evidence of equivalent care. The institutional research summary records 15 staff intervention occasions for safety concerns and 13 occasions correcting inappropriate outputs. Participants could continue using the tool after the initial four-week prompted phase. Treat the observed trial as an intervention with a human safety layer, not a fully autonomous mental health service. Counts describe staff actions, not unique patients, severity or adverse-event incidence. Direct primary PubMed abstract and Dartmouth CTBH summary retrieved 9 December; direct publisher article and reproduced PDF were inaccessible, so the exact primary safety section, timing and protocol remain unresolved (C060/C579).[^hc-e189]

The systematic review by Xiao and colleagues, published 27 November 2026, searched four databases through 31 March 2026 and included 20 RCTs with 8,252 participants. Its scope includes heterogeneous behavioral and perioperative contexts, not just clinical psychiatric care. Six depression trials gave a pooled standardized difference of −0.21 (95% CI −0.41 to −0.02); the HKSJ sensitivity interval included zero (−0.46 to 0.04). Seven anxiety trials yielded −0.14 (−0.31 to 0.02). The authors classified pooled outcome certainty as very low; 14 trials were at high overall risk of bias and eight documented safety monitoring or adverse-event reporting. Comparator subgroup tests were inconclusive. The review includes the earlier Therabot study, so these results do not count as an independent replication (C580/C581). Full individual trials and supplements still require appraisal.[^hc-e190]

### What this means for investment and evaluation

The useful question is not whether AI can produce therapeutic-sounding language. It is whether a specified service provides additional appropriate benefit with acceptable risk, patient choice and total resource use. This requires active alternatives where feasible. A waitlist contrast answers a different question from an active-comparator trial. In a separate already registered 2026 study of selected distressed students, anxiety improved relative to a specified group therapy comparator; that result is not proof of superiority over human care in general. See [the active-comparator guide](../../implementation/workforce/MENTAL_HEALTH_ACTIVE_COMPARATORS.md) and E746/C428. [^hc-e746]

## Proposed commissioning specification

| Domain | Predefined measure | Decision boundary |
|---|---|---|
| Eligibility | Eligible population, clinically assessed exclusions and preferences | Do not silently exclude nonusers from service-level denominators |
| Benefit | Validated symptom and function outcomes, with time horizon and missingness | Engagement or perceived alliance cannot stand in for benefit |
| Active comparator | Existing evidence-based supported option, specified intensity and access | Do not present an arbitrary weak comparator as the alternative to all therapy |
| Safety | Incident ascertainment, response latency, completion of urgent escalation, unresolved obligations | Reporting frequency and staff-intervention count are not incidence or injury |
| Human capacity | Coverage by qualified responders, review and correction effort, queue capacity and fallback | A referral or notification is not completed response |
| Equity | Language, disability, digital access, affordable alternatives and subgroup outcomes | No compulsory AI use or loss of appropriate ordinary care |
| Continuity | Switching, deterioration, withdrawal, follow-up, privacy and retention choices | A closed account is not proof that care needs have ended |
| Economics | Total intervention, oversight, receiving-service and patient costs | No assumed labor replacement from session counts |

The service should not be authorized to perform tasks beyond those independently evaluated and legally permitted. Define the responsible receiving service and locally approved escalation arrangements before enrollment. Test failure and recovery under realistic conditions. Keep adverse outcomes and unanswered requests visible; never infer safety from the absence of reports. Provide accessible ordinary care when digital support is unsuitable, unavailable or declined.

### Research sequence

1. Replicate intervention-specific symptom findings against an appropriate active option, with predefined patient-relevant outcomes and adequate follow-up.
2. Independently evaluate safety processes, including unflagged interactions and the completeness and timeliness of human responses. Evaluate escalation workload without reducing necessary oversight solely to generate evidence.
3. Study incremental benefit of personalization separately from therapeutic content and frequency of contact, where ethically and operationally appropriate.
4. Evaluate voluntary route choice, crossover and access across the whole eligible population; retain original allocation in randomized analyses.
5. Update funding only when effects, costs and harms justify the change. Establish model-change and service-change evaluation and withdrawal procedures.

These are proposed requirements, not validated universal thresholds. No real patient records belong in this public project.

## References

[^hc-e189]: Heinz MV, Mackin DM, Trudeau BM, et al. Randomized Trial of a Generative AI Chatbot for Mental Health Treatment. NEJM AI. 2025;2(4):AIoa2400802. https://doi.org/10.1056/AIoa2400802 ; https://pubmed.ncbi.nlm.nih.gov/42932588/ [Source record E189](../../evidence/SOURCES.md#e189). Institutional summary: https://www.c4tbh.org/randomized-trial-of-a-generative-ai-chatbot-for-mental-health-treatment/ . Access limitation as above.

[^hc-e190]: Xiao Y, Zhu M, Liu T, et al. Effectiveness of Generative AI–Based Interventions in Behavioral Medicine: Systematic Review and Meta-Analysis of Randomized Controlled Trials. J Med Internet Res. 2026;28:e108789. https://doi.org/10.2196/108789 ; https://www.jmir.org/2026/1/e108789/ [Source record E190](../../evidence/SOURCES.md#e190). Direct primary HTML Methods, Results (risk of bias, depressive and anxiety symptoms, transparency and governance), Discussion and bibliographic record accessed 9 December 2026.

[^hc-e746]: Shoshani A, et al. Efficacy of a Conversational AI Agent for Psychiatric Symptoms and Digital Therapeutic Alliance: A Randomized Clinical Trial. JAMA Netw Open. 2026;9(4):e266713. https://doi.org/10.1001/jamanetworkopen.2026.6713 ; https://pubmed.ncbi.nlm.nih.gov/41979879/ [Source record E746](../../evidence/SOURCES.md#e746). Primary abstract and publisher HTML checked 9 December 2026; earlier canonical limitations retained.
