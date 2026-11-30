# WP024 — Multi-route access, repeat work and downstream capacity

30 November 2026. AI-assisted methodological note using established fluid flow accounting; not a new theorem, clinical priority policy or staffing estimate.

## Entry and repeat work

Let A be sustained average external service opportunities per period, x the fraction using digital entry, and r the fraction of digital contacts requiring extra review. Suppose each served entry ultimately proceeds through the same downstream distribution and there is no abandonment. If the queues remain bounded, the average digital, alternative and repeat-review workloads must equal xA, (1-x)A and rxA respectively. Internal review is an extra contact for the same opportunity, not new demand.

With capacities D,N,R respectively, necessary conditions for bounded queues are

    xA <= D,
    (1-x)A <= N,
    rxA <= R.

For A>0 the first two imply max(0,1-N/A) <= x <= min(1,D/A). For r>0 add the upper bound R/(rA). An empty interval establishes infeasibility under these stipulated entry constraints. These inequalities are not sufficient under variation, competing work or clinical requirements. Actual route shares are constrained by access, preferences, clinical eligibility and lawful scope; never force a particular share to satisfy a model.

For example, A=300, D=200, N=140, R=30 and r=.25 require x>=.5333 and x<=.4, so no mix satisfies the necessary constraints. Reducing the stipulated repeat fraction to .1 produces an interval approximately [.5333,.6667]. These are fictional units, not clinical targets.

## Receiving constraints

Suppose fixed disjoint downstream branch fractions p,s,c require physical, specialist and community services with capacities P,S,C, and fraction h of every branch needs follow-up with capacity F. Necessary conditions are pA<=P, sA<=S, cA<=C, hA<=F. Omit ratios with zero denominator when expressing the necessary ceiling as a minimum capacity-to-load ratio. An independently limiting downstream resource cannot be relieved merely by increasing entry capacity. In reality, branches may overlap, share staff and change clinical mix; the coefficients must be estimated with appropriate methods.

## Whole-cohort conservation

For a fixed perimeter let Q_g be unresolved group stock, A_g arrivals and E_g exits. Then Q'_g=Q_g+A_g-E_g. Summing over groups and time gives total initial stock plus arrivals equals exits plus closing stock. Internal contacts cancel. A service can report more digital visits while completing no additional episodes. A lower unresolved stock can also result from excluding opportunities; include noncontact and other exits in actual research.

The companion simulation uses proportional fluid accounting with group-specific route shares, not patient priority. At zero initial stock the terminal exit fraction E/A is right-censored and sensitive to recent arrivals. It is not a measure of clinical appropriateness or demographic equity. Use real patient-relevant outcomes, access and waiting distributions, clinically meaningful comparators, actual resource requirements and independently reconciled data to test whether these mechanisms matter. No empirical advantage or independent appraisal is claimed.

[Simulation](../simulations/primary-community-flow/README.md).
