# Verification-value laboratory

Research-only synthetic probability accounting for WP011. No clinical thresholds or real error estimates. Review effectiveness and induced error are supplied assumptions.

Run:

    python research/simulations/verification-value/model.py
    python -m unittest discover -s research/simulations/verification-value -p 'test_*.py'

The model reports final error, net correction and repeated-review trajectories under fixed conditional transitions. It cannot infer whether a reviewer is independent or whether a clinical outcome improves. CSV generated separately in JavaScript; Python execution not performed in this session.
