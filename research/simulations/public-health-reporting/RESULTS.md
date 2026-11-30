# Reporting-vintage experiment

| Scenario | Age-zero raw report MAE | Adjusted report MAE | Estimated underlying volume MAE |
|---|---:|---:|---:|
| stable | 45.50 | 0.00 | 0.00 |
| slower_reporting | 52.23 | 19.24 | 27.49 |
| faster_reporting | 35.40 | 28.86 | 41.23 |
| lower_ascertainment | 36.12 | 0.00 | 20.61 |
| higher_ascertainment | 51.75 | 0.00 | 13.74 |
| volume_increase | 49.88 | 0.00 | 0.00 |
| volume_decrease | 41.12 | 0.00 | 0.00 |
| joint_shift | 43.24 | 13.19 | 43.58 |
| wrong_assumption | 45.50 | 32.31 | 46.15 |
| joint_shift_correct_delay | 50.51 | 0.00 | 24.74 |

Under the constructed model, a correct reporting delay assumption can recover mature reported volume but does not recover underlying event volume if ascertainment changes. A wrong correction can magnify errors. These are mathematical illustrations, not observed disease trends or performance of a real nowcasting system.
