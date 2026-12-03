# Source provenance and validation scope

Targeted methodological lookup on 4 December 2026; not a systematic review.

The search for “stratified sampling Neyman allocation costs per stratum variance finite population” and “Neyman allocation stratified sampling cost variance Statistics Canada” returned Statistics Canada's survey methodology material. E569 was selected because its official HTML abstract and bibliographic record directly address optimal sample allocation with lower and upper sample-size constraints. The abstract and citation information were inspected. Full article appraisal and independent statistical review were not performed.

The project dynamic program, integer budget, uncertainty objective and synthetic results are separately derived. They are not reported results from E569, not RNABOX, and not a claim of novel statistical theory.

Existing E544, E560 and E561 records support bounded reporting or methodological context; their earlier verification status is retained, not upgraded. No empirical AI clinical effect is introduced or added to the claim ledger.

## Numerical validation

The authoring runtime compared the integer solver with complete enumeration of small feasible allocations, enumerated all simple-random samples from small binary populations to check the sampling-variance formula, verified objective ordering in each context and checked unresolved accounting. The full held-out grid executed. These checks do not establish numerical accuracy for arbitrary floating-point inputs or validate the assumptions in healthcare.

The supplied Node test file is intended for repository verification; CI was not awaited. A future independent review should compare against a separate optimizer, check numerical tolerance, validate sample design, test real budget constraints and verify reference-standard assumptions. No actual patient data or clinical authorization is implied.

## References

[^hc-e544]: CONSORT Harms 2022 statement, explanation, and elaboration: updated guideline for the reporting of harms in randomised trials. BMJ. 2023;381:e073725. https://doi.org/10.1136/bmj-2022-073725 [E544](../../../../evidence/SOURCES.md#e544).

[^hc-e560]: Wang W. Exact Optimal Confidence Intervals for Hypergeometric Parameters. J Am Stat Assoc. 2015;110:1491–1499. https://doi.org/10.1080/01621459.2014.966191 [E560](../../../../evidence/SOURCES.md#e560).

[^hc-e561]: Cohen JF, Korevaar DA, Altman DG et al. STARD 2015 guidelines for reporting diagnostic accuracy studies: explanation and elaboration. BMJ Open. 2016;6:e012799. https://doi.org/10.1136/bmjopen-2016-012799 [E561](../../../../evidence/SOURCES.md#e561).

[^hc-e569]: Wesołowski J, Wieczorkowski R, Wójciak W. Recursive Neyman algorithm for optimum sample allocation under box constraints on sample sizes in strata. Survey Methodology. 2024;50(2):487–511. Statistics Canada. https://www150.statcan.gc.ca/n1/pub/12-001-x/2024002/article/00003-eng.htm [E569](../../../../evidence/SOURCES.md#e569).
