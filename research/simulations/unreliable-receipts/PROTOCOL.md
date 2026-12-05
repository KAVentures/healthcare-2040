# Proposed evaluation of unreliable clinical-workflow evidence

Status: unapproved, unregistered research proposal. No patient enrollment or clinical exposure.

## Research questions

Can the candidate system distinguish receipt from review, actual action and independently assessed necessary care? Can it detect uncertainty arising from missing, false, stale or common-source evidence? Does a proposed verification channel improve actual evidence reliability sufficiently to justify its workload, cost and timing? Does improved digital classification translate into better patient outcomes without displacing existing care?

## Units and denominator

Define an original eligible care obligation, the specific clinically indicated follow-up and a prespecified cutoff. Define event identities, source and timestamps, receipt semantics, independent evidence of actual action, responsibility and clinical outcome ascertainment. Maintain separate denominators for obligations, receipts, review events, required actions and completed clinical outcomes. Do not count duplicate records as additional care. Preserve unknown, transferred, revised and cancelled obligations with reason and owner.

Do not use the historical study's acknowledgement fraction as a baseline for another institution or convert it into a probability of missed follow-up.[^e650] The study motivates measuring acknowledgement and subsequent activity separately. The CDC framework supplies examples of patient participation, communication, responsibility and safety measurement, not an actual validation of this proposed evaluation.[^e651]

## Stages

- Inventory current conventional workflow, receiving sources, clinical authority, patient communication and actual follow-up mechanisms.
- Map shared dependencies and independently validate the observation contract and record linkage.
- Use isolated synthetic tests for erased, flipped, stale, contradictory and persistently shared-source observations. Do not inject errors into patient care.
- Conduct time-pinned retrospective replay using authorized evidence, keeping contemporaneous observations separate from subsequently established outcomes.
- Conduct prospective silent evaluation with no change to care decisions, then obtain independent qualified review before any separately approved pilot.
- Protect ordinary care and conventional escalation, with local stop authority and independent safety monitoring for any eventual clinical exposure.

## Endpoints and analysis

Primary technical endpoints: false positive closure, false negative classification, explicit unresolved status at cutoff, time to independently reliable evidence, incorrectly linked evidence, and actual verification workload. An unresolved status is not automatically an error if uncertainty is real, but unresolved care requires an accountable route. Separate transient pending states from clinically significant failures. Report absolute counts, denominators, missing outcomes and appropriate uncertainty.

Clinical endpoints: necessary completed care, delays and missed follow-up, unintended repeat work, clinically appropriate reassessment, patient understanding and experience, harms, ordinary-service displacement and relevant subgroup outcomes. Prespecify independently verified definitions and assess differential ascertainment. Measure alert burden, accessibility and staff time; a new record can change documentation without changing care.

Include existing conventional practice, non-AI improvements and independently assessed candidate workflows. Unsafe comparators remain synthetic or offline. Account for dependence among patients, services, staff and shared evidence sources. Prespecify local baseline rates, meaningful outcomes and an appropriate sample-size analysis; no numeric threshold is implied by the three-bit model.

Obtain appropriate local clinical, legal, privacy, security, workforce, procurement, ethics and statistical review. Do not delay necessary care for technical evidence collection. No real patient records belong in the public repository.

## References

[^e649]: Sampath M, Sengupta R, Lafortune S, Sinnamohideen K, Teneketzis D. Diagnosability of discrete-event systems. IEEE Transactions on Automatic Control. 1995;40(9):1555–1575. https://doi.org/10.1109/9.412626. [Canonical E649](../../../evidence/SOURCES.md#e649). Institutional abstract and publisher-indexed metadata checked 2026-12-05; direct IEEE page blocked; no full-text appraisal.
[^e650]: Dalal AK, Pesterev BM, Eibensteiner K, Newmark LP, Samal L, Rothschild JM. Linking acknowledgement to action: closing the loop on non-urgent, clinically significant test results in the electronic health record. J Am Med Inform Assoc. 2015;22(4):905–908. https://doi.org/10.1093/jamia/ocv007. [Canonical E650](../../../evidence/SOURCES.md#e650). PubMed record and abstract checked 2026-12-05; historical single-network study, no full-text appraisal or AI-effect estimate.
[^e651]: Centers for Disease Control and Prevention. Core Elements of Hospital Diagnostic Excellence (DxEx). https://www.cdc.gov/patient-safety/hcp/hospital-dx-excellence/. [Canonical E651](../../../evidence/SOURCES.md#e651). Official Patient, Family, and Caregiver Engagement; Actions B; and Measurement C sections checked 2026-12-05. US guidance, not a local legal standard.
[^e648]: Chatterjee K, Doyen L, Henzinger TA, Raskin JF. Algorithms for Omega-Regular Games with Imperfect Information. Logical Methods in Computer Science. 2007;3(3):4. https://doi.org/10.2168/LMCS-3(3:4)2007. [Canonical E648](../../../evidence/SOURCES.md#e648). Previously source-checked abstract-level methodological context.

Independent critical appraisal remains pending. The references motivate technical distinctions and clinical evaluation questions; they do not supply the parameters or validate the conclusions as clinical outcomes.
