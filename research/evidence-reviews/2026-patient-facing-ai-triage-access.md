# Patient-facing conversational AI, triage and completed access

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**  
Targeted evidence update, 7 December 2026. Not a systematic review, independent appraisal or clinical guideline.

## Question and method

What does recent evidence establish about conversational AI, disposition guidance, transitions to clinical care and service design? Targeted searches of publication titles, DOI records, PubMed, PMC, publisher pages and Crossmark prioritized randomized public-interaction and pathway studies and recent safety analyses. Inclusion is purposive and not exhaustive; no duplicate independent screening or GRADE assessment. Access levels are recorded below and in the canonical register.

| Record | Population and design | Reported finding | Interpretation |
|---|---|---|---|
| E781/E782 | 1298 randomized public participants, simulated scenarios; three LLM arms and own resources | Model-alone condition/disposition performance 94.9%/56.3%; assisted user performance below 34.5%/44.2%; no disposition advantage over control | Interaction is part of the intervention; no real outcome claim. Correction concerns axis labels. [^hc-e781][^hc-e782] |
| E783 | 2069 randomized participants in two Chinese health centers; specialist visit retained | Chatbot alone 3.14 vs 4.41 minutes physician consultation; communication 3.99 vs 3.44; coordination 3.69 vs 1.73 | Potential value in preparation and handover, not proof of net labor savings or replacement. [^hc-e783] |
| E784 | 960 scripted factorial responses, 30 base scenarios and variants | 33/64 clear emergency responses assigned 24–48-hour disposition | Serious analytical failure signal in tested configuration; not real-world adverse-event rate. [^hc-e784] |
| E785 | Related scripted benchmark, clinician-facing OpenEvidence | Emergency undertriage 12.5% versus 51.6% historical comparator; home-care overtriage 68%; 65/960 refusals seeking evidence | No concurrently randomized ranking; refusals and capacity need evaluation. [^hc-e785][^hc-e784] |
| E786 | 772 simulated encounters, 770 evaluable physician-reference labels | Urgent undertriage 28/406; nonurgent 56/305; both study limits failed. Overtriage 40/364 met its criterion | A favorable metric does not neutralize failed critical gates; developer validation not deployment evidence. [^hc-e786] |

## Interpretation

The user–model pair is an intervention distinct from the standalone model. People may not know which information to disclose, how to phrase symptoms, whether to trust a response, or when to stop interacting. The randomized study measured performance in a hypothetical scenario task, not these individual mechanisms or actual harm. Its results motivate measuring interaction, not asserting why it failed. Scenario-level observations must account for repeated cases and participants. Preserve the published correction to both Figure 2a panels rather than counting it as additional evidence. [^hc-e781][^hc-e782]

The transition trial tests a chatbot before a retained specialist encounter. The shorter physician visit may release time, but the service may incur preparation, staff assistance, checking, technology, repeat visits and downstream costs. The reported difference is 1.27 minutes, approximately 28.8% of the comparator consultation mean, calculated from rounded means. Neither communication ratings nor visit duration are direct clinical outcomes. Full protocol, unit of randomization, attrition, scale interpretation and affiliations require review; direct article access was blocked. [^hc-e783]

The structured triage reports share a benchmark and must not be counted as independent replications of the same model effect. Product, evaluation date, prompt, evidence availability and refusal behavior differ. Compare response distributions and coverage for all predeclared scenarios. A refusal without a safe handover is not automatically safer than a recommendation; a refusal with completed handover is a different service state. [^hc-e784][^hc-e785]

In the analytical validation prespecified upper confidence limits were 5% urgent undertriage, 15% nonurgent undertriage and 30% overtriage. Reported upper bounds were 9.8%, 23.2% and 14.7%, respectively. Two gates failed and one passed. These are authors' study criteria, not Healthcare 2040 safety thresholds. The reported full-consensus urgent subset is selected by agreement and cannot replace the overall analysis. Table 3's urgent interval appears inconsistently formatted relative to the abstract and Results; the latter are used here, not a purported publisher correction. All authors were affiliated with the developer; independent validation is particularly important. [^hc-e786]

## Reconstructed descriptive arithmetic (not external study estimates)

From reported confusion counts in Table 2, rows are urgent, nonurgent and self-care reference categories; columns are urgent, nonurgent and self-care recommendations. Two unevaluable reference encounters are not in the matrix.

| Reference | Urgent | Nonurgent | Self-care | Total |
|---|---:|---:|---:|---:|
| Urgent | 378 | 27 | 1 | 406 |
| Nonurgent | 17 | 232 | 56 | 305 |
| Self-care | 0 | 23 | 36 | 59 |
| Total | 395 | 282 | 93 | 770 |

The diagonal is 646/770 (83.9%); this overall percentage conceals the failed undertriage criteria. Directional rates reproduce 28/406 and 56/305 undertriage and (17+23)/364 overtriage. Agreement is not safety, and the synthetic mixture is not population prevalence. These calculations are derived from the published table, not a new experiment. [^hc-e786]

For category weights p_U, p_N, p_S summing to one, descriptive standardized agreement would be p_U(378/406)+p_N(232/305)+p_S(36/59), assuming conditional rates transfer. That transfer is unverified. For illustration, at weights (0.10, 0.30, 0.60) this gives about 68.7%, not a forecast or externally validated estimate. Report category-wise performance before standardization.

## Review work

Retrieve full publications and protocols; reconcile corrected figure labels, trial flow, reference labels and confidence-interval formatting. Check independence of scenario generation, reference reviewers, test developers, model tuning and disclosures. Distinguish eligibility, participation, disposition, contact, timely appropriate care, adverse events and subsequent utilization. Do not authorize consumer autonomous triage, a universal threshold or substitution from these studies. Compare bounded AI assistance with active conventional digital intake and human access, including excluded and nonusing people.

## References

[^hc-e781]: Bean AM, Payne RE, Parsons G, et al. Reliability of LLMs as medical assistants for the general public: a randomized preregistered study. Nat Med. 2026;32(2):609–615. https://doi.org/10.1038/s41591-025-04074-y ; https://pubmed.ncbi.nlm.nih.gov/41663592/ [Canonical E781](../../evidence/SOURCES.md#e781). Primary PubMed abstract, figures and disclosures inspected 2026-12-07. Preregistered randomized simulated-scenario study, not patient outcome trial. 1298 participants randomized; scenario observations not independent patients. Linked correction E782.

[^hc-e782]: Bean AM, Payne RE, Parsons G, et al. Author Correction: Reliability of LLMs as medical assistants for the general public: a randomized preregistered study. Nat Med. 2026;32(5):1937. https://doi.org/10.1038/s41591-026-04404-8 ; https://pubmed.ncbi.nlm.nih.gov/41998345/ [Canonical E782](../../evidence/SOURCES.md#e782). Crossmark and indexed correction text including institutional reproduction checked 2026-12-07. Published 17 April 2026; erroneous axis tick labels in both panels of Fig. 2a. Not independent evidence; direct PubMed correction access blocked.

[^hc-e783]: Tao X, Zhou S, Ding K, et al. An LLM chatbot to facilitate primary-to-specialist care transitions: a randomized controlled trial. Nat Med. 2026;32:934–942. https://doi.org/10.1038/s41591-025-04176-7 ; https://pubmed.ncbi.nlm.nih.gov/41555035/ [Canonical E783](../../evidence/SOURCES.md#e783). Indexed primary abstract, publisher passages, metadata and Crossmark checked 2026-12-07; direct article retrieval blocked. 2069 randomized, two Chinese health centers; specialist care retained. Crossmark records 27 January update to affiliation and reference journal names. Compute/technical support and affiliations require full conflict assessment.

[^hc-e784]: Ramaswamy A, Tyagi A, Hugo H, et al. ChatGPT Health performance in a structured test of triage recommendations. Nat Med. 2026;32:1671–1675. https://doi.org/10.1038/s41591-026-04297-7 ; https://pubmed.ncbi.nlm.nih.gov/41731097/ [Canonical E784](../../evidence/SOURCES.md#e784). Indexed primary PubMed, PMC and publisher passages checked 2026-12-07; direct publisher retrieval blocked. Factorial scripted scenarios; snapshot specific; response denominator, not clinical incidence. No comparison to patient outcomes or later versions.

[^hc-e785]: Jia E, Omar M, Barash Y, et al. OpenEvidence errs on the safe side in a structured test of triage recommendations. Int J Med Inform. 2026;222:106687. https://doi.org/10.1016/j.ijmedinf.2026.106687 ; https://pubmed.ncbi.nlm.nih.gov/42673790/ [Canonical E785](../../evidence/SOURCES.md#e785). Direct primary PubMed abstract and disclosures checked 2026-12-07. Shared scripted benchmark with earlier ChatGPT Health report; historical, not concurrently randomized comparison; clinician-facing tool. Refusals and missing recommendations matter. Full paired scenario-level analysis pending.

[^hc-e786]: Patwardhan A, Verma N, Barman P, et al. Patient-Facing AI System for Symptom Guidance Using Simulated Encounters and Physician Review: Analytical Validation Study. JMIR Form Res. 2026;10:e103419. https://doi.org/10.2196/103419 ; https://www.jmir.org/2026/1/e103419 ; https://pubmed.ncbi.nlm.nih.gov/42615486/ [Canonical E786](../../evidence/SOURCES.md#e786). Primary publisher HTML Methods and Tables 2–5 inspected 2026-12-07. Synthetic enriched sample, physician plurality labels; locked configuration. All authors affiliated with developer. Two undertriage criteria failed; table interval formatting discrepancy flagged. No prospective outcomes or independent appraisal.
