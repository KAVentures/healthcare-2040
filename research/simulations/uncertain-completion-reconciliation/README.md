# Uncertain completion, duplicate-safe recovery and contingent verification

Project author: Koyar Afrasyab, M.D. AI-assisted research modeling and drafting. Independent appraisal pending.

**Status:** synthetic mathematical methods research. No actual patients, clinical intervention, measured effect, clinical authorization or demonstrated safety.

Extends [reservation and two-period recovery](../reservation-execution-boundary/README.md) to incomplete evidence about whether earlier work was actually performed. A missing completion record is not proof of noncompletion. The models impose a hard duplicate-execution gate across compatible latent histories, account for verification burden, and compare ideal, imperfect, contingent and expanded-fault information.

The historical ambulatory test-result review reports gaps in documented follow-up and acknowledges the possibility of undocumented follow-up. This motivates distinguishing observed records from actual events, but does not estimate the failure rates of our modeled system.[^hc-e633] The National Research Council report supports careful trial design and explicit missing-data assumptions, not a particular operational recovery rule.[^hc-e634] Robust and two-stage optimization are methodological antecedents.[^hc-e578][^hc-e630]

## Research package

- [Formal one-round model and proof](METHOD.md)
- [Two-round verification and expanded faults](ADAPTIVE.md)
- [Executed results](RESULTS.md)
- [Proposed operational dossier](CONTRACT.md)
- [Prospective validation protocol](PROTOCOL.md)
- [Three audience briefs](AUDIENCES.md)
- [Reproduction and limitations](REPRODUCE.md)
- [One-round model](model.mjs) and [summary](summary.json)
- [Two-round model](adaptive.mjs) and [summary](adaptive-summary.json)
- [Expanded-fault model](expanded-fault.mjs) and [summary](expanded-fault-summary.json)

The third experiment changes the second-round fault support of the second, rather than introducing an independent data set. Generated summaries preserve factor strata and selected witnesses. Operation counts are computational scope, not sample sizes.

## References

[^hc-e578]: Bertsimas D, Sim M. The Price of Robustness. Operations Research. 2004;52(1):35–53. https://doi.org/10.1287/opre.1030.0065. [Canonical E578](../../../evidence/SOURCES.md#e578). Existing registered mathematical-methods reference.
[^hc-e630]: Hanasusanto GA, Kuhn D, Wiesemann W. K-Adaptability in Two-Stage Robust Binary Programming. Operations Research. 2015;63(4):877–891. https://doi.org/10.1287/opre.2015.1392. [Canonical E630](../../../evidence/SOURCES.md#e630). Existing registered mathematical-methods reference.
[^hc-e633]: Callen JL, Westbrook JI, Georgiou A, Li J. Failure to Follow-Up Test Results for Ambulatory Patients: A Systematic Review. Journal of General Internal Medicine. 2012;27:1334–1348. https://doi.org/10.1007/s11606-011-1949-5. [Canonical E633](../../../evidence/SOURCES.md#e633). Publisher Methods, Results and Discussion checked 2026-12-05; historical US ambulatory evidence, not a current rate or AI effect estimate.
[^hc-e634]: National Research Council. The Prevention and Treatment of Missing Data in Clinical Trials. Washington, DC: The National Academies Press; 2010. https://doi.org/10.17226/12955. [Canonical E634](../../../evidence/SOURCES.md#e634). Publisher summary and bibliographic record checked 2026-12-05; trial-methodology background only.

Independent critical appraisal of these references and independent validation of the project models remain pending. No source establishes the artificial parameters or clinical deployment safety.
