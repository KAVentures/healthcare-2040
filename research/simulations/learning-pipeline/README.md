# Evidence pipeline sensitivity laboratory

Fictional paired search overlap and subsequent conditional retention. See [WP021](../../working-papers/021-learning-pipeline.md). No actual research dataset, real clinical performance or decision threshold.

The 288 scenarios vary two search recalls, the feasible overlap, and conditional downstream screening and extraction usability. Search union is bounded by the larger marginal recall and the smaller of one and their sum. Complete retention multiplies the union by the two **conditional** downstream retentions. No independence is assumed; overlap is explicitly varied. The grid uses invented numbers, not results from E307.

Example: two 80%-recall searches can jointly retrieve 80% if their results overlap completely, 96% under an additional independence assumption, or 100% if misses do not overlap. If subsequent retention is 95% and 90%, complete retention is respectively 68.4%, 82.08% and 85.5%. These figures assume the same conditional downstream performance in all three cases. Real downstream mix and workload may change. The example says nothing about precision, bias or health outcomes.

    python research/simulations/learning-pipeline/model.py
    python -m unittest discover -s research/simulations/learning-pipeline -p 'test_*.py'

The [CSV](sensitivity.csv) was computed separately in JavaScript. Python execution remains unverified. Scenario counts are not probabilities. This laboratory is not a literature-search system or a clinical evidence assessor. No model vendor or healthcare service was evaluated.
