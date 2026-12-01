# Bounded comparative follow-up evidence pilot

HC2040-01, HC2040-09, HC2040-10, HC2040-24. Date: 1 December 2026. Targeted AI-assisted extraction with explicit search record, screening decisions, study-family linkage, primary article locators and independent review questions. This is not a systematic review, preregistered search, independent risk-of-bias assessment or clinical guideline.

## What was actually done

The [machine-readable extraction](extraction.json) documents six exact general-web search queries and eleven selected candidate records. Four primary randomized reports were retrieved as article HTML; a broader navigation review was accessed separately, one related trial report was kept out of the primary trial count, and five other candidates were excluded or deferred. These are selected inspection counts, not a flow diagram of all search hits. The underlying trial protocols and supplements were not examined, and a complete bibliographic database search has not been run.

Two previously registered reports (E456/E457) have upgraded access notes after successful full-article HTML retrieval; four additional bibliographic records (E463–E466) distinguish independent trial reports from the review and the related publication. No certainty grade is assigned. Both favorable and null results are retained. The [extraction ledger](EXTRACTION.md) preserves outcomes, units of assignment, denominator scope, reported intervals and unverified assumptions. [^hc-e456][^hc-e457][^hc-e463][^hc-e464][^hc-e465][^hc-e466]

## Why this matters

A stronger conventional comparator is essential before attributing benefits to a new AI system. Electronic identification, manual chart review, active patient outreach, organizational improvement and receiving capacity are separable components. The selected studies address different populations and endpoints; no pooled effect, ranking or generative-AI effect is inferred. The active-control trial's raw difference is not its adjusted contrast. Follow-up process measures are not survival or cancer-stage outcomes.

## Independent review handoff

For each primary trial, assign clinical and methods reviewers who have not drafted this extraction. Retrieve the protocol, supplement, full flow and analysis; record exact outcome definitions, clustering, exclusions, missingness, potential harms, funding/conflicts, applicable bias assessment and local relevance. Reviewers should independently check the extracted numbers and consider additional studies and contrary evidence. Preserve discrepancies without averaging them into a certainty grade. Do not recruit using this public repository's fictional material or upload private data.

## Reproduction

From the repository root:

    node research/evidence-pilots/follow-up/test_model.mjs
    node research/evidence-pilots/follow-up/cli.mjs check
    node research/evidence-pilots/follow-up/cli.mjs generate
    node research/evidence-pilots/follow-up/cli.mjs json

The structural model checks source identities, study-family duplication, outcome denominators, raw versus adjusted rates, interval scale and candidate decisions. It cannot verify an external article's contents or establish scientific validity.

## References

[^hc-e456]: Atlas SJ et al. Multilevel primary care follow-up trial. JAMA. 2023;330:1348–1358. https://doi.org/10.1001/jama.2023.18755 [Source record E456](../../../evidence/SOURCES.md#e456).

[^hc-e457]: Zubkoff L et al. Virtual Breakthrough Series trial. JAMA Netw Open. 2024;7:e2440269. https://doi.org/10.1001/jamanetworkopen.2024.40269 [Source record E457](../../../evidence/SOURCES.md#e457).

[^hc-e463]: Murphy DR et al. Electronic trigger-based intervention trial. J Clin Oncol. 2015;33:3560–3567. https://doi.org/10.1200/JCO.2015.61.1301 [Source record E463](../../../evidence/SOURCES.md#e463).

[^hc-e464]: Chima S et al. Future Health Today trial. Br J Gen Pract. 2025;75:e306–e315. https://doi.org/10.3399/BJGP.2024.0491 [Source record E464](../../../evidence/SOURCES.md#e464).

[^hc-e465]: Nelson HD et al. Patient navigation meta-analysis. JAMA Intern Med. 2025;185:976–985. https://doi.org/10.1001/jamainternmed.2025.1590 [Source record E465](../../../evidence/SOURCES.md#e465).

[^hc-e466]: Comparing clinical decision support systems for improving follow-up of abnormal cervical cancer screening test results. 2025. https://pubmed.ncbi.nlm.nih.gov/40935221/ [Source record E466](../../../evidence/SOURCES.md#e466).
