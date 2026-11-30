# Screening and confirmation capacity: synthetic arithmetic

Companion to WP010. Not a medical device, screening recommendation, triage tool or validated healthcare model. No real data. The proportional allocation assumption is solely for mechanism illustration and must not be used to prioritize patients.

    python research/simulations/screening-capacity/model.py
    python -m unittest discover -s research/simulations/screening-capacity -p 'test_*.py'

The model reports expected reference-defined true and false positives/negatives, positive predictive value, unresolved positive results, proportional confirmation and logical bounds on true-positive confirmation. It assumes one gradable test per participant, fixed participant prevalence, equal confirmation slots and no other work. It does not estimate disease overdiagnosis, treatment effect, actual waiting time or patient outcomes.

The scenario CSV varies participation, specificity, prevalence and available slots under fixed illustrative sensitivity. Values are synthetic and not a probability distribution. The CSV was calculated separately in JavaScript; Python execution is not claimed.
