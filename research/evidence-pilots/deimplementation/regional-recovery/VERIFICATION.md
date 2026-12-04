# Source provenance and limitations

Targeted lookup 4 December 2026, not a systematic review.

| Search | Record | Verification |
|---|---|---|
| interhospital transfer capacity and patient perspectives | E587 | PubMed primary bibliographic record and abstract opened; rapid review, interviews and citizen panel |
| regional transfer capacity simulation multimodal transport | E588 | Indexed Elsevier primary metadata and abstract inspected; direct publisher open unavailable |
| emergency department queueing models | E579 | Existing canonical reference, prior verification status retained |

E587 is a review with stakeholder input, not a controlled AI trial. E588 is a pandemic transport simulation, not prospective patient-outcome evidence. The present synthetic model is independently constructed, not a reproduction of either source. Full-text appraisal and overlap assessment are outstanding.

Validation: complete deterministic grid, origin/class and accessibility conservation, transfer state conservation, nonnegative daily resource checks, no-transfer endpoints and transferred completion not exceeding arrivals. The source code and tests are included. Node repository CI was not awaited. No patient data, clinical effect or deployment authorization. Independent numerical, statistical and clinical review remain required.

## References

[^hc-e579]: Hu X, Barnes S, Golden B. Applying queueing theory to the study of emergency department operations: a survey and a discussion of comparable simulation studies. Int Trans Oper Res. 2018;25(1):7–49. https://doi.org/10.1111/itor.12400 [E579](../../../../evidence/SOURCES.md#e579).

[^hc-e587]: Wright B, Baker T, Lennox A, Waxman B, Bragge P. Optimising acute non-critical inter-hospital transfers: A review of evidence, practice and patient perspectives. Aust J Rural Health. 2024;32(1):5–16. https://doi.org/10.1111/ajr.13080 ; https://pubmed.ncbi.nlm.nih.gov/38108541/ [E587](../../../../evidence/SOURCES.md#e587).

[^hc-e588]: Watzinger S, Olave-Rojas D, Bathe J, Renner HJ, Wnent J, Hannappel L, Gräsner JT, Nickel S. A flexible hybrid simulation model for hospital capacity management through multimodal transfers of COVID-19 patients. Simulation Modelling Practice and Theory. 2025;144:103192. https://doi.org/10.1016/j.simpat.2025.103192 [E588](../../../../evidence/SOURCES.md#e588).
