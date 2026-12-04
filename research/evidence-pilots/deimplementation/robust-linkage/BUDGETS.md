# Four explicit deterministic error budgets

The budget vector (g,c,a,r) bounds four different counts.

| Budget | One unit means | Does not mean |
|---|---|---|
| g | Selected true pair absent from candidate edge set | Any missed patient outside universe |
| c | Asserted confirmed pair absent from selected true matching | All optional unselected edges are false matches |
| a | Observed determinate affected assertion disagrees with latent affected state | All unknown labels are incorrect |
| r | Observed R assertion disagrees with latent actual recovered state | Missing R label proves no care |

A record labeled R with latent N consumes both a and r. This is intentional overlapping accounting, not an assumption that errors are independent or an estimate of distinct erroneous records. R with latent A consumes only r. A with latent R consumes neither. U consumes neither for any latent state. Multiple records of one entity can each consume record-level budget.

Every true matching is a partial one-to-one matching of the complete bipartite graph. An absent candidate edge is allowed only at a g cost. Every supplied confirmed edge is disjoint and present in the candidate graph; omitting it costs c exactly once. Optional candidate edges do not assert identity. Budget constraints apply jointly to the entire world.

These budgets are maximum counts, not fitted rates or random variables. A world compatible with larger budgets need not be plausible. Independent evidence may justify a particular vector, or may not. Prespecify and disclose the rationale, frame and uncertainty for every component. If no defensible budget is available, show the limitation and withhold the resulting assurance claim. No automatic clinical merge or clinical decision follows.