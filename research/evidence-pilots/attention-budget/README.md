# Attention as a shared clinical safety resource

Research increment, 3 December 2026. **Proposal, not a clinical guideline or validated AI system.** A healthcare system can generate many more useful signals than its staff can act on. The design problem is not simply how accurately a tool flags something. It is whether the entire response pathway has the resources to resolve clinically important signals without displacing other necessary care.

## Evidence and research question

Repeated reminders and lower reminder acceptance were associated in an ambulatory observational study.[^hc-e548] A randomized near-hard-stop study changed order behavior but was terminated early because of treatment delays.[^hc-e549] A review identified unintended consequences in multiple hard-stop studies.[^hc-e550] Conversely, a randomized ICU rollout found that tailored high-risk interaction alerts reduced its administration endpoint.[^hc-e551] These are distinct interventions and outcomes, not a pooled estimate of AI effectiveness.

The proposed comparison is usual alerting versus deterministic alert reform versus context-aware AI-supported reform, with identical clinical safeguards. Evaluate missed and delayed actions for flagged and unflagged patients, not just clinician acceptance or tool metrics. Measure the effect on unrelated tasks. Include existing channels, physical capacity, surge arrangements and patient escalation.

## Deliverables

- [Evidence and claim extraction](EVIDENCE.md)
- [Prospective comparative protocol](PROTOCOL.md)
- [Attention allocation service contract](CONTRACT.md)
- [Failure modes and falsification programme](FALSIFICATION.md)
- [Field records and reporting](FIELD_RECORD.md)
- [Synthetic capacity model](MODEL.md), [results](summary.json), [code](model.mjs) and [tests](test_model.mjs)

This complements [safe de-implementation](../deimplementation/README.md) and [phased rollout](../phased-rollout/README.md). No deployment gate is satisfied merely by a simulation, a higher acceptance fraction, or a smaller alert count.

## References

[^hc-e548]: Ancker JS, Edwards A, Nosal S, Hauser D, Mauer E, Kaushal R. Effects of workload, work complexity, and repeated alerts on alert fatigue in a clinical decision support system. BMC Med Inform Decis Mak. 2017;17:36. https://doi.org/10.1186/s12911-017-0430-8 ; https://pubmed.ncbi.nlm.nih.gov/28395667/ [Source record E548](../../../evidence/SOURCES.md#e548).

[^hc-e549]: Strom BL, Schinnar R, Aberra F, Bilker W, Hennessy S, Leonard CE, Pifer E. Unintended effects of a computerized physician order entry nearly hard-stop alert to prevent a drug interaction: a randomized controlled trial. Arch Intern Med. 2010;170:1578–1583. https://doi.org/10.1001/archinternmed.2010.324 ; https://pubmed.ncbi.nlm.nih.gov/20876410/ [Source record E549](../../../evidence/SOURCES.md#e549).

[^hc-e550]: Powers EM et al. Efficacy and unintended consequences of hard-stop alerts in electronic health record systems: a systematic review. J Am Med Inform Assoc. 2018;25:1556–1566. https://doi.org/10.1093/jamia/ocy112 ; https://pubmed.ncbi.nlm.nih.gov/30239810/ [Source record E550](../../../evidence/SOURCES.md#e550).

[^hc-e551]: Bakker T, Klopotowska JE, Dongelmans DA et al. The effect of computerised decision support alerts tailored to intensive care on the administration of high-risk drug combinations, and their monitoring: a cluster randomised stepped-wedge trial. Lancet. 2024;403:439–449. https://doi.org/10.1016/S0140-6736(23)02465-0 ; https://pubmed.ncbi.nlm.nih.gov/38262430/ [Source record E551](../../../evidence/SOURCES.md#e551).
