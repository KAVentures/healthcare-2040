# Synthetic assurance mathematics

Research prototype for #2 and #18. Pure Python standard library. No clinical inputs, empirical safety estimates or validated decision rules. Models are not execution-tested in this session.

    python research/simulations/assurance/model.py
    python -m unittest discover -s research/simulations/assurance -p 'test_*.py'

## Conditional verification model

Define p = generator failure probability. For a generator failure, d = probability the monitor detects it, c = probability detected failure is successfully corrected before harm, and r = probability an undetected failure is recovered before the endpoint. For a valid generator output, f = false-alarm probability and h = probability a false alarm causes the defined failure. Let g be a separate probability of failure from other workflow causes conditional on no failure via the modeled branches.

The modeled branch probability is p[d(1-c)+(1-d)(1-r)] + (1-p)fh. Total failure is branch probability plus the probability of no branch failure times g. These are conditional probability identities for the defined mutually exclusive paths, not assumptions of independent checker accuracy. The simplified model excludes several real paths; adapt explicitly, avoid double counting, and estimate conditionals prospectively.

## Selective coverage

Overall failure = coverage × accepted failure + (1-coverage) × deferred failure. Deferred failure itself can be modeled as timely escalation fraction × timely branch failure + late/unavailable fraction × late branch failure. Use actual patient/workflow endpoints and denominator consistently. The simple model does not estimate queueing, causal intervention effects or clinical thresholds.

## Multi-action risk

Report lower/upper union bounds from marginal probabilities. Provide an independence scenario explicitly labeled as such. Also provide a shared latent-state example: conditional independence within a normal and a degraded context, with different error rates. This can illustrate clustered failures without claiming to estimate correlation in healthcare.

## Rare event evidence

For independent Bernoulli exposures, a one-sided exact upper confidence bound after zero events is 1-alpha^(1/n). The minimum sample size for this bound to be no higher than a specified illustrative target is ceil(log(alpha)/log(1-target)). Clustered outcomes, selection, multiple endpoints and shift require other methods. A mathematical upper bound is not an acceptable clinical risk threshold.

## Example scenarios

- Stronger generator, unchanged monitor.
- Stronger monitor, unchanged generator.
- Shared failure modes: low detection conditional on serious error despite a high average checker score.
- High coverage with reliable fallback versus the same coverage with unavailable fallback.
- Twenty actions with independent versus context-correlated failure.

The scenario output is synthetic and for reasoning only. Use separate empirical studies for parameters, prospective outcome validation, independent review and clinical approval. Do not deploy this code for patient-specific decisions.
