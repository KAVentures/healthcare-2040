# Mutual aid, custody and receiving-service accountability

Continuation of the [operational recovery frontier](../operational-recovery-frontier/README.md) and [correction accountability](../federated-correction-audit/README.md) laboratories. This fictional model tests whether cross-institutional mutual aid resolves inherited obligations rather than merely exporting a backlog. It is not a clinical transfer protocol, actual permission system, patient simulation, staffing estimate or deployment authorization.

## Mechanism

Two independent abstract institutions receive ordinary work. An outage at the source begins at tick 12, creating a fixed inherited obligation cohort. Each obligation must undergo reconciliation (two work units) followed by action (one work unit in a later tick). Source capacity is restricted during the outage. The recipient has separate ordinary arrivals and a finite shared staff budget; imported work is not free capacity. Source ordinary work always precedes inherited action and reconciliation. Recipient policies either give all ordinary work priority or reserve a floor for ordinary work before inherited action and reconciliation, then allocate any remainder to ordinary work. These are arithmetic comparisons, not clinical prioritization.

Only unreconciled inherited obligations can be dispatched. Dispatch removes the unit from the source stock and creates outbound transit, never a completion. After a fixed positive lag, the recipient accepts the unit only if the external permission is currently valid. A refusal enters return transit. Withdrawal also returns existing recipient review and action stocks, with unfinished reviewed work reset to reconciliation on return. The reset is a deliberately conservative fixture, not a medical instruction or legal interpretation. Completed obligations do not reopen. Every return arrives after a positive lag; no unit can be duplicated or silently dropped. The source retains the whole-cohort denominator. No transfer of ordinary work, identity matching, real clinical data, resource handoff certification or actual patient outcomes are represented.

Eight policies compare local-only, open dispatch, past-spare-capacity dispatch, bounded outstanding remote stock, and a combination, with different recipient work orders. Past-spare dispatch sees only unused capacity in the preceding tick and divides it by the stipulated three-unit full pathway requirement; it does not reserve future capacity. Bounded dispatch caps outstanding remote stock at one third of the original inherited cohort. Dispatch is allowed only during the source outage and under current permission. The model never treats a dispatch or admission acknowledgment as a completed obligation.

The full factorial crosses four ordinary demand patterns, eight three-level context axes and eight policies, with 128 ticks per run. 209,952 runs generate 26,873,856 period records and 183,708 matched policy comparisons. Every nonlocal policy is compared with local-only at identical context. The three-tick-lag comparison subset (61,236 records), all aggregate strata (756 records) and 12,288 selected detailed period records are committed; the entire grid is generated on demand. No probability distribution or empirical calibration is implied.

## Reproduction

    node research/simulations/mutual-aid-accountability/cli.mjs verify
    node research/simulations/mutual-aid-accountability/test_model.mjs
    node research/simulations/mutual-aid-accountability/cli.mjs summary steady
    node research/simulations/mutual-aid-accountability/cli.mjs trace steady
    node research/simulations/mutual-aid-accountability/cli.mjs comparison receiver-surge
    node research/simulations/mutual-aid-accountability/cli.mjs case steady/40/7/revoked/7/2/3/72/2 open-protected

403,539,287 explicit JavaScript consistency assertions executed across the exact model and named examples, including allocation reconstruction, authorization, custody conservation, transit, prior-spare dispatch, resource constraints and stage precedence. All full-grid periods were evaluated. Node filesystem reproduction and independent clinical/methodological appraisal remain outstanding. See [data dictionary](DATA.md), [results](RESULTS.md), [working note](../../working-papers/mutual-aid-accountability.md) and [protocol](../../protocols/mutual-aid-accountability.md).
