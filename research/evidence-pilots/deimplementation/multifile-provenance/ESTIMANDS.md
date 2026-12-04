# Units and estimands

The unit is the original eligible clinical obligation at a prespecified cutoff, not a file, patient identifier or message. Each record belongs to a declared file and a declared evidence-origin family. For simplicity every record in a file has the same family. A file can contain multiple records for one obligation if the model's uniqueness restriction is disabled.

Latent entity states N, A, R represent unaffected, affected and not actually recovered, and affected and actually recovered. Observed labels N, A, R, U assert unaffected, affected with recovery unspecified, affected and recovered, and unknown. Observed A does not assert failed recovery. Observed R may be erroneous under the budget.

| Quantity | Definition |
|---|---|
| Affected | Latent A or R entities, including possible omitted entities |
| Actual recovered | Latent R entities, including omitted ones |
| Supported | Latent R entities with any observed R record |
| Two-file supported | Latent R entities with R records in at least two files |
| Two-origin supported | Latent R entities with R records in at least two declared families |
| File-origin gap | Two-file count minus two-origin count |
| Actual outstanding | Affected minus actual recovered |
| Without origin corroboration | Affected minus two-origin supported |

The support quantities are latent model counts, not observed verified outcomes. A correctly labeled positive assertion is not necessarily sufficient evidence for clinical release. No statistical independence follows from two declared families. Every entity can be counted at most once in each quantity. The denominator for fractions is affected obligations; zero is undefined, with the possibility of zero reported separately.

Actual clinical endpoints require independent assessment of indication, severity, delivery, patient preference, access, harm, workload and ordinary care.