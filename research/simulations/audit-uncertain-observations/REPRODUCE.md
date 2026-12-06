# Reproduction and limitations

Run from the package directory:

    node model.mjs > reproduced-single.json
    node stratified-model.mjs > reproduced-stratified.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-single.json'],['stratified-summary.json','reproduced-stratified.json']])if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)"

The calculations executed in the JavaScript authoring runtime. Both committed model files were fetched and executed again, reproducing their stored parsed JSON exactly. New footnotes were checked against unique definitions and canonical evidence IDs. Node commands were not separately executed under Node and repository CI was not awaited. Hypergeometric tail tests use exact BigInt combinatorial weights; the stratified DP uses integer counts. Reference enumerations share the declared problem semantics, and the stratified reference shares the marginal tail inversion. They are algorithmic checks rather than independent replication.

Independent review checklist: verify mass conservation and inclusive tails; inspect the coverage proof and worst-case observation enumeration; review the latent-count and minimum-cost formulas; validate zero sample and full census; confirm the fixed-size design requirements, shared cap optimization and endpoint witnesses; assess probabilistic cap uncertainty, multiplicity, missing membership, reference error, eligibility and generalizability. No actual outcome observations, clinical effect, reviewer accuracy or production-conformance claims are made.
