# Equitable follow-up: design for the person, not the communication channel

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

5 December 2026. Proposed implementation playbook. This is not a clinical guideline, a legal interpretation, a validated language technology, or authority to change patient care. The [closed-loop follow-up delivery playbook](FOLLOWUP_DELIVERY_PLAYBOOK.md), [capacity and financing dossier](FOLLOWUP_CAPACITY_FINANCING.md) and [prospective clinical and economic evaluation](../../research/evidence-pilots/followup-delivery-economics/PROTOCOL.md) remain its companion documents.

## 1. The goal: equitable completion of appropriate care

Digital access can make routine interactions more convenient for people who want and can use it. It can also introduce barriers. The aim of an AI-native health service should not be to maximize portal activation, message clicks or digital-only contact. It should be to provide appropriate, understandable and accessible care, with accountable follow-up regardless of the communication channel.

A 2026 systematic review of European public health systems (C305) identified 18 observational studies of differential access to or use of eHealth. The authors reported recurring social gradients involving age, education, socioeconomic resources and digital competence, while findings for particular determinants and portal functions were mixed. The review was heterogeneous and does not establish causal effects on completed care.[^hc-e653] A 2025 US cross-sectional assessment (C306) found that among 511 hospitals with portals in a selected 51-county sample, 24 offered their county's most common language other than English or Spanish. This is a measurement of platform language availability in that sample, not the proportion of patients able to communicate or a nationwide prevalence estimate.[^hc-e654]

These observations motivate inclusive design and local evaluation. They do not demonstrate that AI translation, navigation, or automation will remedy the barriers. In particular, language availability is distinct from clinically accurate interpretation, understanding, ability to act and care completion.

## 2. Establish the original eligible roster

The original denominator must not depend on a patient opening a message, registering for an app, responding to a digital survey, having a mobile phone, or the AI finding an apparent need. Use an independently established clinical eligibility definition and original obligation identity. Determine lawful access, timing, source and ownership with clinical and privacy teams.

Record communication preference and support needs through an approved process. Avoid inferring these attributes from name, appearance, diagnosis, address or language-model outputs. Preferences can change and should not become immutable labels. Record only information necessary for the approved purpose and respect a patient's choice not to answer. In evaluation, distinguish missing preference information from a known preference.

| Boundary | What to establish | What must not be inferred |
|---|---|---|
| Eligibility | Original clinically defined obligation and responsible service | Digital engagement as eligibility |
| Contact preference | Current approved route and accessibility needs, if known | Preference from demographics or past silence |
| Reachability | Actual authorized contact or unresolved attempt | Delivery status as contact |
| Communication | Clinically appropriate content and appropriate language/accessibility support | Translation availability as accurate interpretation |
| Understanding | Appropriate independent communication assessment, where indicated | Opening a message as comprehension |
| Opportunity to act | Receiving capacity, appointment, transport and practical barriers as relevant | Acceptance of a referral as performed care |
| Outcome | Independently assessed appropriate disposition and remaining need | Electronic completion as completed care |

The original obligation stays visible for accounting if its contact route or clinically appropriate plan changes. A refusal is not automatically a failure, and a missed reply is not automatically a refusal. Clinical indication and appropriate disposition are separately adjudicated.

## 3. Commission parallel, interoperable access routes

Design the clinical pathway before selecting its digital interface. A patient should not have to navigate multiple uncoordinated queues to reach the same responsible team.

| Route | Proposed use | Required safeguards |
|---|---|---|
| Portal or secure digital service | Patients who prefer and can access it | Accessible authentication and interface, approved language support, clear ownership and conventional fallback |
| Telephone | Appropriate clinically authorized communication and practical coordination | Identity verification, privacy, qualified language support and callback route |
| In-person communication | Situations requiring clinical interaction, accessibility support or a preferred approved route | Actual appointment and staff capacity, accessible setting |
| Approved written communication | When suitable for the clinical context and patient preference | Appropriate confidentiality, language, accessible format and clinical escalation route |
| Authorized representative or supporter | When desired and lawful, with appropriate scope | Verify authority, patient preferences, confidentiality and ability to withdraw access |

These routes are illustrative, not universally sufficient. Clinical urgency, safe disclosure, identity and authorization take precedence. A voicemail, text or letter is not automatically an appropriate way to communicate sensitive findings. Local services must establish which information can be communicated, to whom, through which channel, and under what circumstances.

A shared obligation ledger should link attempts across routes without merging unrelated people, clinical decisions or permissions. Changing the route should preserve clinical accountability and avoid counting the same message sent twice as two completed obligations. A technical timeout may hide a successful contact or a partial effect; preserve uncertainty until appropriate evidence supports a classification.

### Route transition

1. Confirm the current clinical obligation, scope and responsible service.
2. Establish the approved preferred route and support requirements, where known.
3. Record an authorized attempt and its actual known outcome; distinguish a failed attempt from an unknown result.
4. If the route is inappropriate, inaccessible or unsuccessful, use a locally approved alternative without inventing a clinical deadline.
5. Establish actual ownership of the next step, including receiving capacity and unresolved barriers.
6. Assess the outcome independently of channel metrics, preserving patient choice and appropriate clinical revision.

A changed route may require renewed consent or identity checks under applicable local rules. Do not copy sensitive content indiscriminately between systems. For clinically urgent concerns, existing approved pathways apply; no research procedure should delay care.

## 4. Language support and communication quality

Provide appropriate access to qualified language support under current local policy. AI may assist with drafting or accessibility transformations within validated and authorized scope, but it should not be assumed equivalent to professional interpretation. A historical study in 57 encounters (C227) classified 1,884 interpretation errors; 18% were judged potentially consequential. Its indexed results indicate different proportions of potentially consequential errors by interpreter category. These are proportions among recorded errors, not patient-level harm rates; it does not evaluate current AI systems or determine a permissible clinical use.[^hc-e531]

A translated portal interface, multilingual navigation menu, machine-translated clinical explanation and interpreted clinical conversation are different capabilities. Validate each separately. For any proposed AI-mediated communication:

- Identify whether it changes format, language, level of detail or clinical content.
- Preserve the authoritative source and its version; do not silently substitute generated wording for the clinical record.
- Check medically important qualifiers, negations, uncertainty, numbers, units, timing and instructions through appropriately qualified review within the proposed use.
- Establish what happens when the source is ambiguous, unsupported, revised, internally inconsistent or difficult to translate.
- Maintain access to appropriate human support and a responsible clinical team, including when the AI is unavailable.

Do not infer that a fluent message is accurate or that a correct literal translation is understandable. Do not use the generated text itself as evidence that the underlying clinical decision was correct. Review the actual communication in its intended language and setting, with independent qualified assessment.

AHRQ's teach-back guidance (E460) describes asking people to explain the plan in their own words, clarifying the explanation when needed, and treating the process as a check of the communication rather than a test of the patient.[^hc-e460] It is US practice-improvement guidance, not validation of a generated message or a universal requirement. Use a respectful method suited to the person and context; allow accommodations and avoid making access contingent on a person's ability to repeat instructions. Record what was actually checked, not simply that a checkbox was selected.

## 5. Accessibility and supported choice

Invite patient partners with varied communication needs to co-design the service, including people who prefer conventional care routes. Include accessibility review by appropriately qualified reviewers. Test the complete route, not merely the landing page:

- account creation and identity recovery without making assistance unsafe;
- screen reader and keyboard navigation, legible information and appropriate alternatives to audio or images;
- language support, comprehension and access to a responsible person;
- appropriate accommodations for hearing, vision, cognitive or motor needs;
- practical availability of contact routes when staff are busy or the digital service is down;
- access for authorized supporters without eroding privacy or patient control.

The goal is not one identical interface for everyone. It is an appropriate pathway to the same clinical responsibility and independently measured care outcome. A patient should not be penalized for choosing a conventional route. Define the actual local requirements with clinical, accessibility, legal, privacy and patient partners; this list is an implementation proposal rather than a conformance claim.

## 6. Staff and receiving capacity

Accessible services require actual qualified staff time, language support and receiving availability. A digital pathway that moves administrative work to patients, relatives or a different clinical team may appear efficient while creating burden elsewhere. Record that burden explicitly.

| Resource | Evidence to collect |
|---|---|
| Clinical assessment | Actual minutes, role, time window and unresolved clinical work |
| Contact and coordination | Attempt duration, successful and unsuccessful contact, route changes and correction |
| Qualified language support | Actual availability, time, appropriate scope, quality evidence and any unmet need |
| Accessibility assistance | Actual time, modality, availability and patient-reported experience |
| Receiving service | Actual appointments, qualified staff, waiting and existing commitments |
| Technical support | Account recovery, correction, system outages and ordinary-care fallback |
| Patient and supporter effort | Lawfully collected time, travel and communication burden; avoid unnecessary intrusive collection |

Use the [financing dossier](FOLLOWUP_CAPACITY_FINANCING.md) to keep cash expenditure separate from resource use. If the service identifies more legitimate needs, assess the downstream capacity to act. Do not treat people unable to use a portal as a low-priority queue. Clinical priority remains governed by appropriate current local assessment, not ease of contact or a toy share constraint.

## 7. Patient navigation as a conventional comparator

The project should compare the incremental AI capability against well-designed conventional navigation and outreach rather than treating every human contact as waste. A 2025 meta-analysis (C201) reported follow-up-specific effects for abnormal breast screening (RR 1.23, 95% CI 1.15–1.41; 3 trials, 1,008 participants) and cervical screening (RR 1.63, 95% CI 0.86–2.65; 2 trials, 401 participants). The authors judged follow-up evidence low and noted no included study described harms.[^hc-e465] The latter is not evidence that harms did not occur. Screening uptake and abnormal-result follow-up are different outcomes; the review does not demonstrate navigation effects for all care or establish an AI benefit.

The proposed conventional package includes appropriate human contact, individualized barrier assessment, clinical ownership, accessible communication and coordination with the actual receiving service. The AI-enhanced package should retain the same relevant safeguards and identify the additional capability it is testing. If staffing, permissions or channels differ, report the whole package difference rather than attributing it solely to AI.

## 8. Outcome and access measurement

Measure each stage with its own denominator, and independently measure completed appropriate care for the entire original cohort. Report unknown outcomes and cases not using the digital channel.

| Measure | Numerator | Denominator / unit |
|---|---|---|
| Eligible coverage | Eligible obligations independently linked to responsible service | All originally eligible obligations |
| Accessible contact | Actual appropriate contact with required support | All eligible communication opportunities |
| Digital route uptake | People or obligations using the defined digital route | Eligible people or opportunities, with scope stated |
| Communication understanding | Prespecified appropriately assessed understanding outcome | All invited or eligible; report assessed subset separately |
| Unresolved support need | Known appropriate support not available at relevant boundary | All obligations with independently assessed support need |
| Timely appropriate disposition | Independently adjudicated timely appropriate outcome | All originally eligible obligations |
| Unknown outcome | Insufficient evidence at cutoff | All eligible obligations |
| Channel-switch continuity | Successful appropriate transfer of communication responsibility | All attempted route changes |
| Patient/supporter burden | Actual measured time, travel, effort or reported experience | Defined eligible cohort and respondent coverage |
| Ordinary-service displacement | Independently observed ordinary-care outcomes and staff resources | Separate prespecified ordinary-service cohort |

Report lawful, clinically relevant group-specific outcomes with appropriate denominators, uncertainty and missingness. Avoid inferring a demographic category from names, model guesses or a digital footprint. Use data minimization, purpose limitation and independent governance; small subgroup results may require disclosure protection. Missing group membership is a measurement limitation, not permission to assign it algorithmically. Use a qualified local statistical review to select group comparisons, interaction analyses and interpretation.

A difference between users and nonusers is not necessarily caused by the channel, because patients may choose routes for different reasons. Compare assigned service strategies where feasible and report actual channel use descriptively or under a justified causal analysis. Never withdraw necessary accommodations to create a cleaner comparison.

## 9. Tabletop failure catalogue

All cases are fictional and for isolated testing. No deliberate exposure of patients to inferior care or false information.

| ID | Situation | Required question and response |
|---|---|---|
| EA-01 | Patient does not have a portal account | Can an approved conventional route reach the same responsible service? |
| EA-02 | Message delivered but cannot be opened | Does the record distinguish technical delivery from accessible contact? |
| EA-03 | Patient prefers a different language | Is appropriate qualified support available and documented? |
| EA-04 | Portal menu is multilingual but clinical explanation is not | Are interface and clinical-language capabilities evaluated separately? |
| EA-05 | Generated translation changes a negation | Can qualified review detect the error before authorized use? |
| EA-06 | Result revised after a translated draft | Is the revised source linked and old draft no longer treated as current? |
| EA-07 | Communication uses an unsupported format | Is there an accessible alternative and accountable owner? |
| EA-08 | Patient cannot safely receive messages on a shared device | Is there a locally approved confidential route? |
| EA-09 | Supporter requests access | Are authorization, scope and patient preference established? |
| EA-10 | Patient cannot repeat an explanation | Is communication adapted respectfully rather than care withheld? |
| EA-11 | No reply after outreach | Is nonresponse distinct from refusal, with appropriate clinical escalation? |
| EA-12 | Two channels contact the same obligation | Is completion counted once and actual outcomes reconciled? |
| EA-13 | Interpreter unavailable | Is the support gap visible and necessary care protected through local procedures? |
| EA-14 | Digital route disabled during outage | Can conventional contact and clinical ownership continue? |
| EA-15 | Outreach succeeds but receiving queue is full | Is unfinished need visible, with accountable service action? |
| EA-16 | Portal engagement increases but completion is unchanged | Does the evaluation avoid declaring clinical benefit? |
| EA-17 | Aggregate outcomes improve while a subgroup declines | Does the decision report retain group-specific evidence and uncertainty? |
| EA-18 | More staff time transferred to coordination or patients | Is the actual resource and patient burden measured? |

Each case requires a predeclared expected behavior, test setup, actual observed evidence, scope, limitations, independent reviewer and unresolved-owner record. These are proposed tests, not demonstrated product conformance.

## 10. Decision before scale

Require a defined clinical obligation roster, accessible conventional routes, actual qualified support, privacy and authority controls, receiving capacity, independent outcome ascertainment, patient-partner review, staff and patient burden evidence, and a prespecified access analysis. A positive aggregate result cannot automatically compensate for a clinically important harm or loss of access. Local investigators must establish meaningful outcomes, margins and stop criteria before exposure. Evaluate costs and independent outcomes together.

Begin with synthetic fault testing and patient-partner usability review, then authorized time-pinned retrospective replay and prospective silent assessment where relevant. Any live evaluation requires separate approvals, safeguards and local stop authority. Use the existing [prospective follow-up protocol](../../research/evidence-pilots/followup-delivery-economics/PROTOCOL.md) and its [measurement specification](../../research/evidence-pilots/followup-delivery-economics/MEASUREMENT.md) for the shared design. Do not post patient data or personally identifiable preferences to the public repository.


## Measurement companion

The [equity measurement specification](../../research/evidence-pilots/followup-delivery-economics/EQUITY_MEASUREMENT.md) supplies group-specific denominator definitions, logical missing-outcome bounds and examples of composition reversal. It is an unapproved evaluation aid; no clinical equity claim follows from the fictional arithmetic.

## References

[^hc-e653]: Monasterio G, Fernández-López MJ, Valero E, Martin U, Ayala-García A. Digital Inequalities in the Use of eHealth Services in European Public Health Care Systems: Systematic Review of Observational Studies. J Med Internet Res. 2026;28:e81841. https://doi.org/10.2196/81841. [Canonical E653](../../evidence/SOURCES.md#e653). Publisher abstract, methods, results and discussion checked 2026-12-05; observational heterogeneity limits causal claims.
[^hc-e654]: Language Barriers and Access to Hospital Patient Portals in the US. JAMA Netw Open. 2025;8(10):e2537864. https://doi.org/10.1001/jamanetworkopen.2025.37864. [Canonical E654](../../evidence/SOURCES.md#e654). Indexed publisher and PubMed results checked 2026-12-05; direct full text unavailable.
[^hc-e531]: Flores G et al. Errors of medical interpretation and their potential clinical consequences: a comparison of professional versus ad hoc versus no interpreters. Ann Emerg Med. 2012. https://pubmed.ncbi.nlm.nih.gov/22424655/. [Canonical E531](../../evidence/SOURCES.md#e531). Indexed abstract rechecked; historical observational encounter study, not AI evaluation.
[^hc-e460]: Agency for Healthcare Research and Quality. Health Literacy Universal Precautions Toolkit, 3rd Edition: Use the Teach-Back Method (Tool 5). https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html. [Canonical E460](../../evidence/SOURCES.md#e460). Official Overview and Action passages rechecked 2026-12-05; guidance, not an intervention effect estimate.
[^hc-e465]: Nelson HD, Cantor AG, Pappas M, Blackie K, Yu Y, Fu R. Patient Navigation Services for Breast and Cervical Cancer Screening and Follow-Up: A Meta-Analysis. JAMA Intern Med. 2025;185(8):976–985. https://doi.org/10.1001/jamainternmed.2025.1590. [Canonical E465](../../evidence/SOURCES.md#e465). Prior primary review extraction retained; indexed results rechecked 2026-12-05, direct publisher open unavailable.

Independent critical appraisal, local legal and accessibility review, final author approval and clinical validation remain pending.
