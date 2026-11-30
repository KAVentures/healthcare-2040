# Constructed results and limits

3888 configurations, 388800 computed time-period records, 1080 matched robust-screen records. All values are hypothetical; counts of grid cells are not estimates, probability distributions, confidence intervals, or independent samples.

| Portfolio | Contexts screened | No group loses timely completions in any effect assumption | Also strictly improves aggregate timely correction in every effect assumption |
|---|---:|---:|---:|
| staff | 216 | 216 | 68 |
| reform | 216 | 4 | 0 |
| assist | 216 | 0 | 0 |
| combined | 216 | 0 | 0 |
| combined-staff | 216 | 11 | 11 |

Across the full screen, 231 of 1080 comparisons preserve each group's timely count under all three stipulated assumptions; 79 also improve aggregate correction timely counts strictly in every assumption. This does not imply actual improvement or clinical acceptability. A weak pass can be equality, and these groups represent only invented service and job-type categories. Actual health equity and safety require independent assessment. Added staff and overhead are shown separately in the screen; the comparison does not impose a real budget or workforce constraint. The grid repeats some equivalent effectiveness cells for the no-reform/no-assistance portfolios by construction.

## Example context

Steady ordinary demand, medium correction load, no outage, reciprocal scope, oldest-first. The table shows eligible timely counts and all-arrival unresolved counts, along with verification and rework events, overhead and extra available capacity. All integer work units are synthetic.

| Effect/portfolio | Timely ordinary | Timely correction | Open all | Verification | Rework | Overhead | Extra capacity |
|---|---:|---:|---:|---:|---:|---:|---:|
| favorable/current | 64 | 22 | 150 | 0 | 0 | 0 | 0 |
| favorable/staff | 381 | 190 | 2 | 0 | 0 | 0 | 680 |
| favorable/reform | 382 | 192 | 13 | 0 | 0 | 24 | 0 |
| favorable/assist | 256 | 77 | 41 | 94 | 0 | 24 | 0 |
| favorable/combined | 382 | 192 | 5 | 99 | 0 | 48 | 0 |
| favorable/combined-staff | 382 | 192 | 3 | 99 | 0 | 48 | 680 |
| mixed/current | 64 | 22 | 150 | 0 | 0 | 0 | 0 |
| mixed/staff | 381 | 190 | 2 | 0 | 0 | 0 | 680 |
| mixed/reform | 382 | 192 | 13 | 0 | 0 | 24 | 0 |
| mixed/assist | 101 | 26 | 78 | 87 | 22 | 24 | 0 |
| mixed/combined | 241 | 29 | 37 | 94 | 24 | 48 | 0 |
| mixed/combined-staff | 382 | 187 | 3 | 99 | 25 | 48 | 680 |
| adverse/current | 64 | 22 | 150 | 0 | 0 | 0 | 0 |
| adverse/staff | 381 | 190 | 2 | 0 | 0 | 0 | 680 |
| adverse/reform | 45 | 13 | 158 | 0 | 0 | 48 | 0 |
| adverse/assist | 52 | 11 | 123 | 80 | 39 | 48 | 0 |
| adverse/combined | 19 | 5 | 137 | 77 | 39 | 96 | 0 |
| adverse/combined-staff | 304 | 115 | 3 | 99 | 49 | 96 | 680 |

An assisted review with lower first-stage cost can still have greater total work due to verification, rework and setup. Additional capacity may improve both classes under some assumptions but is not free and can be unavailable in real systems. Greedy routing may change which group receives capacity; no monotonicity of realized group results is assumed. The simulation includes no clinical risk, task-quality variation, patient outcomes, or actual AI accuracy. No deployment recommendation follows.
