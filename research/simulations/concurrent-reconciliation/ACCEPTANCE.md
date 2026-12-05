# Adversarial acceptance catalogue for future silent evaluation

These are proposed falsification cases, not tests of a deployed service. Use fictional identifiers and synthetic effects. A clinical action must not be used as a destructive test fixture.

| ID | Fault or ambiguity | Expected evidence or diagnostic |
|---|---|---|
| CR-01 | Two actors read the same incomplete record | Demonstrate a receiving-boundary duplicate guard or document unresolved risk |
| CR-02 | First actor's lease expires after dispatch | Replay late delivery; current effect authorization must be verified |
| CR-03 | Cancellation occurs after dispatch, before effect | Distinguish cancellation time, receiving validation and actual effect |
| CR-04 | First effect succeeds, response is lost | Same intent's retry must not silently produce a new effect |
| CR-05 | Ownership transfer generates a new epoch | Demonstrate stable intent identity across epochs |
| CR-06 | Dedup receipt forgotten while old requests remain possible | Test supported retention horizon and out-of-horizon rejection/reconciliation |
| CR-07 | Dispatch succeeds but request is lost before effect | No closure credit solely from sending |
| CR-08 | Durable reservation, crash before effect | Reservation must not serve as confirmed effect evidence |
| CR-09 | Effect happens, crash before durable receipt | Explicitly test whether actual effect can be independently established |
| CR-10 | Repeated receipt arrives after later cancellation | Preserve historic effect evidence separately from current authorization |
| CR-11 | Stable key reused with changed payload | Demonstrate conflict handling and explicit new-intent review |
| CR-12 | Two distinct obligations share similar payload | Verify no false deduplication or wrong-patient/obligation linkage |
| CR-13 | Receiver reports success but downstream action incomplete | Do not equate digital receipt with completed care |
| CR-14 | Receipt is unavailable and attempts exhausted | Preserve unknown status, accountable owner and conventional escalation |
| CR-15 | Perfect-status assumption replaced by stale or wrong record | Test check/use race, source provenance and independent confirmation |
| CR-16 | Independent receiving owner unavailable | Report missing evidence; do not silently assume capacity or completion |
| CR-17 | Real repeat is independently clinically indicated | Distinguish new authorization from retry of old immutable intent |
| CR-18 | Coordinator and receiver disagree on current epoch | Verify authority/fault assumption and avoid unjustified fence guarantee |
| CR-19 | Partial side effects or multiple external recipients | Explicitly model each effect and reconciliation; single-counter proof not applicable |
| CR-20 | Data correction changes obligation linkage | Retain history, authorized correction and independent outcome review |

CR-01 through CR-09 and CR-14 have related mechanisms in the bounded models. CR-10 through CR-20 include substantial behaviors not modeled in full. These entries are future field-evaluation requirements or questions, not evidence that an implementation passes them.

## Evidence template

Case ID; synthetic obligation and intent IDs; receiver contract/version; expected semantics; original and updated authorization; all attempt and effect timestamps; actual independent effect evidence; observed receipt; outcome status; any unresolved owner; ordinary-service impact; reviewer; reproduction artifact; limitation; disposition.

A passing digital invariant test is only one item in a larger safety and governance dossier. The proposed tests are not clinical prioritization, medical advice, regulatory approval or proof of patient benefit.
