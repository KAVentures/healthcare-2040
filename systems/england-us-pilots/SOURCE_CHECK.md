# Official-source recheck — England and United States

2 December 2026. Targeted general-web retrieval, not comprehensive legal research. The following search queries were executed:

- site:england.nhs.uk neighbourhood health framework 2026 integrated care boards neighbourhood providers 2026
- site:gov.uk neighbourhood health framework 2026 England neighbourhood health delivery
- site:cms.gov CMS-0057-F prior authorization 2026 2027 impacted payers non drug
- site:cms.gov 2026 prior authorization drugs CMS-0062-P proposed rule final status December 2026
- site:england.nhs.uk NHS referral to treatment waiting times consultant led referral guidance e referral advice guidance
- site:england.nhs.uk NHS e-referral service advice and guidance referral specialist 2026
- site:digital.nhs.uk NHS e-referral service advice guidance provider referrer
- site:cms.gov CMS-0057-F payer to payer enforcement discretion 2027 2026 FAQ
- site:federalregister.gov CMS-0062-P final rule prior authorization drugs 2026

CMS final-rule fact sheet HTML was opened and relevant provisions inspected. NHS England delivery-model HTML was blocked by a browser challenge, so only indexed excerpts are used for that source. Other selected sources were inspected through indexed official excerpts. No PDF text, comprehensive Federal Register docket, contract, local policy or full legal opinion was examined. Verify complete current legal instruments and applicable commencement, amendments, payer and local scope independently before real use. The original round retained provisional identities; the 3 December recheck registered E485–E494.

## England

The March 2026 neighbourhood framework describes planning and commissioning collaboration between integrated care boards (ICBs), local authorities, health and wellbeing boards and other partners. It is a framework for developing services, not evidence that any particular neighbourhood has a functioning service or capacity. [^hc-e223]

NHS England's indexed delivery-model guidance describes locally developed neighbourhood planning and notes that primary-care contracts continue to have national determination and local commissioning. The indexed centre guidance describes practical estate and planning arrangements. Neither is an approved local budget or evidence of actual commissioned service. Recent Health Bill material is explicitly a bill fact sheet, not a basis for asserting enacted duties. [^en-delivery][^en-centres][^en-bill]

The NHS e-Referral Service advice-and-guidance documentation describes communication between referrers and specialist service teams and distinguishes advice from referral. The indexed guide says that a receiving clinician may request further information; the joint guidance distinguishes an advice response that needs referrer action from a referral into triage. The referrer optimization guide includes non-app routes for referral information and telephone support. [^en-ag][^en-ag-management][^en-joint][^en-access]

**Design implications:** map the actual local commissioning contract, provider role, participating service, response and capacity, clinical responsibility and fallback. Test ordinary specialist advice workflow before adding AI preparation. Do not equate reduced referrals with benefit, or an advice response with clinical resolution. The study's proposed elapsed time is not an NHS referral-to-treatment clock; determine applicable official reporting definitions separately. [^en-rtt]

## United States

The CMS-0057-F official fact sheet identifies Medicare Advantage organizations, state Medicaid and CHIP fee-for-service programmes, Medicaid managed care plans, CHIP managed care entities and qualified health plan issuers on federally facilitated exchanges as impacted payers. Operational provisions generally start in 2026 and API requirements generally in 2027, with dates depending on payer and provision. [^hc-e054]

The fact sheet distinguishes non-drug items and services from drugs. It specifies reasons for denial beginning in 2026, public reporting of certain aggregate metrics and response timeframes of 72 hours for expedited requests and seven calendar days for standard requests for impacted payers other than FFE QHP issuers. It describes prior authorization APIs supporting approval with expiry information, denial with reasons, and requests for additional information. The FAQ separately discusses processes and metrics. These are descriptions of specified provisions, not universal timeframes for all US plans or actual treatment deadlines. The CMS process FAQ also specifies that decisions must be as expeditious as the medical condition requires, and identifies programme-specific conditional extensions; consult the applicable regulation. [^us-process] [^hc-e054][^us-process][^us-api]

CMS's official pages accessed here continue to label CMS-0062-P as a proposed rule that would extend many provisions to drugs. No final drug rule was established by this bounded search. The proposal's current docket and status must be rechecked before a drug-related study; the pilot is deliberately non-drug. [^hc-e224]

**Design implications:** identify the actual payer, service, coverage and current applicable rule before selecting a pathway. Confirm the real portal/API, integration version, authentication, required documentation and patient rights. Do not treat a national requirement, an announced date or technical conformance as proof that a particular API is live or that an individual request is appropriate. The pilot does not classify urgency, generate coverage rules, decide approval or denial, automate appeal decisions, or change clinical care. Actual payer decisions and subsequent care must be independently measured.

## Status register

| Item | Access in this pass | Status / use |
|---|---|---|
| England neighbourhood framework | Indexed official page | Policy orientation only |
| England delivery models and centre guidance | Indexed; delivery HTML blocked | No local contract or capacity asserted |
| England e-RS advice and joint guidance | Indexed official pages | Existing workflow orientation, not universal pathway |
| England Health Bill fact sheet | Indexed | Proposal context, no enacted-duty inference |
| CMS-0057-F fact sheet | Opened HTML | Specific summary provisions; full regulation review outstanding |
| CMS process and API FAQs | Indexed official pages | Clarifying orientation; confirm version |
| CMS-0062-P | Indexed official pages | Proposal, not assumed final |
| Local contracts, site implementation, eligibility and authority | Not retrieved | Unknown / blocked |

## References

[^hc-e223]: DHSC and NHS England. Neighbourhood health framework, 17 March 2026. https://www.gov.uk/government/publications/neighbourhood-health-framework/neighbourhood-health-framework [Source record E223](../../evidence/SOURCES.md#e223).

[^hc-e054]: CMS. CMS-0057-F fact sheet, 17 January 2024. https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f [Source record E054](../../evidence/SOURCES.md#e054).

[^hc-e224]: CMS. CMS-0062-P proposed rule fact sheet. https://www.cms.gov/newsroom/fact-sheets/2026-cms-interoperability-standards-prior-authorization-drugs-proposed-rule [Source record E224](../../evidence/SOURCES.md#e224).

[^en-delivery]: NHS England. Next steps on neighbourhood health and new delivery models. https://www.england.nhs.uk/long-read/next-steps-on-neighbourhood-health-and-new-delivery-models/ [Source record E485](../../evidence/SOURCES.md#e485).

[^en-centres]: NHS England. Neighbourhood health centre guidance for regions and integrated care boards. https://www.england.nhs.uk/long-read/neighbourhood-health-centre-guidance-for-regions-and-integrated-care-boards/ [Source record E486](../../evidence/SOURCES.md#e486).

[^en-bill]: DHSC. Health Bill: supporting joined-up local health and care services, fact sheet. https://www.gov.uk/government/publications/health-bill-supporting-joined-up-local-health-and-care-services-fact-sheet/health-bill-supporting-joined-up-local-health-and-care-services-fact-sheet [Source record E487](../../evidence/SOURCES.md#e487).

[^en-ag]: NHS England Digital. Advice and guidance overview for the NHS e-Referral Service. https://digital.nhs.uk/services/e-referral-service/document-library/advice-and-guidance-overview [Source record E488](../../evidence/SOURCES.md#e488).

[^en-ag-management]: NHS England Digital. Advice and guidance request management. https://digital.nhs.uk/services/e-referral-service/document-library/advice-and-guidance-request-management [Source record E489](../../evidence/SOURCES.md#e489).

[^en-joint]: NHS England Digital. Joint guidance on the use of the NHS e-Referral Service. https://digital.nhs.uk/services/e-referral-service/joint-guidance-on-the-use-of-the-nhs-e-referral-service [Source record E490](../../evidence/SOURCES.md#e490).

[^en-access]: NHS England Digital. How to use e-RS for referrers. https://digital.nhs.uk/services/e-referral-service/optimising-e-rs/referrers [Source record E491](../../evidence/SOURCES.md#e491).

[^en-rtt]: NHS England. Consultant-led Referral to Treatment Waiting Times Rules and Guidance. https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/rtt-guidance/ [Source record E492](../../evidence/SOURCES.md#e492).

[^us-process]: CMS. Improving Prior Authorization Processes FAQ. https://www.cms.gov/initiatives/burden-reduction/overview/interoperability/frequently-asked-questions/improving-prior-authorization-processes [Source record E493](../../evidence/SOURCES.md#e493).

[^us-api]: CMS. Prior Authorization API FAQ. https://www.cms.gov/initiatives/burden-reduction/overview/interoperability/frequently-asked-questions/prior-authorization-api [Source record E494](../../evidence/SOURCES.md#e494).

The 3 December recheck linked all ten provisional footnotes to canonical identities. Delivery models, centre guidance and RTT guidance remained indexed-only (direct HTML browser challenge). The other seven pages opened in HTML. These source records are policy/technical context, not independent outcome studies. Access records and exact applicability require independent review.
