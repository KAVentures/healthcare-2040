# Reproduction and limitations

Run from the package directory:

    node model.mjs > reproduced-absolute.json
    node model.mjs --guarded > reproduced-guarded.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-absolute.json'],['guarded-summary.json','reproduced-guarded.json']])if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)"

The calculation functions executed in the authoring runtime. The shared engine was re-executed with both architectures and the original absolute-command result reproduced exactly after the guarded extension. The final committed shared engine was then fetched and both architecture results reproduced exactly in the authoring runtime. Seven documentation files, 9 local package links, 8 inline footnote uses and all four canonical evidence IDs were structurally checked. Node commands were not separately executed under Node and repository CI was not awaited. The reference enumerates explicit state sets and partial results using a separate implementation of the recursion and gates; it shares fixtures and definitions.

Independent review should challenge support completeness, observation branch grouping, the known budget assumption, absence of false success, lock and prohibition definitions, exact current-state guard, reliable query, partial transition semantics, lack of within-slot subeffect checks, absolute convergence and actual resource/coverage meaning. Check every source locator and its stated appraisal limits. The two runs deliberately reuse the same fixture bank. No clinical deployment, independent mathematical replication, actual clinical outcome or production conformance follows.
