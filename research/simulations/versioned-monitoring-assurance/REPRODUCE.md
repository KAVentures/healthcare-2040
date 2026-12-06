# Reproduction and limitations

Run from the package directory:

    node model.mjs > reproduced-looks.json
    node version-model.mjs > reproduced-versions.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-looks.json'],['version-summary.json','reproduced-versions.json']])if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)"

Both calculations were executed in the JavaScript authoring runtime. Both committed model files were fetched and executed again, reproducing their stored parsed JSON exactly. Relevant footnotes in the nine research, implementation and manuscript documents were checked against unique definitions and canonical evidence IDs. The Node commands were not separately run under Node and repository CI was not awaited. The independent small reference enumerates full binary paths but shares the precomputed acceptance bands; it cross-checks the absorbing probability evaluator rather than independently deriving calibration. The first attempted authoring execution stopped at an overly strong equality assertion under observation error; it committed no results. The corrected assertion checks the required inequality, plus equality when complete truthful observation is allowed and the stated error cap is zero.

Independent review should challenge integer tail calibration, support and absorption, path conservation, reflection symmetry, inversion of discrete candidate sets, compatibility of cap assumptions, simultaneous scope and conditional validity across adaptive audit streams. Verify source locators, practical evidence transfer, actual clinical and regulatory assumptions, and whether a different method is required for changing outcomes or nonrandom audit selection. Do not treat computational counts as empirical evidence.
