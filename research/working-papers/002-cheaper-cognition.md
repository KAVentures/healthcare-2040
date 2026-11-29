# WP002 — When cheaper medical intelligence changes capacity and expenditure

**Status:** mathematical working note, AI-assisted, 30 November 2026. No independent review, empirical estimate or novelty claim. Established task economics (E141–E142), clinical AI economic evaluation (E146–E149) and relative-productivity literature (E153) inform the formulation.

## 1. Scope

Assume a homogeneous appropriate service episode with baseline human work h>0, of which fraction f lies within a candidate task envelope. Let a denote the fraction of baseline episodes in which the tool is actually used, s the successful fraction of those uses, and r the fraction of eligible work removed when use succeeds. Here f is a share of work within the representative episode, not a separate fraction of episodes; if eligibility differs across episodes, model those groups separately. Let v be additional human review and rework hours per use. Define net released human hours per baseline episode

    delta = a * (s*f*r*h - v).

All quantities describe expected work, not clinical outcomes. f,a,s,r lie in [0,1] and v>=0. Positive delta does not imply a cash saving. Negative delta represents extra human work.

Let theta in [0,1] represent the fraction of positive net released time that is usable for additional appropriate episodes. In a simple one-resource fluid approximation,

    h_eff = h - theta*max(delta,0) + max(-delta,0).

Require h_eff>0. With staffed hours H, physical downstream capacity K and eligible demand D, the maximum fluid output is min(D,H/h_eff,K). Other uses of released time include quality improvement, wellbeing, education and less unpaid work. The assumption of identical work per episode ignores heterogeneity.

## 2. Capacity gain bound

For positive net release and fixed H, the unconstrained human capacity multiplier is

    h/h_eff = 1/(1-theta*delta/h).

This identity is useful for translating an eligible task fraction into a conditional capacity estimate. A 20% reduction in total human hours per episode with full utilization of the released capacity corresponds to a 25% theoretical increase in that resource's output, not 20%. If downstream capacity or demand binds, the realized bound is lower. The same relation is familiar from elementary productivity arithmetic, not a new economic theorem.

A bound based only on the eligible share follows when review is nonnegative:

    delta/h <= a*s*f*r <= f.

Thus, for theta*f<1, the multiplier cannot exceed 1/(1-theta*f) under these assumptions. If theta*f=1 the stylized model can imply zero human work; such a limiting case is not a credible healthcare prediction and must include other constraints. A workload study must establish f, rather than infer it from EHR time or job title.

## 3. Unit expenditure and total expenditure

For positive baseline unit variable expenditure c0 and volume q0, write c1=(1-u)c0 and q1=(1+g)q0, with 0<=u<1 and g>=0. Let incremental fixed expenditure be F>=0.

    E1-E0 = c0*q0 * [(1-u)(1+g)-1] + F.

Without a fixed cost increment, expenditure declines if and only if g<u/(1-u). With fixed costs, it declines if and only if

    g < [u-F/(c0*q0)]/(1-u).

Proof: expand the product and divide the inequality by positive 1-u. QED.

This is accounting, not an estimated demand elasticity or societal value model. Holding definitions and quality constant is a strong assumption. Even higher expenditure can be desirable if additional care improves health and financial protection at an acceptable opportunity cost.

## 4. Elasticity illustration

Suppose, for illustration only, appropriate quantity demanded responds to a reduction in patient-facing effective price p from p0 to p1 with constant elasticity e>=0:

    q1/q0 = (p1/p0)^(-e).

If and only if unit resource cost and patient-facing price both fall in the same proportion x in (0,1), variable expenditure ratio is x^(1-e). It falls when e<1, is unchanged when e=1, and rises when e>1. This is the standard constant-elasticity relationship, not a healthcare-specific discovery.

In actual health systems resource cost, insured patient price, waiting time, travel and provider reimbursement differ. Access may respond to waiting rather than money; previously unmet need can enter the system. Physical capacity constrains realized volume. Do not equate unit cost reductions with price changes or use a universal elasticity.

## 5. Assurance cost can determine the feasible task frontier

A task that is technically feasible may require enough review, recovery or integration to eliminate net time gain. The net time condition in this model is s*f*r*h > v for positive adoption. Improvements in generator capability can raise s or r; improvements in verification can reduce v while preserving or improving residual safety. But lower review time is not evidence that residual harm is acceptable. Measure conditional failure detection, correction, escalation and clinical outcomes separately.

This is why the economics of AI assurance should be studied jointly with capability. No numerical safety-cost substitution rate is claimed. High consequence, legal scope and patient rights remain independent constraints.

## 6. Workforce and societal consequences

A reduction in work per episode does not establish fewer employed professionals. Possible responses include increased appropriate volume, changes in task mix, more complex cases, improved quality, reduced unpaid labor, new assurance and coordination tasks, fewer vacancies, or actual expenditure reductions. Task-economic theory provides mechanisms, not a fixed physician headcount prediction.

A public-sector evaluation should separate provider budget impact, patient financial and time costs, societal resources and health outcomes. Examine workforce distribution, training and skill retention, underserved populations and whether the physical care system can absorb demand. Do not convert a clinician hour into cash and an additional appointment simultaneously.

## 7. Research plan and falsification

Collect local task mix, adoption, net time, actual allocations, unit costs, patient access, demand changes, downstream capacity, quality and harms. Compare interventions with simpler software and conventional changes. Estimate demand and price response only using appropriate causal designs. Evaluate whether the mechanism predictions hold across settings and report uncertainty and counterexamples. A high-capability model with no realized benefit is a valid negative result. Do not assert that aggregate national health spending will fall by a given percentage without empirical calibration.

The [synthetic economics model](../simulations/cognition/README.md) implements the stated bookkeeping and sensitivity examples; it does not estimate economic behavior or clinical utility.
