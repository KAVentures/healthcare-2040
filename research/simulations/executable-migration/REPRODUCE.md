# Reproduction and limitations

Run from the package directory:

    node model.mjs > reproduced-cardinality.json
    node resource-model.mjs > reproduced-resource.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-cardinality.json'],['resource-summary.json','reproduced-resource.json']])if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)"

Both standalone JavaScript functions executed during authoring. The committed model files were subsequently fetched and rerun in the JavaScript authoring runtime, reproducing their stored parsed JSON exactly. Eight documentation files, eleven package-local links, eight inline footnote uses and both canonical source IDs were structurally checked. Node commands were not separately executed under Node and repository CI was not awaited. Review the exact fixture domains, potential repeated contexts, bitset encoding, path and endpoint checks, union closure even with cycles, cardinality connectivity proof, multi-dimensional gates, and explicit atomicity assumption. Independently validate the feasible-state definition, reference traversal, proof and operational interpretation. The fixed-point references share the model's feasibility definitions and do not constitute independent scientific replication.

No real patient data, clinical deployment, physical rollback, clinical-effect estimate or production conformance follows.
