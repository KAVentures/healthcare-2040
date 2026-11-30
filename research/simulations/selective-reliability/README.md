# Selective reliability and response-capacity laboratory

Research-only arithmetic for WP015–WP016. No data, real clinical thresholds, patient allocation or authorization. All episodes require one outcome observation and all deferred cases require one equal response slot; actual heterogeneous care, urgency, delays, missing outcomes and causal effects are omitted.

    python research/simulations/selective-reliability/model.py
    python -m unittest discover -s research/simulations/selective-reliability -p 'test_*.py'

See [results](RESULTS.md) and [192 synthetic rows](results.csv). The supplied assumptions are not estimated frequencies. The model does not infer a clinical acceptance rule or recommend a response capacity. It illustrates the need to measure all-case outcomes and actual response. Code and tests authored; calculations separately executed in JavaScript, Python not executed.
