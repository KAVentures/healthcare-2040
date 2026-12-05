# Reproduction and limitations

Run from the package directory with Node:

    node model.mjs > reproduced-state.json
    node future-kernel.mjs > reproduced-kernel.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-state.json'],['future-kernel-summary.json','reproduced-kernel.json']]){if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)}"

The state summary stores repeated configuration rows compactly while retaining every field and selected full-stress witness. Compare parsed JSON, not whitespace. Both models have no third-party dependencies. The calculation functions were executed in the authoring runtime; both source files were subsequently fetched from GitHub and re-executed in that runtime, reproducing their committed parsed JSON exactly. Eight documentation files, 11 package-local links, 7 inline footnote uses and both canonical evidence IDs were structurally checked. The Node commands were not separately executed under Node and repository CI was not awaited.

Independent reviewers should reconstruct all transitions and signatures, verify finite bounds and exact initial pending-message semantics, challenge the perfect receiving gate, atomic effect deduplication and actual-state closure oracle, replay false-cleanup traces, re-derive the future-union theorem, inspect all prefix checks and group bitset intersections, and verify source scope. Test reactivation, changing dependency, arbitrary delivery order, multiple concurrent recovery actors, crash between compensation and durable receipt, and actual clinical outcomes separately. No independent appraisal, production conformance or clinical authorization follows.
