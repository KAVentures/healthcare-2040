# Version-level evaluation dictionary

Proposed research data contract, not a clinical standard. Store no identifiable clinical records in this repository. A product name and publication date are insufficient to establish the exact system tested.

| Field | Required interpretation | Common failure |
|---|---|---|
| Study family | Shared underlying cohort or benchmark experiment | Counting follow-up as replication |
| Source identity | Exact DOI, PMID or authoritative report | Confusing preprint and final result |
| Release | Exact reported immutable identifier if available | Marketing name mistaken for snapshot |
| Test date | Actual generation or exposure date | Publication date substituted |
| Configuration | Version of model, prompts, tools, source scope, review and execution | Hidden product behavior assumed equal |
| Task | Specific intended-use task | Static questions equated with diagnosis |
| Population | Declared source population | Only successful users sampled |
| Unit | Patient, case, response, rater or episode | Pseudoreplication of ratings |
| Reference | Independently specified adjudication | Model grading own outputs |
| Dataset version | Frozen or fresh cohort and release | Changed items mistaken for trend |
| Sampling | Actual inclusion and draw | Selected hard cases used as incidence |
| Endpoint | Clinical or intermediate construct | Composite score as patient benefit |
| Scale | Range and direction | Percent rubric points as accuracy |
| Aggregation | How case, rater, run and cluster combined | Unweighted averages across different units |
| Denominator policy | All eligible, attempted and scored distinctions | Refusals removed silently |
| Judge protocol | Blinding, qualifications, agreement, conflicts | Repeated model judges treated as independent |
| Context policy | Information availability and temporal cutoff | Future data leakage |
| Retrieval policy | Search, sources and access | API and browser assumed equivalent |
| Tool policy | Available tools and permitted use | Tool availability inferred from product name |
| Run policy | Seed, sampling, retries, failure handling | Best-of-many run versus first attempt |
| Language | Actual supported and tested language | Unverified multilingual transfer |
| Exposure | Offline, shadow, live and actual use | Vignette score as clinical exposure |
| Horizon | Prespecified outcome observation window | Early detection as mortality |
| Contamination | Evidence and uncertainties on benchmark overlap | No public data equals proven uncontaminated |
| Independent reference | Actual reference establishment and review | Declared identity as proof of independence |
| Harm | Independently defined type, severity and denominator | Potential harm flag as observed harm |
| Clinical completion | Actual appropriate care in eligible cohort | Answer, advice or booking as completion |
| Actual costs | Real measured resources and burden | Token or read count as joint cash saving |

Unknown fields must remain null or explicitly unresolved. No inferred exact backend or model age. Comparison signatures are necessary structural guards, not independent evidence of measurement equivalence.

The executable model refuses cross-evidence-level comparison and missing or differing signature fields. It intentionally does not require the two model release strings to match, because a version comparison can compare different known releases. It requires both release and configuration to be identified. Whether changing a model, tool or workflow is a valid intervention contrast depends on independent design review.

## References

[Source extraction](E001.md), [E002](E002.md), [MASAI](MASAI.md), [prospective protocol](PROTOCOL.md). These are proposed record definitions, not externally validated instruments.
