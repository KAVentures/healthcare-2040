# Freeze the eligible universe

Let M be the number of eligible candidate obligations in a separately enumerated closed universe, not the number of affected patients. An affected obligation is defined before list reconciliation. Two lists consist only of verified true affected obligations; their within-list deduplication is assumed correct. Affected obligations may be in both lists, only one list or neither list.

| Quantity | Denominator or unit |
|---|---|
| Affected total | All truly affected obligations in the defined universe |
| List coverage | Affected obligations present on one or both verified lists |
| Unseen affected | Affected obligations in neither verified list |
| Verified recovered | Distinct affected obligations with independent actual-care resolution evidence |
| Outstanding affected | Total affected minus verified recovered |
| Recovery coverage | Verified recovered divided by total affected |
| Off-list audit | All sampled obligations from a fixed independently verified off-list frame |

The code assumes verified recovered obligations belong to the list union and are unique. It does not infer that an obligation is recovered merely because a message is closed. If independent evidence identifies recoveries outside the union, rebuild the roster and specify the estimand before analysis; do not silently add them to the numerator.

A clinical study must separately measure actual indicated care, time, clinical harms, patient choice, accessibility, ordinary-service displacement and reference uncertainty. No modeled fraction is a clinical safety rate. If the denominator is zero, a recovery proportion is undefined rather than 100%.

M is an assumed upper limit on the affected population. If the candidate universe itself is incomplete or open, the deterministic finite bound is not valid for the omitted universe. Keep that uncertainty explicit.