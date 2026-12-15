# Shared foundation — v0.1 working draft

Start with the [central argument](CORE_ARGUMENT.md) for the current core-first narrative, or the [candidate scientific viewpoint](VIEWPOINT.md) for its proposed contribution and limits. The overview below is retained as supporting background.

## The change in design assumptions

Healthcare systems developed under a scarcity of trained cognitive labor and fragmented information. AI may substantially reduce the marginal cost of selected knowledge work. Physical examinations, procedures, nursing capacity, treatment facilities, trust, and accountable high-consequence decisions remain constraints. A good strategy therefore redesigns the pathway around these changing constraints, rather than extrapolating benchmark performance into a claim of autonomous medicine.

A June 2026 Nature Medicine study compared selected frontier general-purpose LLMs with two specialized clinical AI tools across medical benchmarks and clinician-rated real queries; the reported advantage is important evidence of technical progress, but the test was not a prospective patient-outcome trial ([E001](../../evidence/SOURCES.md#e001)). A randomized study of clinician-AI diagnostic workflows examined 70 clinicians and found that workflow design matters, rather than human plus AI being automatically superior ([E002](../../evidence/SOURCES.md#e002)). A multisite observational scribe study found lower EHR and documentation time with only a modest change in visit quantity ([E003](../../evidence/SOURCES.md#e003)). These illustrate the distinction among capability, task outcomes and system outcomes. [^hc-e001][^hc-e002][^hc-e003]

## Six layers

| Layer | Design direction | Example outcomes |
|---|---|---|
| Patient | Accessible longitudinal interface, multilingual navigation, education, human escalation | Time to appropriate care, comprehension, patient-reported outcomes |
| Clinician | Context assembly, retrieval, reasoning, documentation, executable drafts | Clinician time, decision quality, error severity |
| Workflow | Orchestrate authorized information and action across teams; close follow-up loops | Lost results, referral delays, rework |
| Operations | Demand and capacity forecasting, resource allocation, bottleneck identification | Throughput, queue tails, boarding, staff workload |
| Knowledge | Rapid and traceable evidence retrieval, guideline maintenance, local learning | Time to update practice, fidelity, outcome measurement |
| Governance | Task-level permissions, validation, audit, privacy, security, escalation and recovery | Harm, drift, equity, recovery time, accountability |

A patient pathway should be able to move across these layers without making patients or clinicians repeatedly reconstruct information. Integration requires lawful access, semantic interoperability, appropriate authentication, role boundaries and resilience. Do not infer that every AI component must share every record.

## Design for the pathway

Start with the patient's intended outcome; map what currently happens, including queues and handoffs. Eliminate unnecessary work. Compare process redesign without AI, AI assistance, and progressively delegated workflows. Measure whether time savings become actual care capacity, wellbeing or quality benefits. Estimate induced demand and downstream effects. Treat clinical outcome, safety, equity and patient choice as constraints, not just terms that can always be traded for money.

## Safety is a moving frontier

We reject two untested assumptions: that present limitations will persist until 2040, and that safety will automatically be solved by a fixed near-term date. Evaluate improved models, retrieval, constrained action, independent verification, abstention and robust recovery in realistic settings. Compare AI errors against actual human/workflow errors; do not use an impossible zero-error baseline for one side only. Study whether routinely reviewing every case actually improves safety versus independently monitored, bounded delegation. Correlated errors, silent drift, rework and rare severe events require special attention.

## Read next

[Roadmap](../../implementation/ROADMAP.md), [autonomy](../../governance/AUTONOMY.md), [interventions](../../interventions/README.md), [international adaptation](../../systems/README.md).

## References

Registered source identities and existing supplemental locators are reproduced from the project records. No new independent appraisal or complete uncited-prose audit is implied. Local references are provisional remediation items; exact identity and claim support must be checked before release.

[^hc-e001]: Vishwanath et al. General-purpose large language models outperform specialized clinical AI tools on medical benchmarks. Nature Medicine (2026). https://doi.org/10.1038/s41591-026-04431-5   [Source record E001](../../evidence/SOURCES.md#e001).

[^hc-e002]: Everett et al. From tool to teammate in a randomized controlled trial of clinician-AI collaborative workflows for diagnosis. npj Digital Medicine (2026). https://doi.org/10.1038/s41746-026-02545-1   [Source record E002](../../evidence/SOURCES.md#e002).

[^hc-e003]: Rotenstein et al. Changes in clinician time expenditure and visit quantity with adoption of artificial intelligence–powered scribes: a multisite study. JAMA (2026). https://doi.org/10.1001/jama.2026.2253   [Source record E003](../../evidence/SOURCES.md#e003).
