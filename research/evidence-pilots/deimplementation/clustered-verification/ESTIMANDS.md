# Define the target before counting events

## Decision question

Compare C, AI-supported reform, with B, the same reform without AI. A separate conventional reform versus usual care comparison answers a different question. Assignment is not recorded uptake, a flag is not an episode, and a recorded diagnosis is not necessarily a clinically confirmed outcome.

## Fixed weights

Let cluster i contain n_i eligible episodes, with true binary event count Y_i. The cluster risk is X_i=Y_i/n_i. Freeze sizes before intervention, or establish that they are fixed and unaffected by assignment. If eligibility or cluster size can change because of the intervention, a fixed pre-intervention cohort, a different estimand, or an explicitly designed intercurrent-event strategy is required.

For a fixed arm, participant weighting uses w_i=n_i/sum(n_i). Cluster weighting uses w_i=1/K. The target under this laboratory's stochastic model is the weighted mean of cluster-level expected risks conditional on frozen sizes, not a population-wide randomization estimand. Larger clusters may have different risk, and the two targets can differ.[^hc-e553]

| Question | Proposed target | Limitation |
|---|---|---|
| Risk among eligible episodes | Participant-weighted | Dominant sites can govern precision |
| Average cluster risk | Equal-cluster-weighted | Small and large services receive equal weight |
| Average paired-service contrast | Equal-pair-weighted | Different from participant-weighted contrast |
| Size-weighted paired contrast | Frozen sum-of-pair-sizes weights | Not generally participant-average treatment effect |
| Geographic equity | Prespecified group-specific targets | Dependence and small denominators |

## Finite roster versus superpopulation

Observed finite-roster identification bounds require no statistical sampling assumption. A confidence envelope for a weighted expected risk assumes the independent-cluster stochastic model. Neither automatically establishes causation. Cluster randomized trials may need randomization inference, robust design-appropriate estimation or other methods, depending on actual design.[^hc-e547][^hc-e553]

## Protocol declarations

Record endpoint, follow-up, cohort eligibility, assignment unit, observation unit, dependence unit, weighting, causal contrast, handling of missing and misclassified outcomes, and analysis population. Distinguish exposure version from assignment. A claim cannot silently move from average clinic risk to average patient risk. Report both if scientifically useful, with an explicitly allocated confirmatory family.

## Worked distinction

A fictional clinic of 100 opportunities has risk .02; a clinic of 10 opportunities has risk .20. Equal-clinic average is .11. Participant-weighted average is 4/110, about .0364. Neither is an error; they answer different questions. Their difference does not itself imply inequity or a treatment effect.

A treatment change that benefits the larger clinic and harms the smaller can yield opposite signs under the two targets. This makes a predeclared estimand and group-specific safety monitoring essential in the proposed design.

## References

[^hc-e547]: Campbell MK, Piaggio G, Elbourne DR, Altman DG; CONSORT Group. CONSORT 2010 statement: extension to cluster randomised trials. BMJ. 2012;345:e5661. https://doi.org/10.1136/bmj.e5661 [E547](../../../../evidence/SOURCES.md#e547).

[^hc-e553]: Kahan BC et al. Estimands in cluster-randomized trials: choosing analyses that answer the right question. Int J Epidemiol. 2023;52(1):107–118. https://pubmed.ncbi.nlm.nih.gov/35834775/ [E553](../../../../evidence/SOURCES.md#e553).
