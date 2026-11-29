# Synthetic detection-to-care cascade

Research prototype for #9–11 and #20. Pure Python standard library. Not an empirical clinical model or a patient-level prediction. Execution testing and calibration are pending.

    python research/simulations/care-cascade/model.py
    python -m unittest discover -s research/simulations/care-cascade -p 'test_*.py'

## Model

A fixed eligible population has an assumed fraction with a defined target condition. Access and usable-input probabilities determine expected tests, separately for people with and without the condition. Sensitivity and specificity determine expected positive results. A simple referral completion fraction determines demand for confirmatory assessment. Finite confirmatory capacity limits completions; the base model assumes proportional allocation across positive categories, not a real clinical priority rule.

A separate fraction of confirmed true-positive cases proceeds to an appropriate next action, subject to finite capacity. The model assumes perfect confirmation for bookkeeping only and does not model treatment efficacy, false-negative later presentation, test harms, changing prevalence, queue timing, patient preference or clinical prioritization. These simplifying assumptions are deliberately explicit; never use the model to set screening thresholds or allocate real care.

## Interpretation

Better access or sensitivity can increase appropriate care when receiving capacity exists. If confirmatory capacity binds, the same change can increase unserved demand, and false positives may compete for limited assessment. Additional receiving capacity or more specific detection may change the result. A count of true positives is not a patient outcome or mortality estimate.

Scenarios are illustrative, not estimates of clinical AI effects. Use actual local data and an appropriate prospective study to estimate causal effects, harms, costs, accessibility, priority rules and patient outcomes. A deterministic expected-value model cannot predict waiting distributions. No thresholds or patient decisions are encoded.
