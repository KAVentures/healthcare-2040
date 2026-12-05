# Reproduction and limitations

Run from the package directory:

    node model.mjs > reproduced.json
    node -e "const fs=require('fs');if(JSON.stringify(JSON.parse(fs.readFileSync('summary.json')))!==JSON.stringify(JSON.parse(fs.readFileSync('reproduced.json'))))process.exit(1)"

The calculation function was executed in the JavaScript authoring runtime; the committed source was then fetched and re-executed, reproducing the stored parsed JSON exactly. Six documentation files, 7 package-local links, 11 inline footnote uses and all four cited canonical evidence IDs were structurally checked. The Node commands were not separately executed under Node and repository CI was not awaited. The larger initial dynamic migration solver exceeded the execution limit before any files were committed; it was not used for these results.

Independent review checklist: reproduce all 255 supports, seven required masks and budgets zero through six; check unsigned bitsets including bit 31; re-derive latent fault transitions; verify observation branch grouping, exact stopping condition, budget decrease and witness replays; independently verify the persistent signature and one-erasure proofs; examine reference subgrid limitations; distinguish repeated computational contexts from samples; audit all evidence locators and their scope. The model assumes actual state fixed, at most one transient fault, one fixed persistent error, and an exactly truthful independent source at artificial cost two. It has no dynamic migration, clinical intervention, independently verified field outcome, or production conformance.

The reference recursion shares the defined observation relations but explicitly enumerates tuple states; it is an algorithmic cross-check and not independent scientific replication. No real-world clinical efficacy or safety follows.
