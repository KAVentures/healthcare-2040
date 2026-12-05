# Patient access to results, understanding and clinical responsibility

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

5 December 2026. Targeted evidence extraction and original implementation proposal. Not a systematic review, independent appraisal, clinical guideline or deployment authorization.

## Research question and retrieval

Can an AI-native health system give patients timely, understandable test information without making them the sole safety mechanism for follow-up? Search on 5 December 2026: "patient perspectives immediate release test results portal JAMA network open 2023 Steitz"; "Steitz 2025 43879 patient friendly educational materials test results patient initiated messaging"; "patient anxiety immediately released laboratory test results 2026 40246"; "randomized trial electronic health record notification overdue abnormal cancer screening follow up Atlas 2023". Targeted selection of primary patient-experience and workflow studies with identified full HTML; not exhaustive, no formal database protocol, duplicate screening, pooled estimate, certainty assessment or independent appraisal. Prior active follow-up comparator evidence is covered in the [closed-loop handoff research](../evidence-pilots/closed-loop-handoffs/README.md).

## Extraction and limitations

| Source | Design and unit | Finding | What it cannot establish |
|---|---|---|---|
| C294 | Four-center survey; prior portal result users and care partners | 7,520/7,859 preference respondents favored immediate release; 8,139/43,380 delivered surveys returned | Universal preference, causality, clinical outcomes |
| C295 | Single-center interrupted time series; selected reviewed test results | Raw 24-hour messaging proportion 17.5% before versus 17.3% after (P=.22); 205,139 patients, 829,902 reviewed results | Staff minutes, message content, comprehension, AI effect, causal certainty |
| C296 | Single-center cross-sectional survey; recent viewing verified using records | 3,881/13,898 reported feeling somewhat, very or extremely worried or anxious awaiting results; most reported reduced anxiety afterward | Causal effect of timing, preferences among nonusers, safe automation |

Sources: primary HTML Methods, Results and limitations/discussion checked. The 2023 and 2026 surveys share an academic center and author group; they are not independent estimates of a universal patient preference. Different question wording, eligibility and timing prohibit direct percentage pooling. The 2025 study evaluates curated education, not personalized generative AI. The studies do not establish clinical benefit from the proposed intervention. [^hc-e635][^hc-e636][^hc-e637]

## Retrospective primary-source recheck: selection, distress and heterogeneous workload

On 5 December 2026 the PMC versions of E635 (Methods, Results and Table 1), E636 (Abstract, Methods, Results and Tables 1–2) and E637 (Methods, Results, Figure and Discussion) were reopened. The three original numerical extractions were confirmed. The anxiety wording in C296 is now closer to the source response categories rather than implying a validated moderate-severity threshold. This is AI-assisted verification against the published reports, not independent appraisal.

Additional findings materially change the interpretation. Only 829,902 of 1,012,972 released results were viewed (81.9%), so restricting measurement to viewed results excludes a substantial group. The raw messaging proportions in viewed and unviewed results were 17.4% and 6.8%, respectively (C300); these selected groups are not interchangeable. The adjusted analysis also reports opposite messaging changes in specific strata: primary-care tests −0.8 percentage points (95% CI −1.2 to −0.5), microbial/antibody/PCR tests outside primary care +2.1 points (1.0 to 3.1; C301). Do not mistake the overall null comparison for proof of uniform behavior or an absence of need. [^hc-e636]

The later survey reported that 629 respondents (4.6%) felt more worried after viewing and 264 did not answer the anxiety-change question. Future preferences were 12,095 immediate, 766 waiting for a clinician, and 840 uncertain (C302). These are different question denominators; neither majority preference nor a minority experiencing distress determines a universally appropriate release policy. Nonvalidated measures and selection limit inference. [^hc-e637]

**Design consequence:** report all released eligible results as the primary service denominator, including unseen or inaccessible records; measure understanding and completion separately. Record patient preferences without forcing a portal-only route. Sample patients who did not view results to establish whether alternative communication succeeded, and maintain explicit human support for sensitive results. Investigate differential workload by service and test type rather than financing on a pooled messaging assumption.

## Proposed service architecture

Use four separable layers: authoritative result delivery; explanation and patient choice; clinical assessment and action ownership; reconciliation and outcome measurement. Release or access events must not automatically complete a clinical obligation. Preserve result identifier, revision, source, timestamp, units, reference interval, ordering indication when authorized, responsible service and documented action plan. An amended result creates a review obligation under local policy; it must not silently overwrite the prior communication record. Maintain an accessible alternative channel independent of portal use.

| Event | Required service state | Forbidden inference |
|---|---|---|
| Result issued | Immutable source reference and named responsible team | Result clinically reviewed |
| Result accessed | Access event with channel and timestamp if available | Patient understood or accepted plan |
| Explanation produced | Source links, version and review boundary | Diagnosis or action completed |
| Clinical assessment | Documented decision, authority, required action or justified no further action | Patient received or understood communication |
| Contact attempted | Channel, outcome and retry/escalation plan | Patient reached |
| Action completed | Confirmed appropriate disposition or independently evidenced completion | Unverified status is success |

For uncertain external actions use the [completion reconciliation contract](../simulations/uncertain-completion-reconciliation/CONTRACT.md). Prevent duplicate orders or messages through action identifiers and reconciliation, but never let deduplication suppress a clinically distinct amended result. If the explanation layer is unavailable, the original result, named owner and clinically appropriate communication route remain available. No automated alteration of result values, prescribed treatment, or clinical urgency without separate validated authority.

## Comparative pilot

Enroll eligible result obligations at participating outpatient services, not merely portal users. Define test categories, urgency, excluded pathways and appropriate completion deadlines with local clinical leadership before enrollment. Emergency and other high-risk pathways retain existing escalation; no research procedure delays indicated care. Use privacy-approved data and independent safety review.

Compare (A) staffed ordinary result communication with structured ownership, (B) the same service plus curated plain-language explanations, and (C) the same service plus bounded AI-generated explanations. If A lacks a safe baseline, repair it before comparison. Use cluster allocation where shared inbox staff would otherwise contaminate arms; stratify by baseline performance and test mix. Do not withhold lawful access or human communication. Prespecify the estimand and account for clustering, repeated tests per patient, case mix, missing data and secular trends. Do not claim noninferiority unless an acceptable margin, power and analysis are independently agreed.

Primary proposed endpoint: proportion of eligible obligations with appropriate clinical disposition by a prespecified, urgency-specific deadline, verified in a blinded audit where feasible. Report the full eligible denominator and unresolved cases. A co-primary or key secondary patient-centered endpoint may be accurate teach-back of the next step in a randomly sampled group, with contact attempts and missing responses reported. Distinguish understanding, trust, and anxiety rather than merging them into a single satisfaction score.

Balancing measures: serious delayed actions, false reassurance, inaccurate explanation, inappropriate escalation, duplicate action, patient waiting and travel time, interpreter availability, human contact access, messages by content and role, staff minutes, overtime, and time to correction of amended results. Inspect outcomes by language, disability/access needs, digital access, age band and test category where lawful and sufficiently supported; protect privacy in small cells. Report uncertainty rather than declaring equality from nonsignificance. Record non-digital service outcomes separately.

## Economics and commissioning

Use a health-system and patient perspective. For each arm measure fixed integration, security and evaluation costs; per-result computation; clinician, nurse and interpreter time; contact attempts; follow-up investigations; and patient time and travel. Let N be eligible obligations, p verified appropriate completion probability, and C total incremental resource cost over the same period. Incremental cost per additional appropriate completion is (C_new-C_base)/(N*(p_new-p_base)) only when denominators are comparable and incremental completion is positive; otherwise report separate cost and effect. This is an analytical proposal, not a cost-effectiveness estimate or substitute for health outcomes. Model uncertainty and capacity limits; do not monetize unmeasured savings from fewer messages. Preserve safety and equity constraints rather than treating harm as an acceptable offset for lower messaging.

## Implementation and decision gates

First month: map existing owners and result states; inspect overdue and amended cases; co-design result explanations and alternative access with patients and staff; establish local legal review. Second month: test shadow output, source fidelity, language, accessibility, correction propagation and escalation. Third month: consider a bounded comparative pilot if local governance approves. These are illustrative milestones, not universal timelines. Predefine stop rules for serious preventable errors, material gaps in ownership, unavailable human routes or inability to reconcile results. Keep evidence of failures and correct claims, software and communication before resuming. Scale only following adequate comparative evidence and receiving-service capacity; do not equate higher engagement with safer care.

## Open scientific questions

Does a context-specific explanation improve verified understanding compared with high-quality curated text? Does it improve completion independently of additional outreach? Which tasks shift between patients and staff? Do patients who do not use portals obtain equivalent care? Does benefit persist after model and workflow changes? A future study must resolve these questions; none is answered by the three source reports.

## References

[^hc-e635]: Steitz BD, Turer RW, Lin CT, et al. Perspectives of Patients About Immediate Access to Test Results Through an Online Patient Portal. JAMA Network Open. 2023;6(3):e233572. https://doi.org/10.1001/jamanetworkopen.2023.3572 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC10028486/ [Source record E635](../../evidence/SOURCES.md#e635).

[^hc-e636]: Steitz BD, Guide A, Rodriguez K, et al. Patient-Friendly Test Results and Patient-Initiated Messaging Among Adult Outpatients. JAMA Network Open. 2025;8(11):e2543879. https://doi.org/10.1001/jamanetworkopen.2025.43879 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12625389/ [Source record E636](../../evidence/SOURCES.md#e636).

[^hc-e637]: Suresh U et al. Patient Anxiety About Immediately Released Laboratory Test Results. JAMA Network Open. 2026;9(10):e2640246. https://doi.org/10.1001/jamanetworkopen.2026.40246 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13684481/ [Source record E637](../../evidence/SOURCES.md#e637).
