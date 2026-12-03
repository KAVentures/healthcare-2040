# Model interpretation and reproduction

Research-only. This package contains published aggregate extraction and fictional communication and resource histories, not real translation, patient records or clinical approval.

## Published evidence arithmetic

The earlier machine translation study records 647 sentences. Spanish and Chinese potential-harm counts are 15 and 50; the denominator for a sentence-level proportion is 647, while the error-level denominators are 53 and 125. No patient-level harm is reconstructed. The later study records rounded sentence-accuracy and instruction-set error proportions; their difference describes different units, not an estimate of independence or an individual's risk.

The Martos study uses professional-minus-machine score differences on a five-point scale and a margin of 0.2. Of sixteen displayed intervals, thirteen have lower bounds strictly above 0.2, two have upper bounds strictly below it, and one has an upper bound exactly 0.20. The boundary classification preserves rounding uncertainty rather than replacing the authors' reported conclusion. The Rodriguez study used a different margin, 0.5, and different tools and source material; numerical intervals were not available in the abstract. No pooled effect or clinical equivalence is inferred. See [the evidence dossier](EVIDENCE.md) for all sources.

For the human interpretation trial, observed diagnosis recall was 52/87 for telephone and 85/114 for video, a difference of 14.79 percentage points. Retaining all assigned participants gives 20 unknown telephone and 28 unknown video observations. Conditional on the observed labels being correct, the logical telephone proportion bounds are 52/107 to 72/107, and video bounds 85/142 to 113/142. The unconstrained all-assigned video-minus-telephone difference is bounded by approximately -7.43 to +30.98 percentage points. This is a missing-outcome sensitivity calculation, not a sampling confidence interval or a replacement for the randomized study's analysis. No assumption of missing at random is made.

## Versioned communication history

The fixed fictional roster specifies preferred language, format, receiver, source revision and whether a machine-assisted draft is in scope. This scope is a declared input, not a decision rule. The ledger requires distinct declared producer, reviewer and receiver identities. A source preparation event, qualified review, recipient-confirmed delivery, comprehension observation and clarification request are separate events. Inadequate or uncertain review cannot establish delivery; a stale source revision cannot be delivered. A revision creates correction obligations for earlier delivery records. Correction requires current-version receipt and a declared positive comprehension observation with recorded clarification, not merely a revised document.

The example contains two fictional recipients and twenty-one events. Five malformed or conflicting operations are rejected in the worked history. One recipient receives a revised document but retains an unresolved correction until the independent recorded comprehension and correction events. The other receives the accessible-format document but has no known comprehension result. The model retains the original history at every recording cutoff. A late correction cannot satisfy the declared timely-comprehension endpoint.

The toy assumes monotonic recorded and occurrence times, a fixed language/format roster, explicit version identities and correct declared evidence. It does not authenticate qualifications, infer actual understanding, establish consent, adjudicate semantic correctness, or handle arbitrary correction of observations and out-of-order discovery. It is conservative about absence of timely evidence; unknown status does not establish a comprehension failure. The known positive label indicates at least one current delivery with positive declared comprehension and fulfilled requests on that delivery; it does not resolve conflicting observations across all possible contacts. Real evaluation requires independent reference and recipient-centered assessment. No release or clinical authority follows.

## Matched service capacity exercise

All arrivals, time units and resource slots are fictional. Two abstract groups A and B have separate producer, reviewer, delivery, comprehension and clarification resources. These groups are not actual languages or patient categories. Some A recipients accept an additional draft route; B has no such route in this exercise. Preference is an input and does not determine clinical priority. Every route still requires review, delivery and comprehension-stage work. Some fictional episodes also require clarification. A scheduled revision restarts processing, with additional clarification work if prior delivery occurred. Actual patient comprehension is not measured; completion means only completion of declared abstract stages.

Four plans: ordinary, additional draft slots, additional qualified capacity, and both. Draft slots cannot be used for human review or the ordinary human route. Qualified capacity adds two slots to each of four roles per group; therefore the plans are not cost-matched. Every role reserves ordinary work before new demand. The exercise uses fixed arrival order, no sharing across groups, and at most one work stage per period. Completion is not an empirically measured safe outcome.

| Parameter varied | Levels |
|---|---|
| A arrivals | 4, 7 |
| B arrivals | 2, 5 |
| A review capacity | 3, 6 |
| B review capacity | 2, 5 |
| B comprehension capacity | 2, 5 |
| Ordinary demand per resource | 1, 2 |
| Source revision lag | 3, 7 |
| Recording delay | 0, 2 |

256 contexts, four matched plans, 14 periods and a five-period abstract completion horizon. Each period's history is retained; later revisions cannot overwrite earlier readouts.

| Comparison, total modeled timely completion | Higher | Same | Lower |
|---|---:|---:|---:|
| Additional draft vs ordinary | 64 | 192 | 0 |
| Additional qualified capacity vs ordinary | 256 | 0 | 0 |
| Combined vs additional qualified capacity | 32 | 224 | 0 |

The B group never improves from additional A-only draft slots under this deliberately separated resource architecture. Both groups improve with extra qualified capacity in all 256 selected contexts. That result reflects the selected bottlenecks and unequal resource additions; it does not estimate relative real effectiveness or cost-effectiveness. Do not rank actual languages or claim a universal investment optimum. Group-specific results, ordinary unmet demand, correction status, backlog and recording delay are preserved in [contexts.jsonl](contexts.jsonl).

## Verification

The exact committed pure module and test bodies passed 1,119,147 adapted computational checks in isolated JavaScript with explicit module bindings, JSON inputs injected and a small assertion adapter. Checks include 1,771 binary count configurations, 19 communication-history cutoffs, 1,024 matched runs, 14,336 periods and 14,336 historical readouts. Two shorter-horizon replays per run confirm prefix consistency. Saved outputs match. These checks are not independent scientific observations. Native Node filesystem execution and CI were not awaited. Full primary-source and supplementary-data appraisal, independent review and clinical validation remain outstanding.

## References

[Source extraction](EVIDENCE.md), [prospective protocol](PROTOCOL.md), [local worksheet](FIELD_RECORD.md), [descriptive model](model.mjs), [pathway](pathway.mjs), [capacity exercise](capacity.mjs), [tests](test_model.mjs), [derived output](derived.json).
