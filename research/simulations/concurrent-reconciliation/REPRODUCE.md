# Reproduction and independent review

Both models are standalone JavaScript with no third-party package dependencies. From this directory:

    node model.mjs > reproduced-concurrent.json
    node crash-windows.mjs > reproduced-crash.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-concurrent.json'],['crash-summary.json','reproduced-crash.json']]){if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)}"

The calculation functions were executed during authoring, then both committed source files were fetched from GitHub and re-executed in the JavaScript authoring runtime. Both reproduced the committed JSON exactly. Local package links, footnote definitions and canonical evidence IDs were also checked. The Node commands and entry points have not separately been executed in Node. No CI wait was requested.

The summaries retain all graph counts and shortest selected counterexamples for the full stress configurations. Each graph internally discovers and replays its own first counterexample per reachable predicate. Small crash graphs are additionally checked by unmemoized enumeration of every event trace using the same transition semantics.

Independent review checklist:

- Reconstruct both complete state vectors and the enabled-event relation.
- Verify signatures include every variable affecting future transitions and predicates.
- Recheck finite bounds and exhaustion, not a depth-cutoff claim.
- Independently replay the lease-transfer, stale-authorization, key-forgetting, reservation and effect-before-receipt examples.
- Derive each invariant by examining every effect and closure transition.
- Distinguish at-most-once safety from eventual completion, bounded retries and transient uncertainty.
- Challenge the assumed atomic effect/receipt operation and authoritative status observation.
- Challenge missing identity, payload, multi-intent, concurrent physical-effect, clock and resource assumptions.
- Verify reference locators and scope.
- Evaluate actual clinical relevance, human oversight and local authorization separately.

No independent appraisal, production conformance, distributed-system implementation, regulatory approval, clinical deployment or clinical outcome claim follows.
