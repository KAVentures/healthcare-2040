# Measuring equitable care outcomes rather than digital uptake

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

5 December 2026. Unapproved research specification. No patient data, clinical exposure, statistical analysis plan approval, clinical effect or legal standard. The [prospective protocol](PROTOCOL.md), [measurement specification](MEASUREMENT.md), and [equitable access playbook](../../../implementation/portfolio/EQUITABLE_FOLLOWUP_ACCESS.md) establish the wider context. The examples below use entirely fictional counts.

## 1. Define the question before choosing a group comparison

A health service may want to know whether a new pathway improves care overall, whether its effect differs for people with different access needs, whether it reduces an existing absolute gap, or whether the experience of people who require conventional or supported communication remains acceptable. These questions are related but not identical. Digital uptake is not a clinical outcome, and a difference between portal users and nonusers is not necessarily a causal effect of the portal.

CONSORT-Equity reporting guidance (E655) recommends specifying equity-relevant questions, subgroup analyses and their rationale, and distinguishing additive and multiplicative measures of effect modification.[^hc-e655] The guidance does not establish a universal fairness metric or margin. The 2026 European digital health review (E653, C305) motivates studying access barriers and reports heterogeneous observational evidence; it does not identify a causal treatment effect for any proposed intervention.[^hc-e653]

The final locally approved protocol should define:

- the primary clinical outcome, assignment strategy, time window and target population;
- the independent original eligibility roster and how it relates to patient-level and obligation-level outcomes;
- clinically relevant, lawfully available baseline characteristics and support needs, with their timing and ascertainment method;
- which group questions are confirmatory, exploratory or descriptive, and the rationale for each;
- the effect scale, meaningful clinical differences, uncertainty methods, multiplicity and missingness approach;
- appropriate patient and community participation, accommodation of communication preferences and disclosure protection.

Do not infer sensitive group membership from names, model guesses or digital behavior. The categories used here are abstract examples, not definitions of actual groups or a recommendation about which attributes should be collected. Appropriate local authority and privacy review must determine what is permissible, necessary and feasible.

## 2. Maintain separate denominators

| Quantity | Denominator | Key limitation |
|---|---|---|
| Clinical outcome by assigned strategy | All originally eligible obligations in that strategy and prespecified group | Must not depend on AI flags or portal access |
| Patient-level outcome | All eligible patients under separately defined patient-level estimand | Do not count several obligations as independent patients |
| Portal uptake | All eligible people or opportunities as defined | A mechanism or implementation measure, not completed care |
| Appropriate contact | All eligible communication opportunities | Include missing and inaccessible contact |
| Understanding | All eligible or invited people, and separately the assessed subset | Report assessment coverage and nonresponse |
| Support provision | All independently identified appropriate support needs | No support request does not prove no need |
| Safety | Prespecified eligible patients or obligations and observation window | Serious harms separately characterized |
| Resource burden | Staff activity or eligible patient/supporter cohort with measurement coverage | Time shifted to other parties is not removed work |
| Ordinary-service outcome | Independently enumerated separate affected-care cohort | Shared staffing can create spillovers |

Baseline group membership, actual communication route, exposure, support need and response are distinct variables. A channel can change after assignment; stratifying a causal effect by a post-assignment choice may introduce selection bias. Report actual routes and support descriptively or under a separately justified causal design. Never remove an accommodation needed for appropriate care to make groups easier to compare.

## 3. Complete-cohort logical bounds by group

For a fixed arm a and baseline group g, define the independently enumerated count N_ag, verified successes Y_ag, verified non-successes F_ag and unknown outcomes U_ag. Assume N_ag=Y_ag+F_ag+U_ag>0, that the binary endpoint is defined for everyone, and that known outcomes are correctly classified. Competing events, uncertain eligibility, misclassification and unknown group membership require separate treatment.

The finite-cohort outcome rate p_ag is between L_ag=Y_ag/N_ag and H_ag=(Y_ag+U_ag)/N_ag. Each extreme is attained by assigning all unknown binary outcomes to failure or success. This is a logical identification interval conditional on those assumptions, not a confidence interval or a causal treatment-effect interval.

For the AI-enhanced strategy C versus optimized conventional strategy B, the within-group descriptive risk difference D_g=p_Cg-p_Bg lies in [L_Cg-H_Bg, H_Cg-L_Bg]. Because the missing outcomes of the two arms are independently unrestricted here, both endpoints can be attained. This does not account for randomization uncertainty, clustering, confounding, interference or ascertainment error.

For two disjoint baseline groups H and L, define an additive effect-modification contrast I=D_H-D_L. If D_H lies in [d_Hlo,d_Hhi] and D_L in [d_Llo,d_Lhi], then I lies in [d_Hlo-d_Lhi, d_Hhi-d_Llo]. With disjoint groups, unrestricted unknown outcomes and no shared constraints, both extremes are attainable. This algebra is not a test of statistical interaction. In particular, different subgroup point estimates or one subgroup having a statistically significant result and another not having one does not by itself establish heterogeneous effects.

The National Research Council missing-data report motivates prevention of missingness, explicit analysis assumptions and sensitivity analyses.[^hc-e634] The simple formulas above are derived for the declared finite-cohort problem, not extracted clinical estimates or substitutes for an actual trial analysis.

### Fictional example: improvement in the aggregate, uncertainty and possible harm in a group

| Strategy | Group | Eligible N | Verified success | Verified non-success | Unknown | Logical success interval |
|---|---|---:|---:|---:|---:|---|
| B | H | 800 | 560 | 200 | 40 | 70–75% |
| B | L | 200 | 110 | 70 | 20 | 55–65% |
| C | H | 800 | 620 | 140 | 40 | 77.5–82.5% |
| C | L | 200 | 90 | 60 | 50 | 45–70% |
| B | All | 1,000 | 670 | 270 | 60 | 67–73% |
| C | All | 1,000 | 710 | 200 | 90 | 71–80% |

| Contrast | Logical descriptive difference |
|---|---:|
| C minus B, all | −2 to +13 percentage points |
| C minus B, H | +2.5 to +12.5 percentage points |
| C minus B, L | −20 to +15 percentage points |
| Additive contrast H minus L | −12.5 to +32.5 percentage points |

The verified-success fraction rises four points overall, but that is not sufficient to conclude that C is better or that group L is protected. The logical interval for group L includes substantial negative and positive differences. The observed four-point change is a difference in verified successes per eligible denominator, not a point estimate of true outcome under a justified missingness model.

The complete-cohort bounds do not address why the unknown fraction is larger in group L under C. Investigate actual source linkage, communication barriers, receiving-service evidence and differential ascertainment. Do not equate missing with adverse outcomes or assign an unexplained unknown case to success. Do not delay necessary clinical action for research ascertainment.

### Sensitivity analysis template

For each arm/group cell, let m_ag be the hypothetical fraction of unknown outcomes that are successful, between 0 and 1. Then

    p_ag(m_ag) = (Y_ag + m_ag U_ag)/N_ag.

Vary prespecified assumptions across cells; they need not be equal across arms or groups. Report the resulting contrasts and the assumptions that change the conclusion. The appropriate clinical, statistical and patient-partner review should decide which scenario ranges are meaningful. A sensitivity range selected after seeing the results is exploratory. None of the hypothetical m values is identified from these counts alone.

## 4. Composition changes can reverse an aggregate contrast

The next example has complete outcomes and two disjoint baseline groups. A and B here denote fictional populations, not the arms of the prospective protocol.

| Population | Group | Eligible | Success | Success rate |
|---|---|---:|---:|---:|
| A | H | 800 | 640 | 80% |
| A | L | 200 | 80 | 40% |
| B | H | 200 | 170 | 85% |
| B | L | 800 | 360 | 45% |

The aggregate success rate falls from 72% to 53%, although each group-specific rate increases by five percentage points. The changing composition, not a negative change within either displayed group, explains this reversal in the fictional arithmetic.

A common-weight descriptive standardization using 50% H and 50% L gives A 60% and B 65%. More generally, for a prespecified target distribution w_g with nonnegative weights summing to one, calculate the weighted sum of group-specific rates. The target distribution must be justified independently of the result. A common-weight contrast is not automatically causal: unmeasured differences, residual confounding, changing outcome definitions, unsupported strata, sampling variation and interference still matter.

With known common weights and unrestricted missing binary outcomes in disjoint groups, the corresponding standardized logical lower and upper rates are the weighted sums of the group-specific lower and upper rates. Nonnegative weights preserve the inequalities, and independent assignment of unknown outcomes to the relevant extremes attains the endpoints. The resulting difference bounds are obtained by subtracting opposite endpoints. These statements require the same finite-cohort assumptions as Section 3. If an arm lacks evidence for a group given positive target weight, standardization needs an additional justified assumption or a restricted target; do not silently fill the missing stratum.

Do not use the example's equal weights for actual reporting without justification. Do not reweight populations to make unfavorable findings disappear. Report unstandardized and relevant standardized results with their target and assumptions.

## 5. Sampling, uncertainty and group ascertainment

The logical bounds assume every eligible record has a known observed category or a recorded unknown outcome. If an independent probability sample is adjudicated, use the actual selection design and inclusion probabilities with appropriate uncertainty estimation; reviewed cases alone do not provide full-cohort bounds. Record the sampling frame, weights, response, group coverage and actual adjudication evidence. Avoid treating unequal-probability samples as simple random samples.

Unknown group membership is distinct from unknown outcome. Record it, investigate its ascertainment and report appropriately scoped analyses; the formulas for known disjoint groups do not allocate unknown membership. For overlapping group definitions, differences are statistically dependent and the simple independent-endpoint sharpness proof for disjoint groups may fail. Use qualified statistical review and state assumptions.

Prespecify handling of small groups, multiple comparisons, clustering, repeated obligations, interaction tests, uncertainty intervals and disclosure restrictions. Lack of statistical precision is not evidence that a group has no clinically important risk. A low count may require additional evidence, ethically justified qualitative work, or a more limited claim; do not silently omit it from the decision record. Avoid making a universal statement about a demographic category based on one setting or measurement instrument.

## 6. Operational decision record

| Finding | Required consideration before a claim or scale decision |
|---|---|
| Better overall outcomes with unknown subgroup effects | Resolve scope and clinically relevant uncertainty; no automatic equity claim |
| Group-specific worse outcome | Independent clinical and access review; investigate actual harms and support; protect necessary care |
| Better portal uptake with unchanged clinical outcome | Report implementation change without clinical benefit claim |
| Differential missingness or unlinked records | Ascertainment audit and sensitivity analysis; do not equate unknown with good or bad outcomes |
| Common-weight and crude contrasts diverge | Report both with composition, target distribution and assumptions |
| Released staff time with reduced accessible support | Assess actual role-specific and patient burden; restore required safeguards |
| Significant result in one subgroup only | Do not claim heterogeneous effect without appropriate analysis |
| Small or undisclosed cells | Protect confidentiality while retaining unresolved equity question in qualified local review |

This decision record is a research proposal, not a validated scale gate or a clinical priority algorithm. The final protocol must establish clinically meaningful criteria, safety review, approved data use, accessibility, independent oversight and local stop authority before any live exposure.

## 7. When group membership itself is unknown

Do not treat unrecorded group membership as evidence of belonging to a default group, or silently remove those records from the original denominator. The [aggregate membership-bound study](../../simulations/unknown-membership-bounds/README.md) derives sharp descriptive gap endpoints when both membership and binary outcomes are missing. It uses counts in a three-by-three table, not individual-level attribute inference. The two target groups must be mutually exclusive and exhaustive, the binary outcome must be meaningful for every eligible record, and verified labels and outcomes must be correct.

For each possible number of unknown-membership records allocated to one group, the algorithm computes attainable best and worst descriptive differences. Any externally imposed membership-count restriction requires an independent rationale. Report the full range of assumptions and whether either group may be empty. This interval is conditional on the specified observed cohort and is not a statistical confidence interval or causal effect. Where different arms share people or membership constraints, independent extreme assignments may not be jointly attainable.

A 2022 Oregon Medicaid study illustrates that missing demographic information can affect disparity estimates; its imputation approach is not a ground truth or a recommendation to infer an individual's attributes.[^hc-e657] Partial identification provides a methodological alternative to pretending that the missing information is known.[^hc-e656] Use lawful data minimization, qualified review and appropriate disclosure protection. If missingness makes a clinically important equity question unresolved, report it and investigate the pathway without delaying necessary care.


## References

[^hc-e655]: Welch VA, Norheim OF, Jull J, Cookson R, Sommerfelt H, Tugwell P; CONSORT-Equity and Boston Equity Symposium. CONSORT-Equity 2017 extension and elaboration for better reporting of health equity in randomised trials. BMJ. 2017;359:j5085. https://doi.org/10.1136/bmj.j5085. [Canonical E655](../../../evidence/SOURCES.md#e655). Publisher-indexed passages and EQUATOR bibliographic record checked 2026-12-05; reporting guidance, no clinical effect or universal fairness margin.
[^hc-e653]: Monasterio G, Fernández-López MJ, Valero E, Martin U, Ayala-García A. Digital Inequalities in the Use of eHealth Services in European Public Health Care Systems: Systematic Review of Observational Studies. J Med Internet Res. 2026;28:e81841. https://doi.org/10.2196/81841. [Canonical E653](../../../evidence/SOURCES.md#e653). Publisher methods, results and discussion checked 2026-12-05; heterogeneous observational evidence.
[^hc-e634]: National Research Council. The Prevention and Treatment of Missing Data in Clinical Trials. Washington, DC: The National Academies Press; 2010. https://doi.org/10.17226/12955. [Canonical E634](../../../evidence/SOURCES.md#e634). Official publisher summary and indexed sensitivity recommendations rechecked 2026-12-05; no full-report appraisal.

Independent clinical, statistical, economic, legal and privacy review and final author approval remain outstanding. No actual observations, clinical effects or validated equity thresholds are reported.

[^hc-e656]: Manski CF. Partial identification with missing data: concepts and findings. Int J Approx Reason. 2005;39(2–3):151–165. https://doi.org/10.1016/j.ijar.2004.10.006. Indexed publisher record and abstract checked 2026-12-05; methodological context, full-text appraisal pending. [Canonical E656](../../../evidence/SOURCES.md#e656).

[^hc-e657]: Yee K, Hoopes M, Giebultowicz S, Elliott MN, McConnell KJ. Implications of missingness in self-reported data for estimating racial and ethnic disparities in Medicaid quality measures. Health Serv Res. 2022;57(6):1370–1378. https://doi.org/10.1111/1475-6773.14025. Indexed abstract/results checked 2026-12-05; observational measurement study, not individual inference guidance. [Canonical E657](../../../evidence/SOURCES.md#e657).
