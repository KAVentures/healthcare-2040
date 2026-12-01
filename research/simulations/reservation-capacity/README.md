# Receiving-service capacity reservations and mutual-aid frontier

**Research prototype, 1 December 2026.** This synthetic laboratory extends the [mutual-aid accountability](../mutual-aid-accountability/README.md) and [operational recovery](../operational-recovery-frontier/README.md) models. It is not a forecast, medical priority policy, actual scheduling algorithm for clinical use, or a recommendation about staff capacity.

## Research question

Compare an actual receiving-service reservation plan against open dispatch and dispatch based on previously observed spare capacity. Can a plan improve whole-cohort completion without worsening ordinary service, including when a recipient experiences a demand surge, loss of capacity, or changing authorization?

## Model

There are three fictional service sites. One source experiences a temporary interruption and inherits a cohort requiring review (two resource units) and later final action (one unit). Two receiving services have their own ordinary demand and budget. Only unreconciled obligations can be sent. Dispatch, acceptance, review, final action and return are distinct, and transfers have positive travel lag. Work cannot disappear by moving between organizations. Revocation causes unfinished accepted work to return, with review reset under the fictional rule; this is not a legal or clinical handling instruction.

At dispatch a reservation policy books two units in the intended review period and one in the next period for action, subject to the receiver's **nominal** capacity less a fixed ordinary-demand forecast. It sees neither future realized arrivals nor future shock states. Ordinary-first policies process ordinary jobs before inherited work; floor policies process a fixed ordinary floor then inherited work and remaining ordinary work; inherited-first policies process inherited work before ordinary work. The source always processes ordinary work first. Actual resource spending is constrained by realized capacity. A reservation is a plan, not an assurance of service or a right to override ordinary care. Delayed plans may be processed after the target period. A refusal or recall releases the plan. No external data or actual patient outcomes are used.

Six policies: local-only; open-protected; past-spare-protected; reservation-first; reservation-protected; reservation-ordinary-first. Open dispatch is capped at four requests per receiver per tick, past-spare additionally uses the prior unused resource units divided by three. Reserved dispatch also respects the plan calendar. Recipient choice minimizes outstanding remote work, with deterministic tie breaking. These are comparison policies, not optimized or clinically approved allocation rules.

## Reproduce

    node research/simulations/reservation-capacity/cli.mjs verify
    node research/simulations/reservation-capacity/test_model.mjs
    node research/simulations/reservation-capacity/cli.mjs example
    node research/simulations/reservation-capacity/cli.mjs case reservation-ordinary-first

The committed summary comes from the exact pure JavaScript model executed during authoring: 576 contexts, 3,456 runs, 221,184 periods and 2,880 matched comparisons against local-only. There were 3,347,754 explicit in-model consistency assertions. The filesystem CLI and named test file have not yet been executed independently.

## Interpretation

See [results](RESULTS.md), [data dictionary](DATA.md), [working note](../../working-papers/reservation-capacity-frontier.md), and [research protocol](../../protocols/reservation-capacity-frontier.md). The context grid is an enumeration, not a population distribution. Policy counts are not estimated probabilities, rankings for actual systems, or evidence that these work orders should be implemented. Both ordinary completion counts and backlog exposure are necessary to interpret this example. Actual clinical appropriateness, age-specific risk, staff roles and costs, deadlines, individual waiting, legal authority and unequal access remain outside the model.

## References

The design is a continuation of Healthcare 2040's own [mutual-aid working note](../../working-papers/mutual-aid-accountability.md) and [research protocol](../../protocols/mutual-aid-accountability.md). The numerical claims are derived from the committed [model](model.mjs) and [summary](summary.json), not from external empirical studies. No external effect estimate is asserted.
