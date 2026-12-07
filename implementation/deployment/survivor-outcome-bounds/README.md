# Fixed-horizon patient-reported outcome identification bounds

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

7 December 2026. Research-only finite-roster arithmetic. Not a clinical trial analysis package, clinical decision tool, clinical score, validated deployment gate or treatment recommendation. Use fictional records only.

## Purpose

The [binary outcome ledger](../outcome-accountability/README.md) retains assignment, exposure and missing binary outcomes. This companion addresses a bounded numeric outcome defined only among living people at a fixed horizon, with some living people missing scores and others of unknown vital status. It deliberately does not assign death a numerical quality-of-life score. The [oncology evidence review](../../../research/evidence-reviews/2026-oncology-symptom-response.md) provides the empirical context and source references.

## Contract

Freeze a declared roster of unique identities, assigned arms, reference arm, one named endpoint and one named horizon. Define a finite lower and upper score bound and a separately prespecified threshold, with larger scores representing better outcomes. A lower-is-better scale must be explicitly reoriented outside this model; do not silently invert a clinical instrument. Supply at most one observation per roster identity, at that horizon.

| State | Score | Interpretation |
|---|---|---|
| alive-observed | Required, within scale | Living participant with observed score |
| alive-missing | Prohibited | Known living participant without score |
| dead | Prohibited | Known death before or at horizon |
| vital-unknown | Prohibited | Vital status unascertained |
| absent observation | Prohibited | Treated as vital-unknown |

The algorithm validates the declared roster and snapshot; it does not authenticate data, determine actual vital status, adjudicate outcomes, track revisions or establish completeness. For longitudinal event history use the separate ledger, with expert-defined endpoint semantics. Threshold choice requires prospective scientific justification.

## Mathematical specification

Let N be assigned people, O living people with observed scores, M living people with missing scores, D known deaths, and U unknown vital status. N = O + M + D + U. Let S be the sum of observed scores, each constrained to [a,b]. Known living count K = O + M and maximum possible living count P = K + U.

The living fraction is in [K/N, P/N]. If N is zero this quantity is undefined. For a nonempty possible survivor set, the sharp logical bounds for the survivor mean, conditional on there being at least one survivor, are:

    [(S + (P-O)*a)/P, (S + (P-O)*b)/P]

When P is zero the survivor mean is undefined. When K is zero, the actual survivor set could be empty; retain that flag. To see sharpness, assign every unknown vital status to alive and every missing living score to the respective extreme. Adding an extreme score cannot move the mean away from that extreme. The implementation uses an incremental observed mean and interpolation; rounding is ordinary floating-point arithmetic, not exact rational arithmetic.

Define a separate composite outcome: alive at the horizon and score at least t, where t is the declared threshold. Known deaths are non-successes by definition of this composite, not assigned a clinical score. Let Q be observed living people meeting t. For t > a the bounds are [Q/N,(Q+M+U)/N]. For t = a, known living people with missing scores necessarily meet the threshold, so the lower bound is (Q+M)/N. The upper endpoint assumes all potentially living missing people survive and meet t. If N is zero the composite fraction is undefined.

Report the observed survivor mean and coverage separately. Contrasts are other-arm minus reference-arm and are rectangular differences of arm-specific ranges, conditional on nonempty denominators when necessary. These ranges are descriptive identification bounds under only declared restrictions. They do not account for sampling error, randomization, clustering, confounding, measurement error, death-related selection, treatment switching or clinical importance. A difference between survivor means does not identify a causal effect in a common principal stratum.

## Invented worked example

| State | A | B |
|---|---:|---:|
| Assigned | 4 | 2 |
| Alive observed | 1 (score 2) | 1 (score 0) |
| Alive missing | 1 | 0 |
| Dead | 1 | 1 |
| Vital unknown | 1 | 0 |

For a fictional 0–2 scale and threshold 1, A has living fraction [0.50,0.75], survivor mean [0.667,2] and alive-and-meets fraction [0.25,0.75]. B has living fraction 0.50, survivor mean 0, and composite fraction 0. The B-minus-A composite difference is [−0.75,−0.25]. These are logical possibilities for invented records, not evidence that any intervention works.

## Reproduce

From repository root using Node.js:

    node implementation/deployment/survivor-outcome-bounds/test_model.mjs

The regression suite checks undefined cases, rejection of duplicate and contradictory records, scale/threshold boundaries and contrast direction. An independent enumerator tests every three-person configuration from five declared evidence types across a discrete synthetic score domain and three thresholds. Both scale endpoints are represented, so enumerated extrema test the continuous bounded-score formulas. The exact pure model and regression body passed 1529 assertions across 375 evidence/threshold configurations and 3000 truth assignments in an isolated JavaScript runtime with a minimal assertion adapter. Native Node execution and remote CI are not claimed. Independent reproduction remains necessary.

## Integration and limits

Use only as a transparent research companion to [outcome accountability](../outcome-accountability/README.md), [oncology symptom response](../../workforce/ONCOLOGY_SYMPTOM_RESPONSE.md), [post-infection recovery](../../workforce/POST_INFECTION_RECOVERY.md) and [preventive pathway assurance](../../portfolio/commissioning-dossier/PREVENTIVE_PATHWAY_ASSURANCE.md). It does not choose an endpoint, estimate restricted mean survival, solve truncation-by-death causal inference, estimate a time-to-event outcome, handle repeated measurements or impute clinical scores. In an actual study, the statistical analysis plan and patient-informed estimand definition precede data collection.

Empirical context and original source citations are in the linked oncology evidence review. No new empirical effect estimate or independently verified clinical outcome is asserted here.
