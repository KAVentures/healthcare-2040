# From AI performance to completed care: designing and commissioning the clinical pathway

**Candidate viewpoint — Koyar Afrasyab, M.D., with AI assistance.** Working draft for author and independent review, 11 December 2026. Not submitted. No new empirical study, systematic review or quantitative model is presented.

## Summary

The widespread adoption of artificial intelligence in healthcare raises a question that cannot be answered by model performance alone: does the intervention enable patients to obtain appropriate care? A technically successful system can identify a problem without securing the capacity to resolve it. A useful intervention can also improve access without showing an effect on a more distant health outcome. We propose a commissioning framework that combines care-cascade accounting, explicit receiving-service capacity and comparative assessment of action and delay. The proposal builds on established quality measurement, integrated care, implementation science and clinical AI evaluation; its contribution is an operational synthesis for funding and governing AI-enabled services. We illustrate it with randomized studies and propose a comparative research agenda. The framework should be tested rather than assumed superior.

## The gap between capability and benefit

A more accurate classifier, more persuasive language model or faster documentation process can be valuable. Technical measures reveal whether a component performs its intended function and help identify errors. But a component is used in a larger service, and the clinical benefit of that service depends on whether the component changes a decision, the decision leads to an appropriate action, and the action produces a meaningful benefit. Each step is affected by the people, institutions and physical resources around it.

An AI system can therefore succeed according to a benchmark without achieving the purpose for which a health system buys it. A service may also improve for reasons other than its AI component: greater convenience, active follow-up, better access or additional personnel. A credible evaluation must distinguish the contribution of the technology from that of the surrounding intervention.

The policy consequence is important. Procurement often begins with a product description and a technical specification. We argue that commissioning should instead begin with a defined health need, the feasible alternative services, and the appropriate end of the pathway. The choice of technology follows the design of the service.

This argument does not imply that patient outcomes are the only legitimate endpoints. Technical validation is necessary, process outcomes may be valuable in their own right, and many patient outcomes require long follow-up or large samples. A staged evidence programme can legitimately begin with intermediate endpoints. The obligation is to state what each endpoint establishes and what remains uncertain, and to link the commissioning decision to the level of evidence available.

## An established intellectual foundation

The proposed approach is deliberately built on existing traditions, rather than a claim to have discovered the importance of clinical outcomes.

Donabedian's framework separates the resources and arrangements of a service, its processes, and its outcomes. His analysis also emphasizes the meaning of quality, the role of patient preferences and the healthcare system's contribution. [1] We use this distinction to require a structural assessment of capacity, a process assessment of pathway completion, and an outcome assessment of benefits and harms. The three are complementary; a completed action can still be inappropriate.

The HIV care cascade is a particularly useful precedent. Gardner and colleagues described how people can be lost at different stages between diagnosis and effective ongoing care. [2] Cascade accounting is already familiar in public health. Our proposal applies that discipline to AI-enabled services across indications, including preservation of the original eligible denominator, reasons for non-completion and accountability across organizations. It is not a claim that care cascades are new.

Implementation science similarly distinguishes implementation outcomes from service and clinical outcomes. Proctor and colleagues describe these categories and the need for appropriate measurement. [3] The clinical AI literature already recognizes translation barriers. Kelly and colleagues discuss scientific, logistical and sociocultural obstacles to clinical impact. [4] DECIDE-AI provides a reporting framework for early live evaluation of decision support, including human factors and the interaction between the technology and its setting. [5]

Coiera's 2019 viewpoint, The Last Mile: Where Artificial Intelligence Meets Reality, is especially close to this argument. He describes the chain linking technical performance to clinical impact, the importance of local sociotechnical context, and iterative implementation rather than a linear progression from algorithm to deployment. [6] His related information value chain analysis also provides a direct foundation for evaluating failure along the pathway. [7] The premise that technically successful AI must be evaluated through its real-world consequences is therefore established prior work. Our proposed extension is a commissioning specification that links those consequences to receiving-service resources, accountable completion and comparative opportunity costs; whether this combination adds practical value remains an empirical question.

Existing digital-health evaluation and investment guidance further limits the novelty claim. NICE's evidence standards explicitly address effectiveness, budget impact and, where applicable, economic evaluation. [13] WHO's Digital Implementation Investment Guide already connects programme needs, costing, interoperability and national readiness. [14] The NASSS framework examines adoption, abandonment, scaling and sustainability as interacting sociotechnical problems, rather than a simple transition from technical success to use. [15] The proposed commissioning record is not a substitute for these methods. Its specific question is whether requiring an explicit, funded receiving-service obligation, tracking clinically appropriate completion across organizations and testing the feasible conventional alternative at the same decision point improves actual investment choices. A comparison should therefore use a competent existing assessment process, not benchmark-only procurement as the sole control.

These precedents materially limit the novelty claim. A targeted, non-systematic comparison suggests that the possible contribution lies in making three decisions jointly explicit at the point of commissioning: the clinical endpoint and care obligation, the receiving capacity to fulfill it, and the comparative opportunity cost of adoption or delay. We do not claim priority, superiority to existing implementation frameworks or comprehensive coverage of related literature. A broader scoping search, particularly in strategic purchasing, value-based healthcare, operations research and AI health technology assessment, is needed before submission.

## Three empirical illustrations

The ACCESS trial of autonomous diabetic eye screening in youth provides an example of real improvement in access and a remaining obligation. Point-of-care examination was completed by 81 of 81 intervention participants compared with 18 of 82 analyzed participants assigned to conventional referral and education. Of 25 intervention participants with an abnormal result, 16 attended an eye-care-provider visit within six months. [8] The control-group screening endpoint and the conditional intervention-group referral endpoint must not be interpreted as the same comparison. The trial does not establish a long-term visual outcome effect. For commissioning, both the screening achievement and the remaining follow-up gap matter.

The LungIMPACT multicentre randomized trial studied immediate AI prioritization of primary-care-requested chest X-rays. Median time to CT was 53 days in both groups; the ratio of geometric means was 0.97 (95% CI 0.93–1.02). [9] The study illustrates how a technical prioritization intervention can be evaluated against the actual diagnostic pathway. It does not show that an unmeasured downstream capacity constraint caused the null finding; investigating the mechanism requires further evidence.

The LOOP trial is a non-AI comparator that reinforces the same principle. Screening with an implantable loop recorder increased atrial fibrillation detection and anticoagulation initiation, but did not significantly reduce stroke or systemic arterial embolism in the trial. [10] A complete framework must include downstream benefits, treatment burden and harms. More detection or treatment is not intrinsically better.

These examples were selected to clarify the argument rather than estimate the average effect of clinical AI. They cannot establish that the proposed commissioning method improves outcomes.

## A commissioning framework

### Define the obligation and the denominator

For a defined population and clinical indication, specify the appropriate action and time horizon. A positive diagnostic result is not necessarily a treatment indication. A clinically appropriate next step can be confirmation, discussion, treatment, referral, observation or informed refusal. The denominator should include eligible people who were not reached and those whose outcome is unknown, with privacy-preserving methods appropriate to the setting.

Report stage-specific counts and proportions with explicit denominators. A conditional proportion among people with a positive test answers a different question from the proportion of all eligible people receiving care. Distinguish documented delivery from independent evidence of delivery, and identify whether unavailable outcome data could bias the result.

Do not turn the cascade into a rigid sequence. Urgent and chronic care, multimorbidity and preference-sensitive decisions may follow branching or repeated pathways. The accounting unit is the unresolved clinical need, not the number of tasks created. A decision not to proceed can be appropriate; patient refusal must not be treated as failure in the same manner as an inaccessible service.

### Commission the capacity to act

The intervention specification should identify its receiving service, the required workforce, appointments, diagnostics, medicines, equipment, and arrangements for transfer or escalation. Estimate how demand may change under the proposed workflow. Specify funding, responsibility, safe fallback and what happens if capacity is exhausted.

Capacity is a constraint on benefit, but not a sufficient explanation for every failed intervention. A service may fail because the model does not detect the right condition, because clinicians respond inappropriately, because patients prefer another option, or because treatment itself is ineffective. The point of mapping the pathway is to make competing explanations testable.

A capacity assessment should also account for displaced care. A diagnostic pathway may draw specialist attention away from other patients. A documentation assistant may release time while requiring new verification work. A hospital may benefit from a service whose costs are borne by a community provider. Count resources at the relevant system boundary, and distinguish changes in available time from realized service gains or cash savings.

### Compare adoption, delay and feasible alternatives

The comparator is not an imagined error-free clinician. It is actual care and the feasible alternatives available to the decision-maker. A credible comparison may include existing care, active conventional follow-up, more staff, simplified processes, or another technology. The appropriate comparator depends on the decision.

Delay has an opportunity cost when an effective service is withheld. Premature adoption has an opportunity cost when scarce capacity or money is committed to a service that is ineffective or harmful. These costs should be made explicit. The appropriate response to uncertainty may be a small prospective evaluation, additional evidence, a constrained deployment, or a decision against adoption. The framework does not lower standards for clinical authorization or consent.

Evaluate outcomes in a way that permits a decision rather than merely reports activity. Estimate incremental patient benefit, safety, burden, equity, cost and uncertainty. When outcomes cannot be measured directly within the evaluation horizon, justify the intermediate endpoint and state the uncertainty in its link to later benefit. Use established health-economic methods rather than inventing a universal conversion between detection and health.

### Beyond the single purchaser and the institutional tool

The framework applies to a public purchasing authority, an insurer and contracted network, a private facility, a district or NGO programme, and the developer of a direct-to-patient service. Each controls different resources and has different duties; a person paying out of pocket can choose among services but cannot be made responsible for the safety of the system. The commissioning record can become a service specification, grant condition, coverage agreement or public-interest consumer safety assessment.

The initial exposure may be a consumer conversation outside any contract. A US survey provides evidence of self-reported regular use, while a randomized scenario study of 1,298 people found that the tested AI-assisted users did not make better condition or disposition decisions than controls. [11,12] The latter concerns scenarios and tested models rather than live outcomes. The proposed pathway should include user comprehension, urgency recognition, affordability, nonusers, and consent-based handoffs when an AI recommendation leads someone to seek formal care. Public or community services should evaluate alternatives to unregulated or unevaluated advice, not mandate AI as the sole entry.

## A practical commissioning record

A purchasing authority could require a short record before a service is expanded:

| Decision domain | Minimum specification |
|---|---|
| Population | Eligibility, access routes, exclusions and baseline |
| Intervention | Model and workflow versions, authorized actions and clinical responsibility |
| Comparator | Current service and a feasible alternative; allocation and follow-up method |
| Pathway | Named owners, clinically appropriate next action, time horizon and outcome ascertainment |
| Capacity | Receiving resources, additional demand, displaced care, funding and fallback |
| Evaluation | Patient outcomes, stage-specific denominators, harms, costs, equity, missingness and uncertainty |
| Governance | Monitoring, change control, stop and recovery conditions, independent review |

The record should be proportionate. A low-risk drafting tool may require fewer clinical outcome measurements than a service that autonomously changes treatment. A staged evaluation can narrow uncertainty before larger deployment. The record complements existing reporting and health technology assessment frameworks rather than replacing them.

## Testable implications and research agenda

The proposed framework is useful only if it improves decisions or outcomes beyond existing practice. Its first test should be a bounded service evaluation with a clear comparator, not a national programme.

One study could compare ordinary procurement of an AI-enabled detection service with a commissioning process that explicitly includes receiving capacity and closed-loop follow-up. Both arms should receive clinically appropriate baseline care. A cluster-randomized or carefully designed prospective comparative study could estimate the effect on appropriate action within a prespecified interval. The study should measure health outcomes when feasible, patient burden, adverse effects, equity, costs and displaced work. The sample size and design would depend on the indication; no universal effect size is assumed.

A second question is whether decisions change when procurement panels add the proposed joint commissioning specification to an existing, competent clinical and economic evaluation process. Benchmark-only procurement is an informative failure case, not an adequate sole comparator. Use the same candidate interventions and a prespecified decision process. Measure differences in selection, conditional approval, investment requirements and subsequent outcomes. A change of decision is not automatically an improvement; independent assessment of the consequences is necessary. A further relevant comparator is a conventional quality-improvement programme that already funds receiving capacity and measures outcomes. If the proposed record adds cost or delay without improving decisions, it should not be required.

A third question is whether actual service capacity predicts the realized effect of an intervention. Prospectively measure capacity, demand, workflow fidelity and outcomes across sites. Predefine plausible mechanisms and effect modifiers. An observational association alone would not demonstrate that adding capacity causes benefit. Where a capacity intervention can be compared ethically, evaluate it directly.

All three investigations need safeguards against selection bias, incomplete records, correlated errors, inappropriate interventions and reliance on self-reported completion. Prespecify how patients who decline, receive care elsewhere or have unresolved needs will be handled. Make adverse and null results visible. Assess the cost and administrative burden of the framework itself.

### Identify the causal mechanism

The empirical illustrations do not establish that downstream capacity explains the difference between model performance and patient outcomes. A direct test would compare an AI-enabled pathway and a conventional alternative, each with usual receiving arrangements versus an additional feasible capacity package. Random allocation at the service or catchment level is preferable where feasible. Prespecify the interaction between AI and capacity on the same appropriately completed-care endpoint, account for spillover and displaced care, and include patient outcomes, costs and missingness. Replicate in a high-resource and resource-constrained context using locally appropriate standard care and a harmonized outcome construct. Baseline capacity and geography alone are not randomized; a cross-context difference does not identify a causal capacity effect. A null interaction or evidence that other barriers explain the effect must narrow the proposed thesis. The [comparative study plan](../../systems/COMPARATIVE_PILOT_MATRIX.md) outlines a prospective design.

## Risks and counterarguments

Completion-based commissioning can produce perverse incentives if it rewards raw task volume or encourages unnecessary treatment. An outcome measure may be distorted by selection, exclusion, incomplete follow-up or gaming. The safeguard is not an ever larger dashboard, but clinically appropriate definitions, transparent denominators, independent ascertainment where feasible and patient-centered outcomes.

Some services may be too complex for a simple cascade. In multimorbidity and palliative care, the desired outcome may be comfort, function or reduced burden rather than completion of every possible intervention. The pathway must follow individual goals and clinical judgment. The framework should be abandoned or adapted where it creates inappropriate incentives.

Requiring a capacity plan can also delay beneficial innovations. Evaluation requirements should be proportional to uncertainty and consequence, with a clear route to time-limited adoption and revision. The risk of waiting must remain part of the decision. A credible framework does not require every future outcome to be known before any use.

Finally, many health systems already apply variants of these principles. Where existing commissioning, implementation science and quality improvement practices work, a new label adds little. The potential value is a concise joint specification that can be used to connect AI validation to service funding and accountability. Its incremental benefit remains untested.

## Conclusion

Healthcare systems should evaluate AI as part of the service that patients receive. Technical progress can expand what is possible, but appropriate completed care depends on the ability to act, meaningful outcomes and the opportunity cost of alternatives. A commissioning decision should make those dependencies explicit and evaluate them prospectively.

The objective is not maximum detection, automation or throughput. It is greater access to appropriate, effective and humane care. A framework that helps health systems translate improvements in intelligence into those outcomes is worth evaluating; its merits should be established by the same comparative standards it proposes.

## Disclosures and references

AI assisted drafting, synthesis and source discovery. The named author has not yet approved this manuscript for submission; funding and conflict declarations, reference completeness, independent appraisal and novelty assessment require completion. The cited literature is a targeted selection, not a systematic review.

1. Donabedian A. The quality of care. How can it be assessed? JAMA. 1988;260:1743–1748. https://doi.org/10.1001/jama.1988.03410120089033
2. Gardner EM, McLees MP, Steiner JF, Del Rio C, Burman WJ. The spectrum of engagement in HIV care and its relevance to test-and-treat strategies for prevention of HIV infection. Clin Infect Dis. 2011;52:793–800. https://pubmed.ncbi.nlm.nih.gov/21367734/
3. Proctor E, et al. Outcomes for implementation research: conceptual distinctions, measurement challenges, and research agenda. Adm Policy Ment Health. 2011;38:65–76. https://doi.org/10.1007/s10488-010-0319-7
4. Kelly CJ, Karthikesalingam A, Suleyman M, Corrado G, King D. Key challenges for delivering clinical impact with artificial intelligence. BMC Med. 2019;17:195. https://doi.org/10.1186/s12916-019-1426-2
5. Vasey B, et al. Reporting guideline for the early-stage clinical evaluation of decision support systems driven by artificial intelligence: DECIDE-AI. Nat Med. 2022;28:924–933. https://doi.org/10.1038/s41591-022-01772-9
6. Coiera E. The Last Mile: Where Artificial Intelligence Meets Reality. J Med Internet Res. 2019;21(11):e16323. https://doi.org/10.2196/16323
7. Coiera E. Assessing technology success and failure using information value chain theory. Stud Health Technol Inform. 2019;263:35–48. https://doi.org/10.3233/SHTI190109
8. Wolf RM, et al. Autonomous artificial intelligence increases screening and follow-up for diabetic retinopathy in youth: the ACCESS randomized control trial. Nat Commun. 2024;15:421. https://doi.org/10.1038/s41467-023-44676-z
9. Woznitza N, et al. AI-based chest X-ray prioritization in the lung cancer diagnostic pathway: the LungIMPACT randomized controlled trial. Nat Med. 2026;32:1737–1744. https://doi.org/10.1038/s41591-026-04253-5
10. Svendsen JH, et al. Implantable loop recorder detection of atrial fibrillation to prevent stroke (The LOOP Study): a randomised controlled trial. Lancet. 2021. https://pubmed.ncbi.nlm.nih.gov/34469766/
11. Sparks G, Montalvo J III, Montero A, Kirzinger A. KFF Tracking Poll on Health Information and Trust: Use of Social Media and AI For Health Information and Advice. June 17, 2026. https://www.kff.org/public-opinion/kff-tracking-poll-on-health-information-and-trust-use-of-social-media-and-ai-for-health-information-and-advice/
12. Bean AM, Payne RE, Parsons G, et al. Reliability of LLMs as medical assistants for the general public: a randomized preregistered study. Nat Med. 2026;32:609–615. https://doi.org/10.1038/s41591-025-04074-y ; correction https://doi.org/10.1038/s41591-026-04404-8
13. NICE. Evidence standards framework for digital health technologies (ECD7), How to meet the standards. https://www.nice.org.uk/corporate/ecd7/chapter/how-to-meet-the-standards (official web guidance checked 15 Dec 2026).
14. World Health Organization. Digital Implementation Investment Guide: Integrating Digital Interventions into Health Programmes. 2020. https://www.who.int/publications/i/item/9789240010567 (official publication overview checked 15 Dec 2026).
15. Greenhalgh T, Wherton J, Papoutsi C, et al. Beyond Adoption: A New Framework for Theorizing and Evaluating Nonadoption, Abandonment, and Challenges to the Scale-Up, Spread, and Sustainability of Health and Care Technologies. J Med Internet Res. 2017;19(11):e367. https://www.jmir.org/2017/11/e367/ (publisher-indexed record checked 15 Dec 2026).
