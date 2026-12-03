# Prospective longitudinal capability, coverage and clinical translation protocol

Unregistered research proposal, 3 December 2026. No approved participants, actual model run, real patient data, clinical exposure, acceptable-risk threshold or authority to deploy.

## Objective

Measure whether a defined capability or workflow change improves clinically meaningful performance under matched intended-use conditions, while preserving all-eligible coverage, independent safety assessment, actual receiving capacity and appropriate ordinary alternatives. Evaluate progress rather than assume it from release dates.

## Design ladder

| Level | Candidate endpoint | Required comparator | Key limitation |
|---|---|---|---|
| Frozen benchmark | Same-case accuracy and material error | Exact known older/newer versions with matched tools | Repeated exposure and contamination |
| Fresh benchmark | Newly authored independently adjudicated tasks | Concurrent configurations | Changing case mix |
| Clinician vignette | Workflow-dependent reasoning and action quality | Ordinary resources and alternative interaction design | Simulated decisions |
| Local shadow | Real intended-use context, no clinical reliance | Actual ordinary workflow | No observed effect of delegation |
| Controlled clinical study | Actual patient-relevant endpoint and harm | Strongest feasible ordinary care | Setting and intervention specific |
| Surveillance | Actual exposure, material change and emerging failure | Prespecified baseline and investigation | Underascertainment and secular drift |

The existing E001, E002 and MASAI reports correspond to different rungs. [^e001][^e002][^e026] Do not pool their scores, produce a universal capability curve or extrapolate a benchmark percentage into lives saved.

## Frozen and fresh panel

Establish a fixed reference panel with independent clinical adjudication, frozen source cutoff, task scope, exact population, reference and output rubric. Keep a separately sampled fresh panel with protected item creation, independently reviewed comparable constructs, language and meaningful severity. Do not reuse fresh cases as future held-out cases without documenting exposure. An item repeated across releases is a matched observation, not an independent new patient.

Define source roster and sampling before results. Record case group, relevant clinical variables, acquisition conditions and exclusions. Include ordinary easy cases and prespecified challenge strata separately; challenge proportions do not estimate clinical incidence. Audit overlap with known public benchmarks where possible; distinguish evidence of overlap from unknown training exposure.

## Configurations

Register exact system release and test time; system prompt, local wrapper, retrieval index and source date, tool scope, context, reasoning budget, run policy, timeout, retries and output constraints. Preserve immutable evidence of tested configuration in an authorized environment. A changing hosted product without a stable release identifier is a dated product evaluation, not exact version validation.

Where feasible, compare:
- ordinary resources and strongest feasible ordinary workflow;
- model-only offline comparison, never autonomous patient exposure;
- specific reviewed candidate under equivalent information and resources;
- strengthened workflow or receiving capacity without AI;
- combined candidate and workflow redesign.

A factorial design may separate information, model, verification and execution effects; test interactions rather than assume independent contributions. Assess actual human review competence, corrected and introduced errors, time, escalation and service availability. No live use is authorized.

## Scoring and refusal handling

Register all eligible requests independently of model selection. Distinguish not run, technical failure, refused/deferred, answered and unadjudicated. Report denominator, answer coverage, conditional accuracy, all-eligible known correct/incorrect and unknown outcomes. Independently determine whether refusal was appropriate, whether the next route was accessible and whether actual necessary care occurred. Do not automatically reward refusal or treat every refusal as error.

A logical unknown-outcome bound may illustrate what cannot be inferred. Its assumptions and denominator must be explicit. A hypothetical refusal penalty is a sensitivity scenario, not an estimated clinical score. Report conditional correctness and coverage side by side. Independent adjudication should sample failed, refused and unflagged cases where possible and lawful.

## Paired and clustered analysis

Where identical tasks are used, retain item-level paired outcomes. For clinician studies, account for repeated cases, repeated clinicians and randomization unit. For clinical studies, predefine intended-assignment estimand and actual exposure separately, clustering, temporal variation, interference, case mix, meaningful margins, sample size, multiplicity, missingness and rare severe harm. Do not reconstruct paired significance from marginal percentages. Distinguish inferential uncertainty from logical missingness ranges.

Prespecify separate dimensions: task correctness, clinically material error, potential harm, actual harm, appropriate deferral, escalation completion, patient outcome, burden and cost. A rating score is not a binary clinical accuracy rate. A nonsignificant difference is not noninferiority or equivalence unless the actual design and margins support that conclusion.

## Safety and implementation

Qualified independent clinical and methods reviewers must establish the actual intended use, reference, severity, clinical implications, ordinary comparator and local gate. Legal, privacy, security and procurement reviewers verify authority, source rights and actual configuration. Record patient/community participation, accessible ordinary route, real escalation capacity, contingency, correction and material-change reassessment.

Proceed from authorized offline work to separately approved shadow and comparative studies only where warranted. A benchmark gain or passing synthetic test cannot authorize exposure. Real service capacity and independent review remain necessary. Publish negative and null results, unresolved denominators, actual configuration, corrections and limitations as privacy-safe aggregates.

## References

[^e001]: Vishwanath et al. Nature Medicine 32, 2405–2409 (2026). https://doi.org/10.1038/s41591-026-04431-5 [E001](../../../evidence/SOURCES.md#e001).
[^e002]: Everett et al. npj Digital Medicine 9, 409 (2026). https://doi.org/10.1038/s41746-026-02545-1 [E002](../../../evidence/SOURCES.md#e002).
[^e026]: Gommers et al. Lancet (2026). https://doi.org/10.1016/S0140-6736(25)02464-X [E026](../../../evidence/SOURCES.md#e026).

Related project design: [longitudinal evaluation](../../../implementation/safety-frontier/LONGITUDINAL_PANEL.md), [whole-roster ascertainment](../../../implementation/deployment/closed-loop-contracts/ASCERTAINMENT.md), [time conversion](../time-conversion/PROTOCOL.md).
