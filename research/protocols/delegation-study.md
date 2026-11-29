# Protocol concept: exception-based delegation and human review

Draft for #7 and #18. No clinical deployment approval or registered protocol implied.

## Question

For a narrowly defined task, does a validated bounded action architecture with independent monitoring and escalation improve net outcomes relative to conventional practice and review-all assistance? Evaluate actual error reduction rather than assuming a human reviewer or another AI will always identify a failure.

## Stages

1. Define task scope, permissions, exclusions, affected patients, actual current-care comparator, severity taxonomy, acceptable risk based on clinical and patient input, and accountable owner.
2. Conduct offline evaluation using representative and stress cases. Compare conventional, assistive, independent-parallel, review-all and monitored delegation configurations as appropriate. Do not expose patients to deliberately incorrect output.
3. Measure generator failures, monitor detection conditional on failure, reviewer correction and error introduction, escalations, unresolved cases, timeliness, false alerts, patient/worker burden and subgroup performance.
4. Where authorized, conduct silent prospective evaluation, comparing generated and actual actions without affecting care.
5. Only after independent review and required approvals, test a limited live workflow with safe rollback, prospective evaluation and incident management.
6. Expand only within evidence-supported scope. Repeat after model, tool, population or workflow changes.

## Analysis

Prespecify unit of exposure and severe-event definitions. Report per-action and per-episode outcomes; multiple actions can accumulate risk. Use representative naturalistic errors and separately report stress-test results. Account for clustered cases, correlated model failures, human learning and alert fatigue. Compare total resource costs and clinical benefit; do not claim equivalence based on a nonsignificant difference.

A model's confidence score is not a valid escalation mechanism without calibration. Verify actual escalation availability and completion. Assess whether patients can opt for an appropriate human pathway, and whether errors are contestable and reversible.

## Success and failure

Success is a demonstrated improvement in prespecified utility or access with acceptable clinical outcomes and harm uncertainty under local constraints, not maximizing the number of delegated tasks. Failure conditions include unacceptable severe errors, unhandled exceptions, poor subgroup performance, unavailable human fallback, excessive false alarms, compromised security or a lack of meaningful benefit.
