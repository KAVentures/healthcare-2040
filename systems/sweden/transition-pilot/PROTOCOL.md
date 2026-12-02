# Comparative evaluation protocol: hospital-to-community coordination in Sweden

Proposal, not a registered or approved study. Date: 2 December 2026. No specific provider, municipality, patient, clinical pathway, authority or real data has been selected. See the [official-source orientation](SOURCE_CHECK.md) before considering any local feasibility work.

## Question and hypotheses

Primary question: for an independently defined transition population, does a specific, locally authorized candidate coordination workflow improve appropriate completed transitions by a clinically justified horizon relative to the strongest feasible ordinary coordination improvement, while preserving safety, patient choice, receiving-service capacity and equitable access?

Hypotheses, to be tested rather than asserted:

- More timely or more complete information might reduce avoidable work and unresolved handoffs, but only where missing information is a binding problem.
- Better upstream preparation might increase receiving demand without increasing actual service capacity.
- A combined intervention may produce a different effect from either component alone, with added recurring costs and training requirements.
- A local financial benefit can coexist with higher joint resource use or increased municipal, patient or caregiver burden.
- Better recorded closure can reflect improved ascertainment rather than improved real care.

The four existing ambulatory follow-up study families motivate comparison of active ordinary alternatives, positive and null outcomes, and independent verification; they do not estimate the proposed Swedish transition effect. [^hc-e456][^hc-e463][^hc-e457][^hc-e464]

## Clinical scope and patient participation

Define a single established local care pathway and a clinically meaningful source cohort independently of the candidate. The responsible clinician determines clinical readiness and necessary treatment under existing rules; the candidate does not decide discharge, medication, urgency, legal eligibility or statutory responsibilities. Include cases without digital participation, people with language and accessibility requirements, unresolved cases, and cases whose care occurs outside the visible systems where lawful ascertainment is possible.

Before collecting data, involve patient and caregiver representatives, hospital clinicians, regional outpatient staff, municipal services and local clinical, legal, privacy, ethics and methods reviewers. Agree on accessible explanations, ordinary alternatives and an independent route to care. Research participation or use of a candidate must not determine access to appropriate care.

## Alternatives

| Configuration | Design | Essential measurement |
|---|---|---|
| Current ordinary | Existing coordination, staffing and information workflow | Actual delays, harms, hidden work and data gaps |
| Strengthened ordinary | Clear responsibility, ordinary reconciliation and outreach, receiving-service improvement | Additional staff and resources, fidelity and cost |
| Candidate support | Version-bound context and draft preparation under local human review | Actual accuracy, review time, exceptions, fallback and recurrent cost |
| Combined | Candidate and verified receiving-service redesign | Interaction, capacity use, attribution and affordability |

The alternatives are illustrative. Select a feasible comparator with local participants, not an intentionally weak baseline. Establish current ordinary care before deciding whether a separate AI evaluation is worthwhile. An intervention that changes staffing or capacity is a package, not a pure model effect.

## Evaluation sequence and design

1. Conduct lawful retrospective process measurement and review missingness, handoff delays, responsibilities and existing alternatives. Do not select only visible digital tasks.
2. Conduct offline, version-pinned evaluation of fictional cases and approved de-identified material where lawful. Independently test wrong identity, contradictory records, stale facts, missing data, withdrawal, outages, inaccessible communication, unavailable services and material correction.
3. If separately approved, conduct prospective shadow evaluation without relying on candidate output to make clinical decisions. Assess coverage, accuracy, workflow burden, and whether oversight is operationally feasible.
4. Only after independent review and locally authorized feasibility, consider a comparative study. Account for interference when staff, beds or receiving services are shared. Use cluster randomization if feasible and justified, or prespecified alternative design with explicit assumptions. Determine sample size, meaningful margins, follow-up, allocation and statistical analysis independently.
5. Assess actual benefits, harms, costs, accessibility, workload and continuity before any decision on scale. Make negative or inconclusive findings visible.

The simulation is not an evaluation result or authorization to perform any of these stages in a real setting.

## Estimands and data contract

The main population is the independently defined eligible source cohort, not cases the candidate flags. The primary endpoint is locally adjudicated appropriate completed transition by a predeclared horizon. Define a unit (person, episode or obligation) before enrollment, distinguish repeated transitions, and avoid post-assignment selection. For a randomized design, analyze intended assignment independently of actual use; record actual exposure separately. Do not condition on receipt, acceptance or closure. Consider competing events, withdrawal and incomplete follow-up explicitly with clinical and methods reviewers.

| Endpoint domain | Required denominator | Required distinction |
|---|---|---|
| Eligibility | Entire source roster | Unknown eligibility vs ineligible |
| Transition completion | Eligible mature cohort | Clinically appropriate completion vs recorded completion |
| Clinical readiness | Independently assessed cases | Ready assessment vs actual discharge |
| Handoff | Eligible cases needing receiving work | Notification vs actual receipt vs acceptance |
| Receiving service | Eligible cases with relevant receiving need | Promised, staffed, scheduled and delivered |
| Delay | Source cohort with defined origin and horizon | Waiting distribution and unresolved cases |
| Safety | Prespecified assigned/exposed populations | Material harms, ordinary baseline and competing events |
| Return utilization | Prespecified eligible source cohort | Appropriate return vs avoidable adverse outcome |
| Access | Eligible people, including nonusers | Digital/non-digital access, preference, language and disability |
| Workforce | Eligible shifts by role and organization | Active review, rework, unpaid work and interruption |
| Capacity | Relevant service-period/resource type | Ordinary demand, actual capacity, queues and exception work |
| Economics | Actor-period and joint perspective | Real resource costs vs payment transfers and patient costs |

Measure definitions, independent reference, collection dates, numerator, denominator, missingness and limitations must be versioned. The [field register](FIELDS.md) is a starting point, not a validated instrument.

## Missingness and uncertainty

Sample flagged, unflagged and unknown-flag source records with independently specified clinical review and a justified sampling plan. Record nonreview and disagreement; unknown eligibility is not zero. Keep records with missing or delayed outcome information in the relevant cohort. Report ascertainment and actual clinical completion separately. The existing [ascertainment model](../../../implementation/deployment/closed-loop-contracts/ASCERTAINMENT.md) provides logical bounds conditional on a correct declared finite roster; statistical inference requires separate methods. Examine differential missingness, cluster effects, temporal changes, competing events, interference and sensitivity to definitions.

The new synthetic ledger distinguishes an observed event time from the recording time of final verification; it deliberately does not implement a full prospective trial system or independent eligibility reference. Real histories need secure provenance, corrections, independent adjudication and comprehensive missingness.

## Economic and operational assessment

Use separate regional, municipal, patient/caregiver and joint perspectives. Measure actual changes in work, staffing, procurement, integration, support, capacity, transport, patient costs and ordinary service displaced. No payment transfer is itself a joint resource saving. Verify local agreements and actual statutory conditions; do not calculate legal liability with the fictional model. A lower budget impact is not proof of clinical benefit. Record resource shortfall and actual fallback capacity. Compare incremental benefit and opportunity cost under uncertainty.

## Stopping, correction and publication

Before any separately authorized local study, specify independent clinical safety oversight, continuity, escalation, reporting, correction, material change and stop criteria. No universal thresholds or timing rules are proposed. A candidate may be rejected or retired in favor of ordinary improvement. Preserve adverse results, deviations, nonadoption, patient choice, missingness, version changes and unresolved claims. Publish privacy-safe aggregates after independent review. No identifiable patient data belongs in the repository.

## References

[^hc-e456]: Atlas SJ et al. JAMA 2023;330:1348–1358. https://doi.org/10.1001/jama.2023.18755 [E456](../../../evidence/SOURCES.md#e456).
[^hc-e463]: Murphy DR et al. J Clin Oncol 2015;33:3560–3567. https://doi.org/10.1200/JCO.2015.61.1301 [E463](../../../evidence/SOURCES.md#e463).
[^hc-e457]: Zubkoff L et al. JAMA Netw Open 2024;7:e2440269. https://doi.org/10.1001/jamanetworkopen.2024.40269 [E457](../../../evidence/SOURCES.md#e457).
[^hc-e464]: Chima S et al. Br J Gen Pract 2025;75:e306–e315. https://doi.org/10.3399/BJGP.2024.0491 [E464](../../../evidence/SOURCES.md#e464).

The proposed design, measures and gate sequence are not validated by these reports. See [transfer dossier](TRANSFER.md), [local pathway](PATHWAY.md), [official-source orientation](SOURCE_CHECK.md), [time-conversion protocol](../../../research/evidence-pilots/time-conversion/PROTOCOL.md).
