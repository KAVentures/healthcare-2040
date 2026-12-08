# Fall prevention and functional independence: implementation assurance

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**

8 December 2026. Proposed service design, not clinical or regulatory guidance. [Evidence review](../../research/evidence-reviews/2026-falls-prevention-and-function.md).

## Goal and scope

Protect activity, independence, choice and injury prevention. The evidence differs by intervention and outcome: exercise review benefits, null STRIDE serious injury result, mixed Safe Step results and modest eSTEPS coded-outcome improvement.[^hc-e812][^hc-e813][^hc-e814][^hc-e815] No isolated AI effect is established. This community service does not automatically transfer to acute hospitals or residential care.

## Pathway and architecture

| State | Required evidence | Owner / unresolved route |
|---|---|---|
| Eligible | Defined denominator and safe communication preference | Primary care team; retain missed screening and declines separately |
| Needs assessment | Verified history, patient goal and relevant clinical review | Qualified clinician; urgent concerns use local emergency pathway |
| Shared plan | Agreed appropriate activity and supports | Clinical and rehabilitation team; no AI-only exercise prescription |
| Accepted referral | Receiving service confirms responsibility | Named coordinator; sender retains ownership until accepted |
| Started | Actual contact or programme participation | Rehabilitation provider; distinguish booking from attendance |
| Sustained support | Actual participation, symptoms, patient preferences and barriers | Named provider, adjust support with consent |
| Outcome | Prespecified fall, injury and function measures; observation time | Independent evaluation team, unknowns retained |
| Follow-up | Reassessment and current patient goals | Primary care and rehabilitation, closed transfer verified |

Use minimal structured work obligations: pseudonymous ID, provenance, patient-stated preference, timestamp, clinical owner, next action, status, due window, authorized closure evidence and escalation. AI can summarize verified documentation and suggest allocation to already approved services. A model cannot determine medical fitness, make a diagnosis, change medicine, force a monitoring device or close a case solely on message delivery. Protect alternative in-person/telephone routes; do not make sensor or video consent a condition of standard care. Maintain role-based access, version records, an outage queue and reconciliation against source documents.

## Commissioning and prospective evaluation

Compare locally optimized human-led prevention with the same pathway plus bounded AI; where feasible separately compare self-directed digital and supported modes without weakening established care. Prespecify population, allocation units, follow-up, falls (all episodes), fallers, recurrent falls, independently adjudicated serious injury, function/participation, fear of falling, patient time, caregiver burden, harms, competing death and unknown outcomes. Document person-time and censoring. Stratify by disability, language, baseline digital access, age, residence and relevant clinical risk using locally lawful data. Investigate differential ascertainment and participation before inferring equity.

Fictional example: 100 eligible referrals monthly, 70 assessment slots, 45 suitable programme starts and 30 follow-up slots. At steady state no more than 30 can complete all stages monthly if each requires follow-up. Increasing risk detection by 50% does not alter this ceiling. A mixed design could reserve follow-up for agreed higher-intensity care and provide appropriately selected lower-intensity alternatives, but compare patient outcomes rather than redefining completion. Reconcile stock-flow by stage: opening obligations + eligible arrivals − verified closures − documented transfers/withdrawals = closing obligations; receiving team acceptance is required for transfer closure. Report cost per additional sustained participant and per independently verified endpoint change only when denominators and uncertainty allow. Include staffing, transport, interpretation, equipment, maintenance, caregiver time and displaced care; do not label modeled fall reductions as savings.

## Milestones

Days 1–30: map actual referral delays and patient barriers; co-design with patients, physiotherapists, occupational therapists, primary care, social and community services. Establish local clinical rules and baseline measures. Days 31–60: provide capacity and fallback, rehearse exception handling, define comparator and independent outcome review. Days 61–100: supervised limited evaluation only with required approvals; reconcile incomplete obligations and harms. Months 4–12: comparative outcome and workload assessment, then stop, revise or extend. Through 2040: scale demonstrated service mechanisms and reevaluate material model or workflow changes.

## Twenty proposed stress exercises (not executed)

| Scenario | Expected handling |
|---|---|
| Fall alert without symptom context | Qualified triage; no automated dismissal |
| New concerning symptoms | Route to local urgent pathway |
| Incorrect identity match | Quarantine record, verify identity |
| No smartphone | Offer equally accessible human route |
| Shared device | Confirm safe communication preference |
| Language mismatch | Arrange interpretation |
| Patient declines sensor | Respect choice without loss of care |
| Risk label conflicts with patient goal | Shared decision with clinician |
| Unavailable physiotherapy appointment | Named owner tracks wait and alternative |
| Booked but not attended | Verify barriers, do not count participation |
| Exercise-related symptoms | Pause automated progression, clinical review |
| Medication flagged | Clinician review; no automatic change |
| Home hazard identified | Voluntary appropriate occupational assessment |
| Caregiver unavailable | Offer service-based support and consent review |
| Fall report without encounter code | Reconcile using independent evidence |
| Fewer reports after workflow change | Assess ascertainment, not assumed improvement |
| Patient reduces activity to avoid falling | Evaluate function and fear, revise plan |
| Unequal withdrawal | Report denominator and investigate access |
| Downtime | Preserve obligations and reconcile |
| New AI version | Versioned evaluation, rollback and incident review |

## References

[^hc-e812]: Sherrington C, Fairhall NJ, Wallbank GK, et al. Exercise for preventing falls in older people living in the community. Cochrane Database Syst Rev. 2019;1:CD012424. https://doi.org/10.1002/14651858.CD012424.pub2 ; https://pubmed.ncbi.nlm.nih.gov/30703272/ [Canonical E812](../../evidence/SOURCES.md#e812). Primary PubMed review abstract and official Cochrane indexed record inspected 2026-12-08. Outcome-specific denominators and review-reported certainty; not independent appraisal here. Conventional exercise, not AI.

[^hc-e813]: Bhasin S, Gill TM, Reuben DB, et al. A Randomized Trial of a Multifactorial Strategy to Prevent Serious Fall Injuries. N Engl J Med. 2020;383:129–140. https://doi.org/10.1056/NEJMoa2002183 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC7421468/ [Canonical E813](../../evidence/SOURCES.md#e813). Primary PMC HTML abstract, Results and Discussion inspected 2026-12-08. NCT02475850; 86 practices, 10 US systems; adjudicated first serious injury and participant-reported first injury distinct. Supplements and independent appraisal pending.

[^hc-e814]: Pettersson B, Lundin-Olsson L, Skelton DA, Liv P, Zingmark M, Rosendahl E, Sandlund M. Effectiveness of the Safe Step Digital Exercise Program to Prevent Falls in Older Community-Dwelling Adults: Randomized Controlled Trial. J Med Internet Res. 2025;27:e67539. https://doi.org/10.2196/67539 ; https://pubmed.ncbi.nlm.nih.gov/40163860/ [Canonical E814](../../evidence/SOURCES.md#e814). Primary PubMed abstract and bibliographic record directly inspected 2026-12-08; PMC full text access challenged. NCT03963570; 1,628 participants, monthly self-reports, unequal attrition. No AI-specific intervention or independent appraisal.

[^hc-e815]: Latham NK, Hommel E, Kiesman M, et al. Clinical Decision Support for Fall Prevention in Primary Care: The eSTEPS Cluster Randomized Clinical Trial. JAMA Netw Open. 2026;9(10):e2639240. https://doi.org/10.1001/jamanetworkopen.2026.39240 ; https://pubmed.ncbi.nlm.nih.gov/42886484/ [Canonical E815](../../evidence/SOURCES.md#e815). Indexed primary journal abstract, Table 2 and Results, indexed PubMed and institutional reproduction checked 2026-12-08; direct publisher and PubMed retrieval blocked. Published October 2026. Matched-pair cluster trial; 24 initially randomized practices, 22 analyzed. EHR-integrated CDS, not isolated AI. Full trial flow, methods, conflicts and supplements pending.
