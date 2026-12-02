# Local measurement dictionary

Proposed fields for an independently reviewed local study, not a clinical data specification, coverage contract or legal authority. No real records belong in this repository. For each field document exact definition, version, locally authorized source, purpose, access, owner, unit, missingness and independent reviewer.

| Field | Unit | Source to verify | Distinction / failure |
|---|---|---|---|
| Source cohort key | Episode | Independent source frame | Duplicated or omitted cases |
| Eligibility | Episode | Independent clinical review | Unknown vs ineligible |
| Applicable pathway | Episode | Local clinical scope | Advice/referral vs other |
| Applicable payer/plan | Episode | Verified plan and contract | Unknown plan or requirement |
| Service scope | Episode | Actual clinical decision | Drug vs non-drug distinction |
| Opening event | Episode | Prespecified source | Inconsistent time zero |
| Assigned arm | Allocation unit | Frozen protocol | Crossover vs assignment |
| Exposure | Episode | Actual use and version | Nonuse or unknown |
| Source version | Fact/record | Authorized provenance | Changed or stale |
| Draft key | Request | Local workflow record | Duplicate or obsolete draft |
| Independent approval | Request/version | Verified reviewing actor | Denied, expired, self-review |
| Operation key | Submission | Actual transaction log | Unknown outcome or duplicate |
| Receipt | Request | Independent receiver evidence | Sent vs received |
| Decision type | Request | Authorized responder | Missing, returned, denied, approved |
| Decision reason | Request | Authorized record | Missing or disputed |
| Validity | Authorization | Actual authorized rule/record | Expired or uncertain |
| Additional information | Request | Receiver response | New facts vs repeated submission |
| Revision | Request | Source and review | Stale review |
| Appeal | Request | Actual authorized filing | Filing vs adjudication |
| Appeal decision | Request | Independent authorized source | Upheld, reversed, unknown |
| Referrer action | Episode | Responsible clinician | Response without action |
| Booking | Episode | Actual receiving service | Planned vs confirmed |
| Receiving service | Episode | Independent record | Accepted vs delivered |
| Appropriate alternative | Episode | Clinical adjudication | Administrative workaround only |
| Clinical endpoint | Episode | Independent review | Verified positive/negative, retracted, unknown |
| Outcome horizon | Endpoint | Prospective definition | Changed post hoc |
| Observed time | Event | Source evidence | Timing uncertainty |
| Recorded time | Event | Audit evidence | Late or missing data |
| Patient choice | Episode | Accessible independent record | Noncontact vs decline |
| Patient burden | Person/episode | Voluntary accessible measure | Selective response |
| Clinical harms | Episode/event | Independent review | Missing attribution/severity |
| Staff active work | Role-shift | Time observation | Overlap or unpaid work |
| Reviewer work | Role-shift | Actual review logs | Exception burden |
| Receiving capacity | Resource-period | Staffed service evidence | Contracted not actual |
| Ordinary demand | Resource-period | Baseline service | Displacement |
| Local cash flow | Actor-period | Accounting | Revenue shift vs resources |
| Actual resource cost | Actor-period | Finance/time data | Omitted costs |
| Outage and fallback | Service-period | Independent incident log | Attempt vs actual recovery |
| Access subgroup | Prespecified group | Lawful measure | Sparse cells or missingness |
| Corrected record | Event/version | Authorized source and recipient | Unpropagated correction |
| Local authority | Intended use/version | Actual decision record | Expiry/material change |
| Independent review | Claim/endpoint | Reviewer record | Conflicts and disagreement |

No single cross-provider identifier, interface, permission, plan or country is assumed. The fictional ledger omits many of these fields and is not an implementation of this dictionary. Real study data should remain in authorized local systems with privacy, minimization, retention, access and disclosure safeguards.

## References

[Comparative protocol](PROTOCOL.md), [local England dossier](ENGLAND.md), [US dossier](UNITED_STATES.md), [source check](SOURCE_CHECK.md). Project proposal, not an external empirical claim.
