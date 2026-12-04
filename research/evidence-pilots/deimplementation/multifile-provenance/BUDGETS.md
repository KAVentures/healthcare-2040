# Joint bounded errors

The five nonnegative integer budget coordinates are g,c,a,r,f.

| Coordinate | Cost |
|---|---|
| g | Number of absent allowed pairs within latent entity blocks |
| c | Number of asserted confirmed pairs split across latent blocks |
| a | Number of determinate affected assertions inconsistent with latent status |
| r | Number of observed R assertions inconsistent with actual latent R |
| f | Number of distinct evidence-origin families containing any a or r error |

An R record in a latent N block consumes a and r and marks its origin family once. An R record in latent A consumes r only. An A record in latent R consumes neither. Unknown records consume neither. Two incorrect R records from one family consume two record errors but only one family error. A family cap is not a correlation coefficient, probability or fitted common-mode failure model.

Pair budgets count pair assertions, not obligations. One entity with many files can contribute many absent or broken pairs. The graph solver assumes the entire represented record set and declared provenance mapping are correct as inputs; it only relaxes the specified pair and evidence assertions.

Budget limits must be supported independently and disclosed. Larger budgets with the same graph and origin mapping enlarge the feasible set. Different mappings change the meaning of f and of corroboration, so there is no general nesting claim. A mathematically possible world is not actual evidence. Never relax a budget simply to make a programme pass.