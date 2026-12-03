# Endpoint transfer: targeted source recheck

3 December 2026. Search by existing identifiers and article titles. Primary publisher HTML for E244 was opened, including the abstract, Results, Methods and article metadata. E241 publisher Methods and Results were retrieved via indexed primary text; direct PubMed access failed. E238 and E247 were retrieved as indexed primary abstracts, with direct PubMed requests blocked. No supplements or raw data independently inspected. These are selected extractions, not an independent review.

## E244: oncology prescreening

Parikh et al., Nature Communications 17:2306 (2026), NCT06561217, used 355 retrospective charts in a paired comparison, 195 lung and 160 colorectal cancer charts. The main Results report chart-level accuracy of 76.1% with assisted staff versus 71.5% with staff alone; the abstract instead reports 76.5% versus 71.1%. Keep both pairs and do not infer why they differ. The main Results report 59.9% for AI alone. The paper describes improved accuracy but similar mean review times (37.4 versus 37.8 minutes, p=0.513). It states registration took place after study completion. Accuracy concerns abstraction of chart elements, not the proportion of patients correctly enrolled. [^e244]

The apparent accuracy/time trade-off is an informative counterexample to assuming that improvement in a technical task necessarily frees personnel time. A real study must include final eligibility adjudication, invitation, informed choice, enrollment and actual resource use. It should not infer safety from average chart accuracy.

## E241: notifications and outcomes in heart failure

LINK-HF2 (NCT04502563) randomized 176 participants, of whom 171 were analyzed (80 versus 91); all wore a sensor, but clinician notification was enabled only in the intervention. Heart failure rehospitalization occurred in 13/80 and 17/91 (HR 0.90, 95% CI 0.43–1.84); the composite clinical endpoint HR was 1.03 (0.63–1.70). A post hoc alert-day analysis gave HR 0.76 (0.60–0.97), while the competing-risk sensitivity rate ratio was 0.71 (0.44–1.15). Of 206 intervention notifications, 108 reached the clinical team, 98 were suppressed by protocol, and 16 of the 108 had no documented successful patient contact. [^e241]

These exploratory endpoints do not establish clinical superiority, equivalence or generalized monitoring safety. A notification, its review, contact and independently observed care outcome must remain separate measures.

## E238: effects after withdrawing a service

The extended TIM-HF2 follow-up is the same trial family as E237, not an independent randomized study. Of the original full analysis groups (765 and 773), 671 and 673 entered extended follow-up after the intervention ended. Weighted percentages of days lost to unplanned cardiovascular admission or death were 5.95% and 6.64% during that extension. The authors report no significant difference in that period and explicitly caution about power. The indexed ratio (0.79, 0.78–1.21) is retained verbatim as reported numerically, not reconstructed from rounded means. The combined-period ratio is 0.79 (0.62–1.00; p=0.0486). [^e237][^e238]

Do not infer that the intervention has no lasting effect, that continued use is always cost-effective, or that its effect applies to a different AI service.

## E247: outreach and participation

Lam et al. randomized 500 WhatsApp-accessible participants aged 50–75 to a theory-based outreach bundle or a text reminder (NCT06192862). Reported screening uptake was 36% versus 27.6% at three months (p=0.043) and 45.6% versus 36.4% at six months (p=0.045); one-month uptake was similar. The intervention combined education, tailored assessment and practical access information. The endpoint is uptake, not cancer mortality or proof that generative AI was required. [^e247]

Exact follow-up and item-level denominators require full-text inspection; percentages are preserved without treating inferred counts as observed raw data.

## References

[^e244]: Parikh RB et al. Nat Commun. 2026;17:2306. https://doi.org/10.1038/s41467-026-68873-8 [E244](../../../evidence/SOURCES.md#e244).
[^e241]: LINK-HF2 randomized trial. JACC Heart Fail. 2026. https://doi.org/10.1016/j.jchf.2026.103422 [E241](../../../evidence/SOURCES.md#e241).
[^e237]: Koehler F et al. TIM-HF2. Lancet. 2018. https://pubmed.ncbi.nlm.nih.gov/30153985/ [E237](../../../evidence/SOURCES.md#e237).
[^e238]: Koehler F et al. Lancet Digit Health. 2020;2:e16–e24. https://doi.org/10.1016/S2589-7500(19)30195-5 [E238](../../../evidence/SOURCES.md#e238).
[^e247]: Lam TYT et al. Clin Gastroenterol Hepatol. 2026, online ahead of print. https://doi.org/10.1016/j.cgh.2026.08.006 [E247](../../../evidence/SOURCES.md#e247).
