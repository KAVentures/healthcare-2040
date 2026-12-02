# Fictional transaction and clinical outcome ledger

Research-only deterministic JavaScript replay, no real data, messages, clinical decisions, payer decisions, action authority or actual workflow integration. The two vocabularies deliberately distinguish English specialist advice from US prior authorization. No clinical timing or regulatory deadline is encoded.

## Reproduce

From repository root:

    node systems/england-us-pilots/test_ledger.mjs
    node systems/england-us-pilots/cli.mjs ledger 40
    node systems/england-us-pilots/cli.mjs ledger 20
    node systems/england-us-pilots/cli.mjs timeline

## State and provenance

A declared unique fictional roster preserves country, site, group, assigned arm, version, opening and maturity. Each event records unique ID, case, type, observed and recorded time, actor, role, declared evidence reference and version. These strings are not authentication, legal permission or verified clinical evidence. The model rejects structurally invalid histories; a disallowed business transition is recorded as blocked, not applied. Histories replay by recorded time, observed time and lexical ID. Same-time ordering is a toy convention, not distributed causal ordering.

The state machine binds an independently reviewed draft to current source revision and registered version; uncertain receipt is not a successful retry. An information request requires a new reviewed revision in this model. A subsequent source revision also blocks follow-through on the old operation in the toy model. A negative endpoint requires independent adjudication at the declared maturity horizon; earlier noncompletion is not conclusive. A clinical or coverage response is distinct from locally authorized action, actual service and independent closure. Country-specific roles are illustrative, not professional or legal authority.

| Event | Meaning | Important limitation |
|---|---|---|
| facts | Declared current verified input revision | Not actual data access |
| draft | Fictional preparation tied to revision | No clinical recommendation |
| review | Declared independent actor approval | Not authenticated |
| submit | Authorized simulation transition | No external action |
| receipt | Separate technical receipt | Not receiving review |
| decision | Specialist response or payer response | Not care |
| appeal | US fictional appeal filing | Not reversal |
| appeal-decision | US declared separate decision | No real appeal rule |
| action | Locally responsible actor's follow-through marker | Not treatment |
| service | Declared actual-service evidence | Not verified clinical benefit |
| closure | Independently declared verified/negative/retracted endpoint | Not external adjudication |
| choice | Decline or withdrawal, or retraction | Not legal consent determination |
| invalidate | Material-change block | No automatic restart |

The toy model uses a simplified validity marker for treatment booking; it does not determine legal coverage or deny medically necessary care. Actual service records remain distinct from financial permission. A provider response alone cannot establish clinical completion. A verified positive can later be retracted. Historical cutoffs use only information recorded by the cutoff.

## Results and limitations

47 deliberate fictional cases and 348 events; 22 England cases and 25 US cases. At cutoff 40, 21 and 24 respectively are mature. Five and six respectively have currently recorded verified completion; one per setting has declared negative adjudication. There are 25 blocked transitions in total. These deliberately constructed challenge counts are not incidence, efficacy or cross-country comparisons. Assignment labels are fictional.

The 5,407 adapted assertions passed on exact committed pure module and regression bodies executed in isolated JavaScript with module syntax removed and a simple equivalent assertion adapter. They include all expected terminal states, 43 historical cutoffs, prefix and reverse-order invariance, and denominator checks. Native Node/CI was not awaited. Independent reproduction and review remain necessary.

Logical completion ranges divide verified positives by the mature cohort and add all unknown states to the upper numerator. They assume the declared cohort and adjudications are correct; they are not sampling intervals, causal estimates or proof of equivalence. Choice, unknown and invalidation are retained; real endpoints may handle competing events differently.

## References

[Scenario suite](SCENARIOS.md), [ledger](ledger.mjs), [fixture](fixture.mjs), [regression tests](test_ledger.mjs), [protocol](PROTOCOL.md), [closed-loop prototype](../../implementation/deployment/closed-loop-contracts/README.md). No external empirical result asserted.
