# WP011 — The net value of verification and the danger of induced error

AI-assisted mathematical note, 30 November 2026. Elementary probability accounting; no novelty claim or empirical safety threshold.

## 1. Single verification stage

Let e be the probability an initial output is materially incorrect on a specified representative task, a the conditional probability an initially incorrect output becomes correct after verification, and b the conditional probability an initially correct output becomes incorrect. All outcomes are defined by the same independently adjudicated reference.

The final error rate is

    e' = e(1-a) + (1-e)b.

This follows from partitioning on initial correctness. No independence assumption is required. Verification reduces the aggregate error rate precisely when

    e a > (1-e)b.

For a+b>0, this is equivalent to e>b/(a+b). The threshold is an algebraic property of a fixed conditional model, not an acceptable clinical error rate. Conditional rates can change with model version, case mix and review architecture. The same reviewer can help a weaker generator and harm a stronger one under these assumptions.

## 2. Repeated review

Assume every stage has the same conditional a and b given current correctness, with no additional dependence relevant to that conditional transition. Then

    e_(t+1) = b + (1-a-b)e_t.

If 0<a+b<2, the recursion converges to b/(a+b), since |1-a-b|<1. The exact solution is

    e_t = b/(a+b) + (1-a-b)^t [e_0 - b/(a+b)].

At a=b=0 there is no change; at a=b=1 the state alternates, except at e_0=1/2. When a+b>1 the convergence alternates around the fixed point. Review is therefore not guaranteed to monotonically improve accuracy. Repeated reviews in real systems can have changing errors and shared failure modes, violating this stylized transition model.

## 3. Conditional review cost

Let m be the number of reviewed cases, v reviewer cost per case and F fixed cost. Gross review cost is F+mv. If e, a and b describe the reviewed population, the expected net reduction in incorrect outputs is m[e a-(1-e)b]. A cost per net corrected output is defined only for a positive denominator and is not a cost per harm prevented. A severity-weighted measure requires valid clinical outcomes and values.

## 4. Illustrative comparison

Suppose a reviewer corrects half of incorrect outputs (a=.5) and introduces errors in 1% of correct outputs (b=.01). For e=.10, final error is .059, a 4.1-percentage-point reduction. For e=.01, final error is .0149, a 0.49-percentage-point increase. All values are invented. Neither architecture is thereby clinically eligible.

This is why better generation should trigger renewed evaluation of verification policies, not automatic retention or automatic removal. A reviewer that is excellent at finding errors may still be unsuitable if it changes many correct outputs. An alternative reviewer or selective review might improve the conditional rates.

## 5. Research

Use independently adjudicated paired initial and final outputs, not only final accuracy. Estimate conditional transitions with denominators and uncertainty, severity, shared failure modes, actual correction, review burden, and downstream response. Keep deliberately injected errors separate from naturally occurring errors. Compare all-case outcomes and clinically appropriate alternatives. No acceptable clinical risk or authority is derived from these equations.

See [synthetic verification model](../simulations/verification-value/README.md).
