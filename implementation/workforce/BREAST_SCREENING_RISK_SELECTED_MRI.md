# Breast screening and risk-selected MRI: accountable implementation

**Koyar Afrasyab, M.D. — project founder and lead author; developed with AI assistance.**

8 December 2026. Proposed service design, not clinical or regulatory guidance. [Evidence review](../../research/evidence-reviews/2026-breast-screening-risk-selected-mri.md).

## Clinical and policy scope

MASAI supports a defined human-AI reading workflow under its noninferiority margin. ScreenTrustMRI tests additional MRI within an AI-selected high-risk group, and DENSE establishes a conventional selection pathway for comparison. Their endpoints and populations differ; the linked baseline report is not replication. [^hc-e026][^hc-e822][^hc-e823][^hc-e824] Do not treat risk scores as diagnoses or national screening recommendations.

| Stage | Verified evidence | Responsible team |
|---|---|---|
| Eligible screening | Invitation, informed choice, actual examination | Screening programme |
| Image interpretation | Authoritative final report, reader and version | Radiology |
| Risk selection | Valid input, version, threshold, applicable population | Screening governance; unscorable inputs remain unresolved |
| Shared decision | Benefits, harms, preferences, local eligibility | Qualified clinical team |
| MRI referral | Receiving service accepted, capacity and safe plan | Radiology coordinator |
| Examination | Actual completed MRI and final report | MRI service |
| Diagnostic workup | Accepted referral, pathology and clinical interpretation | Breast diagnostic team |
| Treatment or surveillance | Documented clinical decision and accepted handoff | Named treating service |
| Outcome evaluation | Registry-linked interval/advanced disease, harms, missingness | Independent evaluators |

Use role-scoped access, immutable provenance for source images and reports, identity reconciliation, versioned eligibility rules and audited referral states. AI may suggest risk-stratified invitations within an approved programme, not independently deny a symptomatic assessment or prescribe an examination. Always retain a route for clinician-indicated testing regardless of score. A rejected or declined referral is not completed care; document choice without coercion.

## Procurement and capacity gates

Set protected urgent and diagnostic MRI capacity before considering screening expansion. Include scanner, staff, contrast safety, interpretation, pathology, patient travel, treatment capacity and follow-up costs. Compare AI selection against conventional and combined rules with equal resources. Track every eligible person, every declined invitation, unknown risk, incomplete exam, diagnostic resolution, interval event and independently verified harm. Analyze all-assigned and conditional endpoints separately. Assess subgroup performance and access, and independent reviewer conflicts. Monitor displacement, not just scanner utilization.

## First 100 days

Days 1–30: map current local guidance and resource constraints; patient co-design, clinical oversight, baseline audit. Days 31–60: verify model population and version, data and consent flow, protected capacity, registry linkage, fallback and evaluation protocol. Days 61–100: supervised limited comparative evaluation only with required approvals; test clinical escalation and reconcile every pending result. Months 4–12: interim process and safety evaluation; no premature claim of long-term outcome. Expand only following prespecified clinical and resource gates.

## Proposed stress exercises (not executed)

| Scenario | Expected handling |
|---|---|
| Missing or corrupted image | Human review; no automatic low risk |
| Wrong patient linkage | Quarantine and verify |
| Symptoms despite low risk | Clinical assessment independent of score |
| High score interpreted as diagnosis | Correct communication and clinical review |
| Patient declines extra imaging | Preserve standard care |
| Language or accessibility barrier | Qualified support |
| MRI contraindication | Individual clinician assessment |
| Scanner backlog | Track outstanding accepted requests |
| Urgent MRI displaced | Pause expansion and restore protected capacity |
| Appointment missed | Offer support; no false closure |
| New cancer on baseline MRI | Preserve original allocation and analysis population |
| Biopsy indicated but not accepted | Sender retains obligation |
| Pathology interface outage | Reconcile source result |
| False-positive increase | Evaluate harms and threshold under approved protocol |
| Subgroup calibration changes | Independent subgroup evaluation |
| Different screening round | Verify transportability |
| Vendor update | Version-specific evaluation, rollback |
| Delayed diagnosis recorded outside network | Registry reconciliation |
| Clinician disagrees with score | Record and resolve without punishment |
| Increased detection without net benefit | Reassess strategy and opportunity cost |

## References

[^hc-e026]: Gommers J, Hernström V, Josefsson V, et al. Interval cancer, sensitivity, and specificity comparing AI-supported mammography screening with standard double reading without AI in the MASAI study: a randomised, controlled, non-inferiority, single-blinded, population-based, screening-accuracy trial. Lancet. 2026;407(10527):505–514. https://doi.org/10.1016/S0140-6736(25)02464-X ; https://pubmed.ncbi.nlm.nih.gov/41620232/ [Canonical E026](../../evidence/SOURCES.md#e026). Indexed primary journal/abstract and direct Lund University reproduction of the primary abstract and bibliographic record checked 2026-12-08 (https://portal.research.lu.se/sv/publications/interval-cancer-sensitivity-and-specificity-comparing-ai-supporte/). 105,934 randomized, 19 excluded; prespecified 20% margin. NCT04838756; same trial family as E467 and E468. Direct publisher and PubMed retrieval blocked; no full-text or independent appraisal.

[^hc-e822]: Salim M, Crippa A, Azizpour H, Eklund M, Smith K, Strand F. Supplemental MRI screening for breast cancer in women identified as high risk using artificial intelligence in Sweden (ScreenTrustMRI): a randomised controlled trial. Lancet. Online 30 November 2026. https://doi.org/10.1016/S0140-6736(26)01728-9 ; https://pubmed.ncbi.nlm.nih.gov/43112877/ [Canonical E822](../../evidence/SOURCES.md#e822). Indexed primary PubMed and publisher abstract, reproduced abstract and direct Karolinska Institutet institutional report (https://news.ki.se/ai-identifies-high-risk-group-following-a-healthy-mammogram) checked 2026-12-08. NCT04832594. Direct primary HTML blocked; postallocation baseline-cancer exclusion, low consent uptake, small event count and investigator commercial interests require independent appraisal. MRI randomized within AI-selected group, not AI versus other selection.

[^hc-e823]: Salim M, Liu Y, Sorkhei M, et al. AI-based selection of individuals for supplemental MRI in population-based breast cancer screening: the randomized ScreenTrustMRI trial. Nat Med. 2024. https://doi.org/10.1038/s41591-024-03093-5 ; https://pubmed.ncbi.nlm.nih.gov/38977914/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11405258/ [Canonical E823](../../evidence/SOURCES.md#e823). Indexed primary PMC Table 3 and abstract, publisher indexed identity checked 2026-12-08; direct publisher retrieval blocked. Same cohort and registry NCT04832594 as E822. Baseline MRI yield among recipients; historical cross-trial comparison to DENSE not randomized comparative selection.

[^hc-e824]: Bakker MF, de Lange SV, Pijnappel RM, et al. Supplemental MRI Screening for Women with Extremely Dense Breast Tissue. N Engl J Med. 2019;381(22):2091–2102. https://doi.org/10.1056/NEJMoa1903986 ; https://pubmed.ncbi.nlm.nih.gov/31774954/ [Canonical E824](../../evidence/SOURCES.md#e824). Direct primary PubMed abstract and bibliographic record checked 2026-12-08; publisher full text blocked. NCT01315015. Randomized MRI invitation among extremely dense breast subgroup, not AI comparison. Conditional recipients differ from randomized invitation cohort; full methods appraisal pending.
