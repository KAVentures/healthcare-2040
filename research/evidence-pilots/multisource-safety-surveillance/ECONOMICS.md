# Economic and operational evaluation

Proposed cost and capacity framework, not a forecast or economic effect estimate. The relevant comparison is existing approved care, conventional multisource reform, and the same reform plus AI assistance.

## Resource ledger

For each role and service measure baseline incident intake, linkage, source retrieval, adjudication, response, patient communication, corrective action, independent reference sampling, training, technical operations and rework. Distinguish staff time saved from time redeployed and monetary budget changes. Include new burden on receiving clinicians, patient effort, and displaced unrelated work. Do not value false-positive alerts as prevented events. Do not assign prevented-event value from detection yield.

Let C_setup denote initial fixed implementation cost, C_operating recurrent cost, and C_review sum over actual review tasks times role-specific resource price. Add restoration and corrective-action costs, opportunity cost of verification and any additional clinical response. The incremental cost of C versus B is the difference of all these categories over a common window. Negative net cost does not establish clinical benefit. Use patient-relevant outcomes independently assessed for cost-effectiveness and assess distribution across groups and institutions.

## Capacity constraint

A protected independent reference sample requires real review capacity. If capacity is R and reference allocation V, candidate queue capacity cannot exceed R−V unless additional resources are measured. An AI tool may increase candidate yield while increasing false-positive load; estimate throughput and backlog rather than assuming each candidate is free. Protect urgent response even when routine verification is delayed. Count time for reconciliation and correction. If queue overload causes unrelated care to be delayed, that is a balancing outcome, not a hidden savings.

## Evaluation table

| Quantity | Unit | Source |
|---|---|---|
| Eligible opportunities | episodes/person-time | independently reconciled frame |
| Candidate signals | distinct and raw counts | source ledger |
| Verified events | event and episode counts | independent review |
| Adjudication minutes | role-minutes | approved measurement |
| Restoration minutes | role-minutes | care pathway record |
| Review backlog | unresolved items and age | queue record |
| Redeployed capacity | actual role-hours used | receiving service |
| Patient outcome | clinically specified endpoint | independent reference sample |
| Direct cost | currency and price year | verified local cost inputs |
| Distribution | role/service/access group | approved aggregate analysis |

## Sensitivity

Vary event prevalence, source dependence, false-positive rate, independent verification capacity, review cost, urgent demand, recurrence effect, patient access, and intervention fidelity. Use measured values where possible and label unknown values. Compare conventional reform and no expansion, not just alternative AI models. Report opportunity costs and uncertainty. Do not treat generated scenario counts as empirical probabilities or monetize assumed prevented harm. The model in this package uses normalized work only and does not produce a cost-effectiveness ratio.
