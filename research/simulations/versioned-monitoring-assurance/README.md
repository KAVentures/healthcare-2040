# Versioned clinical outcome monitoring: sequential assurance and evidence scope

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. **Research only.** Extends the [fixed-size audit under uncertain observations](../audit-uncertain-observations/README.md) and [one-sided sequential audit study](../../evidence-pilots/deimplementation/sequential-audit-boundaries/README.md). The new calculations address simultaneous two-sided count sets at registered looks and the danger of pooling outcomes across changed versions. The [operational monitoring playbook](../../../implementation/portfolio/VERSIONED_MONITORING_PLAYBOOK.md) translates the evidence boundaries into proposed governance.

Confidence sequences for sampling without replacement have established methodological antecedents.[^e611] This study uses exact registered-look path counting and elementary tail spending, not a replication of those methods. Medical-device life-cycle and change-control guidance provides relevant context for maintaining performance and assessing changes.[^e289][^e288] None validates the proposed research package or defines its local regulatory status.

- [Mathematical methods and proofs](METHOD.md)
- [Executed results](RESULTS.md)
- [Reproduction and limitations](REPRODUCE.md)
- [Simultaneous registered-look model](model.mjs) and [summary](summary.json)
- [Version-pooling model](version-model.mjs) and [summary](version-summary.json)

No actual patient records, clinical effects, measured failure rates, recommended clinical thresholds, or authorization to deploy are presented.

## References

[^e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://proceedings.neurips.cc/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html. [Canonical E611](../../../evidence/SOURCES.md#e611). Official proceedings abstract rechecked 2026-12-06. Methodological context; the registered-look construction here is not a reproduction of their confidence-sequence algorithms.
[^e289]: FDA. Good Machine Learning Practice for Medical Device Development: Guiding Principles. https://www.fda.gov/medical-devices/artificial-intelligence-enabled-medical-devices/good-machine-learning-practice-medical-device-development-guiding-principles. [Canonical E289](../../../evidence/SOURCES.md#e289). FDA summary and IMDRF N88 FINAL:2025 landing record rechecked 2026-12-06, including indexed monitoring principle; https://www.imdrf.org/documents/good-machine-learning-practice-medical-device-development-guiding-principles. Device life-cycle guidance, not a local approval or measured clinical outcome.
[^e288]: FDA. Marketing Submission Recommendations for a Predetermined Change Control Plan for Artificial Intelligence-Enabled Device Software Functions. Final guidance, August 2025. https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial-intelligence. [Canonical E288](../../../evidence/SOURCES.md#e288). Official HTML summary rechecked 2026-12-06. Applies to specified US device submission pathways; not a universal rule or blanket authorization for upgrades.

No independent appraisal, regulatory determination, or clinical effect estimate is asserted. Full documents were not separately appraised.
