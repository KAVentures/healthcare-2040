# From documentation time to realized care: targeted extraction

2 December 2026 | HC2040-06, HC2040-12, HC2040-24 | AI-assisted; independent appraisal pending.

## Question and method

Does documentation assistance release time, and is that time demonstrably converted into better care, improved staff experience, reduced expenditure or additional appropriate completed episodes? Four already registered study families selected purposively to cover randomized and observational designs, contrasting endpoints and null results. This is a bounded re-extraction, not a systematic review. Searches (general web, 2 December): 
- Ambient AI Scribes in Clinical Practice randomized trial 238 physicians time in note 9.5% NEJM AI 2025
- Rotenstein changes clinician time expenditure visit quantity adoption AI powered scribes multisite JAMA 2026 2253 results
- Afshar pragmatic randomized controlled trial ambient artificial intelligence practitioner well-being 66 note time 2025
- Impact Ambient AI Scribe clinicians patients real world prospective observational time motion study 85580 total cycle time

The [structured ledger](extraction.json) documents access, methods, units and caveats. E007 final full text was inaccessible; intervals are explicitly provisional and from the related preprint, not a fifth family. E037 abstract was accessible; no supplements or PDF reviewed. E003 and E341 article HTML was retrieved. No new canonical source identities, no exhaustive screening or risk-of-bias grading.

## Reported estimates, not pooled

| Source | Endpoint | Unit | Estimate (95% CI) | Interpretation status |
|---|---|---|---|---|
| E003 [^hc-e003] | documentation time | min/8 scheduled patient hours | -16 (-18.3 to -13.7) | adjusted association |
| E003 [^hc-e003] | total EHR time | min/8 scheduled patient hours | -13.4 (-17.7 to -9.1) | adjusted association |
| E003 [^hc-e003] | outside-hours EHR time | min/8 scheduled patient hours | -3.1 (-6.8 to 0.5) | adjusted association |
| E003 [^hc-e003] | weekly visits | visits/clinician/week | 0.5 (0.2 to 0.8) | adjusted association |
| E007 [^hc-e007] | Nabla time-in-note vs usual care | relative percent | -9.5 (-17.2 to -1.8) | preprint randomized contrast |
| E007 [^hc-e007] | DAX time-in-note vs usual care | relative percent | -1.7 (-9.4 to 5.9) | preprint randomized contrast |
| E037 [^hc-e037] | work exhaustion/disengagement | scale points | -0.44 (-0.62 to -0.25) | ITT contrast |
| E037 [^hc-e037] | professional fulfillment | scale points | 0.14 (0.004 to 0.28) | authors interpret as nonsignificant |
| E037 [^hc-e037] | note time | hours/day | -0.36 (-0.55 to -0.17) | secondary |
| E037 [^hc-e037] | work outside work | hours/day | -0.5 (-0.9 to -0.09) | secondary; sensitive to extreme observations |
| E341 [^hc-e341] | documentation time | min/consultation | -0.8 (-1.5 to -0.05) | adjusted association |
| E341 [^hc-e341] | eye contact | percentage points | 7.4 (1.9 to 13) | adjusted association |
| E341 [^hc-e341] | consultation duration | min/consultation | -0.7 (-2.6 to 1.1) | adjusted association |
| E341 [^hc-e341] | total cycle time | min/consultation | -0.6 (-2.6 to 1.4) | adjusted association |

### E003 — rotenstein-multisite

controlled observational difference-in-differences; 8581 clinicians; 1809 adopters, 6772 nonadopters; 181273 clinician-months. Access: article HTML. Nonrandom adoption; fixed effects, changing utilization, possible time-varying confounding; visits are not appropriate completed pathways. [^hc-e003]

### E007 — ucla-three-arm

pragmatic parallel randomized; 238 physicians across 14 specialties; single center. Access: indexed publisher and related preprint abstract; final article HTML blocked. Numerical intervals from same-family preprint (https://pubmed.ncbi.nlm.nih.gov/40672471/); verify against final article before publication. Products and releases not interchangeable. [^hc-e007]

### E037 — wisconsin-stepped-wedge

individually randomized stepped wedge; 66 practitioners; 24 weeks; 71487 notes, of which 27092 AI generated. Access: primary PubMed abstract. Verify multiplicity rule in full protocol; work outside work not significant after excluding top 3% daily observations. Notes not independent randomized units. [^hc-e037]

### E341 — singapore-time-motion

prospective observational time-motion; 9 clinicians; 169 consultations. Access: publisher HTML. Small nonrandom study; clinician-level clustering; total cycle includes preclerking, visit, documentation, not complete pathway. [^hc-e341]

## Consequences for decision-making

Do not divide a weekly encounter change by a per-eight-scheduled-hours documentation change to estimate a conversion rate. Exposure, shifts, schedule availability, and marginal encounter length must be jointly measured. Even aligned time and visit measures would not identify causal mediation without further assumptions. The observational results cannot establish causal conversion. A reduction in one component can coexist with unchanged cycle time; components can overlap, so summation of independently estimated effects may double count. Staff relief and patient attention are legitimate separate aims. A null interval does not establish equivalence; the reported fulfillment interval must not override the study's own significance interpretation without reviewing its multiplicity policy. The E037 outside-work result is sensitive to analytic choices.

Neither visit quantity nor note quality alone establishes appropriate completed care, safety, net cost, equitable access, or retained competence. Record patient and unpaid caregiver burden, hidden work by other roles, receiving-service capacity and actual financial commitments. No pooled class effect, clinical recommendation, predicted savings or safety equivalence is justified.

## Independent review handoff

For each family: verify version, protocol, analysis population, estimator, confidence interval, study-specific definition of work, missingness, observation horizon, clustering, exclusions, funding/conflicts and comparator. For E007 compare the final article and preprint line by line; for E037 verify co-primary significance rule and extreme-value sensitivity. For E003 verify exposure changes, time normalization, pretrends and staggered adoption sensitivity. For E341 verify observation selection, survey response and clustering. Search MEDLINE and CENTRAL independently, screen additional null and contrary findings, identify related families and document disagreements. Update all affected editions only after resolving materially changed claims.

## References

[^hc-e003]: https://doi.org/10.1001/jama.2026.2253 — Results, Figure 1. [Source record E003](../../../evidence/SOURCES.md#e003).

[^hc-e007]: https://doi.org/10.1056/AIoa2501000 — Preprint abstract; final publication indexed. [Source record E007](../../../evidence/SOURCES.md#e007).

[^hc-e037]: https://doi.org/10.1056/aioa2500945 — Abstract; PMID 41625485. [Source record E037](../../../evidence/SOURCES.md#e037).

[^hc-e341]: https://doi.org/10.2196/85580 — Table 3. [Source record E341](../../../evidence/SOURCES.md#e341).

Related E007 preprint (not independent evidence): https://pubmed.ncbi.nlm.nih.gov/40672471/.
