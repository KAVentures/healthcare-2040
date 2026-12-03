# Methodological source check and validation record

Search date 3 December 2026. Targeted lookup, not a systematic review.

## Search log

| Query | Selected source | Access and scope |
|---|---|---|
| Clopper Pearson 1934 use of confidence or fiducial limits illustrated case binomial DOI | E546 | Indexed Oxford Academic primary article metadata; full article not appraised |
| CONSORT cluster randomized trials extension 2012 BMJ e5661 Campbell | E547 | PubMed metadata and indexed BMJ primary methods passages |
| CONSORT harms 2022 BMJ e073725 | E544 | Indexed publisher harms assessment and denominator items |
| FDA non inferiority clinical trials guidance 2016 margin | E545 | Official agency landing page and purpose |

Inclusion: exact methodological identity relevant to the specific question. Exclusion: indirect clinical effect claims, summaries without identifiable primary source, and unrelated trial reports. No comprehensive search, new empirical clinical result or independent appraisal asserted. E546 and E547 added to the canonical register.

## Numerical audit

- Exact upper/lower tail inversion checked over small integer cohorts.
- Coverage evaluated by summing binomial probabilities over eleven chosen true-risk values at each of five small sample sizes.
- Shared-failure endpoint cases checked against independent zero-event formulas.
- Missing-outcome envelope ordering checked over the full comparative grid.
- Shared-model versus naive bound ordering checked over the full common-mode grid.
- Error allocation counts and one simple missingness example checked.
- 279 focused checks returned successfully in the authoring runtime.

The audit is finite and not independent statistical replication. External reference-library comparison, extreme parameter testing, nonzero clustered outcomes, and actual local data validation remain outstanding. Repository test file supplied, not executed through repository CI.

## Provenance

AI-assisted draft. All scenarios fictional. No identifying data, no actual clinical observations, no clinical authorization. Independent methodologist and clinician review needed. No correction to existing clinical evidence is asserted. Historical PR82 remains unchanged.

## References

[^hc-e544]: CONSORT Harms 2022 statement, explanation, and elaboration: updated guideline for the reporting of harms in randomised trials. BMJ. 2023;381:e073725. https://doi.org/10.1136/bmj-2022-073725 [E544](../../../../evidence/SOURCES.md#e544).

[^hc-e545]: US FDA. Non-Inferiority Clinical Trials to Establish Effectiveness: Guidance for Industry. November 2016. https://www.fda.gov/regulatory-information/search-fda-guidance-documents/non-inferiority-clinical-trials [E545](../../../../evidence/SOURCES.md#e545).

[^hc-e546]: Clopper CJ, Pearson ES. The Use of Confidence or Fiducial Limits Illustrated in the Case of the Binomial. Biometrika. 1934;26:404–413. https://doi.org/10.1093/biomet/26.4.404 [E546](../../../../evidence/SOURCES.md#e546).

[^hc-e547]: Campbell MK, Piaggio G, Elbourne DR, Altman DG; CONSORT Group. CONSORT 2010 statement: extension to cluster randomised trials. BMJ. 2012;345:e5661. https://doi.org/10.1136/bmj.e5661 [E547](../../../../evidence/SOURCES.md#e547).
