# Evaluate an evidence service as a complete pipeline

Research and implementation worksheet. Not clinical guidance or permission to replace independent evidence review.

## Define the unit

A question has a population, intervention, comparator, outcome, decision context, search date and prespecified inclusion criteria. The source universe is not directly observable. Use independently assembled reference sets, reproducible searches and documented supplementary methods. Report incomplete reference coverage and disagreements. Do not treat agreement with a previous review as proof that no additional relevant studies exist.

## Evaluate stages and all-stage results

| Stage | Example failure | Measurement |
|---|---|---|
| Discovery | Relevant study never retrieved | Known-study recall, missed relevant evidence, source coverage |
| Deduplication | Separate reports counted as independent studies | Study-family linkage accuracy |
| Screening | Eligible study excluded or irrelevant report retained | Sensitivity, precision, workload and consequential misses |
| Extraction | Wrong denominator, comparator, effect or timepoint | Field-level source-linked error and clinical significance |
| Appraisal | Inappropriate bias or certainty judgment | Adjudicated agreement and justified reasoning |
| Synthesis | Incompatible endpoints pooled or counterevidence omitted | Independent reproducibility, direction, precision, limitations |
| Applicability | New population or setting assumed equivalent | Local independent clinical and methods review |
| Translation | Correct recommendation never reaches actual workflow | Appropriate implementation and outcome follow-up |

Retain counts and denominators across stages. An extraction accuracy estimate conditional on the retained papers is not evidence that the full evidence universe was covered. A perfect summary of a selected subset may produce a biased decision. The search universe itself may be incomplete due to unpublished studies, access limitations or publication bias.

## Comparison

Compare the existing manual process, improved conventional methods, strong AI-assisted alternatives and combined approaches. Provide equal access to the authorized databases, full texts, relevant tools and question context where practical. Record time, costs, model version, retrieval configuration, prompts, study provenance, failures and abstentions. Consider the effect of licensing and access restrictions. Do not invent full-text access.

Use independent reference construction and adjudication. Protect a held-out evaluation set from tuning. Include frozen questions to detect regression and refreshed questions to test generalization. For reviews involving clinical decisions, assess whether missing or incorrect items could materially affect the recommendation.

## Search redundancy

Two methods with the same recall can retrieve largely the same studies or largely different studies. Report paired overlap and incremental recovery rather than assume independent failures. Supplement with appropriate databases, citation searching, experts and registered trials. No finite search guarantees exhaustive capture. Keep important unsuccessful searches and inaccessible sources visible.

## Adoption decision

The relevant output is a justified research or clinical decision with known limitations, not a count of auto-generated reviews. AI assistance should be expanded where comparative evidence establishes its value and appropriate governance permits it. A faster method with materially worse coverage may be unacceptable for a particular decision. A slower manual method should not be presumed infallible either.

WP021 illustrates conditional loss across sequential stages and the effect of shared search omissions; its numerical examples are synthetic.
