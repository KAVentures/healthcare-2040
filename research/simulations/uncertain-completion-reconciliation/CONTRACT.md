# Proposed reconciliation and verification dossier

**Status:** research design, not a clinical protocol, production record system or authorization.

An absent completion message may represent unperformed work, performed but undocumented work, an inaccessible record, linkage failure or an incorrect status. A status message may also be wrong. The historical ambulatory review's documentation-based definition and limitations make this distinction important; it does not establish a general frequency for these categories in a modern AI-enabled workflow.[^hc-e633]

## Evidence boundary

| Record | Proposed minimum evidence |
|---|---|
| Obligation | Stable local identity, clinical owner, scope, creation time, original indication |
| Completion claim | Exact performed action, source, timestamp, identity linkage, evidence provenance |
| Noncompletion claim | Independent evidence of what was not performed, time boundary, uncertainty |
| Uncertain status | Contradictory or missing records, known compatible histories, responsible owner |
| Verification request | Question, source, queried scope, cost, timestamp, expected availability |
| Verification result | Actual response, erasure, uncertainty, time validity and provenance |
| Independent verification | Distinct evidence basis and common dependencies; not merely duplicate messages |
| Repeat-action decision | Current clinical indication, prior-work evidence, local authorization, responsible clinician |
| Execution | Actual performed work, deviations, receiving owner and current resource commitments |
| Reconciliation | Confirmed completion, pending or unknown status, explicit unresolved owner |
| Correction | Revision, superseded evidence, affected obligations and follow-up action |

A technical identifier or record acknowledgement does not independently establish a clinical event. Identity matching, deduplication, corrections, privacy and cross-system access require separate evaluation. The models assume identities and latent states are well defined.

## Operational research gates

- Preserve the original eligible roster. Unknown or expired status is not closure.
- Distinguish missing confirmation from verified noncompletion; do not silently relabel one as the other.
- Establish whether a proposed repeat is clinically indicated and whether prior performance changes that decision.
- Record exactly which information was available before each decision.
- Assess whether verification sources share upstream data, owners or failure modes.
- Track verification effort, delay and ordinary-service displacement separately from recovered work.
- Keep a named accountable owner and conventional escalation for every unresolved obligation.
- Do not use the toy model's blanket duplicate constraint as a real clinical prohibition on medically appropriate reassessment or repeat testing.
- Independently ascertain actual patient outcomes before asserting improvement.

The separate issue of missing outcome data in evaluation requires prospective prevention and explicit assumptions in analysis.[^hc-e634] The synthetic reconciliation masks are not a statistical imputation method, an interoperable implementation or evidence of lawful deployment.

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578). Existing registered mathematical-methods reference.
[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Existing registered mathematical-methods reference.
[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. Journal of General Internal Medicine. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Publisher Methods, Results and Discussion checked 2026-12-05; historical US ambulatory evidence, not a current rate or AI effect estimate.
[^hc-e634]: National Research Council. The Prevention and Treatment of Missing Data in Clinical Trials. Washington, DC: The National Academies Press; 2010. https://doi.org/10.17226/12955. [Canonical E634](../../../evidence/SOURCES.md#e634). Publisher summary and bibliographic record checked 2026-12-05; trial-methodology background only.

Independent critical appraisal of these references and independent validation of the project models remain pending. No source establishes the artificial parameters or clinical deployment safety.
