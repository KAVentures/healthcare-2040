# Synthetic findings

Executed 4,608 exact allocation scenarios. The protected-group and aggregate allocation differed in 2,146 rows. In 2,146 rows the protected-group choice had a strictly smaller worst-group upper rate and strictly larger total upper count. The remaining rows include ties or objectives that coincide. These counts describe the unweighted grid, not probabilities or real-world effects.

The independent subset-enumeration oracle compared 4,550 probability masses and 819 normalization identities. It checked 9,828 exact coverage configurations with N up to 12, four rational alpha values and three false-negative allowances. Every executed check passed. The coverage test evaluates a worst-case undercount pattern respecting the declared allowance; monotonicity provides the extension to less severe undercounting. Unresolved labels are handled algebraically, not separately simulated here.

The full reproducible scenario table is in [scenarios.csv](scenarios.csv). No hospital data, estimated clinical effects or independent clinical evaluation. GitHub CI not awaited. This is a fixed-look module; the multi-look coverage guarantee is mathematical under the specified spending assumptions, not an implemented live sequential audit.
