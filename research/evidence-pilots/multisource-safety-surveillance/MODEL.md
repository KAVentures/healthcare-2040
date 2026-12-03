# Synthetic overlapping surveillance and review-capacity laboratory

All inputs and policies are invented. The model evaluates a binary event-positive episode, not event multiplicity or harm severity. It is neither a clinical prediction nor a recommendation to suppress alerts. The source overlap assumptions are explicit.

## Model

For 1,000 eligible episodes with event prevalence p, true and non-event populations are 1000p and 1000(1−p). For two channels with marginal probabilities a and b, choose intersection j between the Fréchet bounds max(0,a+b−1) and min(a,b). A grid parameter t interpolates between these feasible bounds; t is not a correlation coefficient, and t=.5 does not generally imply independence. Apply separate dependence parameters to true and false positives. The four pattern probabilities are neither, A-only, B-only and both. Union detection is the complement of neither. A policy modifies second-channel sensitivity and false-positive contribution only; first-channel detection is protected by construction. The four configurations are hypothetical, not measured AI products.

Deduplicated candidate count = true-positive union plus false-positive union. Review budget is divided between protected reference work and candidate review. For normalized candidate review cost c and residual budget R, review at most R/c candidates. The reviewed proportion is applied equally to true and false candidates (a deliberately simplified random review mechanism, not a clinical prioritization rule). Verified true and false candidates follow from the reviewed proportions; unverified event-positive episodes include missed signals and unreviewed true candidates. In this abstraction adjudication of reviewed cases is perfect, a strong optimistic assumption. Reference work is reserved but reference discoveries are not counted as operational verified events; a separate estimator illustrates reference sampling. No patient response or prevention effect is modeled.

## Matched scenarios

Seven five-level factors and two four-level factors: event prevalence, both channels' sensitivities and false-positive probabilities, true and false intersection location, review budget and protected reference fraction. Four profiles share the context. The grid is an enumeration, not a probability distribution. Candidate review cost is normalized work, not money or minutes.

| Profile | More verified true episodes vs single | Fewer vs single | More backlog vs single | More verified with no more backlog | More verified vs rule | Fewer vs rule |
|---|---:|---:|---:|---:|---:|---:|
| single-channel | 0 | 0 | 0 | 0 | 800603 | 415801 |
| two-channel-rule | 415801 | 800603 | 1035530 | 180889 | 0 | 0 |
| two-channel-broad | 351399 | 881342 | 1118005 | 114884 | 239563 | 959252 |
| two-channel-filtered | 1044919 | 169385 | 744221 | 470083 | 1171182 | 0 |

| Profile | Grid mean verified true episodes | Grid mean missed by both channels | Grid mean backlog |
|---|---:|---:|---:|
| single-channel | 23.304 | 43.050 | 99.682 |
| two-channel-rule | 21.302 | 27.657 | 142.948 |
| two-channel-broad | 18.483 | 17.745 | 200.097 |
| two-channel-filtered | 29.926 | 21.462 | 126.259 |

1,250,000 contexts, 5,000,000 policy evaluations, 45,000,000 direct invariant assertions executed during authoring. Nine checks per evaluation cover joint-pattern mass, nonnegative categories, capacity, review accounting and protected-channel detection. Repository Node runner and CI not executed here. Favorable rows and grid means are not estimates of clinical probability. The more favorable hypothetical filtered profile may embed lower assumed review cost and false-positive burden; superiority under those assumptions is not evidence of AI effectiveness.

## Separate probability-sample estimator

The code expands independently sampled stratum positives and unknowns using frame sizes, retains no-assumption population bounds, and returns a simple random sampling design variance only for fully observed labels and estimable strata. The expanded sample bounds are not confidence intervals. Three fictional examples are saved:

| Example | Weighted sample lower | Weighted sample upper | Logical population lower | Logical population upper |
|---|---:|---:|---:|---:|
| complete census | 0.0250 | 0.0250 | 0.0250 | 0.0250 |
| oversampled positives | 0.0500 | 0.0500 | 0.0110 | 0.9310 |
| incomplete reference | 0.0500 | 0.1500 | 0.0110 | 0.9390 |

The exact logical population bounds assume verified positive and negative labels are correct and no information on unsampled units. Sampling inference requires design assumptions and additional uncertainty. Census without unknowns yields identical sample and population bounds. No causal inference or ratio confidence intervals are implemented.

## Reproduction and limitations

Run `node --test test_model.mjs`, or import `summarize,levels,policies` from `model.mjs` and call `summarize(levels,policies)`. Grid output is generated rather than committing millions of redundant rows. Add severity-specific review, heterogeneous roles, imperfect verification, missing signals, source drift, time-dependent response, patient choices, and actual clinical outcome evaluation before calibration. The independent reference budget is a structural reserve, not a validated sampling allocation. Use prospectively measured parameters, compare optimized conventional practice, and preserve unfavorable findings.
