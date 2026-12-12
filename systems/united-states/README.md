# United States: AI-native healthcare roadmap

**Version:** 0.1 | **Date:** 2026-11-29 | **Status:** proposed contextual roadmap, not a completed health-system review, legal opinion or authorized national policy.

## Starting context

A heterogeneous mix of commercial insurance, public programmes, integrated delivery networks, independent practices and safety-net providers means the same intervention can have different financial incentives. OECD reports 2024 expenditure of USD 14,885 per person adjusted for purchasing power; this is descriptive, not a measure of administrative waste. CMS-0057-F targets specified impacted payers and certain interoperability and prior authorization processes. HTI-1 includes certification and transparency requirements; it is not blanket approval of AI.

## Opportunity

Simplify administrative transactions before automating; use applicable FHIR interfaces for eligibility, documentation and authorization coordination; test integrated clinical and operational workflows where payment supports value.

## Responsibility and ownership

Payers, providers, health IT vendors, federal and state regulators, professional and patient groups; distinguish contracting and clinical responsibility for each setting.

The national or regional sponsor should be accountable for benefits and transparency. Each specific service needs a clinical/operational owner, implementation and security leads, independent evaluator, patient involvement, and explicit responsibility for receiving services and failures. This is a proposed role structure, not a claim about existing statutory assignments.

## Phased implementation

| Horizon (conditional, not predictive) | Proposed actions |
|---|---|
| 2026–2028 | Identify transaction burden, authorization delays and clinician time; map applicable payer/API requirements, data rights and state/federal obligations. |
| 2029–2032 | Test bounded administrative automation with appeal and correction routes; evaluate both denial and inappropriate approval, timeliness, patient costs and staff burden. |
| 2033–2036 | Evaluate longitudinal clinical workflows in settings able to coordinate care and share appropriate information; align reimbursement with outcomes rather than AI activity counts. |
| 2037–2040 | Scale validated arrangements across comparable organizations, retaining coverage-specific protections and portability. |

### Minimum readiness gates

Before a new task is executed, establish the local intended use, applicable law, source and target evidence, accountable owner, patient protections, safe fallback, clinically appropriate endpoints, uncertainty and escalation capacity. Scale based on evidence rather than a calendar. Administrative activities need proportionate controls; clinical delegation requires task-specific validation and authorization. A national standard or regulatory policy does not itself authorize a particular AI workflow.

## Candidate initial study

Compare simplified rule-based and AI-assisted authorization preparation for a defined transaction type. Independently adjudicate correctness, appealability, patient delays and downstream burden; do not use autonomous denial decisions as an initial experiment.

Design with local clinical and patient stakeholders. Record eligibility, comparator, baseline, adoption, costs, quality, harms, uncertainty and prespecified outcomes; use independent evaluation and an appropriate prospective design. A proposal is not proof of effect.

## Measurement

Appropriate authorization turnaround; treatment access; appeal outcomes; administrative time by payer/provider/patient; documentation quality; out-of-pocket burden; clinical outcomes; incremental and total costs.

Report definitions, denominator, date, setting, data completeness, uncertainty and distribution. Separate service process, patient outcomes and costs; assess whether improvements merely shift burden. Use locally relevant subgroup measures with privacy protections.

## Counterexamples and failure conditions

Automating a dysfunctional authorization rule may accelerate denials rather than improve care. One party's savings can increase another party's workload. Higher provider revenue is not automatically lower societal cost.

Additional stop or revision conditions: inability to provide safe fallback, unacceptable serious harm, clinically material inequity, failed security or permissions, unavailable receiving capacity, or no demonstrated benefit after realistic costs. Record negative outcomes.

## Evidence anchors and unresolved research

- [E045](../../evidence/SOURCES.md#e045)
- [E054](../../evidence/SOURCES.md#e054)
- [E055](../../evidence/SOURCES.md#e055)
- [E074](../../evidence/SOURCES.md#e074)
- [E076](../../evidence/SOURCES.md#e076)

The official sources establish policy and infrastructure context only. A complete profile must still extract dated indicators, laws and regulatory scope, payer/provider responsibilities, current workforce/capacity, evidence from local deployments, patient preferences, costs and financing. Check actual implementation and amendments, not only announcements. Do not assign national performance rankings or transfer effects without justification.

See [comparison and transportability](../transportability.md), [financing](../../implementation/financing/README.md), [deployment](../../implementation/deployment/README.md) and [shared roadmap](../../implementation/ROADMAP.md).

## Expanded implementation companion

[Administrative simplification and accountable care](IMPLEMENTATION_2040.md), including the April 2026 proposed rule E224 as a proposal rather than final law.


## US policy and executive companion

Read the [United States policy and executive companion](../../blueprint/policymakers/US_COMPANION.md), applying the global blueprint to US payment, administrative AI, coverage, regulation, safety-net capacity, consumer protection and a worked 1,000-physician budget. The existing pilot files remain the detailed implementation examples.
