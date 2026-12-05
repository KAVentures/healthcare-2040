# Reproduction and limitations

Run from the package directory:

    node model.mjs > reproduced-paired.json
    node missing-model.mjs > reproduced-missing.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-paired.json'],['missing-summary.json','reproduced-missing.json']])if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)"

The two calculations ran in the JavaScript authoring runtime. Both committed model files were fetched and executed again, reproducing their stored parsed JSON exactly. New footnotes were checked against unique definitions and canonical evidence IDs. Node commands were not separately executed under Node, and repository CI was not awaited. The direct references enumerate latent counts rather than using the optimizing formulas or dynamic programming, but share the same declared binary endpoint and error-cap definitions. They do not constitute independent scientific replication.

Independent review checklist: validate error counts and monotone endpoints; examine empty and infeasible cohorts; prove disagreement-budget feasibility and fixed-r extrema; inspect DP state sufficiency, missing-review semantics, complete-pair reduction, cap scope and resource limits; assess actual reference quality, sampling, outcome definition, dependent errors, multiple groups and privacy. No individual attribute inference or clinical deployment follows. No actual reviewer-error parameter or clinical outcome is provided.
