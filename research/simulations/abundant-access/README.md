# Synthetic access-financing laboratory

Companion to WP012. All parameters are invented. The model is not a medical device, patient allocation tool, price-elasticity estimate, budget proposal or validated economic model.

    python research/simulations/abundant-access/model.py
    python -m unittest discover -s research/simulations/abundant-access -p 'test_*.py'

Two invented groups have different digital uptake and completion assumptions. Each non-digitally-completed service opportunity requires one equal human slot; proportional human allocation is an illustrative convention, not a clinical rule. Group-level bounds show how aggregate completion can be distributed. The model assumes no attrition or alternative routes outside this service and omits clinical outcomes, varying case complexity, incomplete human-attempt cost and downstream treatments.

Fixed availability cost is charged even if human slots remain unused. Digital starts incur per-start costs whether or not they complete. Patient fees are assumptions and do not determine uptake in the model. External funding equals the nonnegative cost shortfall after direct charges, not the budget of a real payer. Zero charges do not establish financial protection because travel, time and other treatment costs are omitted.

The [six scenarios](scenarios.json), [results](RESULTS.md) and [sensitivity grid](sensitivity.csv) were calculated separately in JavaScript. Python execution and independent appraisal are outstanding. No scenario is a clinically authorized design. Use actual local data and independently defined outcome and access criteria before applying any economic framework.
