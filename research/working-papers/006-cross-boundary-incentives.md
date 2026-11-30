# WP006 — Cross-boundary incentives and the capacity dividend

30 November 2026. AI-assisted working note. Mathematical accounting under explicit assumptions, not a novel theorem, empirical effect or policy recommendation.

## 1. Problem

A healthcare intervention can benefit a patient and release resources in one organization while requiring work in another. For example, a hospital may have fewer avoidable waiting bed-days if community services can accept patients appropriately. The receiving service may need additional staff, travel and equipment. An isolated institutional budget can therefore reject a jointly beneficial design.

Distinguish three objects: net cash effect for each actor, real resource use and patient outcomes. A transfer of money changes the first but not directly the second or third. A bed-day released is neither a cash saving nor an additional completed patient episode unless those consequences actually occur.

## 2. Two-actor transfer feasibility

Let B_R and B_M be measured annual incremental net cash benefits before transfer for two organizations. Positive means cash improvement relative to a defined comparator; negative means additional expenditure. Let t be an annual payment from R to M, restricted to t>=0. After transfer:

    B_R' = B_R - t
    B_M' = B_M + t.

Both actors have nonnegative net cash effect if and only if

    max(0, -B_M) <= t <= B_R.

Proof: B_R' >= 0 requires t <= B_R; B_M' >= 0 requires t >= -B_M; the direction restriction requires t >= 0. Their conjunction gives the interval. QED.

When R benefits and M loses, a feasible interval exists precisely when the joint cash benefit B_R+B_M is nonnegative. This is a simple transfer-accounting identity, not proof of clinical benefit. If both lose, transfers alone cannot make both whole. If payments may flow in either direction, the interval changes accordingly.

## 3. Fixed and variable workload

Let n eligible episodes occur annually. For each organization i, let a_i be adoption, s_i the fraction of use with the intended change, g_i gross minutes removed per successful use, v_i added minutes of checking and rework per attempted use, and F_i fixed human hours. Define net released hours

    H_i = n*a_i*(s_i*g_i - v_i)/60 - F_i.

H_i can be negative. Allocate positive net release into distinct destinations: additional appropriate service, reduced paid hours, education/quality, and other outcomes. Their fractions cannot exceed one in total. Do not assign the same hour to both payroll savings and additional clinical capacity.

If H_i is negative, additional work must be supplied, displaced or left uncompleted. A claim of feasible implementation requires actual capacity and outcomes; valuing the work at a wage does not create that capacity.

## 4. Physical bottleneck

For an invented service, let K_R be upstream episode capacity, K_M receiving capacity and D eligible demand. The completion bound is min(D,K_R,K_M). Increasing K_R alone may not change completion. A transfer that funds K_M can complement cognitive gains, but the amount paid is not a clinical or capacity effect. Measure actual changes.

## 5. Synthetic example

Assume a region obtains SEK 1.2 million of actual incremental annual cash benefit after its own implementation costs. A municipality incurs SEK 0.7 million of incremental cash expenditure. The interval of nonnegative payments making neither organization worse off is SEK 0.7–1.2 million, with joint benefit SEK 0.5 million. A payment of SEK 0.9 million yields region benefit SEK 0.3 million and municipality benefit SEK 0.2 million.

These values are invented. If regional released capacity is not actually a cash benefit, the premise changes and the interval may disappear. A public decision might still fund a beneficial patient outcome at additional cost through an explicit budget. Do not monetize or trade away serious harm to manufacture a positive result.

## 6. Research design and limitations

Measure actual resource and budget effects in each actor, including integration, review, receiving workload, overhead, transfers and time. Define the same horizon and price basis; account for fixed and recurring cost, uncertainty and alternative uses. Independent outcome and safety criteria constrain eligibility before financial comparison. Agreements must be lawful, transparent and locally appropriate.

Evaluate whether joint financing improves adoption and patient outcomes compared with ordinary arrangements. Falsify the hypothesis if joint funding fails to resolve the actual constraint, hides resource use, creates undesirable incentives or worsens access or clinical outcomes. The companion prototype calculates transfer feasibility and a capacity bound, not a recommendation to fund, discharge or refer a patient.
