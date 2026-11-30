# Continuous improvement without unreviewed clinical self-modification

A learning healthcare system should be able to benefit from model improvement rapidly. It should also distinguish the learning of a research system from an authorized clinical change.

## Learning loop

Collect permitted operational and patient outcome evidence; identify errors, omissions, unresolved actions, changed case mix and cost. Independently determine the failure mechanism. Propose a change to context, reasoning, verification, workflow, training or receiving service. Evaluate the candidate against the unchanged comparator and representative cases, including past failures and new holdouts. Document independent review and local authorization. Deploy only the approved configuration, monitor and retain an appropriate rollback and reconciliation path.

A correction to an output is not always ground truth. Clinician edits, patient reports and downstream records can be incomplete or mistaken. Avoid automatic training from all interactions. Define data rights, purpose, retention, consent/legal basis, privacy and review before using feedback.

## Change classes

- Documentation or interface change: test comprehension and state presentation; assess clinical impact.
- Model or prompt change: evaluate intended-use behavior, failure classes, latency and resource differences.
- Retrieval or source change: evaluate freshness, fidelity, interpretation and conflicting evidence.
- Tool or workflow change: evaluate authorization, execution, state and recovery.
- Population or scope expansion: new applicability and clinical evidence as required.

Do not assume these categories establish risk. A small change can alter consequential behavior. Reuse unchanged evidence only with documented rationale.

## Operational metrics

Time to detect, review and correct meaningful failures; actual incidence with exposure; overdue tasks; false alerts; review burden; outcome changes; ability to restore service; subgroup effects. Distinguish a fixed defect from an independently verified reduction in risk.

The desired future is rapid reviewed improvement, not an agent that autonomously modifies its clinical permissions or silently learns new treatment rules.
