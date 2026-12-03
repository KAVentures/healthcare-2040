# Independent review and falsification

| Hypothesis | Counter-observation | Response |
|---|---|---|
| New version improves care | material paired errors or clinical outcomes worsen | narrow, reject or restore |
| Aggregate metrics suffice | rare subgroup regresses | subgroup review and independent confirmation |
| High AUROC implies accurate risks | calibration deteriorates while ranking stable | assess calibration and decisions |
| Drift requires retraining | pipeline repair restores performance | choose smaller intervention |
| Every alarm is harmful drift | reference outcome stable and change benign | investigate rather than auto-update |
| No alarm means safety | independent sample detects missed severe event | clinical escalation and monitor review |
| Shadow replay reflects deployment | real-time inputs differ from warehouse snapshots | prospective bridge testing |
| More review always improves safety | review delays beneficial care or displaces tasks | measure actual burden and alternatives |
| Rollback restores care | pending tasks remain unowned or old dependency incompatible | reconcile clinical pathway |
| Approved model is safe everywhere | new site, scope or workflow differs | revalidate |
| Unavailable labels are negative | delayed or missing outcomes conceal errors | retain unknowns and bounds |
| Candidate test is independent | thresholds repeatedly tuned using test cases | freeze new holdout |
| AI change adds value | conventional repair achieves same outcome | retain simpler alternative |

Independent review should challenge the reference definitions, causal inference, operational safety, subgroup selection, actual version lineage, sample power and outcome maturity. Review evidence access limitations and related-report overlap. Preserve findings that contradict the project hypothesis. No synthetic arithmetic check establishes patient benefit.
