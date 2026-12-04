# Multiple fixed disjoint frames

For prespecified disjoint candidate strata indexed h, compute each one-sided upper endpoint U_h using alpha_h and its own fixed valid simple random sample and reference-error bounds. If all per-stratum upper bounds cover, the sum covers the total within those frames. By the union bound, simultaneous upper coverage is at least 1−sum(alpha_h), without an assumption of independence between sampling strata.

The implementation adds exact rational alpha budgets, requires distinct frame identifiers, and refuses a sum of alpha budgets at least one. Distinct identifiers do not verify disjointness: that is an external required premise. All frame sizes and sample counts must be separately validated. If an outside-frame upper limit B is independently justified, add it to the sum. If no such bound exists, report covered-frame upper separately and no finite total upper.

Do not reuse the same nominal alpha across repeated looks or many subgroups and claim simultaneous coverage at that level. Freeze strata and allocation before observing outcomes; a real adaptive design needs its own valid analysis. Do not combine a variable overlap frame with a sample obtained from another frame.

A newly discovered affected obligation requires clinical review independently of the statistical exercise. Keep the original sampling analysis frozen and update actual operational follow-up separately.