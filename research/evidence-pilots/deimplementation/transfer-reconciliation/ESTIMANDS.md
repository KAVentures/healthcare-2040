# Preserve the original obligation

The research unit is a fictional eligible obligation, not a transfer message, referral, admission or necessarily a patient. A second referral attempt must not create another clinical denominator. The original source attribution and due window remain frozen for the simulation. A new or changed actual clinical indication requires independent clinical review, which is not modeled.

| Quantity | Denominator | Meaning |
|---|---|---|
| Clinical completion | All generated clinical obligations | Actual modeled work completed |
| Late clinical completion | All generated clinical obligations | Fictional due-window breach |
| Open clinical obligation | All generated clinical obligations | Incomplete at cutoff |
| Acceptance | Referral attempts | Not care |
| Departure | Accepted attempts | Not arrival |
| Arrival | Departed attempts | Not completion |
| Cancellation | Accepted attempts | Before departure |
| Interruption | Departed attempts | Transit failed in accounting model |
| Reconciliation | Interrupted attempts | Verified return-to-origin bookkeeping |
| Receiver displacement | Receiver-origin clinical obligations | Open or late work |
| Accessibility | Flagged original clinical obligations | Separate accounting group |

Do not sum attempts and obligations. A single obligation can have multiple attempts; a successful care completion is counted at most once. A transport interruption may require immediate clinical action in reality. The prototype represents an abstract failed process, not instructions to return or reroute a patient.

The study compares matched fictional traces under all policies, not causal outcomes. Evaluate actual clinical endpoint, severity, indication, patient preference and receiving-service ownership independently.
