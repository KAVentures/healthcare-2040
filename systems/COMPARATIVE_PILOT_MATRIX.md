# Comparative implementation: Sweden, England and the United States

These are proposed early study configurations, not a ranking of healthcare systems. They respond to different institutional boundaries and can be adapted to other settings.

| Dimension | Sweden | England | United States |
|---|---|---|---|
| Initial research mechanism | Region–municipality continuity | Neighbourhood and hospital coordination | Payer–provider transaction and care coordination |
| Comparator | Ordinary transition plus conventional improvement | Ordinary care plus neighbourhood redesign | Ordinary process plus deterministic simplification |
| Candidate AI role | Context and authorized handoff preparation | Context, documentation and accountable follow-up | Evidence-linked transaction preparation and permitted submission |
| Primary endpoint candidate | Appropriate completed transition or defined delay | Appropriate care completion and patient journey | Time to appropriate treatment and correct processing |
| Resource interaction | Staffed community and hospital capacity | Community, primary and specialist capacity | Coverage, provider capacity and patient costs |
| Major failure to test | Cost or workload shifted to municipalities | Demand shifted into constrained neighbourhood services | Faster inappropriate denial or cost transfer |
| Transfer boundary | Regional/municipal duties and data | Local service and financing structure | Payer, state, service and regulatory scope |

## Common evaluation

Use a shared protocol for intended use, eligible denominator, comparator, appropriate outcome, clinical harm, access, workforce, costs, data and recovery. Preserve local definitions and report them explicitly. A shared record does not make unlike endpoints quantitatively comparable. Harmonize only when constructs and data support it.

Measure both time to a decision and time to observed patient benefit. Record nonadoption, unavailable data, failed integration, receiving capacity and rejected proposals. Include local legal review. Compare a non-AI design with AI-enabled designs; evaluate interactions rather than assume effects add.

## Research question H23

A pathway investment may have a positive joint resource benefit while being financially unattractive to the institution that must implement it. A transparent, lawful cross-boundary agreement might unlock beneficial adoption, provided actual patient outcomes and safety criteria are met. Test the hypothesis with prospective measured actor-level costs and effects; a synthetic transfer interval does not establish policy effectiveness.

See the [economic working note](../research/working-papers/006-cross-boundary-incentives.md) and [protocol](../research/protocols/cross-boundary-implementation.md).

## Sweden-specific study preparation

The [Swedish region–municipality transition dossier](sweden/transition-pilot/README.md) expands the Swedish comparison into a narrow proposed study, with a dated legal/infrastructure orientation, explicit nontransportability of existing ambulatory trial effects, local gate worksheet and fictional cross-actor resource and cash-flow model. The same outcome definitions, responsibilities and costs must not be presumed for other countries.

## England and US pilot preparation

The [two new pilot dossiers](england-us-pilots/README.md) specify distinct local specialist-advice and non-drug authorization workflows, with a [dated official-source orientation](england-us-pilots/SOURCE_CHECK.md), [comparative research protocol](england-us-pilots/PROTOCOL.md), versioned fictional event ledger and matched abstract resource model. They share measurement concepts but are not a cross-country ranking or numerical transfer of effects.

## Comparative hypothesis: receiving capacity modifies the effect of AI

**Status:** prospective protocol concept, not a registered study, pilot agreement or evidence of mechanism. Existing trials cited in the core do not establish the proposed causal interaction. The aim is to learn whether capacity affects realized benefit and whether adding capacity improves outcomes more with AI than without it.

### Design

Select one sufficiently common non-emergency pathway (for example indicated follow-up after an abnormal screening or laboratory result) with a locally accepted indication, a defined follow-up window and an independently ascertainable appropriate action. Choose a high-income region and a constrained rural county/district with local clinical partners. Selection depends on clinical equivalence, baseline burden, feasibility, ethics and governance; Sweden and a Kenyan county are candidate settings, not recruited sites. Avoid comparisons of unrelated diseases.

Where feasible, cluster-randomize clinics or catchments within each context in a 2×2 factorial design:

| Arm | Access/decision service | Receiving arrangements |
|---|---|---|
| A | Optimized conventional navigation or assessment | Existing acceptable standard care |
| B | Evaluated AI-supported navigation or assessment | Existing acceptable standard care |
| C | Optimized conventional navigation or assessment | Additional funded capacity package |
| D | Evaluated AI-supported navigation or assessment | Additional funded capacity package |

The capacity package should address the prospectively measured constraint: for example protected follow-up slots, staff response time or transport support. Record fidelity and actual resource use. It must be defined before allocation, with ethical approval, and may not withhold necessary standard care. If an intervention cannot be safely randomized, use a prospective controlled design with explicit identification assumptions, or restrict the study to settings where equipoise holds.

### Estimands and measurement

Use the eligible roster defined before exposure, not only people who use AI or receive positive recommendations. The primary endpoint is the proportion with a clinically appropriate next action documented and independently adjudicated within the locally justified time horizon; track informed declination separately from treatment completion and unresolved need. Secondary endpoints include patient-relevant outcomes, undertriage, inappropriate referrals, avoidable travel, household and provider cost, clinician time, delayed or missed action, displaced care, equity and missingness. Predefine harms and stopping rules with local experts.

Let pA, pB, pC and pD denote arm-specific probabilities of appropriate completion. The absolute-risk interaction is (pD − pC) − (pB − pA): the incremental AI effect with additional capacity minus the incremental AI effect with ordinary capacity. Also estimate pB − pA, pD − pC, pC − pA and pD − pB. The capacity package may improve care even without AI. Use intention-to-treat estimates accounting for clustering, spillover, pre-specified strata and missing outcomes. Set the sample size and clinically meaningful margins with local methodologists after feasibility data; no invented effect size or powered sample is asserted.

Measure baseline supply (staffed slots, turnaround, essential supplies, transport and actual affordability), demand, process failures, accepted referrals and the ability to complete actions. Record model quality, workflow fidelity, patient choices, information gaps, eligibility and provider acceptance. These can distinguish competing explanations; do not condition the primary causal analysis on post-allocation mediators. Assess effect heterogeneity across contexts without interpreting cross-country differences as the causal effect of income or baseline capacity. Use a prespecified interaction test and sensitivity analyses; report uncertainty even when the effect is null.

If the interaction is negligible, imprecise, reversed or attributable to a different barrier, do not claim a capacity mechanism. A package that improves referral completion but harms other patients or increases unjustified interventions does not satisfy the broader objective.

### Conditional 2040 scenario predictions

These are testable directional propositions, not forecasts or observed outcomes. Establish a measured local baseline in 2026–2030, repeat measurements at agreed intervals through 2040 and publish null/adverse results.

| Context and institutional starting point | Conditional prediction and observable comparison | Falsification or trade-off |
|---|---|---|
| Japan: community-based integrated care ([Japan Ministry of Health, Labour and Welfare: community-based integrated care](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/hukushi_kaigo/kaigo_koureisha/chiiki-houkatsu/index.html)) | In participating home-care pathways, more appropriate episodes resolved at home and less physician travel/administration time per resolved episode than baseline or comparable conventional programmes | Higher avoidable transfers, caregiver burden, missed deterioration, or no improvement |
| India: district hub-and-spoke example in Maharashtra ([Maharashtra National Health Mission: telemedicine](https://nhm.maharashtra.gov.in/en/scheme/telemedicine/)) | Multilingual AI-supported spokes reduce travel and time to appropriate specialist resolution versus ordinary telemedicine and navigation | Higher undertriage, costs to households, language disparities or inappropriate referrals |
| Rural Kenya: community health promoter programmes ([Kenya Ministry of Health: community health promoter capacity building](https://health.go.ke/nationwide-capacity-building-community-health-promoters)) | In a setting with funded response/transport/supplies, supported first contact improves timely appropriate referral or resolution compared with conventional community care | No downstream improvement, diversion from essential services, connectivity exclusion, household cost or serious harm |

These settings do not stand for entire countries. In all three, measure physician and community-worker time by task, actual demand, local staffing and coverage. Outcomes are conditional on demonstrated model capability and adequate safe implementation; document where those conditions fail.

### International review and authorship before stronger global claims

The current work is a Sweden-led, AI-assisted comparative proposal, not a consensus of the represented health systems. Invite substantive critique from a district or primary-care clinician and public health researcher in India; a community health practitioner and county-level service researcher in a constrained context such as rural Kenya; a clinician or health economist familiar with US or German insurance-based care; and a Japanese ageing/home-care expert. Patient/community representatives and a trial methodologist should help set endpoints, burden measures and ethics requirements. Provide a bounded review packet: core manuscript, actor map, context scenario, trial protocol and relevant sources.

Ask contributors to correct institutional assumptions, identify locally relevant evidence and co-design the evaluation. Offer authorship only for substantial contributions meeting applicable journal criteria and final approval; reviewers may opt for acknowledgement with consent. The founding author's emergency-medicine perspective can provide a high-income clinical viewpoint, but any personal narrative must be authored or explicitly approved by that person. Do not fabricate interviews, personal experiences, names, affiliations, consent or partnerships.

No external contributor has been recruited or study site agreed by this revision. Until meaningful local review and comparative evidence exist, the project's global ambition should be described as a framework for international adaptation, not comprehensive country assessment or validated global effectiveness.
