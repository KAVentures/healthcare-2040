# Closed-loop handoffs: reliable continuity rather than better summaries

Research increment, 4 December 2026. This is a proposed research and implementation package, not a validated clinical system or a clinical guideline.

A useful AI-native health system should preserve the connection between information, responsibility and necessary action as patients move between clinicians, teams, organizations and home. A polished summary is insufficient if it omits an unresolved result, carries forward an obsolete diagnosis, is never understood by the receiving clinician, or leaves a task without an accepted owner. The objective is to make the entire transition reliably observable and recoverable.

## Evidence and research question

Conventional structured handoff research contains both favorable before-after findings and randomized studies with better process measures but no demonstrated patient benefit.[^hc-e554][^hc-e555] The HandiCAP trial tested a different intervention—the occurrence of a complete anesthesia handover rather than a standardized communication package—and did not demonstrate a difference in its primary clinical composite.[^hc-e556] A clinical annotation study of LLM-generated ED handoff notes found better automated metrics alongside lower clinician-rated usefulness and safety.[^hc-e557] A randomized trial of physician-reviewed patient-oriented LLM discharge summaries found improved activation at discharge, which is not the same as clinical outcome or independently verified understanding.[^hc-e558] A checklist trial reported improved required-item transmission, without establishing patient benefit.[^hc-e559]

The research programme therefore separates source truth, clinically material communication, recipient understanding, accepted ownership, timely execution, patient experience, and independently confirmed outcomes. Test simple structured reform before attributing incremental improvement to AI. Include unobserved, failed and rejected transfers in the denominator.

## Package

- [Evidence and extraction](EVIDENCE.md), [machine-readable claim extraction](extraction.json)
- [Comparative prospective protocol](PROTOCOL.md), [measurement specification](MEASUREMENT.md)
- [Ownership and state contract](CONTRACT.md), [recovery playbook](RECOVERY.md), [worked scenarios](SCENARIOS.md)
- [Field records](FIELD_RECORD.md), [implementation sequence](IMPLEMENTATION.md), [review and falsification](REVIEW.md)
- [Synthetic chain model](MODEL.md), [reproducible code](model.mjs), [tests](test_model.mjs), [summary](summary.json)

The study design complements [attention capacity](../attention-budget/README.md), [phased rollout](../phased-rollout/README.md), [language access](../language-access/README.md) and [de-implementation safety](../deimplementation/README.md). Progress requires clinical authority, an independent safety case, adequate receiving capacity, and an accessible human fallback.

## References

[^hc-e554]: Starmer AJ et al. Changes in Medical Errors after Implementation of a Handoff Program. N Engl J Med. 2014;371:1803–1812. https://doi.org/10.1056/NEJMsa1405556 ; https://pubmed.ncbi.nlm.nih.gov/25372088/ [Source record E554](../../../evidence/SOURCES.md#e554).

[^hc-e555]: Tam P, Nijjar AP, Fok M et al. Structured patient handoff on an internal medicine ward: A cluster randomized control trial. PLoS One. 2018;13:e0195216. https://doi.org/10.1371/journal.pone.0195216 [Source record E555](../../../evidence/SOURCES.md#e555).

[^hc-e556]: Meersch M, Weiss R, Küllmar M et al. Effect of Intraoperative Handovers of Anesthesia Care on Mortality, Readmission, or Postoperative Complications Among Adults: The HandiCAP Randomized Clinical Trial. JAMA. 2022;327:2403–2412. https://doi.org/10.1001/jama.2022.9451 ; https://pubmed.ncbi.nlm.nih.gov/35665794/ [Source record E556](../../../evidence/SOURCES.md#e556).

[^hc-e557]: Hartman V, Zhang X, Poddar R et al. Developing and Evaluating Large Language Model–Generated Emergency Medicine Handoff Notes. JAMA Netw Open. 2024;7:e2448723. https://doi.org/10.1001/jamanetworkopen.2024.48723 ; https://pubmed.ncbi.nlm.nih.gov/39625719/ [Source record E557](../../../evidence/SOURCES.md#e557).

[^hc-e558]: Rust P, Frings J, Meister S, Schulte FC, Prinz C, Fehring L. Effects of large language model-generated, patient-oriented discharge summaries on patient activation: a single-centre, single-blind, randomised controlled trial in Germany. Lancet Digit Health. 2026;8:100991. https://doi.org/10.1016/j.landig.2026.100991 ; https://pubmed.ncbi.nlm.nih.gov/42150962/ [Source record E558](../../../evidence/SOURCES.md#e558).

[^hc-e559]: The effect of a checklist on the quality of patient handover from the operating room to the intensive care unit: A randomized controlled trial. J Crit Care. 2016;32:170–174. https://doi.org/10.1016/j.jcrc.2015.12.016 ; https://pubmed.ncbi.nlm.nih.gov/26818630/ [Source record E559](../../../evidence/SOURCES.md#e559).
