# Registered-look confidence sets and version-specific evidence

## 1. Fixed finite cohort

Let N be the size of an independently enumerated cohort with one fixed, clinically defined binary adverse outcome per eligible obligation. The outcome must be meaningful for every included obligation at the stated cutoff, even when it cannot be observed. Let K be the actual number of adverse outcomes. Generate a uniformly random permutation of the roster, and select its prefixes at m strictly increasing, prespecified sample sizes n_i. Conditional on the fixed binary population, every binary sequence of length N with K positives is equally probable. The count X_n at each prefix is hypergeometric. This design does not assert independent clinical outcomes or identical patient risk; the randomness is in the actual permutation.

This is a fixed finite population, not a continuously changing streaming patient cohort. Outcomes may become observable late, but the definition, cutoff, eligible roster and latent truth used for this mathematical guarantee do not change between looks. A real monitoring programme must use a prespecified mature cohort or a different valid longitudinal design.

## 2. Two-sided candidate-specific path boundaries

For each candidate total K, construct a lower-tail boundary at each look and construct the upper-tail boundary by applying the same lower-tail algorithm to N-K with count n-X_n. Let alpha=1/d be the registered risk allowance. Three constructions are compared.

- Repeated nominal: each lower and upper tail has fixed-look probability at most alpha/2. Repeating this rule is intentionally not claimed to control the probability of any exclusion.
- Bonferroni: each tail at each registered look has probability at most alpha/(2m).
- Exact cumulative spending: separately for each tail, at look i permit cumulative crossing probability at most alpha*i/(2m). Absorb previously crossing paths. Greedily choose the largest lower threshold in the current support that fits the remaining allowance. If no threshold fits, place it below support.

All thresholds are calibrated using exact integer arithmetic. The construction is an elementary registered-look procedure, not a claim of optimality or a replication of the cited confidence-sequence algorithms.[^e611]

### Path-count derivation

Let A(n,x) count binary prefixes of length n with x positives that have not yet crossed the boundary of the tail being calibrated. Initially A(0,0)=1. Before applying the next boundary, update by adding A(n-1,x) and A(n-1,x-1), restricted to the support of candidate K at n. A prefix with count x has choose(N-n,K-x) possible full-sequence completions. The number of full sequences newly crossing at a look is the sum of A(n,x)*choose(N-n,K-x) over newly rejected states. Absorb those prefix states after counting them.

For the repeated nominal and Bonferroni calibrations, compute fixed-look crossing mass with choose(n,x) instead of surviving-prefix counts. For exact cumulative spending, include previously absorbed mass in the budget inequality. In each case divide full-sequence counts by choose(N,K); compare integer cross-products rather than rounded probabilities. Separate lower and upper calibrations need not be independent.

## 3. Inversion, observation uncertainty and repeated looks

At look i, define the candidate-specific accepted count interval I_i(K) by intersecting the hypergeometric support with counts strictly above the calibrated lower threshold and strictly below the reflected upper rejection boundary. An empty interval accepts no counts. The candidate is retained at that look if the observed true count belongs to I_i(K). The running set is the intersection of retained candidate sets through all registered looks. This is a set of discrete totals; it is not assumed to be contiguous. A displayed hull may include unsupported intermediate totals.

For a fixed actual K, Bonferroni's union bound over all registered tails and looks gives probability at most alpha of ever rejecting the true K. For exact cumulative spending, the event of ever crossing each calibrated tail has probability at most alpha/2 by its own absorbing-path count; union bounding the two tail events gives the same alpha control. This proof allows any decision to stop at a registered look based on available evidence, because the probability statement holds simultaneously. It does not allow unregistered looks, changed eligibility, changed outcome definitions, or adaptive sample design that invalidates the random permutation.

Now suppose the n prefix records contain y recorded positives, f recorded negatives and u unknown ratings, with n=y+f+u. Under a deterministic cap e on incorrect recorded labels at that look, the true sampled count lies in

    J_i = [max(0,y-e), min(n,y+u+e)].

Retain a candidate if I_i(K) intersects J_i. Intersect these candidate sets over registered looks. When the actual count is in J_i, any candidate that would survive with its actual count also survives with the compatible interval. Hence the true K can be rejected by the robust construction only on a path on which the error-free construction rejects it, provided every prefix cap is valid. The caps may differ between looks and corrections may change recorded ratings. No independence of review errors or missingness is assumed. The interval relaxation may retain combinations not jointly compatible with every record-level history; it is conservative and does not solve a joint latent-history optimization.

A probability statement about cap validity needs its own risk allowance. If the probability that any cap fails is at most beta, the overall noncoverage probability is at most alpha+beta by a union bound, without assuming independence. A cap cannot be inferred merely from reviewer agreement or chosen after viewing desirable conclusions.

The computational worst-case comparator allows arbitrary missingness and recorded-label flips at each look within specified maxima. For a fixed true path, an adversary can exclude K if some allowed observed triple rejects it at some look. The absorbing-path evaluator counts this event exactly under the enlarged per-look support. It does not impose persistent error identity or joint constraints on corrections. Enlarging support conservatively allows every admissible process that meets the per-look maxima. When e=0 and truthful complete reviews are allowed, worst-case exclusion equals the error-free exclusion. When e>0, the reported compatible interval is wider even for a truthful recorded count; equality need not hold, but the pathwise inequality always does.

## 4. Separate version cohorts and claim scope

For a frozen old-version cohort of size a with x adverse outcomes and a frozen new-version cohort of size b with y adverse outcomes, the pooled adverse fraction is

    (x+y)/(a+b) = [a/(a+b)]*(x/a) + [b/(a+b)]*(y/b).

It is a weighted average, not the new-version fraction. If both versions meet the same descriptive upper gate, so does the pool. If both exceed it, so does the pool. If they differ, the pool may hide deterioration or falsely suggest deterioration in the new version. The version model enumerates all complete-cohort count pairs with a,b in 1..20 and five artificial thresholds. All labels are stipulated correct; neither sampling error nor misclassification is needed for the counterexample. There is no actual version effect, no clinical threshold recommendation, and no causal inference from comparing these descriptive rates.

A version claim must specify the model, retrieval and prompting components, source contract, interface, workflow, clinical permissions, fallback, population, setting, evaluation window and outcome definition. Some changes may not materially alter the target, but transfer of evidence requires an independent documented rationale; the model does not establish a general equivalence criterion.

## 5. Risk across separate registered audit streams

A single 95% procedure is not a 95% guarantee for arbitrarily many future versions. One illustrative conservative allocation of total statistical noncoverage risk A is

    alpha_v = A/[v(v+1)], v=1,2,...

because 1/[v(v+1)]=1/v-1/(v+1). The sum through V is A*V/(V+1), leaving A/(V+1). If every audit stream receives its risk budget before its evidence is inspected and has a valid conditional design-based guarantee at that budget, the probability of any false statistical exclusion over the family is at most A. This follows by conditioning on past information for each stream and applying the union bound. There is no need to assume independent versions. For adaptively launched streams, the conditional validity requirement is essential; changing the underlying roster or selecting cases from prior outcomes may defeat it. Subgroups, endpoints, cap failures and additional claims require their own allocations within the declared family. A single stream may contain many registered looks governed by its own valid simultaneous construction.

The schedule is an illustrative mathematical allocation, not an optimal policy or regulatory requirement. Repeated risk budgets that shrink with v can demand substantial audit resources or give uninformative evidence. Resource planning, alternative valid sequential designs and separately justified error-cap risk are needed. Do not spend the same reserved allowance twice, reset the ledger because a release was unfavorable, or interpret a statistical risk allowance as acceptable clinical harm.

## 6. Clinical limits

Known patient harm, identity mismatch, loss of necessary care, unavailable fallback, or credible clinical concern must prompt locally appropriate action irrespective of the statistical boundary. Absence of rejection does not establish safety. Statistical exclusion or inclusion describes only the defined frozen cohort and endpoint under its assumptions. The actual clinical decision, safety response, version approval, reversion and regulatory classification remain with qualified accountable authorities. The device guidance on monitoring and controlled changes supplies context but does not confer blanket permission.[^e289][^e288]

## References

[^e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://proceedings.neurips.cc/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html. [Canonical E611](../../../evidence/SOURCES.md#e611). Official proceedings abstract rechecked 2026-12-06. Methodological context; the registered-look construction here is not a reproduction of their confidence-sequence algorithms.
[^e289]: FDA. Good Machine Learning Practice for Medical Device Development: Guiding Principles. https://www.fda.gov/medical-devices/artificial-intelligence-enabled-medical-devices/good-machine-learning-practice-medical-device-development-guiding-principles. [Canonical E289](../../../evidence/SOURCES.md#e289). FDA summary and IMDRF N88 FINAL:2025 landing record rechecked 2026-12-06, including indexed monitoring principle; https://www.imdrf.org/documents/good-machine-learning-practice-medical-device-development-guiding-principles. Device life-cycle guidance, not a local approval or measured clinical outcome.
[^e288]: FDA. Marketing Submission Recommendations for a Predetermined Change Control Plan for Artificial Intelligence-Enabled Device Software Functions. Final guidance, August 2025. https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial-intelligence. [Canonical E288](../../../evidence/SOURCES.md#e288). Official HTML summary rechecked 2026-12-06. Applies to specified US device submission pathways; not a universal rule or blanket authorization for upgrades.

No independent appraisal, regulatory determination, or clinical effect estimate is asserted. Full documents were not separately appraised.
