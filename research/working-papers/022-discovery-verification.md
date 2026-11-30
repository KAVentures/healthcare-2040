# WP022 — Discovery throughput, selection and independent verification

30 November 2026. AI-assisted methodological note. Elementary probability and capacity accounting, not a novel theorem, empirical model of scientific discovery or medical trial guidance.

## 1. A two-stage model

In a fixed period let N candidate propositions enter a verifier. Suppose a fraction p are actually valid contributions under a prespecified reference. A verifier has sensitivity s for valid candidates and false-positive rate f for invalid candidates. It can inspect at most K candidates. If inspected candidates are sampled representatively from the candidate population, the expected numbers of accepted valid and invalid contributions are

    V = min(N,K) p s
    F = min(N,K) (1-p) f.

The expected candidate counts follow by linearity of expectation; independence among candidates is not required for these means. The ratio of expected accepted valid to total accepted is

    PPV = p s / [p s + (1-p) f],

when the denominator is positive. This is the conditional probability of validity for a representative accepted candidate under the stipulated model, not the expected realized sample ratio.

The model assumes constant candidate composition, verifier properties and representative inspection. Real research triage changes candidate mix, and a reference may be uncertain. Duplicate hypotheses, correlated failures and dependent studies can prevent interpreting accepted counts as distinct discoveries.

## 2. Why generation is not the final objective

At fixed p,s,f,K, increasing N beyond K cannot increase expected verified valid contributions in this representative-inspection model. It increases uninspected work. If selection improves, the inspected population may have a larger p; this is a separate empirical effect, not implied by more generation.

At fixed N,K,s,f, improving p increases V and decreases F when s,f are positive. Improving verifier sensitivity increases V, while decreasing f reduces F. Additional verification capacity increases both counts when p,s,f are fixed. More accepted work is not automatically more reliable work.

For a required illustrative acceptance validity proportion q in (0,1), and 0<p<1, the inequality PPV >= q requires

    f <= p s (1-q) / [q (1-p)].

This follows by multiplying the positive denominator and rearranging. At low candidate validity prevalence the allowable false-positive rate may be small. This is not a proposed clinical or scientific acceptance threshold; q is an externally supplied illustrative preference, and a true contribution must be assessed independently.

## 3. Multiple exploration attempts

Under the deliberately simplified case of m independent null tests, each with false-positive probability alpha, the probability of at least one false positive is

    1 - (1-alpha)^m.

Without independence, the union probability is at most min(1,m alpha), by the union bound if each marginal probability is at most alpha. A selected favorable result cannot be interpreted as if only a single test was run. Adaptive analysis, correlated tests, selective reporting and data-dependent hypotheses require appropriate methods rather than this simple formula. Prespecify independent confirmation and disclose selection. This is textbook probability, not a new inference procedure.

## 4. Fictional example

Suppose 1,000 candidate propositions, verification capacity 200, validity prevalence 0.1, verifier sensitivity 0.9 and false-positive rate 0.05. Expected accepted valid contributions are 18 and invalid contributions are 9; the expected-count validity proportion is two thirds. Increasing generation to 10,000 while holding inspected composition and capacity fixed does not change those counts. Doubling verification capacity doubles both expected counts if sufficient candidates are available. Improving candidate validity or verification specificity changes the mix.

These invented numbers are not measured AI research quality or probabilities of biomedical discovery.

## 5. Empirical interpretation

Measure complete attempt denominators, actual independently validated contributions, selection, costs, review constraints, severity of errors and external replication. A more sophisticated model would include sequential triage, uncertainty, multiple reviewers with correlated errors, time-varying queues and actual downstream clinical study resources. The current model intentionally does not estimate a national research dividend, medicine approval rate or patient benefit.

See the companion [synthetic laboratory](../simulations/discovery-verification/README.md). No independent scientific appraisal or empirical calibration.
