# Independent verification and reproducible research

A proposed research quality framework. Not a certification or clinical safety standard.

## Four layers

**Provenance:** establish the source version, dataset origin and authorized scope, environment, code revision and complete attempt history. For literature verify actual source locators, study families, reported outcomes and contrary evidence.

**Reproduction:** rerun the analysis in an appropriately controlled environment. Confirm the outputs, numerical stability, random seeds where relevant, dependency versions and necessary resources. Reproduction of the same error is possible.

**Independent scientific review:** assess the question, methods, assumptions, identification, statistical analysis, limitations, selection and interpretation. Use reviewers with appropriate expertise and disclose conflicts. A second model can help find discrepancies but does not establish independent accountability.

**External validation:** use independently collected or held-out information, a suitable prospective study or an appropriate replication. A result validated in another cohort is not automatically a clinical benefit or transferable everywhere.

## Claim-specific checks

Mathematical claims require definitions, assumptions, proof and edge cases. Computational results require execution, data provenance, comparator and tests. Clinical predictions require representative validation, calibration, relevant outcomes and error consequences. Causal claims require appropriate identification and sensitivity. Novelty requires literature assessment. Clinical effectiveness requires evidence suited to the decision.

## Holdout management

Maintain separate development and confirmation artifacts. Restrict access to confirmation outcomes during optimization where feasible. Record leakage, repeated queries, post hoc endpoint changes and analysis revisions. Do not call a result independently validated if the same data selected the candidate and confirmed it. Record all submitted candidates and the selection process.

## Rejection is productive

A verifier can identify a wrong conclusion, insufficient evidence, incompatible methods or no novelty. Record it. Correct the research register and any dependent manuscripts, recommendations or workflow proposals. A failed result can prevent wasted implementation.

## Boundaries

A successful research result does not authorize diagnosis, prescribing, intervention, clinical trial enrollment or biological experimentation. Actual institutions determine applicable permissions. No protected data or operational private credentials in public artifacts.
