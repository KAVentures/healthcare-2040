# Synthetic assumptions and distinct resource ledgers

The source has five intervention bits: AI assessment, conventional redesign, staffed beds, community capacity, discharge coordination, with invented implementation prices 2,2,3,3,2. It retains the previous 32 scenarios, 243 nested early/final schedules, 28-day horizon and four observation delays (1,3,7,14 days). Outcome proxies and baseline-relative group gates are inherited; the model does not estimate actual mortality, waiting times, QALYs or patient welfare.

The added role load vectors use arbitrary, dimensionless units. The role categories are stylized; an actual clinical role is not homogeneous, and technical implementation may require several distinct skills.

| Activity | AI assessment | Conventional redesign | Staffed beds | Community capacity | Discharge coordination |
|---|---:|---:|---:|---:|---:|
| Early clinical-role load | 3 | 2 | 1 | 1 | 2 |
| Early technical-role load | 3 | 1 | 1 | 2 | 1 |
| Later shared clinical preparation | 2 | 1 | 1 | 2 | 1 |
| Later shared technical preparation | 2 | 1 | 1 | 1 | 1 |
| Later branch clinical activation | 2 | 2 | 3 | 2 | 2 |
| Later branch technical activation | 2 | 1 | 1 | 2 | 1 |

A later capability is prepared once across the union of possible additions and activated only in the selected branch. Early actions are already prepared and activated in their early load. This is deliberately separate from the common financial readiness fee. Measurement charges its stipulated cost m in money and m in each early ledger. This convention is a sensitivity assumption, not a conversion rate between money and staff time.

| Resource level | Early clinical | Early technical | Later clinical | Later technical |
|---|---:|---:|---:|---:|
| Financial only (nonbinding) | 99 | 99 | 99 | 99 |
| Broad | 10 | 9 | 12 | 10 |
| Constrained | 6 | 5 | 8 | 6 |
| Tight | 3 | 3 | 5 | 4 |

The nonbinding profile exceeds the greatest possible load in each role/phase under the five-bit model, so it recovers the financial-only comparator. Componentwise limits are nested. The pooled relaxation assumes the two roles' units can be exchanged freely within each phase, solely for a mathematical comparison. That assumption should not be used to substitute staff in practice.

The grid crosses the earlier 36,864 underlying settings with four common financial readiness fees (0,1,2,3 per later capability), four resource profiles and four menu caps (1,2,3,5). Each resource-specific setting also has a pooled comparator. The separate clinical and technical units are not measured hours or interchangeable skill requirements. The limits are not recommendations for staffing, cost or training; they were chosen to exercise broad and constrained regimes. The model does not include daily shifts, leave, credentialing, geography, shared team scheduling across sites, ordinary-care demand variability, ongoing maintenance, explicit lead times or uncertainty in resource supply.

In a field study, use the actual residual role-specific capacity after essential ordinary-care obligations. Measure activities, distinguish preparation from activation, track overlap, and account for time horizons, uncertainty and opportunity costs. Independently validate the observation relation and clinical outcomes.
