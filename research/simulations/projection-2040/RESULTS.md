# Fictional service projections to 2040

All quantities are synthetic, in constant 2026 abstract monetary units. No country, currency, patient population or profession is calibrated. The same opening state is used in 2026.

| 2040 scenario | New arrivals | Completed (all vintages) | Closing backlog | Clinical / receiving FTE | Annual expenditure (millions) | Cost per completed episode |
|---|---:|---:|---:|---:|---:|---:|
| ordinary | 12,837 | 11,050 | 8,742 | 40.9 / 30.8 | 11.00 | 995 |
| constrained | 12,837 | 11,183 | 8,905 | 40.9 / 30.8 | 11.29 | 1,009 |
| rapid_no_capacity | 12,837 | 11,259 | 8,546 | 40.9 / 30.8 | 11.18 | 993 |
| rapid_integrated | 12,837 | 12,837 | 0 | 46.5 / 35.4 | 13.21 | 1,029 |
| rapid_expanded_need | 16,187 | 15,537 | 6,583 | 46.5 / 35.4 | 13.66 | 879 |

## Interpret carefully

The rapid-integrated and rapid-limited-capacity scenarios differ in physical growth, hiring, retention, implementation costs and usable work assumptions relative to the ordinary scenario. Their differences are not isolated causal effects of AI. The rapid-expanded-need case changes arrivals only relative to the rapid-integrated case; additional arrivals represent an assumed change in appropriate service opportunities, not a measured demand response. A higher number of completed episodes may include clearing earlier backlogs. Lower unit costs do not imply lower expenditure, since available staffed capacity and total volume may grow.

The incident-cohort outcome field uses an invented 8% unfavorable probability for episodes completed within their arrival year and 12% otherwise. It is a sensitivity illustration, not observed health, avoided deaths or QALYs. Each annual incident cohort is assessed once for this calendar-year proxy. It does not estimate individual waiting time or long-term effects, and it cannot be aggregated into a population health forecast. A real study must use clinically meaningful follow-up and empirically estimated effects.

There are 75 annual rows and 81 sensitivity combinations. 36 of the latter have negligible terminal backlog under the model. This count is not a probability. The CSVs were calculated in JavaScript during preparation. Python code and test definitions are supplied but have not been executed. Independent verification and empirical calibration remain pending.
