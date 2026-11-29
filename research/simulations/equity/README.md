# Synthetic access and equity measurement

Research companion to WP004. Standard-library Python only; not a clinical triage, patient selection, or allocation system, not an empirical equity assessment. Test definitions supplied; Python execution is not performed in this session.

    python research/simulations/equity/model.py
    python -m unittest discover -s research/simulations/equity -p 'test_*.py'

The model reports expected completion among eligible populations, reached-case completion, observed group differences, common-weight standardization and worst-case bounds when binary outcomes are missing. All examples are invented. Completion through a single route is modeled; alternative routes and patient outcomes are not inferred. Expected counts may be fractional and are not individual patient records.

Missing outcome bounds are partial identification results conditional on supplied measurement fractions and observed rates, not confidence intervals. The model does not assess statistical power, clustering, causal effects, clinical need or the normative acceptability of disparities. Do not use any output as a rule for deciding who receives care.

The goal is to support transparent evaluation design. Use actual authorized aggregate data, meaningful clinical endpoints, appropriate sampling and independent appraisal before applying these methods to a real setting.
