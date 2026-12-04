# Original obligations and verified recovery

The unit is an original eligible clinical obligation at a prespecified cutoff. A source may contain one record per obligation. Two source records may refer to the same obligation. The model assumes within-source uniqueness and that any true cross-source match is represented by an allowed edge, unless a sensitivity exercise explicitly changes those premises.

Each source record has one evidence label. N means independently established unaffected; A means verified affected but not verified recovered in that record; R means verified affected and verified recovered; U means affected status unknown. A is not proof of actual unmet care. The target is the count without verified recovery, not clinical harm or the actual count of unrecovered patients. All R evidence is assumed accurate and current for the original obligation and cutoff.

The separately bounded inside-frame universe M counts candidate obligations, including unaffected ones. Outside-frame obligations have an externally supplied upper limit B or no finite limit. There is no verified recovery numerator outside the linked records by definition. If independent recovery evidence exists elsewhere, incorporate it in a revised analysis.

## Outputs

Report the joint feasible sets of unique candidate categories; affected total lower and upper; verified recovery lower and upper; outstanding-without-verified-recovery lower and upper; and recovery-fraction extrema conditional on a positive affected total. If zero total is possible, report that separately. A zero denominator is undefined, never 100%.

Do not combine independent marginal extrema as if they were jointly attained. A lower recovery numerator and upper affected total may arise from incompatible matchings. The algorithm evaluates the ratio inside each feasible joint table before taking extrema.

Actual clinical evaluation additionally requires independently adjudicated indication, severity, actual care, clinical harm, waiting, choice, access, capacity and ordinary-work displacement. No bound is a clinical safety certificate.