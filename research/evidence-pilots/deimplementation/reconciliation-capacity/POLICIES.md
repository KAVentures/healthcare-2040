# Candidate resource allocation policies

| Mode | Dispatch ordering |
|---|---|
| review-first | Review, access review, recovery, ordinary work |
| ordinary-first | Ordinary work, review, access review, recovery |
| protected | Ordinary, existing recovery, access review, review, newly generated recovery; discretionary review blocked by earlier unresolved clinical work |
| reserved-access | Same protected order but initially serve at most one access review, then ordinary review, then remaining access review |
| surge-protected | Protected ordering with independent extra clinician capacity after interruption |

The first comparator intentionally permits discretionary review to displace ordinary work; it is not an admissible clinical rule. The protected modes prioritize ordinary work over already identified recovery in this abstract accounting exercise. Actual clinical urgency may require a different order. No fictional policy is a clinical triage instruction.

The reserved-access label denotes a limited initial access-service allocation, not a guarantee of total protected access coverage. It can reduce or increase access queue completion depending on capacity. A real accessibility requirement must be defined and staffed independently.

All modes receive identical external arrivals and base capacities. Surge-protected adds resources and is therefore a resource-plus-policy comparison, not a pure scheduling comparison. Unknown evidence remains open; completing the administrative review cannot prove absence of harm. The study compares computational scenarios, not actual clinical effectiveness.