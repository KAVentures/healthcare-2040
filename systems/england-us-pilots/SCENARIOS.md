# Fictional challenge catalogue

Expected terminal recorded state at cutoff 40. Times are abstract, no actual clinical or regulatory intervals. Case assignments are invented, not random.

| Setting | Challenge | Expected state | Mechanism |
|---|---|---|---|
| england | advice-complete | verified-complete | Specialist advice acted upon, service delivered, independent completion. |
| england | referral-complete | verified-complete | Accepted referral, booking and service verified. |
| england | returned-alternative | verified-complete | Returned request, independent alternative and care verified. |
| england | advice-only | unresolved-mature | Specialist response without referrer action. |
| england | referral-booked | unresolved-mature | Booking is not delivered care. |
| england | more-info | unresolved-mature | Additional information requested without resubmission. |
| england | more-info-revised | verified-complete | Revised facts, distinct review, new request and completed care. |
| england | more-info-stale | unresolved-mature | Reusing unchanged revision after request for more information. |
| england | wrong-action | unresolved-mature | Advice response cannot be recorded as accepted referral. |
| england | unauthorized-conversion | unresolved-mature | Provider role attempts to record referrer action. |
| england | decline | declined | Patient choice retained in cohort. |
| england | unverified-service | unresolved-mature | Actual service claim lacks independent verification. |
| england | no-receipt | unresolved-mature | Unknown receipt blocks receiving decision. |
| england | late-record | verified-complete | Completion occurred within horizon but recorded late. |
| england | retracted | unresolved-mature | Previously verified completion later retracted. |
| england | invalidated | invalidated | Material configuration change after receipt. |
| england | no-approval | unresolved-mature | No exact review approval. |
| england | wrong-version | unresolved-mature | Draft under unregistered version. |
| england | expired-facts | unresolved-mature | Facts expired before submission. |
| england | unknown-retry | unresolved-mature | Unknown receipt does not permit duplicate new operation. |
| england | independent-negative | adjudicated-not-complete | Independent negative endpoint adjudication. |
| england | pending | pending | Horizon not reached. |
| us | approved-complete | verified-complete | Approval, booking, service and independently verified completion. |
| us | denied-alternative | verified-complete | Denied request followed by independently agreed alternative care. |
| us | approved-only | unresolved-mature | Approval without actual treatment. |
| us | denied-only | unresolved-mature | Denial without later resolution. |
| us | missing-denial-reason | unresolved-mature | Denial record lacks reason. |
| us | missing-expiry | unresolved-mature | Approval record lacks validity. |
| us | expired-approval | unresolved-mature | Expired authorization cannot establish booking eligibility in toy workflow. |
| us | appeal-pending | unresolved-mature | Appeal submission is not reversal. |
| us | appeal-upheld | unresolved-mature | Appeal decision upheld; no service. |
| us | appeal-reversed | verified-complete | Independent appeal reversal with validity, then delivered care. |
| us | appeal-same-actor | unresolved-mature | Same declared actor tries to adjudicate appeal. |
| us | appeal-without-denial | unresolved-mature | No denial to appeal in model. |
| us | more-info-revised | verified-complete | Additional information, new revision and approved request. |
| us | more-info-stale | unresolved-mature | Stale draft cannot be reused after information request. |
| us | unknown-retry | unresolved-mature | Unknown submission outcome blocks retry. |
| us | known-no-receipt-retry | verified-complete | Confirmed not-received event allows new submission with exact review. |
| us | withdrawn | withdrawn | Voluntary withdrawal remains separate. |
| us | revised-after-review | unresolved-mature | Revision changes after review, blocking submission. |
| us | late-record | verified-complete | Delayed closure recorded after maturity. |
| us | negative | adjudicated-not-complete | Independent negative endpoint. |
| us | wrong-receiver | unresolved-mature | Unqualified declared role asserts coverage decision. |
| us | retracted | unresolved-mature | Completion record retracted. |
| us | same-closure-actor | unresolved-mature | Care provider attempts independent closure. |
| us | invalidated | invalidated | Material scope invalidation blocks future action. |
| us | pending | pending | Not yet mature. |

These histories intentionally emphasize failure; proportions cannot be interpreted as incidence or effectiveness. See [model](MODEL.md). No source evidence, patient data or legal action is represented.
