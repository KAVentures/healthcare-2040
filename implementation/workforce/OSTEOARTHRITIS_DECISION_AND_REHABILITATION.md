# Osteoarthritis service design: meaningful function and informed decisions

Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.

7 December 2026 | Proposed clinical service and evaluation architecture. Not patient-specific advice, a guideline, or authority to practice. [Evidence review](../../research/evidence-reviews/2026-osteoarthritis-decision-and-rehabilitation.md).

## Purpose

Offer timely appropriate assessment, accessible rehabilitation, and supported preference-sensitive decisions without automatically steering patients toward or away from surgery. The recent blended-care randomized trial did not demonstrate superiority at 12 months; smaller direct comparisons and a short-term review do not establish digital equivalence for every patient. [^hc-e773][^hc-e774][^hc-e775] The existing AI decision-aid study supports evaluating structured deliberation, not automated surgical selection. [^hc-e642]

## Comparative service configurations

| Arm | Service | Active protections |
|---|---|---|
| A | Improved in-person physiotherapy and accessible written materials | Qualified assessment, conventional access and same follow-up endpoints |
| B | Therapist-guided remote or blended rehabilitation | Non-digital option, adapted delivery, safe contact and escalation |
| C | B plus AI-assisted administrative coordination or bounded exercise-support drafting | Same clinical scope and response staffing; compare incremental AI, not bundled differences |
| D | Existing shared decision consultation versus consultation plus validated decision aid | Individual prediction uncertainty, clinician verification, preference capture and no automatic authorization or refusal |

A–C compare service outcomes; D is a distinct preference-sensitive decision study. Do not combine these into one omnibus success metric.

## Service workflow

1. Accept referrals through digital and human channels; record patient priorities, communication and mobility accommodations, current assessment status and whether urgent evaluation is needed under approved local clinical pathways.
2. Qualified clinicians establish the relevant diagnosis and suitability for rehabilitation. New concerning findings, unexplained deterioration, diagnostic uncertainty or inability to perform a prescribed activity trigger review rather than app reassurance. This document does not establish triage thresholds.
3. Discuss options, including accessible in-person care, remote and hybrid support. Confirm the person's goals, preferences, practical constraints and chosen configuration. Lack of a smartphone does not imply lack of motivation.
4. Qualified staff create and verify the plan. Track treatment plan version, device/app version, permitted AI assistance, accessible instructions and actual access to support. No unapproved autonomous modification of exercise or medical treatment.
5. Establish planned follow-up, contact route, named responsible professional, and handover criteria. Capture pain, function, burden and patient goals independently of app-use metrics.
6. Reassess at predetermined intervals and when clinically indicated. Distinguish a missing outcome, lack of engagement, inability to access support and failure to improve; record each separately.
7. For preference-sensitive surgical decisions, support discussion with validated information and calibrated risk estimates where available. Explain population fit, limitations and alternatives; record patient preference and decision quality independently of whether surgery proceeds.

## Architecture and accountable information

Proposed fields: episode ID, diagnosis and verification provenance, outcome instrument/version/date, baseline pain/function, patient goals, preferred contact channel, accessibility requirements, selected care modality, plan/version and responsible clinician, treatment exposure, AI model/configuration version, support requests with time and acknowledgement, reassessment or referral disposition, decision-aid provenance and displayed uncertainty, outcome missingness reason, patient-reported burden and cost. Minimize data; do not require continuous video surveillance or repurpose exercise recordings for model training without separate authority. Ensure human alternatives, exportable care plans and vendor-exit continuity.

## Capacity and economics — fictional calculation

An initial cohort has 800 patients assigned to hybrid care, with 15 initial qualified minutes per patient and 35% requiring 50 additional qualified minutes. Total initial and extra support is 800×(15+0.35×50)=26,000 minutes, about 433 hours, excluding all other rehabilitation sessions, urgent work, training and reserve.

A higher-access cohort of 1,100 patients with 45% requiring extra support needs 1,100×(15+0.45×50)=41,250 minutes, 687.5 hours. If only 550 hours are funded, that configuration is short 137.5 hours before other duties. More digital entry may generate more support work, even if initial time per patient is low. These are stipulated examples, not predicted patient demand or staffing targets.

For each alternative calculate incremental completed clinically appropriate episodes, meaningful functional improvement, cost and patient burden separately. Count equipment, licensed staff, training, technical support, travel, non-digital provision, rework, reassessment and displaced care. A lower booking cost is not proof of cost-effectiveness. Do not assign hypothetical surgery savings from a decision-quality result.

## Prospective evaluation

- Register the intervention, active comparator, eligibility, patient priorities and clinical safety scope. Use assignment-based analysis with prespecified missing-outcome sensitivity.
- Define pain and function outcomes separately using validated instruments, clinically justified margins, meaningful change and fixed follow-up windows. Report short- and longer-term outcomes, not only favorable visits.
- Measure patient goal attainment, time to appropriate care, treatment discontinuation, crossover, adverse events and escalation completion. Include patient costs and qualified workload.
- If testing noninferiority, predefine the clinical margin, justified statistical design, assignment-based and adherence-sensitive populations. A null superiority test is not equivalence.
- Distinguish effect of digital delivery from effect of professional contact and effect of AI. A factorial or nested design can test incremental components if ethically acceptable; all groups retain necessary assessment and support.
- Define access strata before enrollment and report missingness, uncertainty and patient preference rather than requiring digital uptake.
- Use independent outcome assessment and data review; do not accept vendor-only engagement, predicted outcome or self-reported time saving as a clinical benefit.
- For decision aids, assess comprehension, decisional conflict, value concordance, uncertainty understanding and clinical outcomes; no preferred surgical-rate target.
- Establish locally approved benefit, harm, response-time, receiving-capacity and financial gates before rollout. Suspend expansion if they fail; preserve human alternatives.

## Implementation stages and institutional ownership

| Stage | Owner | Deliverable |
|---|---|---|
| Baseline | Rehabilitation service and patient representatives | Measured need, access, existing outcome and workload distribution |
| Preparation | Clinical lead, IT, privacy and procurement | Qualified workflows, tested accessible alternatives, escalation capacity and data portability |
| Pilot | Independent trial and patient advisory team | Preregistered comparator, measurement plan, incident response and consent review |
| Controlled expansion | Clinical safety and budget holder | Sustained outcome evidence within approved uncertainty, no displaced essential capacity |
| Routine operation | Named clinical owner | Revision-specific monitoring, ability to revert, public aggregate outcomes and correction mechanism |

Different systems may fund physiotherapy through public provision, insurance or out-of-pocket payment; adapt eligibility, referral, compensation and data-sharing to locally verified rules. Rural configurations should measure travel and connectivity burdens. Resource-constrained settings should not scale remote enrolment without a qualified escalation route and equipment support.

## Twenty proposed tabletop failure scenarios

| Case | Expected service response |
|---|---|
| New concerning symptom | Escalate via qualified local clinical route |
| Diagnosis uncertain | Do not automatically enroll or reassure |
| Pain increases unexpectedly | Review according to clinical safety plan |
| Patient cannot perform activity | Offer professional adaptation |
| App inaccessible | Preserve equivalent human channel |
| Internet interruption | Supply safe offline alternative |
| Language mismatch | Arrange suitable communication support |
| Patient declines digital care | Preserve access to conventional care |
| AI drafts inappropriate plan change | Block execution and request review |
| Old plan reopened | Verify current version before use |
| Vendor changes exercise model | Reassess affected scope |
| Clinician unavailable | Activate designated cover |
| Support backlog exceeds capacity | Restrict rollout and resolve queue |
| Patient misses outcome survey | Record unknown, not improvement |
| Patient switches modality | Record crossover; retain evaluation follow-up |
| High app engagement, unchanged function | Reassess service rather than claim success |
| Digital prediction outside validation range | Abstain and explain uncertainty |
| Patient is pressured toward surgery | Protect preference-sensitive consultation |
| Supplier exit | Transfer plan, follow-up and responsibilities |
| Unauthorized video collection | Stop collection, investigate and preserve care |

These are proposed tests, not observed performance or clinical certification.

## References

[^hc-e642]: Jayakumar P, Rathouz PJ, Lin E, Trutner Z, Uhler LM, Andrawis J, Koenig KM, Tsevat J, Bozic KJ. Shared decision making using digital twins in knee osteoarthritis care: a randomized clinical trial of an AI-enabled decision aid versus education alone on decision quality, physical function, and user experience. EClinicalMedicine. 2025;89:103545. https://doi.org/10.1016/j.eclinm.2025.103545 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12528923/ [Canonical E642](../../evidence/SOURCES.md#e642). Primary PMC HTML summary, methods/results and limitations, and PubMed bibliographic record and conflict disclosure accessed 2026-12-05. Single-center open-label RCT; intervention combines education, preference elicitation and predictions; control education alone. Postrandomization exclusions, multiple comparisons without adjustment, nonblinded clinicians, and no peer-reviewed original model-development/validation publication noted by authors. Funding AHRQ; developer affiliations and institutional royalty agreement disclosed. Not a generative-AI intervention or independent clinical validation.

[^hc-e773]: Weber F, Kloek CJJ, Neumann S, et al. Effectiveness of a blended care intervention in physiotherapy with exercise and education for patients with hip or knee osteoarthritis (SmArt-E): A multicentre pragmatic randomized controlled trial. Osteoarthritis Cartilage. 2026;34(10):1525–1538. https://doi.org/10.1016/j.joca.2026.06.010 ; https://pubmed.ncbi.nlm.nih.gov/42373005/ [Canonical E773](../../evidence/SOURCES.md#e773). Primary PubMed abstract, bibliographic metadata and declaration checked 2026-12-07. German pragmatic trial in 27 practices, 330 randomized, mild hip and/or knee OA, 12-month co-primary outcomes. Full-text attrition, multiplicity, baseline eligibility, adherence and outcome appraisal pending.

[^hc-e774]: Kotnik P, Hussein M. Does physical therapist contact matter? A randomised controlled trial comparing telerehabilitation and booklet-based exercise for knee osteoarthritis. Eur J Transl Myol. 2026;36(2):15253. https://doi.org/10.4081/ejtm.2026.15253 ; https://pubmed.ncbi.nlm.nih.gov/42183822/ [Canonical E774](../../evidence/SOURCES.md#e774). Primary PubMed abstract and bibliographic identity checked 2026-12-07. Single-center 118-participant randomized study. Therapist-contact subgroup formed retrospectively within digital arm, not randomized. Full protocol, attrition, effect intervals and subgroup multiplicity pending.

[^hc-e775]: Wang Y, Wang K, Xian F, et al. Digital versus in-person physical therapy for osteoarthritis pain and function. NPJ Digit Med. 2026;9(1):912. https://doi.org/10.1038/s41746-026-02998-4 ; https://pubmed.ncbi.nlm.nih.gov/43052365/ [Canonical E775](../../evidence/SOURCES.md#e775). Primary PubMed abstract, metadata, figure descriptions and disclosures checked 2026-12-07; PMC and publisher HTML access blocked. Review search through 31 March 2025, 14 randomized trials, predominantly knee OA; therapist-guided digital versus supervised in-person care. Risk of bias, outcome scaling, exact certainty and overlapping trials require full-text independent review. Not a new trial or AI-effect estimate.
