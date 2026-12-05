# Reproduction and limitations

Run from the package directory:

    node model.mjs > reproduced-scenarios.json
    node stutter.mjs > reproduced-stutter.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-scenarios.json'],['stutter-summary.json','reproduced-stutter.json']])if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)"

Both standalone JavaScript functions executed during authoring. Subsequently, both committed source files were fetched and rerun in the JavaScript authoring runtime, reproducing their stored parsed JSON exactly. Seven documentation files, ten package-local links, fourteen inline footnote uses and all four cited canonical evidence IDs were structurally checked. Node commands were not separately executed under Node and repository CI was not awaited. Summaries retain factor strata and selected complete policy witnesses. The scenario reference recomputes resource inequalities but shares the partition definition; the interruption reference uses a backward table and shares fixture definitions. Neither is independent scientific replication.

Independent review: verify initial-state and fixture domains, repeated-factor constructions, scenario support and nonanticipativity, terminal conditions and memoization, witness replay, stutter and activation assumptions, overlap demand versus continuous coverage, extension inclusion, reference cross-checks, citation scope and real clinical applicability. Challenge partial completion, ambiguous effects, independently stale information, activation failure, dynamic authority, repeated and common-cause faults, non-additive resources, actual patient outcomes and qualified local constraints. No clinical deployment, independent appraisal or production conformance follows.
