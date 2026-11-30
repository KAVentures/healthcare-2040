# WP030 — Assisted performance, retained competence and practice allocation

30 November 2026. AI-assisted methodological note using standard affine discrete-time dynamics. Not a novel theorem, empirical model, licensing standard or clinical recommendation.

## 1. Independent skill state

Let k in [0,1] be an invented normalized retained competence construct for a specified learning objective. In a period let d in [0,1] be decay and g in [0,1] be learning gain. Apply decay first and then close a fraction g of the remaining gap:

    k' = (1-d)k + g[1-(1-d)k]
       = g + (1-d)(1-g)k.

The interval [0,1] is invariant: the first expression is a convex combination of (1-d)k and 1. For constant parameters with d+g-dg>0, the unique fixed point is

    k* = g/(d+g-dg).

The error from the fixed point is multiplied by (1-d)(1-g) at each step. If d=g=0 every state is fixed. These properties do not identify actual professional competence with k.

## 2. Inverse maintenance

For a stipulated floor q strictly between zero and one and d>0, require k' >= q when k=q. Rearrangement gives

    g >= dq/(1-q+dq).

Monotonicity in k makes this condition sufficient to preserve the floor for all initial states above it. This is maintenance, not remediation. At equality and positive contraction, an initial state below the floor approaches it without attaining it in finite time.

Assume g=1-exp(-lambda e), lambda>0 and nonnegative effective practice e. The required practice is

    e >= -log(1-dq/(1-q+dq))/lambda.

A floor of one with positive decay requires g=1, unattainable at finite e in this curve. Zero floor or zero decay has zero maintenance requirement. Zero learning coefficient cannot supply positive gain. The companion code handles these boundary cases.

## 3. Practice allocation

Let independent exposure a_i and guided exposure b_i yield e_i=a_i+tau_i b_i in domain i. Restrict tau_i to [0,1] for this particular model. Under total budget B, sum(e_i)<=sum(a_i+b_i)<=B. The sum of inverse effort requirements is a necessary budget lower bound for simultaneous maintenance. If all practice can be independent and freely allocated, it is sufficient for that simplified problem. Minimum guided exposure, physical facilities, supervision or other constraints can invalidate sufficiency.

The model does not permit guided practice to transfer more efficiently than independent practice. That is a deliberate limitation, not an evidence-based ordering. Actual tutoring may increase learning per unit time and may have benefits outside the retained state.

## 4. Assisted output

Define an illustrative bounded assisted output index p=k(1-h)+(1-k)r, with stipulated rescue r and induced-error fraction h. The difference p-k=(1-k)r-kh. At availability a, a mixed index is (1-a)k+ap. This reduces to k during unavailability. The model does not simulate actual clinical recovery or loss of access to a tutor.

High p does not identify k without information about r and h. An invented k=.4, r=.9 and h=0 produces p=.94. An independently stronger learner can have a lower assisted index if the tool induces errors or adds little. Neither index is a calibrated probability of correct clinical care.

## 5. Study design and interpretation

Measure independent delayed transfer and assisted performance separately, on new cases and with specified configurations. Test practical, communication and team skills using appropriate methods. Compare excellent conventional teaching with structured guided practice and answer-oriented assistance. Measure actual instructor and learner time, access, variation and case mix. Use independent reference assessment and report all outcomes. Real competence standards must come from authorized profession-specific processes.

The [synthetic laboratory](../simulations/competence-retention/README.md) provides ten named scenarios, 768 sensitivity configurations and 60 inverse calculations. No empirical calibration or independent appraisal is claimed. The [comparative protocol](../protocols/education-competence.md) states the research questions.
