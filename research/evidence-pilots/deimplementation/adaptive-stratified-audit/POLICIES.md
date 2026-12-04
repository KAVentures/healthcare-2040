# Budget and allocation policies

Each review in group one costs c1 integer work units; each group two review costs c2. A maximum budget B protects other resources. At every state, first check the registered statistical certificate, then determine which next samples are affordable and within their roster. If neither is possible, terminate without certification. Otherwise pick an affordable group. All policies are deterministic conditional on the visible state, and ties resolve reproducibly.

| Policy | Rule |
|---|---|
| balance | Pick the group with the smaller sampled fraction, breaking ties in favor of group one |
| cheap | Pick the lower-cost review if both are affordable; equal costs use balance |
| deficit | For joint gates, prioritize larger positive excess of the upper count above its group gate, normalized by group size; total-only prioritizes larger current upper rate; ties use balance |
| gain | Prioritize the larger decrease in upper count per cost if the next observation is reassuring; ties use balance |

The gain rule uses a hypothetical negative next label, not a measured probability or predictive model. It may prefer a group whose next negative would help but whose actual outcomes are often adverse. Deficit is not guaranteed to maximize power, and cheap may undersample costly groups. Balance can spend on a group already certified. No heuristic is established as universally optimal.

Compare probability of valid certification in a specified alternative population, cost averaged across all outcomes including failed attempts, expected sample counts by group, uncertainty of group-specific conclusions, and noncertification probability. A smaller mean review count is not necessarily better if a method stops because resources are exhausted. For equal power a cost difference is more interpretable, but even then staffing and downstream workload are omitted. Pairwise comparisons are conditional on fixed synthetic parameters.

Actual capacity includes reference assessment, second reviews, interpretation, record retrieval, escalation, patient contact, documentation and ordinary clinical staffing. A scalar budget ignores simultaneous constraints across professions and shifts. Protect ordinary care before funding evaluation and model resource categories separately. A failure to certify can prompt scope reduction, more capacity, better evidence or retaining ordinary pathways; it is not evidence that the underlying process is necessarily unsafe or safe.
