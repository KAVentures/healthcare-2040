# Healthcare 2040
## A guide for physicians, nurses and healthcare professionals

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

[Authorship and AI disclosure](../../AUTHORSHIP.md). AI assisted research, drafting, modelling and editing; independent scientific appraisal and final author approval remain separate requirements.

**Working manuscript, 30 November 2026 | Editorial version 0.3-draft.2**

This is an independent, AI-assisted design and research guide, not a clinical guideline, medical advice, workforce forecast or authorization to change practice. Its evidence is shared with the policymaker and public editions. Specific clinical tools and workflows require appropriate local evaluation, authority and training.

## How to read this draft

This standalone core reading edition preserves the ten central chapters of the [extended working manuscript](BOOK.md). Specialist material, implementation details and additional sources remain there. This is an editorial extraction, not a new appraisal or final publication.

[1. A better day at work](#1-a-better-day-at-work) · [2. What AI is already showing us](#2-what-ai-is-already-showing-us) · [3. Work effectively with a capable assistant](#3-work-effectively-with-a-capable-assistant) · [4. What greater delegation could mean](#4-what-greater-delegation-could-mean) · [5. The patient journey is your unit of improvement](#5-the-patient-journey-is-your-unit-of-improvement) · [6. Your specialty may change differently from another](#6-your-specialty-may-change-differently-from-another) · [7. Make safety useful rather than burdensome](#7-make-safety-useful-rather-than-burdensome) · [8. Learn and maintain independent competence](#8-learn-and-maintain-independent-competence) · [9. Participate in redesign](#9-participate-in-redesign) · [10. What to hope for by 2040](#10-what-to-hope-for-by-2040)

[Evidence interpretation and targeted source recheck](../editorial/ENDPOINT_RECHECK_2026_12_06.md). The draft contains empirical research, proposed designs and fictional quantitative scenarios; these are not interchangeable. The references remain at the end of the manuscript.

## 1. A better day at work

Imagine beginning a clinical shift with the relevant records already assembled, source-linked and organized. Missing or contradictory information is visible instead of hidden in a fluent summary. During an encounter, the approved system helps prepare documentation while you concentrate on the patient. Afterward, the outstanding decisions, referrals and tests have clear owners. At the end of the shift, a colleague can see what has actually been completed and what still needs attention.

This is a design target. It is not a description of a currently validated integrated service. Each component may work differently, and the complete pathway needs evaluation. The point is to reduce avoidable work rather than simply replace one series of clicks with another.

For many healthcare workers, a tool that saves time may be valuable even if the number of visits does not increase. It may make it easier to finish work during paid hours, spend time with a patient, teach a junior colleague or recover from a busy shift. The organization should decide what it intends to achieve with the time and measure whether that benefit occurs. Do not assume a staffing reduction is the only meaningful result.

Start by asking what gets in the way of good care in your service. Is it repeated data entry, a poor interface, lack of available beds, unowned results, insufficient interpreter access, or something else? A useful AI proposal should address the real problem. Sometimes the answer is not AI at all.

## 2. What AI is already showing us

The technology is developing across several different classes. Some systems identify a particular feature in an image. Some prepare information from authorized records. Others retrieve evidence and offer reasoning assistance. Increasingly capable models may combine these functions. A device, a general-purpose chatbot and an integrated clinical workflow are not interchangeable.

A good illustration is diabetic eye screening. In a randomized study at an academic pediatric diabetes centre, participants aged 8–21 with diabetes were offered point-of-care autonomous testing or conventional referral and education; completion was 81/81 versus 18/82 analyzed (100% versus 22%; one of 83 randomized controls was excluded after inadvertent enrollment in another screening study) (C029; [trial](https://pubmed.ncbi.nlm.nih.gov/38212308/)). Of 25 intervention participants with positive results, 16 attended eye-care follow-up within six months (C542); nine did not. The secondary control outcome was initial screening attendance, not the same conditional referral outcome. It did not establish treatment completion, long-term vision benefit or pediatric regulatory authorization. It shows why the organization of a service can matter as much as the detector itself. [^hc-e107]

A randomized diagnostic-vignette study of 50 physicians found an adjusted +2 percentage-point difference in the primary reasoning score with LLM access (95% CI −4 to +8), which was not statistically significant. A separate exploratory comparison found higher standalone-model scores than conventional resources alone; it did not test independent clinical care (C013). A separate randomized study of 92 physicians completing management vignettes found a 6.5-point improvement in the scoring rubric (95% CI 2.7–10.2) with GPT-4 assistance, but an additional 119.3 seconds per case (95% CI 17.4–221.2). Better reasoning was not synonymous with faster work. The study also reported an inconclusive comparison of assisted clinicians against standalone GPT-4; it was not an equivalence or clinical autonomy trial. [^hc-e090] The combination of clinician and AI should not be assumed automatically better than either alone. Workflow, access to information, anchoring and verification all matter. The same 50-physician study did not demonstrate shorter case-solving time (adjusted difference −82 seconds, 95% CI −195 to 31; C576). Do not extrapolate these simulated-task timings to staffing or actual clinical productivity. [^hc-e038]

A pragmatic primary-care trial in Kenya randomized 103 clinical officers across 16 facilities. The prespecified 14-day treatment-failure outcome occurred in 102/4,693 versus 94/4,654 analyzed patients, with adjusted OR 0.77 (95% CI 0.55–1.08); no statistically established benefit (C006). Raw proportions and adjusted effects differ in direction. Clinical assessment of a new workflow needs patient outcomes, clustering, exclusions and independent safety evaluation rather than an assumption of superiority. [^hc-e006]

The important clinical question is not whether AI is good or bad in general. It is what a particular configuration can accomplish with the actual information, patients and professional resources available. Technical progress is a reason to test newer and more ambitious designs, not permission to change clinical actions without evidence.

Read evidence with the endpoint in mind. A correct answer to a simulated case is not a completed treatment pathway. A diagnostic accuracy study is not a mortality trial. A short-term symptom improvement is not proof of durable benefit. A study showing no statistically significant difference is not necessarily an equivalence study. These distinctions apply equally to favorable and unfavorable research.

### Read the evidence as a clinician

A positive diagnostic study should answer what was detected and in whom. For example, a 2026 synthesis found higher overall adenoma detection with computer-aided colonoscopy, but no clear increase in advanced adenoma detection (C116). The difference matters when considering procedure burden, pathology and follow-up. This does not invalidate the technology or determine its use for your patients; it tells you which clinical questions remain unresolved. [^hc-e292]

In mental healthcare, a randomized study of a particular generative AI intervention found greater short-term symptom improvements than a waitlist (C060). This is more clinically direct than a test of medical knowledge. It is not a comparison with active psychotherapy or evidence about every general-purpose chatbot. When considering a new service, inspect eligibility, intervention, comparator, outcomes, safety and follow-up. A clinically meaningful result is specific to the tested arrangement. The research centre reports that Therabot staff intervened 15 times for safety concerns and 13 times to correct inappropriate outputs. These events cannot be interpreted as unique affected patients, a harm rate or evidence of safe unsupervised use (C579). [^hc-e189] A 2026 synthesis of 20 behavioral-medicine randomized studies found small, uncertain pooled depression and anxiety effects; the depression confidence interval included zero with a more conservative sensitivity method. Fourteen trials were judged high risk of bias, and only eight documented safety monitoring or adverse-event reporting (C580–C581). Keep symptom change, function, safety, and the staff time needed for escalation separate when evaluating a service. [^hc-e190]

In documentation, a stepped-wedge randomized study reported less exhaustion and time spent on notes (C012). Not all wellbeing outcomes improved. If a local programme releases time, your organization should ask whether it actually reduces burden, improves continuity or supports more appropriate care. None of those destinations can be inferred from the number of generated notes. [^hc-e037] In a five-center observational scribe study, adoption was associated with 16 fewer documentation minutes per eight scheduled patient hours and approximately half an extra visit per week. The two metrics have different denominators, and the study did not demonstrate a significant change in EHR time outside working hours. Ask whether editing, corrections and downstream work have moved to another person or time of day. [^hc-e003]

Randomized results vary even between two ambient scribes in the same 238-physician trial: −9.5% (95% CI −17.2 to −1.8) versus usual care for one tool and −1.7% (−9.4 to +5.9) for the other (C626). A separate stepped-wedge trial found less exhaustion and note time, but the apparent reduction in work outside work was sensitive to extreme observations and professional fulfillment did not significantly improve as reported (C012, C627). A single-surgeon 2026 trial found faster processing alongside 19 versus nine identified medical documentation errors (C628), not a proven difference in patient harm. Evaluate all work, including corrections, signing, communicating changes and staff receiving the note. Preserve patient choice about recording under applicable local rules, and do not assume a generated note is accurate or an action has been performed. [^hc-e007][^hc-e037][^hc-e851] [Comparative evidence and evaluation contract](../../research/evidence-reviews/2026-ambient-documentation-randomized-evidence.md).

The skill is not to become an expert on every model benchmark. It is to identify the clinical question the evidence actually answers, and what additional evidence your service needs.

## 3. Work effectively with a capable assistant

A capable clinical assistant may help organize information, retrieve evidence, consider alternative explanations and prepare a structured draft. It may also produce unsupported details or omit relevant information. In a held-out comparison of 100 selected historical ED notes, GPT-4-0613 summaries contained unsupported information in 42% and relevant omissions in 47%; these overlapping categories and fixed old model versions do not estimate current clinical injury. A 2026 ambient-scribe pilot likewise found omissions and potentially consequential errors in a selected subset of drafts. [^hc-e829][^hc-e511] The correct way to use it depends on the approved workflow, not on generic confidence in or distrust of AI.

For an authorized support task, identify the question and relevant context. Understand what information the system can actually see. A source-linked claim should still be applicable to the patient and decision. The system should make limitations and unavailable information visible. Follow local review requirements, and retain responsibility for actions assigned to you.

When evaluating a reasoning tool, compare different interaction designs. Independent initial assessment may reduce anchoring in some cases. An AI-first draft may be more efficient in others. A second checker may help identify omissions if it can access the underlying information. Whether these architectures improve decisions is an empirical question.

Existing clinical care is not a zero-risk comparator: a 2019 synthesis of observational studies across medical settings estimated preventable patient harm at 6% (95% CI 5–7%), with substantial differences between settings and ascertainment methods. Use that finding to motivate measurement of the actual local comparator, not to justify a fixed acceptable AI error rate (C582). [^hc-e827] A clinician's review is not inherently independent if the system has already framed the problem, nor is a second model inherently independent because it comes from a different provider. A controlled trial among 44 physicians who completed AI-literacy training found a 14.0-point adjusted reduction in reasoning score when deliberately flawed suggestions were shown rather than correct suggestions (C014); this was not a comparison against unaided clinical care. [^hc-e039] See [documentation safety and review design](../editorial/CORE_SAFETY_EVIDENCE_RECHECK_2026_12_09.md). Look at actual conditional error detection and correction. Review should be designed to catch the important mistakes, not just verify that the answer reads well.

Keep practical habits that support safe care: distinguish recorded facts from generated interpretations, check patient identity and timing, recognize missing data, use current applicable evidence, and do not confuse a proposed action with an executed one. If a tool does not have appropriate access or authorization, do not provide it with protected information or use it to bypass the clinical process.

### Working with increasingly capable medical agents

A 2026 published benchmark of sequential diagnosis reports strong performance from an AI system that actively requests information and revises its diagnostic assessment (C090). Other research tests simulated longitudinal consultations and EHR workflows. These are meaningful advances beyond medical question answering, but not proof that an agent can safely manage real patients. [^hc-e248]

In future workflows, distinguish a recommendation from an actual action. An order described in a note is not necessarily an order placed; an acknowledged referral is not necessarily care completed. Review systems should be tested for errors they correct and errors they introduce. A second opinion is not independent simply because it comes from another model. The [clinical-agent programme](../../implementation/clinical-agents/README.md) proposes comparative evaluations and accountable recovery. It does not change professional authority or clinical protocols.

### Use diagnostic assistance without losing independent reasoning

An assistant can propose alternatives, organize evidence and reveal inconsistencies, but the useful clinical question is whether it improves a specific decision with the information available at that time. In a four-ED Swiss randomized cluster crossover trial, a computerized diagnostic decision-support system did not improve the prespecified composite diagnostic-quality-risk endpoint (C308). The confidence interval does not establish equivalence; the finding is not a verdict on all forms of medical AI. [^hc-e662]

A secondary study from that same trial identified diagnostic-label discrepancies with high discrimination against physician ratings (C309). Cases lacking documented subsequent care were assumed unchanged, and reviewer agreement was imperfect (C310). A diagnosis may appropriately change as disease evolves; an unchanged label can still be wrong. Treat the screen as a reason to examine a case, never a definitive verdict on a patient or colleague. [^hc-e663]

A further report from the same trial found fewer consultations with senior physicians during intervention periods (C311). This does not establish whether those consultations were unnecessary or whether removing them was safe. Preserve the clinical consultation route and evaluate actual substitution, not just tool usage. [^hc-e664]

A proposed bounded workflow is to capture a source-linked problem representation, document relevant information gaps, compare clinically important alternatives, record the decision and uncertainty, and establish the next reassessment obligation. For uncertain or high-risk presentations, retain clinically indicated senior review, examination and immediate care. Do not delay urgent treatment to complete a software checklist. A negative AI output is not proof of absence of disease; a suggestion is not an order. Distinguish the working diagnosis from confirmed disease, and record later information separately from what was available when the decision was made.

Measure missed opportunities for diagnosis, avoidable delay and actual consequences alongside overtesting, incidental findings, workload, escalation and patient experience. Use clinical review that considers the original decision context and samples unflagged cases. See the [diagnostic safety companion](../../research/evidence-reviews/2026-diagnostic-assistance-and-outcomes.md).

ACCESS2 extends the access evidence: in 397 participants attending diabetes care, screening completion was 99.5% versus 98% in the White and non-White cohorts, compared with prior-exam proportions of 79.8% versus 61.8%. The authors report equivalence in completion, not randomized evidence of the incremental AI effect. Against standard grading, sensitivity for more-than-mild retinopathy was 100% (95% CI 67.6–100%) and specificity 76% (71.4–79.9%). The wide sensitivity interval does not establish perfect detection. Measure invalid images, subgroup accuracy, clinically indicated referral and completed treatment independently; do not assume completion equity establishes diagnostic equity. Full methods appraisal remains pending (C624–C625). [^hc-e108]

Before evaluating a new screening workflow, establish who remains responsible for invalid results and indicated follow-up. A referral acknowledgement is not proof of assessment or treatment; an unknown outcome should remain visible until proportionately reconciled. The [screening-to-care decision instrument](../../implementation/portfolio/SCREENING_COMPLETION_DECISION.md) includes proposed tabletop exercises for rejected referrals, full receiving queues and outside care. Evaluate such arrangements against improved conventional care, not just the previous unmodified process.

## 4. What greater delegation could mean

The ultimate opportunity is not limited to drafting. As capability and assurance improve, some defined tasks may become suitable for more extensive delegation. A service might no longer require a professional to manually duplicate every routine action if a validated alternative produces better outcomes. This should be evaluated rather than assumed.

There are several distinct forms of work: retrieval, suggestion, action preparation for approval, bounded execution, and management of a multi-step pathway. The consequences of each depend on the task. An appointment reminder and a treatment decision cannot be treated identically. A capable model may be permitted to execute one task and only prepare information for another.

A local delegation decision should identify the exact population and action, what is excluded, the evidence and model version, the responsible service, how uncertainty is managed, where exceptions go, and what happens if the system fails. A model's self-reported confidence is not enough. An exception must reach a person or service that can actually help.

Evaluate the workload of the whole system. Review-all designs can be expensive in professional time. Selective review can reduce that burden but may concentrate difficult cases in the remaining queue. If there are insufficient staff to assess exceptions promptly, accepted-case accuracy may look excellent while patients in the deferred branch suffer. Both branches matter.

Clinical authority should change only through appropriate institutional and legal processes. Do not assume a general model upgrade changes your role or permitted workflow. Conversely, do not assume that today's manual process is the only possible safe design forever. Help your service investigate alternatives with independent evidence.

### Designing work for a more radical future

If AI eventually demonstrates superior performance in substantial cognitive clinical tasks, the right response may be more extensive redesign than improving documentation. Appropriate delegated services could perform validated work without unnecessary duplication, while professionals focus on physical care, complex exceptions, relationships, and other tasks where their contribution matters. The precise allocation should be based on actual outcomes, competence and authority, not professional titles alone.

A remaining exception queue may need substantial expertise and capacity. Education and independent clinical competence remain important, and nursing and allied professions must participate in the design. The [task authority and institutional design](../../implementation/end-state/README.md) outlines how to investigate this future without assuming any particular task is presently authorized.

### What should actually change when an AI system improves?

Do not equate a better answer with a better service. If a model is more capable, a clinical team can ask whether it needs less manual information preparation, a different review arrangement or a more useful way to gather context. The answer depends on the approved task and actual comparative evidence. An impressive new benchmark does not change local scope.

Ask the implementation team to show the current configuration, evidence, exact permitted use, response pathway and what is different from the earlier version. If a tool prepares an action, check how the service distinguishes preparation from actual completion. If a task is delegated within an approved scope, know who is responsible for exceptions and what happens if the system is unavailable. These are operational design questions, not additional clerical tasks to be left to the nearest clinician.

Where review is necessary, evaluation should examine its actual value: material errors detected, errors introduced, delay and workload. Where the workflow is unnecessarily duplicative, the service should consider a better design through the appropriate review process. This makes evidence the basis for both restraint and progress.

## 5. The patient journey is your unit of improvement

### Correct information must be understood, not merely sent

Comparative studies of discharge instruction translation found substantial variation across languages and evaluation designs. A high sentence-accuracy rate does not exclude errors in the full instruction set. In one 50-document evaluation, 97% of Spanish sentences from the tested GPT-4 configuration were accurate, yet 16% of Spanish instruction sets contained at least one error (C223). For Russian the corresponding values were 89% and 56%. The study assessed translations, not actual injuries or patient comprehension. A 2025 professional-translation comparison and a 2026 study using a different noninferiority margin and tool configuration cannot establish a universal translation-safety conclusion. As a proposed workflow safeguard, resolve ambiguities in the source instructions before translation, use qualified language support to check medication changes, warning signs and required follow-up, and verify understanding through an appropriate conversation. If a translation is unreviewable, do not mark communication complete. [^hc-e527][^hc-e528][^hc-e529]

A randomized comparison of human telephone and video interpretation found a difference in observed diagnosis comprehension, illustrating why the ordinary alternative also deserves measurement. [^hc-e530] In a local evaluation, preserve the patient's stated language and accessibility preferences, qualified support, exact source and translated versions, independent assessment, actual receipt, opportunity for questions and independently assessed understanding. A source change may require correction of information already received. Do not equate fluent text, a sent flag or a read receipt with comprehension. The [local worksheet](../../research/evidence-pilots/language-access/FIELD_RECORD.md) is a research aid, not a clinical translation rule.

A patient may move through several teams during a single illness. Even excellent work at one stage can be undermined by an unavailable next service. A useful intervention must be evaluated where its outputs go.

In emergency care, faster documentation or assessment may help a clinician, but if patients cannot move to staffed inpatient beds, throughput may change little. On a ward, a draft discharge summary may reduce work, but the patient still needs the required clinical assessment, appropriate medication information, an available receiving service and reliable follow-up. In primary care, a faster referral process may create additional specialist workload.

Ask whether the new workflow changes the endpoint patients care about. Track appropriate completed care, actual time to the next service, corrections, unresolved exceptions and workload across all affected roles. Include patients who cannot use a digital interface or whose cases are deferred.

Do not confuse administrative state with clinical state. A message sent is not an acknowledged handoff. A result received is not necessarily a result interpreted. A referral accepted is not a procedure completed. An alert is not a response. These distinctions should be built into the software and the working agreements.

The best improvements may involve several changes together. An assistant that prepares specialist requests could be paired with a better consultation agreement and protected specialist capacity. A scheduling tool may work better when cancellation causes and physical resources are addressed. Your practical knowledge of the pathway is essential to identifying these dependencies.

### Working across organizational boundaries

In Sweden, the 2026 reforms described by Socialstyrelsen clarify collaboration between regions and municipalities and access to physician and nurse medical assessment when needed in municipal healthcare (C072). A useful digital workflow should help professionals fulfil those responsibilities, not obscure them. For example, a discharge document can be prepared more efficiently, but the receiving team still needs the actual information, equipment, staff and authority to provide care. Measure the work of both sending and receiving teams. A good result is an appropriate completed transition with reliable follow-up, not a faster document alone. [^hc-e218]

The [proposed Swedish continuity pilot](../../systems/sweden/REGION_MUNICIPAL_PILOT.md) describes how to evaluate such a change without treating a generated plan as clinical authorization. The approach can be adapted elsewhere after checking local arrangements.

### Why different professional resources matter

A physician may gain substantial time from better information processing, yet a service may still be unable to complete more care because nursing, physical treatment, diagnostics or follow-up are constrained. A workforce plan should separately measure time and capacity for each role, including additional checking, work moved to colleagues, training, and reserve capacity. Do not assume released time is a reason to reduce staffing.

The project's [synthetic multi-resource model](../../research/simulations/multiresource-2040/README.md) demonstrates these dependencies. It is not a staffing tool. Appropriate patient care, professional competence, meaningful outcomes and reliable escalation must be evaluated directly.

### Make result access and clinical follow-up distinct

A patient may see an investigation result before the clinical team discusses it. A survey of previous portal users at four US centers found that most respondents answering the preference question wanted immediate access, but its low response rate and prior-use eligibility limit generalization (C294). A later single-center survey with verified recent result viewing found that a subset reported feeling somewhat, very or extremely worried or anxious while waiting (C296); it did not establish the causal effect of portal timing. [^hc-e635][^hc-e637]

Do not assume clearer text will make the inbox disappear. A 2025 observational quality improvement study of curated explanations found no clinically meaningful overall change in messaging after release of selected test results (C295). It did not measure understanding or clinician time. The primary metric was a message within 24 hours of release for each viewed result; it was not the fraction of patients needing clinical advice. It cannot determine whether fewer messages would be desirable or safe. [^hc-e636]

For a proposed local pilot, explain before ordering what the test is for, how results may arrive and which team remains responsible. Keep the original value, units, reference interval, collection time and source distinguishable from any AI explanation. Do not equate an out-of-range flag with urgency or a normal flag with absence of disease. Define a coverage arrangement for leave, transfers, amended results and failed contact. If the patient sees a message first, they should be able to ask for clarification through a supported route without losing their place in the clinical pathway.

The result-review system should distinguish released, accessed, clinically assessed, communicated, action ordered, action completed and unresolved. An AI draft or a portal read receipt must not close a result obligation. Measure whether appropriate care was completed, whether patients understood the next step, which messages required a clinician, and whether work moved to nurses, interpreters or family members. Use the same definitions in the comparator pathway.

The [proposed evaluation protocol](../../research/evidence-reviews/2026-result-access-and-responsibility.md) includes sample workflow and escalation tests. It is not a clinical guideline or authorization to deploy an unvalidated tool.

Keep unseen results in the follow-up denominator. In the 2025 study, approximately one in five released results was not viewed, and messaging patterns differed by test and ordering context (C300–C301). A later survey found that a minority reported greater worry after viewing (C302). Do not infer low need from low messaging, or treat a majority's preference as every patient's preference. [^hc-e636][^hc-e637]

### Use decision support to clarify choices, not to choose for patients

An AI-native service should help patients make difficult choices without substituting a machine's preferences for theirs. Conventional decision aids have an evidence base: a Cochrane review published in 2024 found better knowledge and probably better alignment of decisions with informed patient values (C297). The effect is not the same as improved disease outcomes. The knowledge result (mean difference 11.90/100, 95% CI 10.60–13.19) came from 107 studies; the informed values-congruence result (RR 1.75, 95% CI 1.44–2.13) came from 21. These are different outcomes and trial subsets. Test whether a new AI-supported aid adds value to an existing good decision aid: can the patient explain the options, material benefits and harms, and why an option fits their goals? This is a proposed encounter check, not a validated new instrument. [^hc-e641]

In a 2025 knee osteoarthritis trial, the AI-enabled group received education, preference assessment and individualized outcome predictions. Its mean decision-quality score exceeded that of the education-only group (C299); appointment duration and knee replacement rates were reported as similar. The trial was open-label and single-center, and the incremental contribution of prediction cannot be separated from preferences and education. [^hc-e642]

A practical proposed workflow is to establish which decision is actually open, confirm clinical eligibility and urgency, give comparable descriptions of reasonable options, explain the uncertainty in personalized estimates, invite the patient to identify what matters, and document a mutually understood plan. If the person prefers to delegate aspects of the decision or needs more time, record that without treating the absence of a click as agreement. Use a qualified interpreter where needed. A decision-support system must never infer consent from continued conversation.

Where risk estimates come from a model, verify its population, endpoint, time horizon and missing inputs before presenting a personalized number. A predicted outcome under an observed treatment is not automatically an estimate of the causal benefit of choosing that treatment over another. PATH distinguishes risk-based analysis of randomized trial data from models incorporating treatment-by-covariate interactions (C592). A scoping review found clinically important heterogeneity judged credible in 24/65 selected reports, not a validation of every personalized estimate (C593). [^hc-e830][^hc-e831] If reliable individualized comparisons are unavailable, explain this and present the best applicable evidence without false precision. See the [prediction and treatment-effect specification](../editorial/PERSONALIZED_EFFECT_SPECIFICATION_2026_12_09.md).

Evaluate the real clinical encounter, including corrections, time, values congruence, downstream care and the experience of people who decline the digital tool. The conventional aid is a serious comparator, not an inferior placebo. Previsit and in-visit use have different observed time estimates in the Cochrane review (C298); neither proves local savings. [^hc-e641]

The [implementation companion](../../research/evidence-reviews/2026-informed-choice-and-ai-decision-support.md) proposes practical tests for safe personalization.

## 6. Your specialty may change differently from another

The project proposes task-specific plans for twelve clinical disciplines. A radiologist, surgeon, psychiatrist and community nurse work with different types of information, physical demands and clinical responsibilities. The same model capability can therefore produce different benefits and risks.

In imaging and pathology, the relevant questions include acquisition and specimen quality, independent interpretation, discordance and follow-up. A lower reading workload may be valuable even if the total pathway requires more confirmation. Evaluate both.

In cardiology, emergency care and intensive care, a signal has value only if an appropriate clinical response occurs in time. Additional alarms may increase burden. Test actual receiving capacity and outcomes, not simply detection scores.

In mental healthcare, accessible support may be useful for selected patients, but the therapeutic relationship, complexity, crisis pathways and choice require careful attention. In obstetrics and pediatrics, specific populations, measurements, developmental factors and appropriate physical assessment matter. In surgery and rehabilitation, practical skills and equipment remain central. In pharmacy, correct identity, units, medication status, discrepancies and action authority are crucial.

These are illustrations of work design, not clinical protocols. A validated narrow task should not be generalized to an entire specialty. Nor should a useful narrow task be prevented from progressing solely because unrelated high-consequence tasks remain difficult.

Explore the [specialty portfolio](../../implementation/specialties/README.md) and discuss which candidate designs address actual patient and staff needs in your own service.

### Earlier care and a learning clinical service

A future practice may be able to offer more people appropriate preventive support and follow-up. A 368-participant trial of AI-led versus human-coached diabetes prevention referral reported 12-month composite success in 58/183 (31.7%) versus 59/185 (31.9%) participants (C085). The lower one-sided confidence bound was −8.2 percentage points, meeting the trial's prespecified −15-point noninferiority threshold. This does not demonstrate equivalence or prevention of incident diabetes. The composite combined specified weight, activity or HbA1c improvements with HbA1c remaining below 6.5% during follow-up. Missing 12-month visits counted as nonachievement in the primary analysis. In practice, offer a clinically appropriate alternative if digital participation is impractical or unwanted; assess eligibility, participation, actual metabolic outcomes and follow-up separately. The service must not assume a person who has opened the app has achieved the clinical endpoint. [^hc-e239]

Long-term conventional prevention is an important comparator, not evidence for the shorter AI referral programme. The original DPP randomized cohort's follow-up reported delayed diabetes onset but separate cardiovascular and mortality analyses did not establish reductions in those endpoints (C128, C596–C598). [^hc-e302][^hc-e833][^hc-e834] The incidence report has a linked correction whose contents were not retrieved. [^hc-e832] Assess incident disease, care burden, patient outcomes and harms separately. Do not equate delayed diagnosis with extended total survival, or a clinical process endpoint with cardiovascular protection. [Evidence-to-outcome contract](../editorial/PREVENTION_ENDPOINT_TRANSFER_2026_12_09.md).

The same cohort's secondary report described quicker initiation after AI referral but continuing demand for human coaching (C086, C212). Do not interpret post-allocation engagement or preference as a randomized comparison of letting patients choose. At follow-up, assess whether the person's current route is usable, whether the intended outcome is being assessed and whether a different form of support is needed. [^hc-e240]

More detection is not necessarily better care. A positive test needs the right confirmation and action; a remote signal needs a responsible clinical team. A system that sends more alerts without response capacity can add work and leave patients waiting. Evaluate actual response, clinical outcomes, missed cases, unnecessary workups and patient burden. The [prevention and monitoring companion](../../implementation/prevention/README.md) offers evaluation designs, not clinical instructions.

AI may also help find relevant research, compare source versions and prepare evidence summaries. A new article is not an approved change to patient care. Help evaluate the applicability, independent review, actual implementation and outcomes of proposed changes. Formal clinical trial eligibility and consent remain separate from any automated search.

### A practical comparison across services

An emergency team may find that better documentation and assessment help individual clinicians without reducing boarding because downstream resources are unavailable. A primary-care practice may find more value in longitudinal context or completing follow-up than in shortening visits. In a preventive service, identifying more people can be valuable only if confirmation and appropriate care are reachable. A community team may receive extra work from a hospital's apparent efficiency gain.

In each case, choose the outcome before choosing the tool. Ask the people who receive the work to participate. Observe actual time, delay, quality and unresolved cases. A tool should not be declared successful if the burden has simply moved to another professional or to the patient.

These are research examples rather than clinical protocols. The appropriate clinical pathways and professional scope remain those established through local authority and evidence.

### What implementation looks like in four clinical settings

**Emergency care.** A department may have excellent initial assessment but long waits for investigations and admission. An information assistant can improve clinical work without resolving boarding. Compare actual time to appropriate assessment and care, outstanding work, patient outcomes and burden across roles. A model that prepares a convincing plan cannot supply a missing examination or staffed bed. The solution may combine stronger reasoning with ordinary flow and receiving capacity improvements.

**Primary care.** A practice can investigate information preparation, documentation and owned follow-up. Measure the actual quality of records, corrections, unresolved results, access and continuity. If a service gives you back time, decide where it is most useful. Less unpaid work may be a meaningful success even if visit counts do not increase. If a better model becomes available, examine whether existing review remains necessary within the appropriate local process.

**Diagnostic and procedural services.** In radiology or endoscopy, better detection can create additional requests for confirmation. In dermatology, evidence summarized in C063 raises concern about differences in performance across skin tones and settings. Assess representative acquisition conditions, clinically relevant endpoints and actual receiving services. A highly capable system may still require different evaluation when used on a new population or with a different device. [^hc-e196]

**Mental and longitudinal healthcare.** A digital intervention may help people who cannot easily attend a regular programme. It must be evaluated as a defined service, with appropriate clinical eligibility, response, patient preference and alternatives. Measure symptoms, function, duration and actual access rather than chat activity. Continuous monitoring should not be introduced simply because it is technically feasible.

These examples do not change clinical guidance. They show how to propose an evaluation that is useful to your own service. Use the [specialty decision playbook](../../implementation/specialties/DECISION_PLAYBOOK.md) to discuss comparators and outcomes with service leaders.

### The same tool can behave differently in another health system

A clinically useful tool in one setting may add work in another if access to records, receiving services, language, staffing or payment differs. A referral that is prepared correctly still needs a service able to accept it. A digital record can omit important information. A locally validated model may require further evaluation on another population or device. Ask how a proposed workflow fits the actual service you work in.

The new country programmes compare these differences explicitly. For example, a hospital-to-community transition involves different institutions in Sweden and Japan, while an enrolled preventive-care pathway in Singapore raises different financing and follow-up questions. In a district service in India, affordable access and local language can be central. These examples are not statements about what every clinician or patient in those countries experiences. They show why local staff and patients should participate in the design.

See the [comparative implementation matrix](../../systems/COMPARATIVE_IMPLEMENTATION_2040.md).

### Prevention and continuity: the work after the signal

A useful longitudinal service should help a person receive appropriate care rather than simply generate reminders or a risk score. An existing prevention programme may become easier to reach with better information support. A patient with chronic illness may benefit from reliable follow-up and a clear point of contact. The clinical evidence must establish the benefit of the complete arrangement.

Recent studies illustrate why this distinction matters. A digital heart failure intervention reported better medication optimization, but no significant difference in measured health status over 90 days (C130). An AI monitoring feasibility trial did not demonstrate fewer heart failure hospitalizations; 16 of 108 unique communicated notifications lacked documented successful contact (C131–C132). Neither study establishes what a different, more capable system could achieve. Both indicate the importance of measuring what happens after an alert. [^hc-e304][^hc-e305]

Ask your organization how it distinguishes missing information, a notification, a clinically assessed finding, an authorized action and completed care. Who handles exceptions and unavailable contact? What happens when the device or model fails? Does the service create unnecessary work or improve actual outcomes? The [longitudinal service framework](../../implementation/prevention/LONGITUDINAL_SERVICE.md) describes the institutional responsibilities, not a clinical response algorithm.

### A hospital where the next step is not lost

Imagine an emergency department where authorized information is assembled reliably, outstanding investigations are visible, and the team can see which service actually owns the next step. A physician could spend less time reconstructing records and more time examining, communicating and handling uncertain cases. A ward could use the same intelligence to prepare source-linked handovers and identify unresolved work. The benefits require careful evaluation, not just a convincing note.

A predictive display is not a clinical response. A large randomized inpatient study in 2026 found no significant primary-outcome improvement from passive risk display (C145). An AI-assisted feedback study improved a defined sepsis quality measure (C148), but that is not evidence of autonomous treatment or improved mortality. For a service you work in, ask how information, review and actual response interact, and whether the complete service benefits patients. [^hc-e316][^hc-e318]

A faster assessment cannot create a staffed ward bed. A generated discharge summary cannot provide community care. Measure the work you and colleagues actually perform, the patients who remain waiting, the quality of care and the effect on receiving teams. Avoid accepting new clerical tasks simply because a model can generate them, and maintain necessary independent competence. The [hospital programme](../../implementation/hospital-2040/README.md) provides practical research and organizational examples.

### Work within a genuinely longitudinal service

A primary-care team could use increasingly capable systems to prepare context, reduce duplication and track outstanding work. The aim is to make the patient's actual needs and preferences visible, not force every encounter through an automated channel. An accessible phone or in-person route must have real capacity. A remote consultation may help some patients while requiring an additional physical visit for others.

The evidence includes a favorable randomized community worker intervention (C151) and a null electronic decision-support trial (C153). Neither establishes what your own clinic should delegate. Evaluate the complete pathway against strong ordinary alternatives, including actual examination, communication and follow-up. Treat disagreement with a model as a question for independent clinical evaluation rather than an error by definition. [^hc-e321][^hc-e323]

If reliable technology releases time, the team can use it for complex assessment, continuity, appropriate access or reduced burden. Protect necessary independent competence and measure the actual work transferred to other roles. See the [primary-care programme](../../implementation/primary-community-2040/README.md).

### Reconcile competing treatment goals across conditions

When a person has several conditions, a good care plan needs to consider the interactions between recommendations, the applicability of evidence, the person's priorities and practical treatment burden. NICE NG56 provides a conventional framework for individualized planning (C317). It is not a universal algorithm or a prescription to stop specific treatments. [^hc-e669]

The evidence for coordination deserves careful interpretation. The 3D randomized trial improved measures of patient-centered care without demonstrating better quality of life (C312). Two nonrandomized studies of priorities-aligned care reached different conclusions on treatment burden (C313–C314). A 2025 systematic review found limited evidence across most outcomes and different utilization effects depending on intervention and endpoint (C315–C316). None of these establishes the incremental value of AI. [^hc-e665][^hc-e666][^hc-e667][^hc-e668]

A proposed workflow is to verify the current diagnoses, therapies, monitoring requirements and actual treatment experience; ask which outcomes matter to the person; surface competing recommendations with source, population and time horizon; and assign each unresolved conflict to a qualified clinician or team. A proposed change must identify why it is appropriate, what benefit or harm is uncertain, which monitoring is required and who follows up. Do not let an algorithm silently discontinue, initiate or adjust treatment, or infer preferences from past compliance.

Use a medication reconciliation and shared-decision process where appropriate. Preserve the difference between a patient choosing to defer an option and a service failing to deliver it. Reconcile plan changes at transfers of care and maintain an accessible human route. Measure actual clinical outcomes, treatment burden, safety, and whether the plan can be implemented. The proposed [evaluation and service companion](../../research/evidence-reviews/2026-multimorbidity-and-integrated-care.md) describes practical safeguards and research design.

### Know who responds when monitoring detects deterioration

A stream of biometric measurements is not itself a care pathway. Tele-HF and BEAT-HF did not demonstrate improved primary outcomes, while TIM-HF2 showed a benefit for its composite endpoint in a selected population. A 2026 synthesis found favorable pooled estimates but limited ability to choose the best modality for a particular subgroup. [^hc-e673][^hc-e674][^hc-e237][^hc-e675] Ask which clinical service, authority, response time and comparator were actually tested.

In an approved local service, establish data quality, review times, named responders, and how patients obtain urgent help independently of monitoring. A missed measurement is not a reassuring normal finding; an alert is not a diagnosis; attempted contact is not successful contact; a signed order is not completed treatment. Preserve the ordinary clinical route and record disposition. Use AI only within a validated scope, measure whether it creates new work, and test for inappropriate reassurance. See the [implementation companion](../../research/evidence-reviews/2026-home-monitoring-and-hospital-alternatives.md).

### Use intelligence to support serious-illness conversations, not to decide for patients

Palliative care can be integrated with disease-directed care. In a selected metastatic lung cancer trial, early specialist care improved a quality-of-life measure; a broader Cochrane review reports small, low- or very-low-certainty benefits for quality of life and symptoms. [^hc-e681][^hc-e682] A separate randomized trial in advanced lung cancer established equivalence for one quality-of-life endpoint under a specific hybrid video service, not equivalence for all outcomes or a replacement for trained professionals. [^hc-e684]

A machine-learning risk flag can remind a qualified clinician to offer a conversation. In the linked initial and 40-week reports of an oncology stepped-wedge trial, such prompts plus feedback increased documented conversations. [^hc-e685][^hc-e686] The original intervention was a bundle, not autonomous advice or an isolated model effect. A conventional communication trial found no significant effect on its coprimary goal-concordance and peacefulness outcomes. [^hc-e683] Documented conversation does not prove that the person's goals were understood or followed.

In an approved local workflow, verify clinical context, offer voluntary discussion in the person's preferred language, establish what they want to know, explore goals and concerns, record their own words, and arrange appropriate specialist and generalist support. Distinguish an AI-suggested risk estimate, a patient's expressed preference, a qualified clinical recommendation and an authorized decision. Do not infer consent, refusal, capacity, treatment limitations or a patient's preferred place of care from a model score. Protect privacy and the patient's choice about caregiver involvement. Reassess preferences when circumstances change. See the [implementation and evidence companion](../../research/evidence-reviews/2026-serious-illness-palliative-care.md); it is a proposal, not individual treatment advice.

### Maternal and neonatal safety requires more than a better alert

In SPEC-AI Nigeria, detection through the digital-stethoscope endpoint was higher, but the 12-lead ECG endpoint was inconclusive and exploratory all-cause mortality was higher (12/587 versus 3/608; HR 4.20, 95% CI 1.18–14.87). The authors discuss differential ascertainment; it is a hypothesis, not a resolution. [^hc-e837] Do not equate detection, treatment or safety, and do not infer that the device caused deaths. [Detailed evidence recheck](../editorial/CARDIOVASCULAR_CONSTITUENT_RECHECK_2026_12_09.md).

**A narrow measurement is not a full assessment.** The 2024 blind-sweep diagnostic study met its study-specific equivalence criterion for gestational-age estimation. The 2026 related diagnostic study reported noninferiority for an adapted model at 16–36 weeks, following Chicago hardware adaptation and Nairobi evaluation without further local tuning. Its exploratory beyond-36-weeks Nairobi subset had larger model error than the clinical standard, with comparator blinding limitations (C059, C583–C585). [^hc-e191][^hc-e192] Under a locally authorized measurement service, preserve patient and pregnancy-episode identity, acquisition quality, model/device version and clinical interpretation separately. A failed or unsuitable measurement requires an accountable alternative; a valid estimate does not remove other examination indications. The [antenatal measurement transfer guide](../../implementation/workforce/ANTENATAL_MEASUREMENT_TRANSFER.md) provides proposed evaluation and fallback exercises, not clinical thresholds or permission to broaden scope.

Maternity monitoring requires reliable signals and a real clinical response. INFANT did not demonstrate neonatal outcome improvement despite computerized interpretation of continuous fetal monitoring, and fetal blood sampling increased. BUMP 1 found no significant advance in clinic-recorded hypertension detection. CRADLE's adjusted result was inconclusive despite a favorable crude before/after comparison. [^hc-e690][^hc-e691][^hc-e692] The findings concern specific interventions; better predictive models deserve prospective comparative evaluation, not automatic deployment.

E-MOTIVE demonstrated benefit from a complete measurement, first-response and implementation bundle. The trial does not establish a clinical benefit of an isolated algorithm. [^hc-e693] A locally approved maternity workflow must identify the pregnant person, pregnancy episode and where applicable each fetus/newborn; preserve acquisition quality, gestational context, time and provenance; and route uncertainty to the accountable qualified service. Do not equate absent data, ambiguous signals or an unreviewed warning with reassuring findings. The system should not delay urgent assessment or automatically change treatment.

Validate staff availability, transport and receiving capacity before relying on digital escalation. Separate detection, verified assessment, clinically authorized action and outcome. Assess maternal and neonatal outcomes with appropriate denominators, including multiple births and missing follow-up. Measure unintended procedures, workload, patient experience and accessibility. See the [implementation and evidence companion](../../research/evidence-reviews/2026-maternity-complete-pathway.md); it is not an obstetric protocol or clinical decision threshold.

### Build pediatric assistance around the child, not an adult template

A child is not a smaller adult. The intended age range, developmental stage, weight, measurement reliability, organ function and the source of each observation matter. In EPOCH, a conventional pediatric early warning service did not significantly reduce all-cause mortality, although a secondary deterioration composite favored intervention. [^hc-e699] Do not use a score as the sole gate to clinically indicated escalation.

A simulated resuscitation study demonstrated fewer preparation errors with a structured mobile aid; it did not measure actual patient harm. A 2026 observational analysis of pediatric prescribing found no overall adjusted reduction in screened and confirmed dosing errors with structured computerized order entry and a route-specific unfavorable association. [^hc-e700][^hc-e701] Preserve independently verified calculations, formulation and units, qualified prescribing decisions, pharmacist review where appropriate, actual administration and monitoring. A model-generated text string is not a verified dose or an authorized order.

In selected acutely ill infants, earlier return of WGS findings increased recorded management changes and diagnoses relative to delayed results, but no length-of-stay or survival difference was observed. [^hc-e702] Separate a laboratory finding, specialist interpretation, clinical decision, actual implementation and patient outcome. Use appropriately authorized family communication and access controls.

In a locally approved service, preserve a child's opportunity to communicate, a reachable human route, age-appropriate explanations, caregiver role and confidentiality according to applicable local rules. Do not infer consent, guardianship, capacity or safety from a family member's portal access. Evaluate errors and benefit separately by age, setting and clinical task. See the [pediatric implementation and evidence companion](../../research/evidence-reviews/2026-pediatric-safety-and-development.md); it is not a clinical guideline or prescribing protocol.

### Protect bedside assessment and prevention of acute cognitive change

When an AI system recognizes possible delirium risk, check that the clinical context and authorized prevention plan are current. Distinguish a risk prediction from an actual assessment, diagnosis or completed prevention task. New concerning changes require appropriate bedside assessment regardless of the risk score. Use the locally approved approach; NICE CG103 is one setting-specific reference.[^hc-e850]

Conventional multicomponent prevention has supporting evidence outside intensive care; a separate ICU nursing trial did not demonstrate improvement on its delirium/coma-free survival endpoint.[^hc-e847][^hc-e848] A 2026 perioperative AI trial documented outcome assessments in only 17.2% of those randomized and did not demonstrate improvement among assessed patients. It did not establish equivalence or ineffectiveness across the full population.[^hc-e849] Record why assessments were unavailable, including refusal or transfer; do not mark a missing observation as normal.

The [proposed service guide](../../implementation/workforce/DELIRIUM_PREVENTION_ASSURANCE.md) assigns responsibility for prevention, escalation, follow-up and handoff, distinguishes suggestions from delivered care and protects ordinary bedside work during outages. AI cannot cancel observations, authorize medicines or replace clinical evaluation in the proposed pilot. Do not extrapolate efficacy from non-ICU studies to critical care.

## 7. Make safety useful rather than burdensome

Safety is not a feature added at the end of a tool purchase. It is part of how information, decisions and actions move through a service. Good safety design can make helpful technology easier to use by reducing uncertainty about responsibility, errors and recovery.

When something goes wrong, investigate the whole system. Was the wrong patient context supplied? Did the model omit a finding? Was the reviewer rushed? Was a receiving team unavailable? Did the interface make a draft look final? Did a retry duplicate an action? Fixing the last visible error may not fix its cause.

Report recurring failures and near misses in established local systems. Record what the system was doing and its version where appropriate. Do not put protected patient information into public research repositories. A service should learn from corrections and update its tests, permissions, training or workflow when needed.

More sophisticated models may become better at checking their work, identifying uncertainty and detecting errors. Test these improvements on realistic cases. An automated checker may be useful in combination with deterministic rules and professional judgment; it must not be assumed reliable just because it has an impressive general score. Different models may make the same mistake when they receive the same incomplete record.

The goal is not to eliminate professional judgment. It is to make review effective and proportionate. Independent monitoring, available escalation, clear permissions and reliable recovery can support more appropriate delegation when evidence warrants it. When a system fails materially, the service should be able to restrict it and continue providing care.

### Measure what review and escalation actually accomplish

Better models and more reliable evidence may reduce errors substantially on particular tasks. Review itself can correct errors or introduce them. An increasingly capable system should be compared with actual clinical practice and other configurations, rather than automatically require the same review process forever. Independent clinical evidence and applicable authority determine which tasks may be delegated.

When an automated service defers cases, those patients still require actual care. A lower error rate in the accepted branch does not establish better outcomes for everyone. Measure the clinical outcomes, staff work and delays of both branches, including unavailable response and incomplete care. The [comparative safety programme](../../implementation/safety-frontier/README.md) is a research and evaluation guide, not a clinical triage protocol.

### Transfer to home only when the receiving service is ready

A remote-physician home-hospital trial retained physical nurse/paramedic services and an initial home physician visit; 16 of 84 remote participants required further physician visits.[^hc-e761] Its adverse-event count noninferiority margin does not establish 30-day readmission equivalence. A larger trial met its authors' primary composite noninferiority criterion but mortality OR 1.34 (0.73–2.46) remains imprecise.[^hc-e762] A Danish trial's 1,763 additional steps (153–3,373) in the first 24 hours after randomization are not a proof of durable clinical improvement; the postassignment transfer subgroup is exploratory.[^hc-e763] Use [the proposed home acute-care workflow](../../implementation/workforce/HYBRID_ACUTE_HOME_ASSURANCE.md) to verify physical response, logistics and authority.

Home-based acute treatment can be appropriate for selected people, but it is not merely remote consultation. The 2024 Cochrane review and subsequent rural randomized trial provide setting-specific evidence. The rural trial found improved activity and experience without a significant difference in direct costs or readmissions. [^hc-e177][^hc-e677]

Before a locally authorized transfer, verify the clinical plan, patient agreement, home conditions, medicines and equipment, visiting team availability, communication, pending results, reassessment arrangements, and a functioning return route. Transfer acceptance must be explicit. If indispensable capacity is missing, the usual appropriate care remains available. Do not treat a remote signal as proof that a patient is safe or a home visit has occurred. The [implementation companion](../../research/evidence-reviews/2026-home-monitoring-and-hospital-alternatives.md) includes failure tests.

### Recover the care, not just the software

WHO's general continuity and resilience publications describe preparedness and monitoring, not a validated clinical AI recovery method. [^hc-e845][^hc-e846] Reconcile outstanding clinical obligations after restoration and confirm receiving-team capacity. Distinguish a verified completed action from an unverified receipt and preserve missed deadlines after a late completion. [Proposed continuity stress test](../../implementation/portfolio/commissioning-dossier/SERVICE_CONTINUITY_STRESS_TEST.md).

## 8. Learn and maintain independent competence

AI can potentially provide personalized explanations, practice cases, feedback and help finding research. It may make learning more available throughout a career. But an assisted learning score is not independent clinical competence, and immediate performance is not durable retention.

In a 2026 synthesis of 20 randomized studies (1,413 learners), pooled knowledge and skill scores favored generative-AI instruction, but the knowledge prediction interval crossed zero and only four studies contributed follow-up knowledge. In a separate pathology crossover pilot, rubric and discussion scores improved, while the delayed comparison was inconclusive (P=.052); the usual-preparation arm could use general AI. [^hc-e182][^hc-e183] Do not interpret these as proof of retained unaided clinical ability. Define the actual assistance condition, use new cases and independent assessors, and protect supervised practice. [Evaluation contract](../editorial/EDUCATIONAL_TRANSFER_RECHECK_2026_12_09.md).

The project proposes an educational design that includes ordinary clinical foundations, source appraisal, model literacy, independent and assisted reasoning, verification, teamwork, practical skills and system failure exercises. Learners should practice recognizing why a recommendation is incorrect or inappropriate, not just obtaining an answer.

Use synthetic cases and approved educational tools rather than putting patient information into an unapproved system. Compare your reasoning with a verified reference. Notice whether assistance changes your learning process, including whether you can explain a decision without the tool afterward. In formal assessment, independent review and professional competency standards remain necessary.

Workplaces need training for their actual systems: what information they see, what actions are permitted, how exceptions are received and how to continue during an outage. A generic AI course cannot establish competence in a particular clinical workflow. As models and interfaces change, review affected training and evidence.

### Professional competence in a rapidly changing service

If AI eventually performs some information-intensive tasks better than conventional clinical work, training should not simply teach professionals to duplicate them. It should develop the ability to assess uncertain information, understand evidence, use approved systems effectively, recognize when the situation is outside scope, and maintain necessary independent competence. Practical skills and communication require actual experience. A generated answer or competency score cannot establish the ability to care for a patient.

Education teams should observe which cases trainees actually see after a workflow changes. If routine work is delegated, training opportunities may become less frequent or concentrated in complex exceptions. Assess this deliberately. Include other professions whose work changes. Maintain appropriate practice during outages and when information is incomplete.

The aim is not to make every professional a permanent reviewer of machine outputs, or remove people from care without evidence. It is to create roles in which the combination of skills and technology demonstrably benefits patients. Ask for actual evidence when a new review requirement is imposed, and when it is proposed to remove one.

### A worked example: assistance is not the same as learning

A retrospective colonoscopy study reported lower unaided adenoma detection after AI was introduced. A later prospective study reported improved detection during AI use among less-experienced clinicians, but no statistically significant adjusted change in its different outcome after AI was removed. The earlier study has a published supplementary-analysis correction. These studies do not establish that all clinical AI either causes or prevents deskilling. [^hc-e390][^hc-e520][^hc-e521]

A randomized-trial review of trainee and less-experienced operators supports the possibility of better immediate assisted detection; the trials did not test later unaided competence. [^hc-e523] In a local education project, specify what your role actually needs, preserve appropriately supervised practice, and assess transfer with independently referenced new cases. Record whether assessment conditions were really unaided and whether prior access to the test material undermined the result. A missing or invalid assessment is not evidence that a clinician lacks ability.

Protected learning requires actual cover and faculty time. Keep that resource requirement visible rather than treating practice time and clinical work as simultaneous savings. Work with educators, patients and service leadership to define appropriate independent and assisted assessments and a safe ordinary alternative. See the [proposed measurement worksheet](../../research/evidence-pilots/retained-competence/MEASUREMENT.md).

A proposed investment can remove one bottleneck while another still prevents patients from receiving care. Ask which roles, visits and physical resources are jointly required, whether improvements can be combined within the budget, and whether actual patients complete the intended pathway. A fluid capacity bound is not a forecast of your department's throughput. [Synthetic investment example and assumptions](../../research/working-papers/001-investment-complementarity.md).

## 9. Participate in redesign

Healthcare workers should not be passive recipients of technology. You know where unnecessary work, incomplete information, inconvenient processes and patient access barriers appear. A useful implementation programme should involve all affected roles, including those who receive work from your team.

A practical starting exercise is to follow one care episode from first contact to resolution. Record who performs each task, what information is needed, how long work and waiting take, what often fails, and who owns recovery. Use lawful and appropriate observation; do not collect unnecessary patient information. Identify a meaningful outcome and a feasible alternative.

When a new tool is proposed, ask the implementation lead for the intended use and exclusions, source of evidence, local validation plan, actual comparator, privacy and permissions, workflow ownership, patient information, escalation, monitoring and fallback. Ask how time saved will be allocated and how the work of other professions is measured.

If a pilot fails to produce its intended benefit, report it. An unsuccessful tool is not necessarily evidence that AI in general is useless; it may reveal a constraint, implementation problem or inappropriate task. Likewise, a successful pilot is not authorization for every other application. Both positive and negative outcomes are useful to the next iteration.

### When expertise becomes much less expensive

As medical intelligence becomes more capable, some work may be reorganized substantially rather than merely assisted. No diagnostic benchmark tells us the future number of doctors or nurses needed. A defined task may become suitable for delegation while other parts of the same patient journey require clinical attention, physical services or a trusted relationship.

A workforce agreement should specify where released time actually goes. A service cannot count the same hour as both more patient care and a reduction in paid work. Training, independent competence, complex exceptions and reliable response may require new resources. Assess real work by profession and include those who receive work from your team.

The [professional transition dossier](../../implementation/abundant-intelligence/PROFESSIONAL_TRANSITION.md) provides a design for evaluating changing work, training and actual capacity. It is not a change to professional scope or an employment prediction.

### What to ask of your organization

A credible transformation programme should provide accessible training and clearly defined scope, time for evaluation, reliable technical support, an actual response pathway, and a way to report problems without pressure to produce favorable findings. It should compare strong current technology with the actual alternative, not expect you to manually correct a poorly designed service indefinitely.

The organization's responsibility includes measuring what happens after an apparent time saving. Can you provide more appropriate care? Spend more time with complex patients? Teach and maintain competence? Finish work during paid hours? Do those gains require more nursing or receiving service resources? The answer should be measured and negotiated rather than inferred from an app dashboard.

A recent OECD review reported that national approaches to workforce AI competence were present in only seven of 24 surveyed EU/EEA countries, with ten taking partial steps (C115). This is a description of policy readiness, not a measurement of individual competence. It strengthens the case for evaluating training and service readiness together. Professionals should participate in designing what they need to learn, not simply be given a generic AI course. [^hc-e291]

The [national implementation playbook](../../implementation/national-programme/README.md) and [professional transition dossier](../../implementation/abundant-intelligence/PROFESSIONAL_TRANSITION.md) set out the institutional work that should accompany changing clinical tasks.

### A staffing projection is not a destiny

Healthcare workforce forecasts describe expected needs under particular assumptions. Socialstyrelsen's 15 June 2026 Swedish primary-care estimates use 2023 staffing and organization; they expressly exclude future changes in work methods, technology and responsibilities that cannot yet be measured in their data (C073, C126). The conditional estimates are headcounts, not automatically full-time-equivalent clinical capacity or an AI-adjusted forecast. [^hc-e219] A new task configuration may change how much work is required per episode, while recruitment, retention, training, physical care and unmet needs change how many professionals are employed.

Do not treat a decrease in projected work per episode as an instruction to cut staffing. Actual demand and available receiving services matter. If people previously unable to access care obtain it, a more productive service may still need more staff. Ask your organization to measure the work that changes, independent competence, patient outcomes and paid time, rather than infer a workforce target from a model score.

### A clinical workplace that learns more reliably

Imagine a service that can tell you when important evidence relevant to your work has changed, why it matters, and whether your own clinical pathway has actually been reviewed. You should not need to personally read every publication, and you should not have to trust a generated summary with no source or uncertainty.

An AI assistant could prepare comparisons, trace evidence and identify relevant disagreements. It must also be evaluated for missing studies and incorrect interpretation. An evidence alert is not a new clinical instruction. Your organization should explain which decisions have changed, who reviewed them, what scope is affected and what resources or training are available.

Clinical research could become easier to embed in ordinary services when appropriate approvals, patient participation, meaningful outcomes and independent assessment are in place. A negative study is useful if it avoids an ineffective service. A positive study is useful when its findings reach patients. Both require more than publishing a report. As capabilities improve, reassess which research and review work can be reliably delegated, while maintaining independent clinical competence.

### Participate in a research-capable healthcare service

AI may help clinical teams identify unanswered questions, compare evidence, formulate hypotheses and prepare analyses. The service should be able to distinguish exploratory work from independent confirmation. A model that writes a convincing analysis has not established that the underlying data support it, or that its conclusion is novel.

Choose questions whose answers might materially improve care. For observational research, define the treatment or service alternatives, patient eligibility, start of follow-up and outcomes before examining results; assess actual confounding and missing information with qualified methods support. The TARGET reporting statement requires an explicit hypothetical randomized trial protocol, its mapping to observed data and sensitivity to assumptions; complete reporting does not remove confounding or establish causality. [^hc-e314] Do not accept an automatically generated causal claim when the necessary data or assumptions are absent.

A future organization should make responsible research easier, while protecting patients, clinical duties and independent competence. Actual studies require appropriate approvals, consent where applicable and accountable investigators. A negative study can be valuable if it prevents an ineffective service. See the [research architecture](../../implementation/research-native/README.md).

## 10. What to hope for by 2040

By 2040, medical information processing could be far less scarce. Patients might receive more appropriate help without repeating their history or waiting for every routine cognitive step. Professionals could work with powerful assistants and validated delegated systems, and more expertise could be available in underserved settings.

The exact mix of work cannot be predicted from today's benchmarks. Some tasks may change quickly; others may retain important human and physical requirements. Education, staffing and governance should remain adaptable. A mature system should measure actual health, access, workforce experience and dignity, not only the proportion of tasks performed by machines.

A humane healthcare system should give patients appropriate attention and reliable care. AI could help make this easier. Your role in designing, evaluating and improving the system is part of how that future becomes achievable.

## References

Source records reproduced from the extended draft. Independent appraisal and citation-completeness review remain pending.

[^hc-e107]: Wolf RM, Channa R, Liu TYA, et al. Autonomous artificial intelligence increases screening and follow-up for diabetic retinopathy in youth: the ACCESS randomized control trial. Nat Commun. 2024;15:421. https://pubmed.ncbi.nlm.nih.gov/38212308/ ; https://doi.org/10.1038/s41467-023-44676-z ; https://pmc.ncbi.nlm.nih.gov/articles/PMC10784572/ [Canonical E107](../../evidence/SOURCES.md#e107). Primary full text rechecked 2026-12-08; independent appraisal pending.

[^hc-e090]: Goh E, Gallo RJ, Strong E, et al. GPT-4 assistance for improvement of physician performance on patient care tasks: a randomized controlled trial. Nat Med. 2025;31:1233–1238. https://doi.org/10.1038/s41591-024-03456-y ; https://pubmed.ncbi.nlm.nih.gov/39910272/ ; correction https://doi.org/10.1038/s41591-025-03586-x [Source record E090](../../evidence/SOURCES.md#e090).

[^hc-e038]: Goh E, et al. Large Language Model Influence on Diagnostic Reasoning: A Randomized Clinical Trial. JAMA Netw Open. 2024;7(10):e2440969. https://doi.org/10.1001/jamanetworkopen.2024.40969 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11519755/ ; https://pubmed.ncbi.nlm.nih.gov/39466245/ [Canonical E038](../../evidence/SOURCES.md#e038). Direct primary PMC HTML Methods, Results, Tables 1–3 and Discussion inspected 2026-12-08. 50 physicians, 244 completed cases, three standalone model runs; primary rubric, exploratory standalone comparison, not patient care. Time contrast −82 seconds (95% CI −195 to 31); prose p=.20, Table 3 p=.15. No inferred correction. Supplement, scoring and independence appraisal pending.

[^hc-e006]: Agweyu A, Mwaniki P, Menon V, et al. Generative AI-enabled clinical decision support system in primary care: a pragmatic, cluster-randomized trial. Nat Med. 2026;32(8):3032–3039. https://doi.org/10.1038/s41591-026-04503-6 ; https://pubmed.ncbi.nlm.nih.gov/42362867/ [Canonical E006](../../evidence/SOURCES.md#e006). Direct primary PubMed abstract, figures and competing-interest statement opened 2026-12-08; publisher and PMC HTML blocked. 103 clinician clusters, 16 facilities; 9,691 enrolled and 9,347 analyzed, with post-enrollment exclusions. Raw counts differ in direction from adjusted OR. No demonstrated superiority, equivalence or rare-event safety. Penda Health stock options disclosed by two authors; OpenAI supplied in-kind support, no reported role in trial analysis or publication.

[^hc-e292]: Anthony AE et al. Real-Time Computer-Aided Detection During Colonoscopy—Effects on Advanced, Diminutive, and Non-Neoplastic Lesion Detection: A Systematic Review and Meta-Analysis of Randomized Trials. Digestive Diseases and Sciences, online 7 October 2026. https://doi.org/10.1007/s10620-026-10269-1 ; https://pubmed.ncbi.nlm.nih.gov/42842165/ [Source record E292](../../evidence/SOURCES.md#e292).

[^hc-e189]: Heinz MV, Mackin DM, Trudeau BM, et al. Randomized Trial of a Generative AI Chatbot for Mental Health Treatment. NEJM AI. 2025;2(4):AIoa2400802. https://doi.org/10.1056/AIoa2400802 ; https://pubmed.ncbi.nlm.nih.gov/42932588/ [Source record E189](../../evidence/SOURCES.md#e189).

[^hc-e190]: Xiao Y, Zhu M, Liu T, et al. Effectiveness of Generative AI–Based Interventions in Behavioral Medicine: Systematic Review and Meta-Analysis of Randomized Controlled Trials. J Med Internet Res. 2026;28:e108789. https://www.jmir.org/2026/1/e108789/ ; https://doi.org/10.2196/108789 [Source record E190](../../evidence/SOURCES.md#e190).

[^hc-e037]: Afshar M, Baumann MR, Resnik F, et al. A Pragmatic Randomized Controlled Trial of Ambient Artificial Intelligence to Improve Health Practitioner Well-Being. NEJM AI. 2025;2(12). https://doi.org/10.1056/aioa2500945 ; https://pubmed.ncbi.nlm.nih.gov/41625485/ [Source record E037](../../evidence/SOURCES.md#e037).

[^hc-e003]: Rotenstein LS, Holmgren AJ, Thombley R, et al. Changes in Clinician Time Expenditure and Visit Quantity With Adoption of Artificial Intelligence–Powered Scribes: A Multisite Study. JAMA. 2026;335(16):1408–1417. https://doi.org/10.1001/jama.2026.2253 ; https://pubmed.ncbi.nlm.nih.gov/41920565/ [Source record E003](../../evidence/SOURCES.md#e003).

[^hc-e007]: Lukac PJ, Turner W, Vangala S, et al. Ambient AI Scribes in Clinical Practice: A Randomized Trial. NEJM AI. 2025;2(12). https://doi.org/10.1056/aioa2501000 ; https://pubmed.ncbi.nlm.nih.gov/41497288/ [Source record E007](../../evidence/SOURCES.md#e007).

[^hc-e851]: Etagiuri A, Chaudhry D, van der Merwe J, Nickol M, van der Merwe JM. Evaluating the Impact of Artificial Intelligence Scribes on Clinical Workflow and Documentation Quality: A Randomized Controlled Trial. J Arthroplasty. 2026;41(12):3586–3592. https://doi.org/10.1016/j.arth.2026.03.069 ; https://pubmed.ncbi.nlm.nih.gov/41935758/ [Source record E851](../../evidence/SOURCES.md#e851).

[^hc-e829]: Williams CYK, Bains J, Tang T, et al. Evaluating large language models for drafting emergency department encounter summaries. PLOS Digit Health. 2025;4(6):e0000899. https://doi.org/10.1371/journal.pdig.0000899 ; https://pubmed.ncbi.nlm.nih.gov/40526634/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12173386/ [Source record E829](../../evidence/SOURCES.md#e829).

[^hc-e511]: Taylor SL et al. Quality of Clinical Notes Created by Ambient Listening Generative AI: Pragmatic Prospective Pilot Study. JMIR Med Inform. 2026;14:e86474. https://doi.org/10.2196/86474 ; https://pubmed.ncbi.nlm.nih.gov/41996389/ [Source record E511](../../evidence/SOURCES.md#e511).

[^hc-e827]: Panagioti M, Khan K, Keers RN, et al. Prevalence, severity, and nature of preventable patient harm across medical care settings: systematic review and meta-analysis. BMJ. 2019;366:l4185. https://doi.org/10.1136/bmj.l4185 ; https://pubmed.ncbi.nlm.nih.gov/31315828/ [Source record E827](../../evidence/SOURCES.md#e827).

[^hc-e039]: Qazi IA et al. Automation Bias in Large Language Model-Assisted Diagnostic Reasoning among Physicians Trained in AI Literacy — A Randomized Clinical Trial. NEJM AI. 2026. https://doi.org/10.1056/AIoa2501001 ; https://pubmed.ncbi.nlm.nih.gov/42932681/ [Source record E039](../../evidence/SOURCES.md#e039).

[^hc-e248]: Nori et al. Sequential diagnosis with language models. Science (22 October 2026). https://doi.org/10.1126/science.aeh7930 [Source record E248](../../evidence/SOURCES.md#e248).

[^hc-e662]: Hautz WE, Marcin T, Hautz SC, et al. Diagnoses supported by a computerised diagnostic decision support system versus conventional diagnoses in emergency patients (DDX-BRO): a multicentre, multiple-period, double-blind, cluster-randomised, crossover superiority trial. Lancet Digit Health. 2025;7(2):e136–e144. https://doi.org/10.1016/S2589-7500(24)00250-4 ; https://pubmed.ncbi.nlm.nih.gov/39890244/ [Source record E662](../../evidence/SOURCES.md#e662).

[^hc-e663]: Marcin T, Werthmüller N, Kölbener F, et al. Identification of diagnostic discrepancies as a quality assurance measure in emergency medicine – a validation study. Scand J Trauma Resusc Emerg Med. 2026;34:56. https://doi.org/10.1186/s13049-026-01572-x ; https://link.springer.com/article/10.1186/s13049-026-01572-x [Source record E663](../../evidence/SOURCES.md#e663).

[^hc-e664]: Hautz SC, Epprecht TP, Marcin T, Jankovska K, Krummrey G, Hautz WE. Effects and use of a computerized diagnostic decision support system during the diagnostic process in emergency medicine. A mixed-methods study. Diagnosis (Berl). Published online July 14, 2026. https://doi.org/10.1515/dx-2026-0025 ; https://pubmed.ncbi.nlm.nih.gov/42439063/ [Source record E664](../../evidence/SOURCES.md#e664).

[^hc-e108]: Wolf RM, Channa R, Liu TYA, et al. ACCESS2 study: the potential for autonomous AI to mitigate disparities in diabetic retinopathy screening in youth. Nat Commun. 2026; online 23 October 2026. https://doi.org/10.1038/s41467-026-78842-w ; https://pubmed.ncbi.nlm.nih.gov/43069285/ [Canonical E108](../../evidence/SOURCES.md#e108). Publisher-indexed primary abstract rechecked 2026-12-11; direct full text and independent appraisal pending.

[^hc-e527]: Kong M et al. Evaluation of the accuracy and safety of machine translation of patient-specific discharge instructions: a comparative analysis. BMJ Qual Saf. 2026;35:150–158. https://doi.org/10.1136/bmjqs-2024-018384 [Source record E527](../../evidence/SOURCES.md#e527).

[^hc-e528]: Martos M, Fields B, Finlayson SG, et al. Accuracy of Artificial Intelligence vs Professionally Translated Discharge Instructions. JAMA Netw Open. 2025;8(9):e2532312. https://doi.org/10.1001/jamanetworkopen.2025.32312 ; https://pubmed.ncbi.nlm.nih.gov/40960827/ [Source record E528](../../evidence/SOURCES.md#e528).

[^hc-e529]: Rodriguez G, Hernández P et al. Comparative Evaluation of Machine Translation Accuracy of Emergency Department Discharge Instructions: A Non-Inferiority Study. Acad Emerg Med. 2026;33:e70289. https://doi.org/10.1111/acem.70289 [Source record E529](../../evidence/SOURCES.md#e529).

[^hc-e530]: Lion KC et al. Effect of Telephone vs Video Interpretation on Parent Comprehension, Communication, and Utilization in the Pediatric Emergency Department: A Randomized Clinical Trial. JAMA Pediatr. 2015;169:1117–1125. https://pubmed.ncbi.nlm.nih.gov/26501862/ [Source record E530](../../evidence/SOURCES.md#e530).

[^hc-e218]: Socialstyrelsen. Nästa steg för en god och nära vård. https://www.socialstyrelsen.se/kunskapsstod-och-regler/omraden/god-och-nara-vard/nasta-steg-for-en-god-och-nara-vard/ [Source record E218](../../evidence/SOURCES.md#e218).

[^hc-e635]: Steitz BD, Turer RW, Lin CT, et al. Perspectives of Patients About Immediate Access to Test Results Through an Online Patient Portal. JAMA Network Open. 2023;6(3):e233572. https://doi.org/10.1001/jamanetworkopen.2023.3572 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC10028486/ [Source record E635](../../evidence/SOURCES.md#e635).

[^hc-e637]: Suresh U et al. Patient Anxiety About Immediately Released Laboratory Test Results. JAMA Network Open. 2026;9(10):e2640246. https://doi.org/10.1001/jamanetworkopen.2026.40246 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13684481/ [Source record E637](../../evidence/SOURCES.md#e637).

[^hc-e636]: Steitz BD, Guide A, Rodriguez K, et al. Patient-Friendly Test Results and Patient-Initiated Messaging Among Adult Outpatients. JAMA Network Open. 2025;8(11):e2543879. https://doi.org/10.1001/jamanetworkopen.2025.43879 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12625389/ [Source record E636](../../evidence/SOURCES.md#e636).

[^hc-e641]: Stacey D, Lewis KB, Smith M, et al. Decision aids for people facing health treatment or screening decisions. Cochrane Database Syst Rev. 2024;1:CD001431. https://doi.org/10.1002/14651858.CD001431.pub6 ; https://www.cochrane.org/evidence/CD001431_patient-decision-aids-help-people-who-are-facing-decisions-about-health-treatment-or-screening [Source record E641](../../evidence/SOURCES.md#e641).

[^hc-e642]: Jayakumar P, Rathouz PJ, Lin E, Trutner Z, Uhler LM, Andrawis J, Koenig KM, Tsevat J, Bozic KJ. Shared decision making using digital twins in knee osteoarthritis care: a randomized clinical trial of an AI-enabled decision aid versus education alone on decision quality, physical function, and user experience. EClinicalMedicine. 2025;89:103545. https://doi.org/10.1016/j.eclinm.2025.103545 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12528923/ [Source record E642](../../evidence/SOURCES.md#e642).

[^hc-e830]: Kent DM, Paulus JK, van Klaveren D, et al. The Predictive Approaches to Treatment effect Heterogeneity (PATH) Statement. Ann Intern Med. 2020;172(1):35–45. https://doi.org/10.7326/M18-3667 ; https://pubmed.ncbi.nlm.nih.gov/31711134/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC7531587/ [Source record E830](../../evidence/SOURCES.md#e830).

[^hc-e831]: Selby JV, et al. Predictive Modeling of Heterogeneous Treatment Effects in RCTs: A Scoping Review. JAMA Netw Open. 2025;8(7):e2522390. https://doi.org/10.1001/jamanetworkopen.2025.22390 ; https://pubmed.ncbi.nlm.nih.gov/40694348/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12284745/ [Source record E831](../../evidence/SOURCES.md#e831).

[^hc-e239]: Mathioudakis N et al. An AI-Powered Lifestyle Intervention vs Human Coaching in the Diabetes Prevention Program: A Randomized Clinical Trial. JAMA. 2025;334(23):2079–2089. https://doi.org/10.1001/jama.2025.19563 ; https://pubmed.ncbi.nlm.nih.gov/41144242/ [Source record E239](../../evidence/SOURCES.md#e239).

[^hc-e302]: Knowler WC, Doherty L, Edelstein SL, et al. Long-term effects and effect heterogeneity of lifestyle and metformin interventions on type 2 diabetes incidence over 21 years in the US Diabetes Prevention Program randomised clinical trial. Lancet Diabetes Endocrinol. 2025;13:469–481. https://doi.org/10.1016/S2213-8587(25)00022-1 ; https://pubmed.ncbi.nlm.nih.gov/40311647/ [Source record E302](../../evidence/SOURCES.md#e302).

[^hc-e833]: Goldberg RB, Orchard TJ, Crandall JP, et al. Effects of Long-term Metformin and Lifestyle Interventions on Cardiovascular Events in the Diabetes Prevention Program and Its Outcome Study. Circulation. 2022;145(22):1632–1641. https://doi.org/10.1161/CIRCULATIONAHA.121.056756 ; https://pubmed.ncbi.nlm.nih.gov/35603600/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC9179081/ [Source record E833](../../evidence/SOURCES.md#e833).

[^hc-e834]: Effect of Metformin and Lifestyle Interventions on Mortality in the Diabetes Prevention Program and Diabetes Prevention Program Outcomes Study. Diabetes Care. 2021;44(12):2775–2782. https://doi.org/10.2337/dc21-1046 ; https://pubmed.ncbi.nlm.nih.gov/34697033/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC8669534/ [Source record E834](../../evidence/SOURCES.md#e834).

[^hc-e832]: Correction to Lancet Diabetes Endocrinol 2025; published online April 28 (original article DOI 10.1016/S2213-8587(25)00022-1). Lancet Diabetes Endocrinol. 2025;13(6):e9. https://doi.org/10.1016/S2213-8587(25)00132-9 ; https://pubmed.ncbi.nlm.nih.gov/40319894/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12439098/ [Source record E832](../../evidence/SOURCES.md#e832).

[^hc-e240]: Lalani B, Eaton C, Zade D, Riekert K, Maruthur N, Dobs A, Mathioudakis N. Patient engagement, acceptability, and preference of artificial intelligence versus human coaching for diabetes prevention. npj Digit Med. 2026;9:849. https://doi.org/10.1038/s41746-026-03063-w ; https://pubmed.ncbi.nlm.nih.gov/42982853/ [Source record E240](../../evidence/SOURCES.md#e240).

[^hc-e196]: Equity and Generalizability of Artificial Intelligence for Skin-Lesion Diagnosis Using Clinical, Dermoscopic, and Smartphone Images: A Systematic Review and Meta-Analysis (2025). https://pubmed.ncbi.nlm.nih.gov/41470188/ [Source record E196](../../evidence/SOURCES.md#e196).

[^hc-e304]: Dorsch et al. A Multicenter Randomized Controlled Trial of a Digital Health Intervention for Medication Optimization in Heart Failure: The ENGAGE-HF Trial Outcomes. Circ Heart Fail. 8 November 2026. https://pubmed.ncbi.nlm.nih.gov/42999997/ [Source record E304](../../evidence/SOURCES.md#e304).

[^hc-e305]: Sideris et al. Artificial Intelligence–Enabled Detection and Management of Physiological Instability in Heart Failure: Results of the Randomized LINK-HF2 Trial. JACC Heart Failure, 9 October 2026. https://www.jacc.org/doi/full/10.1016/j.jchf.2026.103422 [Source record E305](../../evidence/SOURCES.md#e305).

[^hc-e316]: A randomized controlled trial of artificial intelligence-based analytics for clinical deterioration. Scientific Reports, 2026. https://www.nature.com/articles/s41598-026-39051-z [Source record E316](../../evidence/SOURCES.md#e316).

[^hc-e318]: Medical Record Abstraction for Quality Improvement in Sepsis Care Using Artificial Intelligence: A Cluster Randomized Trial. JAMA Network Open, 2026. https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2850785 [Source record E318](../../evidence/SOURCES.md#e318).

[^hc-e321]: Effects of a Standardized Community Health Worker Intervention on Health Care Utilization Within an Integrated Delivery System. 2025. https://pubmed.ncbi.nlm.nih.gov/40216669/ [Source record E321](../../evidence/SOURCES.md#e321).

[^hc-e323]: Wynberg E et al. Impact of an electronic clinical decision support algorithm (eCDSA) on antibiotic prescribing in primary care in Cambodia: A cluster randomised controlled trial. Int J Infect Dis. 2026;164:108382. https://doi.org/10.1016/j.ijid.2026.108382 [Source record E323](../../evidence/SOURCES.md#e323).

[^hc-e669]: National Institute for Health and Care Excellence. Multimorbidity: clinical assessment and management. NICE guideline NG56. Published 21 September 2016. https://www.nice.org.uk/guidance/ng56/chapter/recommendations [Source record E669](../../evidence/SOURCES.md#e669).

[^hc-e665]: Salisbury C, Man MS, Bower P, et al. Management of multimorbidity using a patient-centred care model: a pragmatic cluster-randomised trial of the 3D approach. Lancet. 2018;392(10141):41–50. https://doi.org/10.1016/S0140-6736(18)31308-4 ; https://pubmed.ncbi.nlm.nih.gov/29961638/ [Source record E665](../../evidence/SOURCES.md#e665).

[^hc-e666]: Tinetti ME, Naik AD, Dindo L, et al. Association of Patient Priorities–Aligned Decision-Making With Patient Outcomes and Ambulatory Health Care Burden Among Older Adults With Multiple Chronic Conditions: A Nonrandomized Clinical Trial. JAMA Intern Med. 2019;179(12):1688–1697. https://doi.org/10.1001/jamainternmed.2019.4235 ; https://pubmed.ncbi.nlm.nih.gov/31589281/ [Source record E666](../../evidence/SOURCES.md#e666).

[^hc-e667]: Tinetti ME, Hashmi A, Ng H, et al. Patient Priorities–Aligned Care for Older Adults With Multiple Conditions: A Nonrandomized Controlled Trial. JAMA Netw Open. 2024;7(1):e2352666. https://doi.org/10.1001/jamanetworkopen.2023.52666 ; https://pubmed.ncbi.nlm.nih.gov/38261319/ [Source record E667](../../evidence/SOURCES.md#e667).

[^hc-e668]: Lim YW, Al-Busaidi IS, Caya R, Bricca A, Mangin D, Wilson R, Abbott JH. Effectiveness of interventions for the management of multimorbidity in primary care and community settings: systematic review and meta-analysis. Fam Pract. 2025;42(6):cmaf085. https://doi.org/10.1093/fampra/cmaf085 ; https://pubmed.ncbi.nlm.nih.gov/41215648/ [Source record E668](../../evidence/SOURCES.md#e668).

[^hc-e673]: Chaudhry SI, Mattera JA, Curtis JP, et al. Telemonitoring in Patients with Heart Failure. N Engl J Med. 2010;363:2301–2309. https://doi.org/10.1056/NEJMoa1010029 ; https://pubmed.ncbi.nlm.nih.gov/21080835/ [Source record E673](../../evidence/SOURCES.md#e673).

[^hc-e674]: Ong MK, Romano PS, Edgington S, et al. Effectiveness of Remote Patient Monitoring After Discharge of Hospitalized Patients With Heart Failure: The Better Effectiveness After Transition–Heart Failure (BEAT-HF) Randomized Clinical Trial. JAMA Intern Med. 2016;176(3):310–318. https://doi.org/10.1001/jamainternmed.2015.7712 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC4827701/ [Source record E674](../../evidence/SOURCES.md#e674).

[^hc-e237]: Koehler F, Koehler K, Deckwart O, et al. Efficacy of telemedical interventional management in patients with heart failure (TIM-HF2): a randomised, controlled, parallel-group, unmasked trial. Lancet. 2018;392:1047–1057. https://doi.org/10.1016/S0140-6736(18)31880-4 [Source record E237](../../evidence/SOURCES.md#e237).

[^hc-e675]: Scholte NTB, Clephas PRD, Boersma E, et al. Telemonitoring modalities in heart failure: comparative effectiveness across the heart failure population—a meta-analysis. npj Digit Med. 2026;9:234. https://doi.org/10.1038/s41746-026-02415-w ; https://pubmed.ncbi.nlm.nih.gov/41667841/ [Source record E675](../../evidence/SOURCES.md#e675).

[^hc-e681]: Temel JS, Greer JA, Muzikansky A, et al. Early Palliative Care for Patients with Metastatic Non–Small-Cell Lung Cancer. N Engl J Med. 2010;363:733–742. https://doi.org/10.1056/NEJMoa1000678 ; https://pubmed.ncbi.nlm.nih.gov/20818875/ [Source record E681](../../evidence/SOURCES.md#e681).

[^hc-e682]: Bajwah S, Oluyase AO, Yi D, et al. The effectiveness and cost-effectiveness of hospital-based specialist palliative care for adults with advanced illness and their caregivers. Cochrane Database Syst Rev. 2020;9:CD012780. https://doi.org/10.1002/14651858.CD012780.pub2 ; https://www.cochrane.org/evidence/CD012780_effectiveness-and-cost-effectiveness-hospital-based-specialist-palliative-care-hspc-adults-advanced [Source record E682](../../evidence/SOURCES.md#e682).

[^hc-e684]: Greer JA, Temel JS, El-Jawahri A, et al. Telehealth vs In-Person Early Palliative Care for Patients With Advanced Lung Cancer: A Multisite Randomized Clinical Trial. JAMA. 2024;332(14):1153–1164. https://doi.org/10.1001/jama.2024.13964 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11391365/ [Source record E684](../../evidence/SOURCES.md#e684).

[^hc-e685]: Manz CR, et al. Effect of Integrating Machine Learning Mortality Estimates With Behavioral Nudges to Clinicians on Serious Illness Conversations Among Patients With Cancer: A Stepped-Wedge Cluster Randomized Clinical Trial. JAMA Oncol. 2020;6(12):e204759. https://doi.org/10.1001/jamaoncol.2020.4759 ; https://pubmed.ncbi.nlm.nih.gov/33057696/ [Source record E685](../../evidence/SOURCES.md#e685).

[^hc-e686]: Manz CR, Zhang Y, Chen K, et al. Long-term Effect of Machine Learning–Triggered Behavioral Nudges on Serious Illness Conversations and End-of-Life Outcomes Among Patients With Cancer: A Randomized Clinical Trial. JAMA Oncol. 2023;9(3):414–418. https://doi.org/10.1001/jamaoncol.2022.6303 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC9857721/ [Source record E686](../../evidence/SOURCES.md#e686).

[^hc-e683]: Bernacki R, Paladino J, Neville BA, et al. Effect of the Serious Illness Care Program in Outpatient Oncology: A Cluster Randomized Clinical Trial. JAMA Intern Med. 2019;179(6):751–759. https://doi.org/10.1001/jamainternmed.2019.0077 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC6547155/ [Source record E683](../../evidence/SOURCES.md#e683).

[^hc-e837]: Adedinsewo DA, et al. Artificial intelligence guided screening for cardiomyopathies in an obstetric population: a pragmatic randomized clinical trial. Nat Med. 2024;30:2897–2906. https://doi.org/10.1038/s41591-024-03243-9 ; https://pubmed.ncbi.nlm.nih.gov/39223284/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11485252/ [Source record E837](../../evidence/SOURCES.md#e837).

[^hc-e191]: Stringer JSA, Pokaprakarn T, Prieto JC, et al. Diagnostic Accuracy of an Integrated AI Tool to Estimate Gestational Age From Blind Ultrasound Sweeps. JAMA. 2024;332(8):649–657. https://doi.org/10.1001/jama.2024.10770 ; https://pubmed.ncbi.nlm.nih.gov/39088200/ [Source record E191](../../evidence/SOURCES.md#e191).

[^hc-e192]: Willis A, et al. Generalization of AI-Based Gestational Age Assessment Using Blind Sweep Ultrasonography. JAMA Network Open. Published July 9, 2026. https://doi.org/10.1001/jamanetworkopen.2026.22484 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC13352126/ [Source record E192](../../evidence/SOURCES.md#e192).

[^hc-e690]: The INFANT Collaborative Group. Computerised interpretation of fetal heart rate during labour (INFANT): a randomised controlled trial. Lancet. 2017;389(10080):1719–1729. https://doi.org/10.1016/S0140-6736(17)30568-8 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC5413601/ [Source record E690](../../evidence/SOURCES.md#e690).

[^hc-e691]: Tucker KL, Mort S, Yu LM, et al. Effect of Self-monitoring of Blood Pressure on Diagnosis of Hypertension During Higher-Risk Pregnancy: The BUMP 1 Randomized Clinical Trial. JAMA. 2022;327(17):1656–1665. https://doi.org/10.1001/jama.2022.4712 ; https://www.bdi.ox.ac.uk/publication/1247085 [Source record E691](../../evidence/SOURCES.md#e691).

[^hc-e692]: Vousden N, Lawley E, Nathan HL, et al.; CRADLE Trial Collaborative Group. Effect of a novel vital sign device on maternal mortality and morbidity in low-resource settings: a pragmatic, stepped-wedge, cluster-randomised controlled trial. Lancet Glob Health. 2019;7(3):e347–e356. https://doi.org/10.1016/S2214-109X(18)30526-6 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC6379820/ [Source record E692](../../evidence/SOURCES.md#e692).

[^hc-e693]: Gallos I, Devall A, Martin J, et al. Randomized Trial of Early Detection and Treatment of Postpartum Hemorrhage. N Engl J Med. 2023;389(1):11–21. https://doi.org/10.1056/NEJMoa2303966 ; https://discovery.ucl.ac.uk/id/eprint/10174506/ [Source record E693](../../evidence/SOURCES.md#e693).

[^hc-e699]: Parshuram CS, Dryden-Palmer K, Farrell C, et al. Effect of a Pediatric Early Warning System on All-Cause Mortality in Hospitalized Pediatric Patients: The EPOCH Randomized Clinical Trial. JAMA. 2018;319(10):1002–1012. https://doi.org/10.1001/jama.2018.0948 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC5885881/ [Source record E699](../../evidence/SOURCES.md#e699).

[^hc-e700]: Siebert JN, Bloudeau L, Combescure C, et al. Effect of a Mobile App on Prehospital Medication Errors During Simulated Pediatric Resuscitation: A Randomized Clinical Trial. JAMA Netw Open. 2021;4(8):e2123007. https://doi.org/10.1001/jamanetworkopen.2021.23007 ; https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2783613 [Source record E700](../../evidence/SOURCES.md#e700).

[^hc-e701]: Komargodski R, Youngster I, Ticho I, et al. Computerized Physician Order Entry and Pediatric Prescribing Errors: A Multicenter Database Study. Drug Healthc Patient Saf. 2026;18:618381. https://doi.org/10.2147/DHPS.S618381 ; https://scholars.duke.edu/publication/1914517 [Source record E701](../../evidence/SOURCES.md#e701).

[^hc-e702]: The NICUSeq Study Group. Effect of Whole-Genome Sequencing on the Clinical Management of Acutely Ill Infants With Suspected Genetic Disease: A Randomized Clinical Trial. JAMA Pediatr. 2021;175(12):1218–1226. https://doi.org/10.1001/jamapediatrics.2021.3496 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC8477301/ [Source record E702](../../evidence/SOURCES.md#e702).

[^hc-e850]: National Institute for Health and Care Excellence. Delirium: prevention, diagnosis and management in hospital and long-term care. CG103. Published 2010; updated 18 January 2023. https://www.nice.org.uk/guidance/cg103/chapter/Recommendations. [Canonical E850](../../evidence/SOURCES.md#e850).

[^hc-e847]: Burton JK, Craig L, Yong SQ, et al. Non-pharmacological interventions for preventing delirium in hospitalised non-ICU patients. Cochrane Database Syst Rev. 2021;11:CD013307. https://doi.org/10.1002/14651858.CD013307.pub3 ; https://pubmed.ncbi.nlm.nih.gov/34826144/. [Canonical E847](../../evidence/SOURCES.md#e847).

[^hc-e848]: Rood PJT, Zegers M, Ramnarain D, et al. The Impact of Nursing Delirium Preventive Interventions in the ICU: A Multicenter Cluster-randomized Controlled Clinical Trial. Am J Respir Crit Care Med. 2021;204(6):682–691. https://doi.org/10.1164/rccm.202101-0082OC ; https://pubmed.ncbi.nlm.nih.gov/34170798/. [Canonical E848](../../evidence/SOURCES.md#e848).

[^hc-e849]: Scharp D, Meyers K, Nadkarni G, et al. Artificial Intelligence-Driven Clinical Decision Support for Postoperative Delirium Prevention: A Pragmatic Randomized Controlled Trial. Anesth Analg. Online 9 October 2026. https://doi.org/10.1213/ANE.0000000000008318 ; https://pubmed.ncbi.nlm.nih.gov/42854247/. [Canonical E849](../../evidence/SOURCES.md#e849).

[^hc-e761]: Levine DM, Paz M, Burke K, et al. Remote vs In-home Physician Visits for Hospital-Level Care at Home: A Randomized Clinical Trial. JAMA Netw Open. 2022;5(8):e2229067. https://doi.org/10.1001/jamanetworkopen.2022.29067 ; https://pubmed.ncbi.nlm.nih.gov/36040741/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC9428739/ [Canonical E761](../../evidence/SOURCES.md#e761). Primary PubMed abstract, metadata, disclosures directly opened 2026-12-06. Two US hospitals; all patients received physical home care; remote arm initial physician home visit and additional visits when needed. Enrollment stopped early due to pandemic. Adverse-event noninferiority margin 10 events/100 patients; margin justification and per-protocol analysis require independent appraisal.

[^hc-e762]: Maniaci MJ, Sangaralingham LR, Behnken EM, et al. Safety in a hybrid hospital-at-home program versus traditional inpatient care: A pragmatic randomized controlled trial. J Hosp Med. 2025;20(11):1174–1184. https://doi.org/10.1002/jhm.70076 ; https://pubmed.ncbi.nlm.nih.gov/40400147/ [Canonical E762](../../evidence/SOURCES.md#e762). Primary PubMed abstract and bibliographic identity directly opened 2026-12-06. Pragmatic three-hospital randomized trial, virtual physician encounters with in-home care team. Authors report primary composite meeting noninferiority criterion; full-text margin justification, adherence/crossover, per-protocol analysis and disclosures not appraised. Mortality component interval wide. Not an AI trial.

[^hc-e763]: Larsen MN, Dreisig TS, Rasmussen MK, et al. Hybrid Hospital at Home and Physical Activity for Adults Admitted to the Hospital With Acute Illness: A Randomized Clinical Trial. JAMA Netw Open. 2026;9(6):e2618812. https://doi.org/10.1001/jamanetworkopen.2026.18812 ; https://pubmed.ncbi.nlm.nih.gov/42329654/ ; https://research.regionh.dk/en/publications/hybrid-hospital-at-home-and-physical-activity-for-adults-admitted/ [Canonical E763](../../evidence/SOURCES.md#e763). Capital Region of Denmark institutional reproduced primary abstract directly opened and publisher-indexed methods/results checked 2026-12-06; direct PubMed/PMC access blocked by browser challenge. Single center, nonblinded, selected adults; coprimary activity and experience endpoints. Reported satisfaction interval includes zero while P=.04; potentially different tests/estimands, not reconciled. Preserve both, do not claim confirmed satisfaction difference. No significant safety difference does not establish noninferiority. Full text and multiplicity appraisal pending.

[^hc-e177]: Edgar K, Iliffe S, Doll HA, Clarke MJ, Gonçalves-Bradley DC, Wong E, Shepperd S. Admission avoidance hospital at home. Cochrane Database Syst Rev. 2024;3:CD007491. https://doi.org/10.1002/14651858.CD007491.pub3 [Source record E177](../../evidence/SOURCES.md#e177).

[^hc-e677]: Levine DM, Desai MP, Findeisen SM, et al. Hospital-Level Care at Home for Adults Living in Rural Settings: A Randomized Clinical Trial. JAMA Netw Open. 2025;8(12):e2545712. https://doi.org/10.1001/jamanetworkopen.2025.45712 ; https://pubmed.ncbi.nlm.nih.gov/41324962/ [Source record E677](../../evidence/SOURCES.md#e677).

[^hc-e845]: World Health Organization. Health service continuity planning for public health emergencies: a handbook for health facilities. 3 September 2021. ISBN 9789240033337. https://www.who.int/publications/i/item/9789240033337. [Source record E845](../../evidence/SOURCES.md#e845).

[^hc-e846]: World Health Organization. Health systems resilience toolkit: a WHO global public health good to support building and strengthening of sustainable health systems resilience in countries with various contexts. 10 May 2022. ISBN 9789240048751. https://www.who.int/publications/i/item/9789240048751. [Source record E846](../../evidence/SOURCES.md#e846).

[^hc-e182]: Wang C, Sun N, Pan X, et al. The impact of integrating generative artificial intelligence into medical education on short-term learning outcomes: a systematic review and meta-analysis of randomized controlled trials. BMC Med Educ. 2026;26. https://doi.org/10.1186/s12909-026-09320-6 ; https://pubmed.ncbi.nlm.nih.gov/42063033/ [Source record E182](../../evidence/SOURCES.md#e182).

[^hc-e183]: Curriculum-Aligned Conversational AI to Support Pathology Self-Directed Learning in Preclinical Medical Students: Crossover Randomized Pilot Study. JMIR Med Educ. 2026;12:e102908. https://doi.org/10.2196/102908 ; https://pubmed.ncbi.nlm.nih.gov/42873617/ [Source record E183](../../evidence/SOURCES.md#e183).

[^hc-e390]: Budzyń K et al. Endoscopist deskilling risk after exposure to artificial intelligence in colonoscopy: a multicentre, observational study. Lancet Gastroenterol Hepatol. 2025;10:896–903. https://doi.org/10.1016/S2468-1253(25)00133-5 [Source record E390](../../evidence/SOURCES.md#e390).

[^hc-e520]: Correction to Lancet Gastroenterol Hepatol 2025;10:896–903. Lancet Gastroenterol Hepatol. 2025;10:e12. https://doi.org/10.1016/S2468-1253(25)00294-8 [Source record E520](../../evidence/SOURCES.md#e520).

[^hc-e521]: Pedersen TA et al. Learning and deskilling effects of artificial intelligence in colonoscopy among endoscopists with different levels of experience: a pragmatic, prospective trial. Endoscopy. 2026;58:1003–1014. https://doi.org/10.1055/a-2858-7084 [Source record E521](../../evidence/SOURCES.md#e521).

[^hc-e523]: Altal H et al. Artificial Intelligence-Assisted Colonoscopy Improves Adenoma Detection by Trainee and Less-Experienced Endoscopists: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. Gastroenterol Res. 2026. https://doi.org/10.14740/gr2183 [Source record E523](../../evidence/SOURCES.md#e523).

[^hc-e291]: OECD/European Commission. From infrastructure to impact: Closing Europe's digital health implementation gap. Health at a Glance: Europe 2026, 25 November 2026. https://www.oecd.org/en/publications/health-at-a-glance-europe-2026_64707ff8-en/full-report/from-infrastructure-to-impact-closing-europe-s-digital-health-implementation-gap_fd87d08a.html [Source record E291](../../evidence/SOURCES.md#e291).

[^hc-e219]: Socialstyrelsen. Prognosbaserade riktvärden för bemanning i primärvården 2040. Published 15 June 2026; underlying report 2026-5-10277, 29 May 2026. https://www.socialstyrelsen.se/aktuellt/prognosbaserade-riktvarden-for-bemanning-i-primarvarden-2040/ [Source record E219](../../evidence/SOURCES.md#e219).

[^hc-e314]: Transparent reporting of observational studies emulating a target trial: the TARGET Statement. BMJ. 2025;390:e087179. https://doi.org/10.1136/bmj-2025-087179 ; https://pubmed.ncbi.nlm.nih.gov/40903028/ [Source record E314](../../evidence/SOURCES.md#e314).
