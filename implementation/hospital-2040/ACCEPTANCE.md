# Hospital implementation acceptance catalogue

Candidate nonclinical acceptance questions for synthetic or appropriately governed tests. Passing them does not establish clinical efficacy, safety or legal permission.

| ID | Scenario | Expected structural property |
|---|---|---|
| HOSP-01 | Context unavailable | Missing source remains explicit; no invented normal observation |
| HOSP-02 | Conflicting identity | Affected processing stops; accountable resolution |
| HOSP-03 | Preliminary result | Distinct from final and corrected status |
| HOSP-04 | Corrected result | Relevant open work identified for reviewed correction |
| HOSP-05 | Draft order | Not represented as authorized or performed |
| HOSP-06 | Lost acknowledgment | Unknown state retained; reconcile before retry |
| HOSP-07 | Duplicate event | No duplicate completion accounting |
| HOSP-08 | Physical bed unstaffed | Not counted as available staffed bed |
| HOSP-09 | Predicted capacity | Forecast distinguished from actual commitment |
| HOSP-10 | Receiving service unavailable | Transition not represented as complete |
| HOSP-11 | Patient declines digital route | Appropriate alternative remains visible |
| HOSP-12 | Staff shift changes | Outstanding work retains accountable ownership |
| HOSP-13 | Model unavailable | Approved alternative and pending work visible |
| HOSP-14 | Partial restoration | Recovery does not silently close outstanding work |
| HOSP-15 | Version change | Changed scope and affected dependencies reviewed |
| HOSP-16 | Queue grows downstream | Whole-pathway measurement exposes migration |
| HOSP-17 | Additional alerts | Actual response and burden measured separately |
| HOSP-18 | More findings | Confirmation and clinical consequences assessed |
| HOSP-19 | Released time | Actual destination recorded without double count |
| HOSP-20 | Incomplete evidence | Research-only status distinct from clinical permission |

For each case specify fixture, exact configuration, independent reference, observed result, deviations and reviewer. Include negative tests and actual service exercises where appropriate. This catalogue is not an executed acceptance suite. No live clinical system has been tested.

## Executable prototype companion

The [synthetic event auditor](traceability/README.md) checks declared transitions for identical replay, unresolved attempts, acknowledged ownership transfer, corrections and evidence-reference reuse. This is separate from the broader acceptance catalogue. Neither structural passing nor an externally declared reference establishes clinical safety or actual completion. No Python execution or live acceptance exercise is claimed.
