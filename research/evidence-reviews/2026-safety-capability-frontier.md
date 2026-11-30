# Safety and capability: measure the frontier, not a calendar date — review 21

30 November 2026. Targeted AI-assisted evidence discovery, not a systematic review, formal certainty assessment, clinical recommendation or prediction of safe autonomy.

## 1. A better model is not the only route to a safer system

A new npj Digital Medicine paper (E282, 27 November 2026) introduces a 200-question radiology multiple-choice benchmark with expert-defined evidence conditions and risk labels. Its indexed abstract reports mean accuracy rising from 73.5% to 94.1% with clean clinician-written evidence; high-risk error falling from 12.0% to 2.6%; and dangerous overconfidence falling from 8.0% to 1.6%. This is evidence that the information condition can make a material difference in a controlled evaluation. It is not a measured clinical harm reduction, proof that ordinary retrieval achieves the same result, or a trend across time. Direct publisher HTML access was blocked; detailed extraction is pending.

The preceding register already includes work on accuracy–safety trade-offs, uncertainty-aware deferral, sequential diagnosis, tool execution, clinical-text verification and automation bias. Review 18 distinguishes information acquisition from execution. Review 01 distinguishes benchmark evidence from actual patient outcomes. A fixed benchmark and refreshed unseen cases should both be used to measure changes over time. Do not join results from different benchmarks into an apparent exponential decline in clinical risk.

A more capable generator, higher-quality evidence, better verification and more dependable execution are distinct candidate mechanisms. Evaluate them independently and in combination. Improvements can interact; one failure in context or authorization may defeat all reasoning improvements. Extra inference can help or hurt, increase latency, or change which errors remain. Avoid attributing a whole-system gain to one component.

## 2. Human collaboration must be a measured configuration

Wang et al. (E283) searched through June 2025 and included ten peer-reviewed studies, with three preprints used for sensitivity analysis. The random-effects diagnostic/interpretation accuracy contrast against human-only was based on two studies: RR 1.59 with 95% CI 0.08–32.74. The composite diagnostic/management score contrast was +4.88 percentage points (95% CI 0.65–9.12; two studies), with a wide prediction interval (−31.65 to +41.42). The pooled time contrast was +0.40 minutes (95% CI −4.18 to +4.97; three studies). The broad uncertainty means neither universal augmentation nor equivalence is demonstrated. These studies do not include every recent model.

Vaccaro et al. (E286) provide earlier, cross-domain evidence that combining humans and AI does not invariably beat the stronger standalone option. Their 106 experiments span diverse tasks, not clinical outcomes. The result is a design warning, not a case for eliminating professional involvement. Compare ordinary care, human–AI, a strong standalone model, selective review, and independently verified architectures as appropriate. For clinical exposure, eligibility and authority must be established separately. A physician who receives a persuasive wrong answer may be influenced by it; a physician with independent relevant information may catch errors that a model misses. Both possibilities deserve measurement.

## 3. The counterfactual is actual care

Diagnostic errors and delays already cause harm. Newman-Toker et al. (E284) extrapolated a US burden of approximately 795,000 serious misdiagnosis-related harms annually, plausible range 598,000–1,023,000. The AHRQ emergency-department review E285 estimated 5.7% diagnostic errors per visit (95% CI 4.4–7.1). These figures arise from different populations, definitions and evidence syntheses. They cannot be treated as the error rate of an individual physician, or compared numerically with radiology benchmark labels, or multiplied by assumed AI efficacy to estimate lives saved.

The important design principle is to measure the actual comparator under the same eligible population, clinical endpoint, follow-up, case mix, access and service conditions. A perfect-human baseline is misleading; so is comparing a curated model benchmark with real-world human harms. Conventional improvement, including better staffing and workflow, should be a comparator where feasible.

The selected emergency-case proof-of-concept E287 further motivates severity-specific and repeatability evaluation. A challenging case set is useful for stress testing but not for incidence estimation. Deliberately injected error, challenge prompts and repeated runs of the same case do not represent independent clinical exposures.

## 4. Safety progress should be falsifiable

Define a longitudinal panel of intended-use tasks, frozen and refreshed cases, independent reference, versions, information access, decision conditions, outcome definitions, all-attempt denominator and actual deployed controls. Separate task correctness, potential harm adjudication, execution integrity and actual patient harm. Track intervals, severity, clinically important subgroups and changes in service conditions.

Three candidate trajectories are plausible: (i) capability and assurance improve jointly across selected tasks; (ii) average capability rises but rare consequential errors persist or change in nature; (iii) technical improvements do not translate into whole-pathway benefit because of weak information, execution, or response. The repository should preserve disconfirming findings. A calendar date cannot establish safety.

A successful verification configuration could eventually reduce routine review, particularly if review induces errors or delays. WP011 models corrected and introduced errors. WP015 below adds the receiving service and capacity. Neither mathematical note specifies an acceptable clinical threshold. Estimate natural errors and review performance independently, with all-case follow-up and appropriate adjudication.

## 5. Adaptive assurance can reduce unnecessary delay

The FDA's final August 2025 PCCP guidance E288 describes planned changes and their development, validation, implementation and impact assessment, reviewed in applicable marketing submissions. E289 describes lifecycle-oriented good machine learning practice and E290 describes real-world evidence quality for regulatory decisions. These are useful precedents for designing change processes that support improvement while maintaining assurance. A local programme should not assume that its own change plan is an FDA-reviewed PCCP or that a US process applies in another jurisdiction.

Build reusable evidence, pre-specified change classes, independent testing, version tracking, prospective follow-up and recovery. Avoid unnecessary repetition of irrelevant tests, but assess dependencies and whether new changes affect intended use. No automatic clinical self-modification.

## 6. Opportunity cost is part of responsible evaluation

Delayed access to an intervention that genuinely improves care can be harmful. Premature exposure to a harmful intervention can also be harmful. Estimate both against actual care and a meaningful alternative. WP016 formalizes a simple conditional exposure accounting identity, not a policy rule. An uncertain effect cannot be treated as an established benefit. Legal authority, clinical margins, safety, equity and resource capacity remain separate constraints.

## Retrieval limits

Targeted web discovery on 30 November 2026. E283 HTML abstract and results and E288 official summary opened. E282, E284–E287 and E289–E290 primarily indexed records; E282 direct HTML failed. No PDF examined, no comprehensive search, no independent bias assessment, no pooled reanalysis and no original clinical outcomes. Some locators may represent already registered sources. All proposed metrics and thresholds require local clinical, statistical and legal review.
