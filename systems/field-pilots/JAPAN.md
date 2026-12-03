# Japan: medication continuity across hospital, community and pharmacy

Independent research proposal for a locally defined discharge or home-care transition involving a hospital, community clinician and pharmacy or other appropriate receiving service. No real service or participant selected; no prescribing, medication recommendation, legal entitlement or clinical authority.

## Why this task

The Digital Agency's Healthcare DX dashboard identifies distinct components of digital health infrastructure. Its electronic prescription indicator is a facility-based measure with a specific denominator, not a measure of an individual patient's current medication or safety. MHLW describes community-based integration of medical care, long-term care, housing and support. This suggests studying real transitions rather than digital adoption alone. [^jp-dx][^jp-rx][^jp-definition][^jp-community]

Choose a clinically defined population with an existing need for medication reconciliation after transition. The candidate may help prepare a source-linked discrepancy list for qualified human review, never generate a medication decision. A prescription, dispense record, patient-reported use and clinical intent are separate observations. Absence of a record is not proof of no medication.

## Study pathway

| Stage | Local actor to establish | Evidence | Counterexample |
|---|---|---|---|
| Eligibility | Independent clinical reviewer | Complete source roster | Excluded people without electronic records |
| Current treatment intent | Treating clinician | Independently verified plan | Conflicting plan versions |
| Context retrieval | Authorized local actor | Actual source availability, permission and timestamp | Paper or unavailable prescription |
| Reconciliation preparation | Qualified supervised team | Explicit source and discrepancies | Incorrect translation or inferred dose |
| Clinical review | Responsible qualified clinician | Actual clinical decision separate from draft | Approval of stale context |
| Communication | Source and receiving service | Confirmed recipient, acknowledgment and correction | Message without action |
| Actual medication continuity | Local clinical/pharmacy service | Appropriate verified receiving action | Dispensing record alone |
| Endpoint | Independent adjudicator | Meaningful discrepancy resolution or clinically appropriate care | Administrative task closure |

Use locally appropriate language, including assessment of source text, structured field semantics and accessibility. Do not rely on automated translation for clinical meaning without independent review. Caregiver participation is voluntary and subject to actual applicable authority; do not assume relatives can access or decide for a patient.

## Strong alternatives

Compare current ordinary reconciliation and communication, strengthened conventional review with named receiving team and available time, reviewed candidate preparation without changing clinical authority, and combined service redesign. A combined change in staff or transport is a package, not an isolated model effect.

## Resources and payment

Establish actual medical and long-term-care provider arrangements, relevant municipal and prefectural functions, approved data use, and current payment units. Measure staff time, review, integration, pharmacy and home/community receiving capacity, travel, caregiver time and financial burden. A shortened hospital episode may simply transfer costs or unpaid work. The research does not estimate savings from Japan's national bed counts or dashboard adoption.

## Endpoint and failure conditions

Define actual clinically meaningful reconciliation and appropriate receiving action across the entire eligible cohort. Record independently confirmed discrepancies, missed discrepancies, new errors, clinical consequences, actual service, access, patient and caregiver burden, and time to resolution. A candidate is not superior simply because it generates more discrepancies or alerts. Verify reference adjudication and actual recording delays; follow up nonusers and missing source records where lawful.

Do not deploy if a source restriction cannot be honored, a correction fails to reach the receiver, a qualified reviewer lacks time, no actual receiving service is available, or ordinary service is displaced. Independent clinical, legal, privacy, methods and patient/community review remains required. No local values known.

## References

[^jp-dx]: Japan Digital Agency. Healthcare DX dashboard. https://www.digital.go.jp/en/resources/govdashboard/healthcare-dx [E059](../../evidence/SOURCES.md#e059).
[^jp-rx]: Japan Digital Agency. E-Prescription Adoption Dashboard. https://www.digital.go.jp/en/resources/govdashboard/electronic-prescription [E298](../../evidence/SOURCES.md#e298).
[^jp-definition]: Japan Digital Agency. Data definition: E-Prescription Adoption Dashboard. https://www.digital.go.jp/en/resources/govdashboard/electronic-prescription/description [Source record E503](../../evidence/SOURCES.md#e503).
[^jp-community]: MHLW. 地域包括ケアシステム. https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/kaigo_koureisha/chiiki-houkatsu/index.html [Source record E504](../../evidence/SOURCES.md#e504).

[Access limits](SOURCE_CHECK.md), [country programme](../japan/IMPLEMENTATION_2040.md), [field protocol](PROTOCOL.md).
