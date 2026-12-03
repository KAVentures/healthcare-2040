# United States: transparent non-drug authorization pilot

Proposed research dossier for one non-drug item or service and one verified payer/provider relationship. No payer, state, provider, patient population, contract or treatment selected. Not a legal opinion, coverage rule, authorization of treatment or automation of payer decisions.

## Starting point and proposed decision

CMS-0057-F describes defined non-drug prior authorization and interoperability obligations for specified impacted payer categories, with general 2026 operational and 2027 API dates that vary by provision and payer. The separate CMS-0062-P drug proposal remains outside this pilot. Verify exact current provisions and contracts locally. [^hc-e054][^hc-e224]

Select a service where appropriate care is delayed or repeated administrative work is independently documented. The candidate prepares an evidence-linked request draft from authorized sources and flags gaps for human review; it may be compared with deterministic simplification using the same actual coverage and treatment pathways. It never invents payer rules, classifies urgency, determines medical necessity or coverage, submits without locally verified authority, decides denial or appeal, changes treatment, or closes an unmet clinical obligation.

## Local decision card

| Dimension | Required local evidence |
|---|---|
| Payer scope | Exact payer type, plan, applicable federal/state provisions and effective dates |
| Service scope | Specified non-drug service, clinical eligibility and actual coverage requirements |
| Clinical authority | Ordering clinician, clinical decision and patient communication roles |
| Coverage authority | Actual authorized payer process, human review and notices |
| Ordinary alternative | Correct simplified forms, requirements verification, existing electronic pathway |
| Candidate scope | Exact draft version, permitted source, independent verification and actual submission authority |
| API/portal | Currently available service, version, permissions, downtime and alternative channels |
| Appeals/correction | Applicable notice, appeal rights, authorized owner, actual independent review |
| Receiving treatment | Actual appointment and service capacity, patient costs and delays |
| Financial perspective | Provider, payer, patient and joint resource use separated from reimbursement |
| Governance | Local clinical, legal, privacy, security, ethics, procurement and methods review |

All actual local values unknown. Do not assume the federal rule covers an arbitrary plan or service.

## Proposed transaction and care states

1. Independently define eligible source cohort and ordered/clinically indicated service, including patients who never receive an authorization request.
2. Verify applicable requirement and current version using authorized sources; unknown or conflicting requirement blocks candidate preparation.
3. Prepare draft, independently review exact evidence and record version.
4. Record actual authorized submission and technical receipt separately; reconcile uncertain execution before retries.
5. Record payer's actual response: additional information requested, approval with applicable validity, denial with reason, or unresolved/unknown response.
6. If appropriate under local authority, record corrected evidence, resubmission or actual appeal as distinct events with provenance. The study system never decides whether to appeal or represents appeal submission as reversal.
7. Record actual appointment and treatment where clinically appropriate and voluntarily accepted; coverage authorization does not guarantee delivery.
8. Independently adjudicate patient-relevant outcome, including appropriate alternatives, unresolved need, clinical harm and patient burden.

The proposed event ledger only handles fictional non-drug transaction states. It does not encode legally valid authorization deadlines, rights or actual coverage; real exceptions and payer-specific provisions require independent review. An expired authorization marker does not itself justify refusing medically necessary care.

## Alternatives and balancing outcomes

Compare actual ordinary workflow, strongest feasible deterministic simplification and requirement verification, bounded candidate evidence preparation with unchanged decision authority, and combined workflow/receiving capacity improvement. Measure appropriate completed care, correct and timely determinations, requests for more information, appeals and reversals, unresolved demand, provider and payer work, patient financial burden, adverse outcomes and access inequity. A faster denial, fewer submitted requests or lower payer expenditure alone is not evidence of benefit. Track cases that never reach submission.

## Blocked local gates

- Verified plan, service, applicable law and contractual requirement.
- Actual independent clinical and coverage decision authority.
- Local patient communication, consent/permission where relevant, and appeal/correction routes.
- Actual integration, source accuracy, permitted actors, security and fallback.
- Receiving-service and independent reviewer capacity.
- Independent comparative evaluation and patient-centered decision on scale.

No actual clinical or coverage action is authorized by this dossier.

The separately linked CMS API FAQ provides technical orientation, not evidence that the local payer interface is operational. [^us-api]

## References

[^hc-e054]: CMS. CMS-0057-F fact sheet, 17 January 2024. https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f [Source record E054](../../evidence/SOURCES.md#e054).

[^hc-e224]: CMS. CMS-0062-P proposed rule fact sheet. https://www.cms.gov/newsroom/fact-sheets/2026-cms-interoperability-standards-prior-authorization-drugs-proposed-rule [Source record E224](../../evidence/SOURCES.md#e224).

[^us-api]: CMS. Prior Authorization API FAQ. https://www.cms.gov/initiatives/burden-reduction/overview/interoperability/frequently-asked-questions/prior-authorization-api [Source record E494](../../evidence/SOURCES.md#e494).

See [official-source recheck](SOURCE_CHECK.md), [comparative protocol](PROTOCOL.md), and [US roadmap](../united-states/IMPLEMENTATION_2040.md).
