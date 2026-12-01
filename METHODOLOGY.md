# Research methodology

## From conjecture harness to healthcare discovery

The mathematical inspiration is to search across established methods and combine them to address unsolved problems. Healthcare is empirical: neither elegant reasoning nor model agreement proves a clinical effect. Our output is a falsifiable hypothesis, a reproducible model, a transparent evidence synthesis, or a recommendation with context and uncertainty. A negative finding is a success if it prevents wasted resources or harm.

## Research cycle

1. **Define the problem:** population, intervention, comparator, outcomes, setting, decision owner and decision deadline. State what is unknown and whose interests may conflict.
2. **Search broadly:** use biomedical databases (PubMed/MEDLINE, Cochrane), relevant multidisciplinary databases and official sources (WHO, OECD, regulators, ministries). Search historical work as well as current models. Log database, exact query, date, filters, inclusion/exclusion criteria and screening results. Include non-English sources where possible; document limitations.
3. **Map mechanisms:** clinical medicine, industrial engineering, queueing theory, economics, causal inference, organizational psychology, implementation science, human factors, software and safety engineering. Identify existing approaches before claiming novelty.
4. **Generate competing hypotheses:** state causal assumptions, predicted direction and magnitude only when justified, outcome and effect modifiers, comparator and falsification test. Pre-specify analyses before observing results where feasible.
5. **Extract evidence:** study design, sample, setting, model version, workflow, comparator, outcomes, effect estimates and intervals, harms, missingness, conflicts and applicability. Verify citation and numerical claim against primary source, with page/table/section locator.
6. **Model and test:** use analytic models, discrete-event simulation, causal diagrams, economic scenarios and public or synthetic data as appropriate. Record software versions, input provenance, random seeds, calibration, sensitivity, limitations and validation. Synthetic results are not empirical findings.
7. **Challenge:** seek disconfirming studies, alternate causal explanations, model failures, implementation barriers, equity harms, adverse events and negative results. Separate researcher and reviewer where practicable.
8. **Assess transportability:** document source versus target population, workflow, infrastructure, legal authority, staffing, payment, patient preferences, outcome measurement and effect modifiers. Require local validation when identification assumptions fail.
9. **Synthesize:** distinguish observed evidence, estimates, extrapolations, normative proposals and hypotheses. Apply outcome-specific GRADE when suitable and risk-of-bias tools (RoB 2, ROBINS-I, QUADAS-2 as appropriate). Report certainty separately from technical maturity and local readiness.
10. **Translate:** create an intervention card and audience-specific language. Define owners, baseline, cost, gates, monitoring, escalation, rollback and patient protections. Include the option not to deploy.
11. **Review and revise:** independent clinician, methods, patient and local-system reviewers as appropriate. Log disagreements and corrections. Re-evaluate when a model, workflow or law changes.

## Search protocol minimum

Use PRISMA 2020 when claiming a systematic review and PRISMA-ScR for scoping reviews; do not describe an informal discovery search as either. For the first capability review, pair searches by task, model generation and clinical outcome; add terms such as prospective, randomized, failure, harm, calibration, escalation and external validation. Compare negative and positive evidence, including publication bias. Register protocol and amendments before screening when applicable.

## Established methodological anchors

- CFIR update: https://pubmed.ncbi.nlm.nih.gov/36309746/
- NASSS technology implementation framework: https://pubmed.ncbi.nlm.nih.gov/29092808/
- Transportability review: https://pubmed.ncbi.nlm.nih.gov/41864067/
- PRISMA: https://www.prisma-statement.org/

These are starting points, not a complete methodological review. Source IDs and evidence records are defined in [EVIDENCE_POLICY.md](EVIDENCE_POLICY.md).

## Executed bounded extraction pilot — 1 December 2026

The [follow-up comparator pilot](research/evidence-pilots/follow-up/README.md) records exact general-web queries, eleven inspected candidate decisions, four primary randomized study families, six reported contrasts, access and family linkage, and independent appraisal questions. A primary-article HTML extraction is not independent appraisal; supplements and comprehensive database searching are pending. The pilot demonstrates a repeatable structured extraction workflow and does not claim systematic coverage or clinical validity.
