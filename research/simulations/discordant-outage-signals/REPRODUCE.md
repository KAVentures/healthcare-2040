# Reproduction and independent review

Both models are standalone JavaScript without third-party dependencies. From this directory:

    node model.mjs > reproduced-discordance.json
    node admission.mjs > reproduced-admission.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-discordance.json'],['admission-summary.json','reproduced-admission.json']]){if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)}"

The calculation functions were executed and the resulting JSON committed during authoring. These commands and the Node wrappers were not separately executed under Node. No repository CI wait was requested.

The summaries retain all declared factor strata and selected examples. They do not contain real patient data. Computational counts are not independent samples and must not be presented as clinical evidence.

Review independently:
- the complete 729-policy domain, preparation and eligibility constraints;
- the explicit combined-fault signal ambiguity convention;
- the nested information-support and arbitrary-blind equality proof;
- raw reference coverage and witness replay;
- the stronger information assumption for admission;
- the conditional strict-versus-guard dominance argument;
- the difference between rejection, execution and independently completed care;
- the stale-capacity stress rule and limits of its interpretation;
- source locators, scope and lack of independent appraisal.

The second reference shares a guard evaluator with the main optimization, and neither uses independently collected data. A separately implemented external mathematical audit and field validation would be needed before drawing operational conclusions. No clinical deployment authority follows.
