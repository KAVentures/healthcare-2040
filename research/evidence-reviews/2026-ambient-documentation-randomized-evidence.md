# Ambient documentation: randomized evidence, quality and workload transfer

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

11 December 2026. Targeted extraction and proposed service evaluation, not a systematic review, comparative product ranking, clinical guideline, procurement authorization or independent appraisal.

## Question and evidence boundary

Can a documentation service reduce avoidable work while preserving an accurate usable clinical record, patient experience, accessibility and continuity? Documentation is a relatively mature candidate for AI-assisted work, but the target is not the number of generated notes. The complete comparison includes the time and risk of capture, correction, signature, handoff and retrieval.

Targeted searches by trial title, PubMed ID, DOI and study institution located two outpatient randomized trials and a 2026 surgical-practice trial. E007's final primary metadata and indexed results were cross-checked against the earlier preprint and the study institution's final-report summary; neither direct final full-text nor direct final PubMed opening succeeded. E037's primary PubMed abstract and linked trial identifier were directly inspected. E851's final indexed primary abstract and publisher excerpts were checked; direct access was blocked. The search was not exhaustive and no formal risk-of-bias or certainty rating was performed.

## Comparative evidence

Trial and comparator records: [^hc-e007][^hc-e037][^hc-e851][^hc-e003][^hc-e341].

| Source | Assignment and outcome | Extracted result and limitation |
|---|---|---|
| E007, C624 | 238 outpatient physicians, 14 specialties, three parallel groups | Relative time-in-note estimates versus usual care −9.5% (95% CI −17.2 to −1.8) and −1.7% (−9.4 to +5.9). Different results versus control do not by themselves prove a difference between the tools. Earlier preprint and final report are the same trial. |
| E037, C012, C625 | 66 practitioners, 24-week stepped-wedge trial, randomized sequences | Exhaustion/interpersonal disengagement −0.44 points (−0.62 to −0.25); note time −0.36 hours/day (−0.55 to −0.17). Professional fulfillment +0.14 (0.004 to 0.28), nominal P=.04 but authors describe nonsignificance; work outside work −0.50 hours/day (−0.90 to −0.09) loses significance excluding top 3% of daily observations. |
| E851, C626 | One surgical practice, 139 AI and 140 conventional allocated patients | Faster clinician and administrative processing, reported P<.0001; 19 versus nine medical errors in documentation. Surgeon reviewed notes and knew origin; letter quality partly evaluated using a generative model. Error count is not patient harm or necessarily number of affected patients. |
| E003, C005 | Five-center observational comparison | 16 fewer note minutes per eight scheduled patient hours, 0.49 additional weekly visits associated with adoption. Different denominators; residual confounding and no demonstrated change in after-hours EHR work. |
| E341, C169 | Within-clinician observational time-motion study | −0.8 minutes adjusted documentation time, no demonstrated total cycle-time difference. Narrow task improvement need not change overall consultation duration. |

No pooled estimate is attempted: different randomization units, exposure definitions, outcomes and time bases. A five-point exhaustion score is not a direct measure of hours, staff retention, clinical competence or health. A non-significant difference is not equivalence; the E851 conclusion about patient safety exceeds what the extracted documentation-error results can demonstrate. The full participant-flow figure and error severity/denominators remain review tasks. Do not equate errors per note, per clinical event and per patient. E007/E037 and the observational sources concern different configurations; they should not be used to select a current product based on historical results.

## Proposed local service evaluation

A. Usual documentation with ordinary resources, including existing templates and transcription.

B. An optimized non-AI alternative with realistic team support, where feasible.

C. The exact proposed AI-enabled configuration with source capture, authorized access, patient notification and choice as locally required, clinician editing, signing, and normal fallback.

Randomize clinicians or clinical sessions as contamination and shared staffing permit. Prespecify whether the estimand is assignment, actual use or effect among eligible encounters; primary analysis should preserve assignment for randomized comparisons. Record eligible nonuse, patient preferences, unavailable recording, language and interpreter requirements, and downtime. Assess long-term workload across clinician and administrative roles; do not assume a shorter note task frees an appointment. Define a clinically meaningful outcome for each pilot: e.g., independently scored serious documentation discrepancies per eligible record, or an appropriately powered measure of actual workflow time with a separate safety gate. Establish margins and review methods in advance; do not declare noninferiority from a non-significant superiority test.

## Workflow receipts

| Event | Required evidence | Owner |
|---|---|---|
| Eligible encounter offered service | eligibility, accessible explanation, choice and alternative route | Clinic |
| Capture available | authorized encounter identity, capture quality, local permission and scope | Acquisition service |
| Draft available | model/configuration version, source linkage where lawful, completeness state | Documentation service |
| Review and correction | actual review, clinical meaning, unresolved omissions, edit history where appropriate | Authorized clinician |
| Final note | signed version, correct patient and encounter, status | Clinical record service |
| Action or follow-up | separate order, referral or verified handoff; no action inferred from note prose | Accountable care team |
| Later correction | affected version, recipient notification and unresolved obligations | Clinical governance |

A signed note does not prove a described action occurred. A false medication statement, wrong laterality, missing allergy or copied-forward diagnosis may have different clinical consequences. Assess materiality using qualified independent reviewers blinded to allocation where feasible; separate evaluation of drafts and final signed notes. Record reviewer disagreement and uncertainty. Use approved access controls, retention and deletion policies and local recording rules; do not upload patient information to uncontrolled services.

## Synthetic workload and uncertainty worksheet

All inputs invented; not measured study effects or a financial prediction.

For 100 eligible encounters, conventional documentation uses 12 minutes clinician time and four minutes administration per encounter: 1,200 and 400 minutes. Suppose 70 encounters use the AI service: eight clinician minutes including review and six administration minutes each; 30 use ordinary workflow. Total clinician minutes are 70×8 + 30×12 = 920; administration minutes are 70×6 + 30×4 = 540. The respective differences are −280 and +140 minutes. With 100 minutes of incremental training and coordination in that period, net aggregate time reduction is 40 minutes, before any unmeasured correction, support or follow-up.

Neither aggregation nor an average wage proves actual cash savings; different professional hours are not interchangeable. If an extra minute of previously uncounted verification per AI encounter is needed, the aggregate reduction becomes −30 minutes (work increases). If the receiving admin team cannot supply 140 additional minutes, the service may remain infeasible even with clinician time released. Assign each resource to its budget holder and time window. Measure actual service outcomes, unpaid work, attention, patient experience and unresolved care; do not turn these hypothetical minutes into a staffing recommendation.

## Proposed acceptance exercises

1. A patient declines recording without losing access to ordinary care.
2. An interpreter-assisted encounter has multiple speakers and incomplete capture.
3. Medication name or dose is mistranscribed.
4. Laterality is wrong or an allergy omitted.
5. The draft describes a referral that was never submitted.
6. Clinician corrects the draft; the signed version and receiving team see the correction.
7. Administrative workload rises despite reduced clinician time.
8. The tool is available but the clinician chooses conventional documentation.
9. New software version changes note structure or error profile.
10. The service fails during a session and usual documentation remains available.
11. The source encounter and generated draft are assigned to different identities.
12. A late error is discovered after downstream decisions; corrective communication and unresolved obligations are tracked.

Record observable expected results, real role capacity, owner, evidence and corrective action. These exercises have not been performed in live care. Stop or restrict a configuration if independent safety or capacity gates are not met; preserve appropriate conventional care. A beneficial tool should be adopted promptly when comparative evidence, local conditions and authority warrant it. A negative trial is a reason to improve the design or choose an alternative, not to rule out all future tools.

## References

[^hc-e007]: Lukac PJ, Turner W, Vangala S, et al. Ambient AI Scribes in Clinical Practice: A Randomized Trial. NEJM AI. 2025;2(12). https://doi.org/10.1056/aioa2501000 ; https://pubmed.ncbi.nlm.nih.gov/41497288/ [Source record E007](../../evidence/SOURCES.md#e007).

[^hc-e037]: Afshar M, Baumann MR, Resnik F, et al. A Pragmatic Randomized Controlled Trial of Ambient Artificial Intelligence to Improve Health Practitioner Well-Being. NEJM AI. 2025;2(12). https://doi.org/10.1056/aioa2500945 ; https://pubmed.ncbi.nlm.nih.gov/41625485/ [Source record E037](../../evidence/SOURCES.md#e037).

[^hc-e851]: Etagiuri A, Chaudhry D, van der Merwe J, Nickol M, van der Merwe JM. Evaluating the Impact of Artificial Intelligence Scribes on Clinical Workflow and Documentation Quality: A Randomized Controlled Trial. J Arthroplasty. 2026;41(12):3586–3592. https://doi.org/10.1016/j.arth.2026.03.069 ; https://pubmed.ncbi.nlm.nih.gov/41935758/ [Source record E851](../../evidence/SOURCES.md#e851).

[^hc-e003]: Rotenstein LS, Holmgren AJ, Thombley R, et al. Changes in Clinician Time Expenditure and Visit Quantity With Adoption of Artificial Intelligence–Powered Scribes: A Multisite Study. JAMA. 2026;335(16):1408–1417. https://doi.org/10.1001/jama.2026.2253 [Source record E003](../../evidence/SOURCES.md#e003).

[^hc-e341]: Impact of an Ambient AI Scribe Among Clinicians and Patients: Real-World Prospective Observational Time-Motion Study. https://doi.org/10.2196/85580 [Source record E341](../../evidence/SOURCES.md#e341).

Independent review priorities: obtain final E007 and protocol; reconcile E037 outcome hierarchy and tails, actual note-quality comparison and funding; verify E851 complete flow, error definitions, counts and assessment independence. Study-level overlap and correction status require appraisal.
