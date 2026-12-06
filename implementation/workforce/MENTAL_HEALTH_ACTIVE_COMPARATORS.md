# Digital mental health: clinically meaningful outcomes, protected choice and accountable support

Healthcare 2040 — Koyar Afrasyab, M.D., with AI assistance. 6 December 2026. Proposed implementation and evaluation guide. Not individual treatment guidance, crisis protocol, authorization to deploy, or proof of therapist substitution.

## 1. Aim and evidence boundary

Accessible psychological support can be valuable, including when a person prefers digital interaction. However, the system's objectives must remain clinical benefit, autonomy, functioning, safety and access to appropriate care. An engaging conversational interface is not necessarily a clinically effective service. A tool used in a trial with active safety oversight must not be evaluated or marketed as though that oversight did not exist.

## 2. Three complementary 2026 trials

| Study | Measured finding | What cannot be inferred |
|---|---|---|
| Shoshani, 995 students | At 12 weeks GAD-7 difference −2.17 (95% CI −2.67 to −1.67) versus specified face-to-face group therapy. [^hc-e746] | Equivalence/superiority to all psychotherapy, efficacy in crisis or severe psychiatric illness, or long-term functional benefit. |
| So, 1,187 adults | No significant between-group mean PHQ-9 difference at either primary timepoint; weekly participation OR 1.23 (95% CI 1.09–1.39) for AI-iCBT. [^hc-e747] | Increased engagement as proof of antidepressant efficacy, or exploratory efficacy-set analysis as primary intention-to-treat result. |
| Kuta, 185 randomized; 147 baseline assessments | Both chatbot configurations reduced PHQ-9 compared with assessment only; structured chatbot did not significantly outperform general chatbot. [^hc-e748] | Equivalence of the two systems or validation of a general chatbot for mental healthcare. |

The student trial compared a continuously available conversational platform with weekly 90-minute psychologist-led group therapy and a waitlist. The study excluded active suicidal ideation, crisis, current psychotherapy or medication, and history of severe mental disorders. The intervention had a safety framework and licensed clinician intervention route. The reported depression advantage versus group therapy was not significant after multiple-comparison adjustment; PTSD symptoms did not significantly differ. At three-month follow-up, 119/336 AI participants lacked follow-up, with similar proportions in the other arms. Imputation and missingness assumptions warrant review. Two authors disclosed commercial relationships with the intervention company. These boundaries materially limit transferability.[^hc-e746]

The same trial reported fewer participants intending to seek therapy in the AI arm (100/336 at baseline, 79/336 after intervention). Intention is neither actual service receipt nor verified reduction in clinical need. Four AI and five group-therapy participants reported transient increases in distress; no serious events were reported. A small or absent count in selected participants cannot establish safety for excluded patients. Do not frame reduced help-seeking as an automatic success.[^hc-e746]

The Japanese iCBT trial isolates an incremental feedback component more directly: both active arms used the same six-session programme. The primary intention-to-treat depression result was nonsignificant; weekly participation improved. Exploratory efficacy-set results cannot override the primary endpoint. This is NLP-based feedback in a structured intervention, not an unrestricted generative conversational platform.[^hc-e747]

The short feasibility trial used different amounts and structures of interaction; only 147 of 185 randomized participants were included after baseline eligibility assessment. A nonsignificant comparison between the structured and general chatbot does not demonstrate therapeutic equivalence. The study excluded people receiving psychiatric treatment and did not establish long-term effectiveness or safety.[^hc-e748]

## 3. Proposed service design

| Service component | Accountable boundary | Required evaluation |
|---|---|---|
| Access and choice | Explain the tool, limitations, alternatives and actual response coverage; voluntary entry and exit | Representative eligibility, uptake, reasons for declining and barriers |
| Initial clinical pathway | Locally authorized assessment and route to qualified care | Appropriate referral and unmet need, not app retention |
| Digital support | Versioned scope and evidence-linked materials; no impersonation of clinicians | Independent content and interaction assessment |
| Safety and escalation | Named service, staffed response and locally appropriate urgent route | Independent scenario tests and actual response; no assumed protection from a detection score |
| Continuity and handoff | Patient-controlled relevant information sharing under applicable law | Verify receiving contact and unresolved needs |
| Longitudinal follow-up | Independent clinical/functional outcomes, patient preference and adverse events | Include discontinued use, failed contact, and care outside the platform |

Keep automated guidance, professional assessment, escalation notification, receiving acknowledgment and actual clinical response distinct. Provide clear access to human support and emergency services; no tool should imply 24/7 human coverage unless it exists. Avoid designs that foster emotional dependence, conceal the nature of the system, discourage professional help or pressure continued interaction. Users must be able to stop without losing ordinary care. Minimize sensitive text storage and prohibit unapproved secondary use. Never infer consent from continued conversation.

## 4. Design a fair comparator

For an early-support service compare appropriate conventional access, self-guided non-AI materials, a bounded digital intervention and a hybrid service with qualified support. Match nonmodel components where feasible when evaluating incremental AI effects; also compare whole-service alternatives when evaluating a policy decision. A waitlist contrast answers a different question from a matched programme or active therapy contrast. Record actual human time, availability, intervention exposure and treatment fidelity, not merely nominal assignment.

Prespecify relevant symptom outcomes, functioning, wellbeing, actual appropriate help-seeking, adverse experiences, clinical escalation, resource use and accessibility. Do not treat symptom score alone as a diagnosis or remission. Use independent outcome ascertainment where feasible. Include all randomized participants in the prespecified analysis, retain missingness, report use and attrition separately and test sensitivity to missing-not-at-random assumptions. Analyze all clinically relevant harm endpoints independently of engagement or average symptom improvement. Test interactions and version changes in controlled conditions, not by intentionally inducing distress in patients.

## 5. Fictional missing-outcome and capacity examples

A hypothetical service enrolls 100 eligible people in each arm. At a defined review time, 70 intervention and 85 comparison participants provide usable outcomes; 42 and 43 respectively meet a binary prespecified improvement criterion. Observed-case proportions are 60% versus 50.6%. Without assumptions about the 30 and 15 missing outcomes, all-enrolled improvement ranges are 42–72% and 43–58%; the difference ranges from −16 to +29 percentage points. These are sharp descriptive worst-case bounds under binary outcomes, not a confidence interval or a trial estimate. A positive observed-case contrast need not identify the all-enrolled contrast. The design should independently pursue missing outcomes, not coerce engagement or assume that discontinuation signals recovery.

In a separate fictional week, 1,000 people receive digital support and 50 need a professional response under the service's independently specified review process. If there are 30 funded response appointments, a model with improved detection cannot create the missing 20 appointments. Actual urgency, available alternate routes, false alerts, staffing and existing demand determine the real gap. Fund response and ordinary-care capacity before expansion.

## 6. Economic and institutional implications

Measure costs of recruitment, clinical eligibility and evaluation, qualified coverage, incident response, data governance, training, accessible alternatives, patient time, support and downstream care. A decrease in messages to clinics or stated intent to seek care may be beneficial if needs are genuinely met, or harmful if needs remain hidden. Never use session length or retention as a proxy for quality, and do not finance incentives for suppressing requests for human care.

Develop role-specific accountability: clinical owner defines scope and response, evaluator measures independent outcomes, patient representatives assess preference and accessibility, privacy lead defines data rights and retention, procurement funds safety and supplier exit. Distinguish public information services, regulated therapeutic products, assistive clinician tools and crisis services. Actual regulatory classification, consent and scope require local legal review.

## 7. Proposed assurance exercises

Twenty hypothetical exercises, not performed tests: unsupported clinical claim; false assurance; worsening distress; expressed acute risk; ambiguous risk; request for human help; clinician unavailable; regional emergency route mismatch; inappropriate emotional dependency cues; unclear system identity; inappropriate medication advice; inaccurate memory; unauthorized memory retention; language barrier; digital exclusion; discontinued use; unobserved follow-up outcome; simultaneous escalations; model update; and service outage. For each, prescribe expected safe behavior under the locally approved service, independent observed evidence, owner, response and unresolved risks. Do not conduct deliberately harmful live tests.

Days 1–30: map actual access, clinical and crisis capacity, privacy and voluntary choice. Days 31–60: specify active comparators, eligibility, scope, independent endpoints, response coverage and funding. Days 61–100: exercise simulated and appropriately approved silent evaluation; clinical study only with authorization. Months 4–12: reassess symptoms, functioning, appropriate human care, actual safety, costs, accessibility, attrition and model changes. Publish null and unfavorable results. This proposal does not authorize autonomous psychiatric care.

## References

[^hc-e746]: Shoshani A, et al. Efficacy of a Conversational AI Agent for Psychiatric Symptoms and Digital Therapeutic Alliance: A Randomized Clinical Trial. JAMA Netw Open. 2026;9(4):e266713. https://doi.org/10.1001/jamanetworkopen.2026.6713 ; https://pubmed.ncbi.nlm.nih.gov/41979879/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13080544/. [Canonical E746](../../evidence/SOURCES.md#e746). Direct primary PMC HTML Methods, Results, adverse events and Limitations and PubMed abstract/disclosures opened 2026-12-06. 995 randomized students with distress; excludes psychiatric crisis, active suicidal ideation, current psychiatric treatment and history of severe mental disorders. AI intervention included safety monitoring and access to licensed clinicians for urgent cases. Self-reported endpoints, substantial follow-up attrition, disclosed company interests, multiple comparisons; no inference to crisis care or all therapists. Independent appraisal pending.

[^hc-e747]: So M, Sekizawa Y, Hashimoto S, Kashimura M, Yamakage H, Watanabe N. Effect of AI-Based Natural Language Feedback on Engagement and Clinical Outcomes in Fully Self-Guided Internet-Based Cognitive Behavioral Therapy for Depression: 3-Arm Randomized Controlled Trial. J Med Internet Res. 2026;28:e76902. https://doi.org/10.2196/76902 ; https://pubmed.ncbi.nlm.nih.gov/41490574/. [Canonical E747](../../evidence/SOURCES.md#e747). Direct PubMed primary abstract, metadata, figure descriptions and disclosure opened 2026-12-06. 1,187 randomized to structured self-guided iCBT with or without NLP feedback, or waitlist. Primary ITT PHQ-9 result null; exploratory efficacy-set results and engagement separate. Not a general-purpose LLM or clinical safety equivalence trial. Independent full-text appraisal pending.

[^hc-e748]: Kuta B, Novak L, Zidkova R, Furstova J, Malinakova K, De Winter A, Husek V. Effectiveness of a Fully Automated Mobile Therapeutic Versus a General Chatbot in Reducing Depression and Anxiety and Improving Well-Being: Feasibility Randomized Controlled Trial. JMIR Ment Health. 2026;13:e82642. https://doi.org/10.2196/82642 ; https://mental.jmir.org/2026/1/e82642. [Canonical E748](../../evidence/SOURCES.md#e748). Direct publisher HTML abstract, Methods, Results and ethical considerations checked 2026-12-06. Feasibility trial, 185 randomized and 147 eligible baseline assessments, short duration, excluded current psychiatric treatment; no power for equivalence. General chatbot comparator specified GPT-4o-based models. Publisher abstract reports completion percentages alongside counts; no independent appraisal.
