# Follow-up evaluation: local measurement specification

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

5 December 2026. A proposed companion to the [prospective protocol](PROTOCOL.md). These are research design requirements, not an actual clinical data export, validated information model, staffing rule or instruction to collect identifiable information. Local investigators and data controllers must approve fields, definitions, access, retention, lawful processing and ascertainment. Do not upload real patient records to this repository.

## 1. Separate observation units before collecting data

Use distinct locally governed identifiers for the original obligation, the patient or episode, clinical action, execution attempt, receiving effect, evidence record and research adjudication. An action can involve several attempts, a patient can have several obligations, and one observed effect may be evidence concerning several obligations. A join between these entities must not multiply denominators.

| Table / logical entity | Grain | Candidate fields | Required distinction |
|---|---|---|---|
| Eligibility | One original eligible obligation | Local pseudonymous ID; eligibility time; prespecified scope; service; cluster; assignment; follow-up cutoff; eligibility source | Independent of AI flagging |
| Clinical decision | One versioned clinical decision | Obligation link; accountable service; indication; decision time; authorized action or non-action; revision link; rationale category | Revised plan does not erase original eligibility |
| Action | One distinct authorized semantic action | Decision link; action identifier; receiving service; intended scope; authorization boundary; actual status | Distinct repeat clinical need versus technical retry |
| Attempt | One delivery or execution attempt | Action link; attempt time; receiving target; response category; current version; withdrawal scope | Multiple attempts are not multiple completed actions |
| Effect evidence | One provenance-bearing observation | Effect link; source; upstream dependency; observed time; availability time; verification method; unresolved conflict | Independent evidence versus copied status |
| Outcome adjudication | One assessment of an obligation at a defined cutoff | Rubric version; assessor; evidence set; classification; uncertainty; disagreement; adjudication revision | Appropriate disposition versus performed action |
| Work activity | One measured resource-consuming activity | Role; service; activity category; duration; observation method; task linkage; ordinary-care or intervention scope | Actual measured time versus reported or estimated time |
| Capacity | One resource type and service-period | Qualified capacity; protected ordinary commitments; actual availability; receiving restrictions; outage or absence | Capacity is not interchangeable across roles and periods |
| Cash transaction | One attributable financial event | Payer perspective; period; cost category; actual amount; currency; contract link; incremental or committed scope | Expenditure versus imputed resource valuation |
| Resource valuation | One measured input valuation | Work or resource link; quantity; unit; valuation basis; perspective; period; overlap exclusion rule | Count each input once within an economic total |
| Patient experience | One eligible invitation or response record | Approved instrument; accessibility route; response; nonresponse reason if available; time; obligation link where lawful | Invited population versus respondents |
| Ordinary-service outcome | One independently enumerated unaffected-care obligation | Independent eligibility; service; shared-resource exposure; cutoff; adjudicated status | Spillover cohort distinct from intervention cohort |
| Version and deviation | One event affecting the research strategy | Arm; model/retrieval/interface versions; scope; staffing change; outage; pause; fallback; actual date | Assigned strategy versus actual exposure |

The logical fields are not a prescribed interoperable standard. Use an existing suitable local schema when available; map actual semantics and preserve the original source. No technical identifier substitutes for clinical indication or authority.

## 2. Establish independent ascertainment

The study's primary denominator is defined before intervention flags or outputs. Where authorized, reconcile the eligible roster against independent source inventories and document exclusions and unlinked records. The candidate must not determine which cases are audited.

For each eligible obligation, obtain evidence sufficient to evaluate the prespecified outcome, including negative and ambiguous evidence. When available and lawful, consult receiving-service records, actual performed actions, clinically appropriate documented decisions, and patient-reported experience. The protocol must define which sources are valid for each claim. Two interfaces displaying one underlying record are not automatically independent.

Define a reference outcome rubric locally and freeze its version before examining comparative results. Use the same rubric across arms unless a change is required for safety or validity, in which case record the change and its impact. Keep reviewers' original assessments and adjudication decisions. Report the scope of double review, agreement and unresolved disagreement; agreement on a biased or incomplete evidence set is not proof of truth.

### Proposed classification structure

| Classification | Meaning under the locally approved rubric | Prohibited automatic inference |
|---|---|---|
| Appropriate timely performed action | Independently supported clinically appropriate action within defined window | Entire patient journey complete |
| Appropriate timely revised disposition or non-action | Clinically justified decision confirmed by the reference process | Procedure performed |
| Appropriate disposition after deadline | Correct disposition but outside specified window | Timely success |
| Material missed or inappropriate action | Independently adjudicated clinical shortfall | Every technical delay caused harm |
| Outcome unknown | Insufficient or conflicting evidence for classification | Success, failure or absence of harm |
| Not classifiable under current outcome definition | A competing event or other case outside the current binary definition | Remove from denominator without prespecified rule |

If the primary estimand uses binary timely appropriate disposition, specify in advance how each category contributes. If competing events make that binary outcome undefined, use a clinically justified alternative estimand or explicitly defined handling. Do not apply logical binary bounds to records for which the outcome is not defined.

## 3. Probability-sampled adjudication

When reviewing the complete roster is impractical, define an independent sampling frame and selection strata before review. Include closed records, unresolved records, cases not flagged by AI, and relevant access groups. Retain the probability of selection for each sampled obligation and use suitable design-based or model-based methods consistent with the final protocol.

A proposed descriptive weighted total of adjudicated successes is the sum of success indicators divided by inclusion probabilities over the sampled records. This expression assumes known positive inclusion probabilities and sufficient outcome observation; it is not an adjustment for missing adjudications or a causal treatment-effect estimator. Sampled unresolved records must remain visible, and the final analysis must account for sampling uncertainty, nonresponse and clustering. Do not combine a risk-stratified review sample as if it were a simple random sample.

The [prospective protocol](PROTOCOL.md) gives complete-cohort logical bounds. If the cohort is not completely reviewed, distinguish uncertainty due to sampling from unknown outcomes among reviewed cases and potential misclassification. Prespecify missingness assumptions and sensitivity analyses rather than using complete-case estimates as the default conclusion.[^hc-e634]

## 4. Measurement and reconciliation checks

Before releasing a comparative report, reconcile:

| Check | Evidence expected |
|---|---|
| Eligibility totals | Unique original obligation count matches independently maintained roster and recorded exclusions |
| Arm totals | Assigned-arm membership fixed according to protocol; actual exposure separately recorded |
| Outcome flow | Each eligible obligation has a documented outcome category or explicit reason it is undefined |
| Repeat action accounting | Multiple attempts linked to one authorized action unless a clinically distinct intent exists |
| Source provenance | Each claim has a time-pinned, authorized source and declared dependencies |
| Unknown outcomes | Missingness reasons, evidence gaps and responsible clinical route retained |
| Sample selection | Sampling frame, selection probability, review status and nonresponse documented |
| Resource totals | Role-specific activity counts and time coverage reconcile to measurement frame |
| Cash totals | Transaction categories, time periods and budget-holder scope reconcile to approved financial records |
| Resource valuation | Overlap and inclusion map prevents double counting of paid services and their component inputs |
| Ordinary care | Independent ordinary-service cohort and shared-resource exposure documented |
| Versions | Changes, pause, fallback and restart retained with dates and actual scope |

These are proposed audit checks; a structural pass does not establish clinical validity, lawful processing or independently measured outcomes.

## 5. Reporting templates

### Clinical outcome flow (per assigned arm)

Report the numbers eligible, assessed, independently verified timely appropriate, verified non-success, outcome unknown, and separately defined competing or otherwise undefined outcomes. Include the assessment method, observation window and adjudication coverage. Distinguish obligation-level from patient-level counts. Explain any denominator changes and prespecified competing-event treatment. Report actual clinical harms separately from routine outcome counts and uncertainty.

### Economic reconciliation (per budget holder and period)

Report committed expenditure, incremental cash payments and savings, resource quantities, valuation method, separately estimated implementation and downstream costs, observed redeployment, receiving-service use and ordinary-care displacement. The relevant cost scope and analytic perspective must be stated explicitly.[^hc-e632] Budget-impact assumptions should reflect the local population, uptake and current and anticipated intervention use; use justified scenarios and independently check calculations.[^hc-e652] Do not sum alternative perspective totals or count staff payroll twice.

### Decision report

State the comparator, population, actual model and workflow versions, study design, primary estimand, outcome effect and uncertainty, safety results, missingness and sensitivity, resource and budget impact, access and distribution, actual implementation limitations and unresolved independent review. Use the relevant reporting guidance for the actual study design and economic analysis.[^hc-e268] Describe what the evidence supports and what it cannot establish. No pilot result automatically authorizes broader deployment.


## Equity measurement companion

Use [the equity measurement companion](EQUITY_MEASUREMENT.md) to prespecify baseline group questions, distinguish actual routes from causal comparisons, report differential missingness, and evaluate composition changes. Its logical bounds and worked examples are fictional, not confidence intervals or clinical thresholds.

## Reference-assurance companion

The [adjudication assurance package](../../simulations/adjudication-error-assurance/README.md) relaxes the assumption of error-free recorded binary outcomes under independently justified absolute reviewer-error caps. Its [proposed protocol](../../simulations/adjudication-error-assurance/PROTOCOL.md) specifies initial paired ratings, source provenance and shared dependencies, independent verification, review sampling, masking where appropriate, disagreement history and missing ratings. The classical diagnostic-reference literature illustrates that estimates without an error-free reference require explicit assumptions.[^hc-e658][^hc-e659] Neither reviewer agreement nor a validation sample alone establishes a deterministic error cap for every eligible record. The synthetic calculation supplies conditional descriptive bounds, not clinical or causal effect estimates. Preserve necessary care and original eligibility, and use an appropriate local statistical analysis for sampling, shared errors, missing group membership and uncertainty.


## Fixed-size probability audit companion

The [random audit package](../../simulations/audit-uncertain-observations/README.md) extends complete-cohort reference assurance to fixed-size simple random samples and fixed strata. It combines exact hypergeometric tail inversion with a set of compatible sampled true-positive counts, allowing arbitrary missing reviews and incorrect recorded labels within a stipulated cap. Verification-selection bias provides methodological context for distinguishing selected records from completed reviews.[^hc-e660] The [audit protocol](../../simulations/audit-uncertain-observations/PROTOCOL.md) specifies the actual selected roster, missing-review status, cap scope and sampling record. Hypergeometric inference is the methodological basis for the finite-population sampling calculation.[^hc-e560]

The guarantee requires a valid binary endpoint for every eligible record, a correct roster, uniform fixed-size selection within each fixed stratum and independently justified error constraints. A cap inferred probabilistically is not a deterministic guarantee; account for its own uncertainty. A shared error cap must be enforced across the stated scope. Neither unknown-as-negative nor complete-case shortcuts preserve the guarantee under arbitrary observation faults. No outcome-adaptive sample size, optional stopping, causal effect or subgroup disparity inference is established by the package. Protect necessary care and obtain qualified independent review of the actual design.


## Versioned monitoring and registered repeated looks

The [versioned monitoring study](../../simulations/versioned-monitoring-assurance/README.md) extends fixed-size probability audits to prespecified multiple prefix looks on a frozen finite roster. Its simultaneous confidence sets retain candidate true totals compatible with unknown and fallible recorded outcomes, under explicit justified error caps. It also illustrates why pooled old/new-version outcome rates cannot establish current-version outcomes. Confidence-sequence methods provide established context for sequential sampling without replacement.[^hc-e611]

The [operational monitoring playbook](../../../implementation/portfolio/VERSIONED_MONITORING_PLAYBOOK.md) specifies exposure identity, release changes, independent outcome verification, risk-ledger scope, incident response and ongoing clinical continuity. Do not attach late outcomes to the latest version merely because they are observed later. Record assigned strategy and actual exposure separately, including mixed or unknown exposures. A fixed cohort confidence guarantee does not apply to a changing outcome definition, unregistered sampling procedure or moving patient population. Qualified independent clinical and statistical review is required for actual repeated-release and comparative evaluation.


## References

[^hc-e634]: National Research Council. The Prevention and Treatment of Missing Data in Clinical Trials. Washington, DC: The National Academies Press; 2010. https://doi.org/10.17226/12955. [Canonical E634](../../../evidence/SOURCES.md#e634). Official publisher summary and indexed analysis and sensitivity chapters rechecked 2026-12-05.
[^hc-e632]: Gold HT, McDermott C, Hoomans T, Wagner TH. Cost data in implementation science: categories and approaches to costing. Implement Sci. 2022;17:11. https://doi.org/10.1186/s13012-021-01172-6. [Canonical E632](../../../evidence/SOURCES.md#e632). Relevant PMC passages rechecked 2026-12-05.
[^hc-e652]: Sullivan SD, Mauskopf JA, Augustovski F, et al. Budget impact analysis-principles of good practice. Value Health. 2014;17(1):5–14. https://doi.org/10.1016/j.jval.2013.08.2291. [Canonical E652](../../../evidence/SOURCES.md#e652). PubMed record and Abstract Results/Conclusions checked 2026-12-05.
[^hc-e268]: Consolidated Health Economic Evaluation Reporting Standards for Interventions That Use Artificial Intelligence (CHEERS-AI). Value Health. 2024. https://doi.org/10.1016/j.jval.2024.05.006. [Canonical E268](../../../evidence/SOURCES.md#e268). Publisher-indexed and EQUATOR records rechecked 2026-12-05; direct PMC access blocked.

Independent methodological, clinical, economic, legal and privacy review remains pending. No actual observations or clinical intervention are presented.

[^hc-e658]: Hui SL, Walter SD. Estimating the error rates of diagnostic tests. Biometrics. 1980;36(1):167–171. https://pubmed.ncbi.nlm.nih.gov/7370371/. PubMed record and Abstract checked 2026-12-06; methodology, not actual reviewer accuracy. [Canonical E658](../../../evidence/SOURCES.md#e658).

[^hc-e659]: Toft N, Jørgensen E, Højsgaard S. Diagnosing diagnostic tests: evaluating the assumptions underlying the estimation of sensitivity and specificity in the absence of a gold standard. Prev Vet Med. 2005;68(1):19–33. https://doi.org/10.1016/j.prevetmed.2005.01.006. Indexed abstract and institutional metadata checked 2026-12-06; veterinary diagnostic methodology only. [Canonical E659](../../../evidence/SOURCES.md#e659).

[^hc-e660]: Begg CB, Greenes RA. Assessment of diagnostic tests when disease verification is subject to selection bias. Biometrics. 1983;39(1):207–215. https://doi.org/10.2307/2530820. PubMed-indexed abstract passage and institutional metadata checked 2026-12-06; direct PubMed open blocked; methodological context, not an AI trial. [Canonical E660](../../../evidence/SOURCES.md#e660).

[^hc-e560]: Wang W. Exact Optimal Confidence Intervals for Hypergeometric Parameters. J Am Stat Assoc. 2015;110(512):1491–1499. https://doi.org/10.1080/01621459.2014.966191. Author institutional repository abstract and metadata checked 2026-12-06; methodological context only. [Canonical E560](../../../evidence/SOURCES.md#e560).

[^hc-e611]: Waudby-Smith I, Ramdas A. Confidence sequences for sampling without replacement. Advances in Neural Information Processing Systems 33 (2020). https://proceedings.neurips.cc/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html. Official proceedings abstract rechecked 2026-12-06; methodological context. [Canonical E611](../../../evidence/SOURCES.md#e611).
