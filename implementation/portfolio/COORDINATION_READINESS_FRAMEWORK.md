# Integrated readiness framework for reliable AI-enabled coordination

Project author: Koyar Afrasyab, M.D. AI-assisted research modeling and drafting.

**Status:** proposed investment and implementation review framework, not a clinical guideline, safety certificate, procurement approval or production architecture. The linked calculations are synthetic. No patient data or measured clinical outcomes are included.

## Purpose

Healthcare transformation should improve the actual delivery of necessary care, not just generate better plans, more records, or more tasks. Before scaling an AI-enabled coordination pathway, establish what it is intended to change, whether the change is feasible under real service conditions, and whether the resulting care is independently confirmed. Assess conventional non-AI improvements alongside AI approaches.

This framework consolidates the project's recent finite research into a single sequence of review gates. The proposed gates need qualified local assessment and evidence. They are not validated thresholds.

## A. Readiness gates

| Gate | Decision question | Required local evidence | Linked research |
|---|---|---|---|
| A1 — Scope and outcome | What necessary care or service obligation is affected? | Original eligible roster, current care process, meaningful comparator, clinical owner and independently ascertainable outcomes | [Uncertain completion](../../research/simulations/uncertain-completion-reconciliation/README.md) |
| A2 — Preparation | Can every proposed alternative actually be prepared? | Qualified staff, training, dependencies, maintenance costs, authorization and shared readiness budget | [Role-constrained readiness](../../research/simulations/role-constrained-readiness/README.md) |
| A3 — Timing | Can preparation and activation occur in the actual available windows? | Time-indexed qualified capacity, precedence, shared commitments and observed disruptions | [Calendar readiness](../../research/simulations/calendar-constrained-readiness/README.md), [nonanticipative recovery](../../research/simulations/nonanticipative-calendar-recovery/README.md) |
| A4 — Concurrent demand | Does the full network fit within actual available resources? | All concurrent obligations and receiving-owner capacity, separate resource units, ordinary-service protections | [Network capacity](../../research/simulations/network-capacity-hyperedges/README.md) |
| A5 — Fault support | Which simultaneous or dependent faults can occur? | Joint outage evidence, excluded-state rationale, fallback availability, common dependencies | [Regional outage recourse](../../research/simulations/regional-outage-recourse/README.md) |
| A6 — Information | What does each service actually know before deciding? | Time-pinned local observations, delivery consistency, missing and stale readings, actual verification cost | [Discordant signals](../../research/simulations/discordant-outage-signals/README.md) |
| A7 — Admission | Is the planned action currently authorized and feasible at execution? | Actual receiving capacity, resource commitments, current clinical scope and validity interval | [Reservation and recovery](../../research/simulations/reservation-execution-boundary/README.md) |
| A8 — Reconciliation | Is the task incomplete, completed, or unknown? | Independent identity linkage and actual effect/completion evidence; repeat-action justification | [Uncertain completion](../../research/simulations/uncertain-completion-reconciliation/README.md) |
| A9 — Receiving effect | Can concurrent attempts or late messages create inappropriate new effects? | Actual effect boundary, stable semantic identity, current authority, retry and retention semantics | [Concurrent reconciliation](../../research/simulations/concurrent-reconciliation/README.md) |
| A10 — Partial recovery | Which effects actually occurred and which recovery actions are available? | Dependency meanings, partial execution, irreversibility, current receiving evidence and escalation | [Partial workflow recovery](../../research/simulations/partial-workflow-recovery/README.md) |
| A11 — Future arrivals | Can recovery be invalidated by a later effect? | In-flight requests, receiver withdrawal enforcement, supported possible arrival set, recovery interruption | [Interrupted compensation](../../research/simulations/interrupted-compensation/README.md) |
| A12 — Migration | Can existing work remain valid when rules or authority change? | Versioned contracts, reauthorization semantics, locked obligations, permitted transitions, intermediate continuity and resource constraints, and actual activation evidence | [Versioned recovery](../../research/simulations/versioned-recovery/README.md), [executable migration](../../research/simulations/executable-migration/README.md) |

Use a gate outcome of demonstrated within scope, not demonstrated, or not applicable with rationale. A missing evidence record is not a pass. A pass at one gate does not imply a pass at a later gate. Record exact version, setting, relevant time window, reviewer, evidence and unresolved owner. Do not aggregate all gates into a single compensatory score that hides a hard clinical or technical constraint.

## B. A common evidence ledger

Create one local record per originally eligible obligation. Link to it any authorized digital intent, delivery attempts, actual receiving effects, resource commitments, withdrawal decisions, subsequent authorized work and independently assessed care outcomes. Use separate identifiers rather than assuming one workflow task corresponds to one patient outcome.

| Field group | Minimum proposed content |
|---|---|
| Eligibility | Original inclusion, clinical or service scope, time boundary, owner and comparator |
| Decision evidence | Available observations, timestamps, version, uncertainty and excluded information |
| Capacity | Qualified unit, resource owner, interval, current commitments, protected ordinary-service obligations |
| Authorized intent | Semantic identity, actual scope, current authority, version and expiry |
| Effect | Receiving evidence, actual occurrence, active state where relevant, historical record |
| Reconciliation | Explicit uncertainty, independent evidence source, affected dependencies and next owner |
| Migration | Old/new contract meanings, actual current state, permitted modifications and verified transition |
| Outcome | Independently verified completed care, unresolved needs, delays, missing evidence and corrections |

Do not treat an unacknowledged effect as necessarily absent. Historical ambulatory follow-up research explicitly highlights limitations of relying on documented follow-up alone.[^hc-e633] The source does not estimate a modern AI failure rate or establish a preferred recovery algorithm.

The proposed evidence ledger does not replace a medical record, nor prescribe data retention or access permissions. Actual data governance, lawful access, identity linkage, security and privacy require local review. Do not put identifiable patient data in the public project repository.

## C. Worked decision: changing a pathway while work remains active

Consider a fictional administrative coordination service with active digital steps A and B. The proposed new contract introduces a prerequisite C for B. An old request is still in flight. A is not permitted to be removed and a new C cannot yet be authorized.

1. Establish the original clinical obligation and its owner; do not infer completion from A or B.
2. Freeze the old and new semantic contract versions, actual active-state evidence and known pending requests.
3. Establish whether the old request can still create an effect after withdrawal or reauthorization.
4. Check whether the current active set satisfies the new contract. If it does not, determine whether authorized removal-only, addition-only, or some separately verified mixed transition is available.
5. Where a required prerequisite cannot be added and the dependent cannot be removed, record the infeasibility. Do not relabel an invalid state as a successful rollout.
6. Where a mathematically valid endpoint exists, demonstrate the actual transition and intermediate constraints. Atomic endpoint existence in the finite model does not make distributed effects atomic.
7. Preserve existing care, clinical responsibility and the conventional escalation route while the technical transition is assessed.

The example is intentionally synthetic. Neither the order nor the classifications are real clinical instructions. Engineering guidance for idempotent API retries and compensating transactions motivates treating request identity, actual effects and recovery separately; it does not make medical actions reversible.[^hc-e638][^hc-e639][^hc-e644]

## D. Staged investment decisions

| Stage | Permitted evidence-generating activity | Decision boundary |
|---|---|---|
| Inventory | Map service, actual authority, dependencies, receiving contracts and baseline outcomes | Establish feasible scope and comparator |
| Synthetic falsification | Use test effects and intentionally defective comparators only in isolation | Document counterexamples, unsupported assumptions and residual uncertainty |
| Retrospective replay | Use authorized, time-pinned data without future information leakage | Establish whether the mechanism remains valid under real recorded conditions |
| Prospective silent evaluation | Observe current workflows without changing clinical decisions | Check actual feasibility, verification burden and independently measured outcomes |
| Independently reviewed pilot | Only separately approved clinical exposure with oversight and conventional fallback | Evaluate meaningful outcomes and safety within prespecified local scope |
| Scale assessment | Repeat evidence and capacity checks for actual new sites, versions and populations | No automatic transfer of readiness or efficacy |

An unsafe comparator must never become an exposed clinical arm merely to obtain a contrast. Do not postpone necessary care or urgent safety remediation for research. Prespecify local stop authority and independent monitoring before any actual workflow change.

## E. Outcome and analysis plan

Keep distinct denominators for original obligations, authorized digital intents, actual receiving effects, service episodes and patient-level outcomes. Avoid counting repeated acknowledgements as additional completed care. Assess unintended repeated effects separately from clinically indicated repeated treatment or testing.

For technical measures, report invalid dependency state, stale-authorization effect, wrong receipt, false closure, unconfirmed outcome, partial recovery, blocked migration and ordinary-service resource consumption. Define the cutoff and distinguish transient pending states from unresolved outcomes. For clinical evaluation, independently measure completed necessary care, delays, missed needs, inappropriate repetition, patient experience, harms, ordinary-service displacement and relevant subgroup outcomes.

Prespecify handling of missing observations and relevant dependence among services, patients, staff and faults. The National Research Council report on missing data motivates explicit design and analysis assumptions, not a particular operational reconciliation policy.[^hc-e634] No simulated state count, loss weight, or resource unit is a clinical sample size, endpoint threshold or observed incident rate.

## F. Handoff and review template

For each candidate pathway, require a locally reviewed dossier containing:

- a versioned original-obligation and authority map;
- qualified capacity and ordinary-service protection inventory;
- evidence-source and receiving-contract inventory;
- fault and information-availability support with exclusion rationale;
- synthetic replay report with negative findings;
- independent outcome ascertainment and missingness plan;
- proposed migration and recovery acceptance criteria;
- accountable unresolved-need and conventional escalation plan;
- local governance review, costs, conflicts and decision rationale.

Track unsupported capabilities explicitly. In particular, do not claim perfect current-state observations, atomic external effects, permanently valid authorization, independence of repeated messages, or a reversible clinical operation without appropriate evidence. Each local gate can require clinical, technical, security, privacy, legal, workforce, statistical, procurement or ethics expertise. A mathematical proof under a toy model is not independent clinical appraisal.

## G. Validate the entire migration path, not only the endpoint

Gate A12 now requires three separate assessments: whether the new contract has a valid candidate endpoint, whether an activation state meets both the current and new contracts, and whether that joint state is reachable through permitted intermediate states from the actual current state. The distinction between feasible states and reachable configurations follows the general mathematical reconfiguration framework.[^hc-e645] The project's [cardinality theorem](../../research/simulations/executable-migration/METHOD.md) and [heterogeneous-resource model](../../research/simulations/executable-migration/RESOURCE_MODEL.md) illustrate mechanisms; they do not establish clinical readiness.

| Assessment | Local evidence required | If not demonstrated |
|---|---|---|
| New endpoint | Actual new-rule semantics, authority and feasible state | Revise candidate design |
| Joint activation | Current and new rules, actual constraints and independently verified compatible state | No claim of compatible activation |
| Intermediate reachability | Permitted operation sequence, actual receiving capability, qualified time-indexed resources and continuing service obligations | Retain unresolved status; investigate staged preparation or alternatives |
| Composite transition | Actual indivisibility, temporary resource requirements, partial failure and recovery behavior | Do not assume a modeled multi-bit move is executable |
| Outcome | Independently verified actual care and unresolved needs | No clinical completion or benefit claim |

For the worked migration example above, a candidate state may satisfy the new contract while violating the old contract. Even if both contracts permit an endpoint, changing one operation at a time may violate a required service floor or available capacity. A proposed simultaneous change must be independently justified at the actual receiving boundary; no mathematical path proves that several remote operations commit atomically. No toy coverage unit or arity is an actual staffing requirement or clinical threshold.

For future evaluations use the [fifteen proposed acceptance cases](../../research/simulations/executable-migration/CONTRACT.md) and [prospective protocol](../../research/simulations/executable-migration/PROTOCOL.md). Include conventional alternatives, actual intermediate effects and protection of necessary care. Preserve accountable unresolved obligations if a transition cannot be verified.

## H. Establish nonanticipative temporal feasibility and recovery margin

The migration reachability review must also address when the information used by a decision is available, how the available capacity changes, and whether a failed attempt consumes a limited implementation window. Feasible paths for individual known scenarios do not establish that one policy can act without future knowledge. Robust dynamic programming and its uncertainty assumptions supply methodological context, not a clinical validation method by themselves.[^hc-e646][^hc-e647]

Use the [scenario-history model](../../research/simulations/temporal-migration/METHOD.md) and [interruption model](../../research/simulations/temporal-migration/STUTTER.md) to identify assumptions requiring local evidence.

| Assessment | Required local evidence | Decision consequence if not demonstrated |
|---|---|---|
| Time-indexed qualified capacity | Actual existing commitments, availability windows and resource peaks | No claim that nominal path is executable |
| Information timing | Observation arrival, accuracy, stale or absent data, current receiving authority | Do not credit future information |
| Disruption support | Plausible repeated, concurrent and common-cause failures; evidence for exclusions | Restrict claim to explicitly supported scope |
| Transition overlap | Actual peak demand and service continuity at intermediate points | Endpoint feasibility is insufficient |
| Interrupted operation | Actual effect, partial or unknown outcome, recovery authority | Do not assume complete stutter or safe automatic retry |
| Recovery margin | Evidence that permissible recovery fits the available window | Revise the candidate or use conventional care |
| Activation and follow-up | Actual activation, pending work, independently observed outcomes | Do not equate activation with completed care |

The finite scenario study found cases where every supported scenario has a clairvoyant path but no feasible nonanticipative policy. The interruption study shows that an extra modeled slot can restore feasibility lost to a bounded failure. The reported counts concern artificial fixtures; they are not rates of clinical failure, staffing recommendations or actual implementation durations. In particular, the second model assumes that an interrupted move leaves the prior state unchanged, that activation succeeds, and that actual outcomes are observed. Test partial commitment, ambiguous receipts and failed activation separately.

The [eighteen acceptance cases](../../research/simulations/temporal-migration/CONTRACT.md) and [prospective validation protocol](../../research/simulations/temporal-migration/PROTOCOL.md) specify research tasks. Local clinical authority, qualified resource owners and independent reviewers must establish the actual constraints; do not postpone necessary care for a migration experiment.

## I. Validate partial effects and uncertain observations during migration

An interrupted operation may leave the original state unchanged, apply a proper subset of intended effects, or have an unknown outcome. A controller that cannot observe the actual state must account for all still-compatible states, rather than choosing an action using hidden information. Observation-based game methods provide a mathematical antecedent for this distinction.[^hc-e648] The [partial-outcome migration study](../../research/simulations/partial-outcome-migration/README.md) uses finite synthetic games; it does not demonstrate that actual clinical or administrative effects can be reversed.

| Assessment | Required local evidence | Decision consequence if not demonstrated |
|---|---|---|
| Effect decomposition | Individual receiving effects, order, partial outcomes, intermediate constraints | Do not assume failure is an unchanged state |
| Receipt meaning | Distinct success, rejection, interruption and unknown outcomes, actual evidence | Retain unresolved state instead of claiming nonexecution |
| Current-state precondition | Actual receiver enforcement, operation identity and mismatch handling | A stale client-side check is insufficient |
| Compatible-state support | Independent evidence, timestamps, omitted outcomes and uncertainty | No unverified inference of a singleton actual state |
| Verification | Time, qualified staff cost, reliability and availability | Do not assume immediate or perfect observation |
| Recovery | Permissible actions across compatible states, actual capacity and clinical scope | Preserve accountable escalation and conventional care |
| Clinical completion | Independently observed necessary completed care and unresolved needs | No benefit claim based solely on digital receipts |

The matched synthetic study found cases where partial commitment invalidates a stutter-only plan, and where ambiguous outcomes prevent a feasible guarded policy. Verification restored some, but not all, of the latter cases. The absolute-target comparator is a strong convergence assumption; the guarded comparator assumes truthful rejection and no mutation on mismatch. The query comparator assumes exact information and consumes one modeled slot. None establishes actual receiving guarantees, clinical timing requirements or necessary staffing. Evaluate false success, stale information, external mutations and uncertain authority separately.

Use the [20 proposed acceptance scenarios](../../research/simulations/partial-outcome-migration/CONTRACT.md) and [prospective validation protocol](../../research/simulations/partial-outcome-migration/PROTOCOL.md) as research aids. Maintain clinical responsibility, independent outcome ascertainment and necessary care throughout. Do not postpone necessary care for technical recovery.

## J. Verify completed care independently of digital acknowledgement

Gates A6 and A8 require the actual meaning, provenance, scope and reliability of every observation used to close an obligation. The [unreliable-receipts study](../../research/simulations/unreliable-receipts/README.md) isolates the verification problem: different actual states can produce the same observed signature under a persistent source error, so repeated observations from that source need not resolve uncertainty. Fault diagnosability provides methodological context.[^hc-e649] The finite proof concerns a fixed synthetic digital state, not clinical outcomes or the entire migration process.

Historical research on an EHR acknowledgement tool in 13 affiliated primary-care practices describes acknowledgement and clinician-reported activities separately and suggests linking acknowledgement with routine actions.[^hc-e650] This evidence does not establish a modern AI failure rate or independently measured completion of all clinical follow-up. US CDC diagnostic-excellence guidance emphasizes reliable communication, defined follow-up responsibility, information about pending results and reliable sources of measurement.[^hc-e651] These are contextual guidance and research examples, not a local legal standard or validation of this blueprint.

| Assessment | Required local evidence | Decision consequence if not demonstrated |
|---|---|---|
| Obligation identity | Stable eligible roster, current indication, actual responsibility and outcome cutoff | No closure credit for an ambiguously linked record |
| Receipt and review | Distinct evidence of dispatch, receipt and accountable clinical review | Do not infer action from acknowledgement |
| Actual action | Independently supported action, scope, timestamp and resulting care needs | Retain unresolved status |
| Source independence | Shared upstream records, identity links, availability, error mechanisms and actual observation contract | Repeated same-source messages are not proof of independent corroboration |
| Verification burden | Actual time, cost, staff capacity, reliability and accessibility | No assumption of free or perfect evidence |
| Continuing care | Conventional escalation and responsible clinical decision under current circumstances | Do not postpone clinically necessary care for technical certainty |
| Clinical outcome | Independently ascertained necessary completed care, delays, patient experience, harms and unresolved needs | No benefit claim based solely on digital classification |

The static model exhaustively distinguishes a detectable erasure from a transient silent error and a persistent fixed error. Its independent truthful source is a stipulated capability, not a demonstrated feature of actual systems. Its artificial query costs do not measure clinical verification workload. The study does not simulate dynamic migration, false-receipt generation, new external actions or changing clinical indication. Those require separate validation.

Use the [16 proposed acceptance scenarios](../../research/simulations/unreliable-receipts/CLINICAL_TRANSLATION.md) and [prospective validation protocol](../../research/simulations/unreliable-receipts/PROTOCOL.md). Establish accountable follow-up and protect necessary care; a technical inability to establish a binary classification is not authority to repeat, withhold or cancel clinical actions.

## References

[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. J Gen Intern Med. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../evidence/SOURCES.md#e633). Previously source-checked historical context.
[^hc-e634]: National Research Council. The Prevention and Treatment of Missing Data in Clinical Trials. Washington, DC: National Academies Press; 2010. https://doi.org/10.17226/12955. [Canonical E634](../../evidence/SOURCES.md#e634). Previously source-checked trial-methodology background.
[^hc-e638]: Fielding R, Nottingham M, Reschke J, eds. HTTP Semantics. RFC 9110, STD 97. IETF; 2022. https://doi.org/10.17487/RFC9110. [Section 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2); [canonical E638](../../evidence/SOURCES.md#e638). HTTP semantics only.
[^hc-e639]: Featonby M. Making retries safe with idempotent APIs. Amazon Builders' Library. https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/. [Canonical E639](../../evidence/SOURCES.md#e639). Previously source-checked vendor engineering experience.
[^hc-e644]: Microsoft. Compensating Transaction pattern. Azure Architecture Center. Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction. [Canonical E644](../../evidence/SOURCES.md#e644). Previously source-checked vendor technical guidance.

[^hc-e645]: Nishimura N. Introduction to Reconfiguration. Algorithms. 2018;11(4):52. https://doi.org/10.3390/a11040052. [Canonical E645](../../evidence/SOURCES.md#e645). Publisher Sections 1–2 and bibliographic record checked 2026-12-05; mathematical context only.

[^hc-e646]: Iyengar GN. Robust Dynamic Programming. Mathematics of Operations Research. 2005;30(2):257–280. https://doi.org/10.1287/moor.1040.0129. [Canonical E646](../../evidence/SOURCES.md#e646). Publisher abstract and citation record checked 2026-12-05; no full-text appraisal.

[^hc-e647]: Nilim A, El Ghaoui L. Robust Control of Markov Decision Processes with Uncertain Transition Matrices. Operations Research. 2005;53(5):780–798. https://doi.org/10.1287/opre.1050.0216. [Canonical E647](../../evidence/SOURCES.md#e647). Publisher-indexed record and author-hosted abstract checked 2026-12-05; no full-text appraisal.

[^hc-e648]: Chatterjee K, Doyen L, Henzinger TA, Raskin JF. Algorithms for Omega-Regular Games with Imperfect Information. Logical Methods in Computer Science. 2007;3(3):4. https://doi.org/10.2168/LMCS-3(3:4)2007. [Canonical E648](../../evidence/SOURCES.md#e648). Official journal bibliographic record and abstract and Berkeley technical report abstract checked 2026-12-05; no full-text or independent appraisal.

[^hc-e649]: Sampath M, Sengupta R, Lafortune S, Sinnamohideen K, Teneketzis D. Diagnosability of discrete-event systems. IEEE Transactions on Automatic Control. 1995;40(9):1555–1575. https://doi.org/10.1109/9.412626. [Canonical E649](../../evidence/SOURCES.md#e649). Institutional abstract and publisher-indexed metadata checked 2026-12-05; no full-text appraisal.

[^hc-e650]: Dalal AK, Pesterev BM, Eibensteiner K, Newmark LP, Samal L, Rothschild JM. Linking acknowledgement to action: closing the loop on non-urgent, clinically significant test results in the electronic health record. J Am Med Inform Assoc. 2015;22(4):905–908. https://doi.org/10.1093/jamia/ocv007. [Canonical E650](../../evidence/SOURCES.md#e650). PubMed record and abstract checked 2026-12-05; historical single-network study only.

[^hc-e651]: Centers for Disease Control and Prevention. Core Elements of Hospital Diagnostic Excellence (DxEx). https://www.cdc.gov/patient-safety/hcp/hospital-dx-excellence/. [Canonical E651](../../evidence/SOURCES.md#e651). Official guidance sections checked 2026-12-05; US guidance, not a local legal standard.

Source retrieval and appraisal limits remain as documented in the canonical register. No new independent appraisal or clinical-effect evidence is claimed.
