# Version-aware clinical AI evaluation register

**Workstream:** HC2040-02. **Status:** research inventory, not clinical advice, procurement ranking, or deployment authorization. Independent verification remains pending.

This register addresses a recurrent problem: a product name, model family, publication date, serving snapshot, evaluation date and clinical workflow are not interchangeable identifiers. The same model label can describe different tools, settings, populations and evaluation methods.

## Scope of the first extraction

Eight selected evidence records link to the canonical evidence library. They include benchmark studies, randomized clinician-vignette studies and randomized clinical implementation studies. Selection is purposive and not systematic or exhaustive.

| Record | Source | Evidence level | Important limitation |
|---|---|---|---|
| EV001 | E001 | Comparative benchmark | Tool access and product versions differ; some refusal denominators vary |
| EV002 | E038 | Randomized vignette study | Not patient outcomes |
| EV003 | E002 | Randomized vignette study | Full methods extraction pending |
| EV004 | E029 | Benchmark | Developer primary report; score/configuration pairing not extracted |
| EV005 | E030 | Benchmark | Heterogeneous tasks; exact version-level scores not extracted |
| EV006 | E006 | Clinical outcome | Cluster-adjusted primary endpoint; serving snapshot unknown |
| EV007 | E026 | Clinical outcome | Screening noninferiority trial, not broad clinical equivalence |
| EV008 | E282 | Benchmark | Clean evidence condition is idealized; risk labels are not actual harm |

All registered configurations have at least one unresolved exact-version question. This is intentionally reported rather than inferred from the current product name.

## Data contract

- Publication date and evaluation period are distinct. Null means not verified in this extraction, not that no date exists.
- A family identifier groups reports from the same study. It is not a meta-analytic unit.
- Each metric names a panel, quantity, unit, direction, sample size and reported arm values.
- Endpoint-specific denominators are retained when available. They need not equal randomized or enrolled counts.
- Adjusted estimates, confidence intervals and noninferiority margins are separate from descriptive arm differences.
- A source with no extracted numeric metrics remains a valid research record.
- Tool conditions, grader, access limitations, configuration and limitations must be considered before interpretation.
- Clinical-outcome designation describes the endpoint, not the quality of the study or its applicability elsewhere.

## Interpretation rules

No global leaderboard is generated. Do not rank studies across different tasks, time windows, grading rubrics, access modes or patient populations. A within-panel arithmetic difference does not reproduce an adjusted treatment effect, account for clustered or paired observations, establish significance, or establish equivalent access to tools.

Benchmark accuracy is not a clinical outcome. Dangerous-overconfidence labels are not observed harm. Clinical workflow trials test a combined intervention, not an isolated foundation model. A failed superiority comparison does not establish equivalence.

The comparative E001 extraction should be read alongside the methodological concerns in E214/E215. In particular, differing interface dates and opaque configurations, evaluator alignment, benchmark exposure, and the handling of refusals prevent a universal ordering. The E006 and E026 endpoint estimates must not be imported into unrelated tasks.

## Reproduction

From the repository root with Node.js:

```sh
node research/evaluation-register/cli.mjs
node --test research/evaluation-register/test_model.mjs
node research/evaluation-register/cli.mjs compare EV002 "physician vignette trial" "median reasoning score" intervention control
```

The tools validate structure and report arithmetic only. They do not retrieve, certify, update, or independently review the underlying evidence.

## Next extraction requirements

Obtain primary full texts and supplements where only indexed excerpts were accessible; record article/protocol links, release identifiers, evaluation dates, input sampling, tool permissions, prompts, temperatures, refusals, denominators, grader calibration, funding and conflicts, contamination controls, prespecified endpoints, subgroup outcomes, missing data and adverse events. Record the exact configuration instead of substituting a later product release. Preserve uncertainty when information is unavailable.

Each configuration used in a real evaluation must also have a locally governed safety case; see [worked hypothetical example](../../governance/assurance/case-example/README.md). Neither document authorizes clinical deployment.

## References

Canonical evidence records E001, E002, E006, E026, E029, E030, E038, E282; related methodological correspondence E214/E215. Primary publication links and access status are retained per record in [records.json](records.json). This register uses bounded targeted extraction, not a systematic review.
