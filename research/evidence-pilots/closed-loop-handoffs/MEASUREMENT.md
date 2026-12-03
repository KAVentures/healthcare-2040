# Measurement and analysis specification

Proposed local measurement standard; no thresholds are presented as clinically validated.

## Units

An eligible episode begins at the locally defined transition decision, not at successful transmission. A patient may have many episodes; one episode may have multiple fact records and task records. A task represents a distinct clinically adjudicated required action or necessary decision, with explicit indication and deadline. A message, note, click, delivery acknowledgment and task are different units. Multiple messages can refer to one task. Multiple raters can assess one record. Keep keys and denominator metadata for every aggregation.

## Error taxonomy

| Class | Definition | Example of evidence required |
|---|---|---|
| Omission | Material required fact/task absent | Contemporaneous independent rubric |
| False addition | Material assertion unsupported or contradicted | Source and adjudicator rationale |
| Stale fact | Previously true information no longer current | Time and material-change evidence |
| Lost uncertainty | Conditional interpretation presented as settled | Original uncertainty and revised statement |
| Wrong identity | Fact attached to wrong patient, episode or source | Approved linkage verification |
| Wrong destination | Receiving channel lacks responsibility or capability | Routing and service record |
| Failed understanding | Recipient's interpretation materially differs | Independent clarification assessment |
| Unaccepted ownership | No responsible receiver has accepted task | Both sender and receiver records |
| Delayed necessary work | Appropriate completion after approved deadline | Time-stamped action and approved target |
| Incorrect completion | Action does not satisfy indication | Independent clinical adjudication |
| False closure | Workflow status complete without supporting evidence | Closure and underlying care record |
| Missing outcome | Necessary evidence inaccessible or unavailable | Ascertainment log, not assumed negative |

Record severity and potential harm separately from realized harm. A correction before action can mitigate risk but does not erase the originating defect; record detection stage, correction latency and remaining uncertainty. A later clinically appropriate cancellation is not a missed action if independently verified and documented. A duplicate notification is not necessarily a duplicate task after context changes.

## Quantities and reporting

Use risk per patient, rate per episode, proportion per task and rate per staff-hour only where the numerator corresponds to the denominator. For repeated events, report distinct patients and events. For weighted audit samples, retain inclusion probabilities and design-aware variance. For severity strata, display counts and intervals; never average away a serious signal. Use finite-sample and cluster-aware uncertainty. For possible omissions, independently search unflagged episodes rather than counting only the AI's extracted tasks. For missingness, if N eligible units, k verified adverse outcomes and m unobserved units, the logical risk interval is [k/N,(k+m)/N], assuming verified classifications are correct. It is not a statistical confidence interval.

For process and time outcomes, report full observation windows, median, relevant quantiles and unresolved counts. Restrict on-time assessment to prespecified deadlines; do not substitute a mean delay for tail risk. For satisfaction and activation, record instruments, invitations, responses, missingness and timing. Activation, factual understanding and later action are separate endpoints.

## Economic accounting

Record gross sending time avoided, sending review, receiver reading/clarification, rework, escalation, restoration, training, technical operations and additional follow-up. Value time by actual constrained role, not an undifferentiated average if roles cannot substitute. Distinguish capacity released from capacity redeployed and patient benefit. A transfer that saves sending minutes but increases receiving work may still be worthwhile if necessary care improves, but neither a gross saving nor a new burden is sufficient to conclude value. Compare with simple structured process improvement.

## Proposed data quality checks

- Every task belongs to one eligible episode and every count has a declared unit.
- Unknown indication, patient preference and source access are valid explicit states.
- Receiver acceptance cannot precede transfer creation; time anomalies require review, not silent deletion.
- Material changes invalidate stale closure assertions and produce lineage.
- Completed actions require supporting evidence or explicit unknown verification.
- Unflagged audit records retain their sampling weights.
- All arms use the same outcome rubric and observation windows.
- Missing tasks, rejected transfers and unlinked outcomes remain visible.
- Aggregate tables reconcile to eligible units; subgroup totals disclose overlaps.
- Corrections retain prior values, authorizing role, timestamp and reason.

The specification is intended to make endpoints reproducible, not to imply that the proposed study is already validated.
