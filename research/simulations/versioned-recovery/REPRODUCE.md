# Reproduction and limitations

Run from the package directory:

    node model.mjs > reproduced-state.json
    node migration.mjs > reproduced-migration.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-state.json'],['migration-summary.json','reproduced-migration.json']]){if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)}"

Both entry points are standalone JavaScript. Stored repeated rows are compacted without changing parsed content. Both calculations executed in the authoring runtime. The committed migration source was fetched and re-executed, reproducing its stored parsed JSON exactly. The state summary was fetched and its 128 configuration rows independently summed, matching the headline totals; the large state exploration was not separately rerun. Eight documentation files, eleven package-local links, thirteen inline footnote uses and all three cited canonical evidence IDs were structurally checked. The Node commands were not separately executed under Node and repository CI was not awaited. The state explorer's largest configuration is computationally substantial; memory use and wall time depend on runtime.

Review independently: state signatures and event bounds; loss branching; generation and contract version distinction; key identity assumptions; redundant fenced-key comparator; historical versus current predicates; contract-update invalidity; common topological order; extrema proofs; locked/forbidden constraint enumeration; endpoint feasibility versus executable migration; actual clinical outcome and source scope. Neither model includes real clinical operations, arbitrary concurrent contract revisions, physical irreversibility, resource feasibility or an actual distributed migration protocol.
