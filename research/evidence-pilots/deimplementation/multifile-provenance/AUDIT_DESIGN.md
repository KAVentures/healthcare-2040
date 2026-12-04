# Independent validation and probability audit design

Before applying a multifile reconciliation analysis, freeze the eligible obligation definition, source snapshots, actual cutoff, allowed/confirmed graph, declared families, within-file uniqueness assumption and scope. Establish which independently verifiable reference frames could evaluate the asserted assumptions.

| Audit question | Potential reference frame | Important limitation |
|---|---|---|
| Missing pair edges | Enumerated noncandidate record pairs | Sampling pair errors does not directly estimate missing entities |
| Broken confirmed pairs | All asserted confirmed pairs | Pair validity must be independently adjudicated |
| Within-file duplication | Independently defined record-pair or entity reference | A high cross-file rate does not establish uniqueness |
| Affected assertion errors | All determinate affected assertions | Clinical reference may itself be incomplete |
| Recovery assertion errors | All R assertions | Administrative status is not actual care |
| Origin mapping | Underlying provenance and derivation records | System diversity is not independence |
| Erroneous families | Fixed enumerated families and independently assessed error status | A family-level audit requires reference coverage across its members |
| Outside scope | Independently enumerated excluded candidate universe | Unbounded omitted scope cannot be repaired by an inside sample |

The prior [calibrated robust-linkage module](../robust-linkage/CALIBRATED_BOUNDS.md) uses exact finite-population upper counts for fixed valid frames. Its two-file structural caps and four-coordinate interface must not be reused unchanged for this multifile problem. A family-level error bound cannot be inferred by simply dividing record errors by family size. If independent upper budgets with prespecified error levels are valid, a union bound can propagate their simultaneous coverage into the deterministic feasible set, conditional on all other premises. This package does not implement that sampling or calibration workflow.

Report the original frames, selections, unresolved cases, reference quality, confidence allocation and actual clinical concerns. No sample of known closures can establish that all missed obligations are represented.