# Repairing incomplete policies and testing threshold sensitivity

The main experiment deliberately treats an unseen observation as uncovered. This follow-on diagnostic distinguishes a failure of policy specification from a necessarily poor underlying investment. It uses a separately authored CSV reader, loss/gate reconstruction, compatibility-cell builder, and fixed-early optimizer. It rechecks every frozen policy on the actual observations and matches the previous recorded uncovered counts, gate failures and feasible regret. The pathway outputs and mathematical model assumptions are shared, so this is not an independent hospital simulation.

## Three repair comparisons

Keep the frozen policy's early mask and its existing branches unchanged. For each unseen observation, consider a predeclared default final mask that minimizes worst regret over **all 32 scenarios** conditional on that same early action and budget. It must pass every scenario's group gate. If no such action exists, the fallback is unavailable; a robust late action cannot undo an already infeasible early commitment. If it exists, use it only for uncovered labels and independently re-evaluate all actual edges, including previously defined labels. A default for unseen labels does not repair incorrectly defined known branches.

Separately test extending the policy by its existing final mask if all its defined branches have the same mask. This is a legitimate constant extension only if it passes the actual scenario-label evaluation; the result does not establish safety for observations outside the modeled sets. Third, keep the early mask fixed but reoptimize every branch on the union of actual and frozen compatibility cells. This repairs more than missing labels, so it is distinct from appending a default. Compare that fixed-early union optimum with the globally reoptimized union optimum. Fixing an early decision restricts the feasible policy space and cannot improve the global optimum.

| Diagnostic | Count |
|---|---:|
| Original policy records independently re-evaluated | 9216 |
| Records with uncovered actual labels | 1008 |
| All-scenario default available for missing-label records | 1008 |
| Records repaired by the all-scenario default | 1008 |
| Repaired records with worse regret than global union optimum | 0 |
| Repaired records equal to global union optimum | 1008 |
| Repaired records better than global union optimum on actual cells | 0 |
| Repaired records with worse regret than actual optimum | 0 |
| Previously uncovered edges handled by successful defaults | 11776 |
| Records repaired by extending an existing constant branch | 1008 |
| Fixed-early union feasible across all records | 9216 |
| Fixed-early union infeasible across all records | 0 |
| Fixed-early union strictly worse than globally optimized union | 0 |
| Missing-label records repairable by fixed-early union reoptimization | 1008 |

These are synthetic policy outcomes. A repaired actual policy need not be feasible under the union mechanism; a lower realized regret than the union bound would not contradict union optimality. A default must be prospectively registered and assessed against relevant actual clinical safety requirements; this analysis computes it retrospectively from the synthetic model. It is not a clinical fallback protocol or deployment authorization.

## Threshold sensitivity

The original bins use arbitrary stock and completion thresholds. Shift each threshold by -5, 0 or +5 units per modeled day. For the joint signal, shift both thresholds together; independent shifts are not tested. Compute exact action-dependent cells for each shift separately and a union allowing any of the three shifts. A second upper-information comparison uses the full exact four-coordinate prefix observation (two group completions and two group stock exposures), without binning, noise or missingness. No latent scenario bits or future outcomes are exposed. These exact prefix features refine every deterministic binned observation for a fixed early action. They do not model real measurement precision or an empirically available sensor.

The minimum regret among shifted designs is a retrospective best-threshold comparator, not a prospectively validated choice. The union requires one action for each label across all compatible shifts, assuming the shift is not known to the later decision. By cell inclusion, the union optimum is no better than any individual shift, and no worse than blind staging. Exact full observation refines the individual deterministic binnings and therefore has regret at most their minimum. These relations are tested independently. The uninformative comparator is reproduced for each common design. The zero-shift optimum is compared with the main exact-signal result.

| Diagnostic | Count |
|---|---:|
| Common budget/gate/weight/delay/cost settings | 768 |
| Threshold-family comparisons (three signals per setting) | 2304 |
| Full exact prefix observations better than blind staging | 196 |
| Full exact prefix observations better than immediate investment | 120 |
| At least one threshold shift better than blind staging | 24 |
| Threshold-union policy better than blind staging | 0 |
| Threshold union worse than retrospective best shift | 24 |
| Different shifts produce different optimal regret | 24 |
| Full exact observations strictly better than every shifted bin | 588 |
| Threshold inclusion/reference assertions | 9984 |

All executed assertions passed. The threshold rows and common-design rows have different denominators. Do not interpret grid frequencies as expected values or patient outcomes. The full exact comparison is a best-information thought experiment; it does not demonstrate that collecting more sensitive data is justified, ethical, clinically useful or economically favorable.

## Selected examples

- thresholdPrice: {"key":"3:5:0:5:1:0:1","kind":"completion","blind":5377,"immediate":2533,"full":4078,"minus5":5377,"original":4745,"plus5":5377,"union":5377,"lo":4745,"hi":5377}.
- fullInformation: {"key":"3:7:0:5:3:0:0","kind":"stock","blind":4971,"immediate":4971,"full":1325,"minus5":4971,"original":4971,"plus5":4971,"union":4971,"lo":4971,"hi":4971}.
- largestMissing: {"key":"7:7:0:0:1:0:0","kind":"completion","noise":"exact","early":26,"original":{"missing":20,"bad":0,"regret":943,"edges":32,"fallbackEdges":0,"ok":false},"defaultFinal":26,"repaired":{"missing":0,"bad":0,"regret":2356,"edges":32,"fallbackEdges":20,"ok":true},"actual":2356,"union":2356,"fixedUnion":2356}.
- repairPrice: {"key":"1:5:0:0:1:0:1","kind":"completion","noise":"exact","early":2,"original":{"missing":16,"bad":0,"regret":3622,"edges":32,"fallbackEdges":0,"ok":false},"defaultFinal":18,"repaired":{"missing":0,"bad":0,"regret":3622,"edges":32,"fallbackEdges":16,"ok":true},"actual":3622,"union":3622,"fixedUnion":3622}.

The paired data preserve null and unfavorable results. This diagnostic is conditional on the predecessor's finite synthetic scenario set, action menu, loss weights, costs and clinical-proxy gates. It does not show general robustness to unseen hospitals or real missingness. The calculation functions were executed against committed input tables in the authoring runtime. The Node filesystem wrapper was not independently executed.

## Reproduction

Run node fallback.mjs after generating the main policy table. It regenerates fallback-summary.json, fallback-results.csv and threshold-results.csv. The design_key joins delay, budget, tolerance, terminal weight, boarding weight, prefix gate and measurement cost with colons. In the fallback table, blank default or fixed-early fields denote unavailable; a blank repaired_actual_regret means no complete feasible evaluation using that default. The fallback table includes every original row, not just missing-label cases. The threshold table reports exact full observation, three separately optimized shifts, and the threshold union for each measurement family. No empirical data are used.

For local studies, register a clinically appropriate fallback independently of the investment optimization, including unexpected or missing observations, and validate it with clinicians and patients. Do not interpret missing observations as reassuring or delay urgent care to repair a model policy. Independent empirical calibration, prospective threshold validation, actual health-economic analysis and clinical review remain outstanding.
