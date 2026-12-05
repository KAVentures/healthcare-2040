# Reproduction and independent review

Three standalone JavaScript entry points have no third-party package dependencies. From this directory:

    node model.mjs > reproduced-workflow.json
    node compensation.mjs > reproduced-compensation.json
    node kernel.mjs > reproduced-kernel.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-workflow.json'],['compensation-summary.json','reproduced-compensation.json'],['kernel-summary.json','reproduced-kernel.json']]){if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)}"

The calculation functions were executed during authoring, then all three committed source files were fetched from GitHub and re-executed in the JavaScript authoring runtime. Each reproduced its committed JSON exactly. Ten documentation files, fifteen package-local links, eighteen inline footnote uses and all four cited canonical evidence IDs were structurally checked. The Node entry points and shell reproduction commands were not separately executed under Node. No CI wait was requested.

The summaries retain configuration or factor strata and selected witnesses. The forward explorer checks reachable finite states rather than a probability sample. The compensation calculation uses a finite fixed history, successful compensation and synthetic budgets. The kernel verifies all topologically ordered four-vertex edge sets, every nonempty support of prerequisite-closed histories and every irreversible mask; it uses a representative history for intermediate execution replay and a universal reference for set feasibility.

## Independent review checklist

- Reconstruct enabled transitions and confirm complete state signatures.
- Check receipt soundness, per-step atomic dedup assumption and gate timing.
- Recheck false-closure, prerequisite and cancellation witnesses.
- Challenge perfect authoritative status, absence of late state changes and successful compensation assumptions.
- Verify initial histories are prerequisite-closed and all compensation costs are charged.
- Re-derive the universal local edge gate and greatest-set proof.
- Check that irreversibility, history retention and active state are distinct.
- Confirm the exhaustive reference filters all histories rather than one favorable state.
- Verify reverse-topological replay and its stated representative coverage.
- Check observation erasure is not mistaken for negative evidence.
- Audit all source identities, scope and retrieval limits.
- Assess clinical relevance, real receiving capabilities and local governance independently.

No independent mathematical novelty, clinical validation, production conformance or legal authorization follows.
