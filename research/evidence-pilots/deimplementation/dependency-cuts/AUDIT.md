# Independently test dependencies and check outcomes

This is a proposed non-live verification procedure. It distinguishes evidence that a dependency relation exists from evidence that the dependency is currently functioning and from evidence that the required care actually took place.

1. Independently define a target roster, original obligations, clinical cutoff and actual accountable service.
2. Enumerate root dependencies, scope, possible common origins, candidate graph scenarios and unknown routes.
3. Review actual provenance using source artifacts, version history, collection context and independently authorized reviewers.
4. Prespecify the technical predicate for every root, its verification method, cutoff, reference accuracy and exclusions. Do not equate a successful API response with a valid clinical observation.
5. Freeze check-selection costs, modeled failure budget, outcome weights and comparator. If the check itself relies on a modeled failed dependency, revise the reference design.
6. In a non-live environment, inject permitted dependency faults separately and jointly. Compare predicted and independently observed verification availability, including missing and contradictory outputs.
7. For actual approved reference review, classify each result established functioning within scope, failed, or unresolved. Only the first category with valid independent evidence can exclude a modeled failure. Do not automatically treat absence of detected failure as proof of absence.
8. Preserve all selected and unselected targets, unresolved findings, actual clinical obligations, provenance versions and corrective owners.

The exact finite-population sampling tools in [joint linkage](../joint-linkage/AUDIT.md) address counts under fixed frames and valid references. They do not prove that a particular root is functioning or that a graph contains all dependencies. The current module performs conditional set optimization, not probability sampling. The [observation module](OBSERVATIONS.md) propagates a stipulated maximum count of incorrect determinate responses and an unknown-response allowance. It does not estimate or validate those assumptions.

Real fault injection must be approved and isolated from patient care. Never create actual unavailability or alter clinical records merely to test the research model.