# Medication continuity, safe optimization and follow-up

Research increment, 4 December 2026. A proposed clinical implementation and evaluation package, not a prescribing guideline, clinical authorization or medication recommendation.

The medication lifecycle spans an authorized indication, actual use, patient preference, source provenance, a clinically justified decision, accepted responsibility, monitoring, and verified outcome. A reconciliation tool can create a cleaner list without addressing treatment injury. A deprescribing system can increase the number of stopped medicines without reducing adverse events. The goal is appropriate care, not lower medication counts.

Several randomized studies report improvements in intermediate medication outcomes without demonstrating improvement in primary adverse-event or admission endpoints; one pharmacist-led crossover study reported favorable drug-related problem outcomes but not a demonstrated admission benefit.[^hc-e580][^hc-e581][^hc-e583][^hc-e584][^hc-e585][^hc-e586] These interventions are not generative AI comparisons. They motivate an active conventional comparator, independent outcomes, patient-centered follow-up, and separate protection against unnecessary treatment and omitted necessary treatment.

## Research and implementation

- [Evidence and correction dossier](EVIDENCE.md), [claims](extraction.json)
- [Prospective protocol](PROTOCOL.md), [estimands](ESTIMANDS.md), [independent review](REVIEW.md)
- [Source and decision contract](CONTRACT.md), [patient partnership](PATIENT.md), [follow-up and recovery](FOLLOW_UP.md)
- [Swedish pilot](SWEDEN_PILOT.md), [economics](ECONOMICS.md), [field dictionary](FIELD_RECORD.md)
- [Architecture and implementation](IMPLEMENTATION.md), [failure cases](SCENARIOS.md)
- [Decision frontier model](MODEL.md), [reproducible code](model.mjs), [tests](test_model.mjs), [results](summary.json)

This integrates [closed-loop handoffs](../closed-loop-handoffs/README.md), [attention budgets](../attention-budget/README.md), [de-implementation](../deimplementation/README.md) and [lifecycle assurance](../lifecycle-assurance/README.md). Local clinical authorization, patient choice and independent evidence are prerequisites.

## References

[^hc-e580]: McDonald EG et al. The MedSafer Study—Electronic Decision Support for Deprescribing in Hospitalized Older Adults: A Cluster Randomized Clinical Trial. JAMA Intern Med. 2022;182:265–273. https://doi.org/10.1001/jamainternmed.2021.7429 ; https://pubmed.ncbi.nlm.nih.gov/35040926/ [Source record E580](../../../evidence/SOURCES.md#e580).

[^hc-e581]: Blum MR et al. Optimizing Therapy to Prevent Avoidable Hospital Admissions in Multimorbid Older Adults (OPERAM): cluster randomised controlled trial. BMJ. 2021;374:n1585. https://doi.org/10.1136/bmj.n1585 ; https://pubmed.ncbi.nlm.nih.gov/34257088/ [Source record E581](../../../evidence/SOURCES.md#e581).

[^hc-e583]: O'Mahony D et al. Prevention of adverse drug reactions in hospitalized older patients with multi-morbidity and polypharmacy: the SENATOR randomized controlled clinical trial. Age Ageing. 2020;49:605–614. https://doi.org/10.1093/ageing/afaa072 ; https://pubmed.ncbi.nlm.nih.gov/32484850/ [Source record E583](../../../evidence/SOURCES.md#e583).

[^hc-e584]: Tamblyn R et al. Effect of an Electronic Medication Reconciliation Intervention on Adverse Drug Events: A Cluster Randomized Trial. JAMA Netw Open. 2019;2:e1910756. https://doi.org/10.1001/jamanetworkopen.2019.10756 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC6755531/ [Source record E584](../../../evidence/SOURCES.md#e584).

[^hc-e585]: Effectiveness of a multicomponent pharmacist intervention at hospital discharge for drug-related problems: A cluster randomised cross-over trial. Br J Clin Pharmacol. 2020;86:2441–2454. https://doi.org/10.1111/bcp.14349 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC7688527/ [Source record E585](../../../evidence/SOURCES.md#e585).

[^hc-e586]: Kripalani S et al. Effect of a pharmacist intervention on clinically important medication errors after hospital discharge: a randomized trial. Ann Intern Med. 2012;157:1–10. https://doi.org/10.7326/0003-4819-157-1-201207030-00003 ; https://pubmed.ncbi.nlm.nih.gov/22751755/ [Source record E586](../../../evidence/SOURCES.md#e586).
