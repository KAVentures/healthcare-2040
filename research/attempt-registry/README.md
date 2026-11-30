# Research attempt register

A read-only structural audit prototype for the Healthcare 2040 research harness. The fixture is entirely fictional. No actual scientific result, reviewer identity, clinical permission or private data is represented.

## Purpose

Record every nominated question and attempted method, not just publishable outputs. Distinguish an exploratory result from a prespecified confirmation attempt, a reproduction of existing work, an independent appraisal, a failure and an inconclusive outcome. Preserve unsuccessful work. A structural check is not independent scientific verification.

The format deliberately separates the question, attempt, and result. A confirmation attempt references an earlier exploratory candidate, records a frozen analysis-plan identifier and separate declared development/confirmation data references, and identifies the claimed reviewer relationship. These are declarations, not proof of data independence or timing. An independent reviewer must verify provenance and assess the scientific claim. The tool does not confer any clinical or research authorization.

## Use

From repository root:

    python research/attempt-registry/audit.py research/attempt-registry/example.json
    python -m unittest discover -s research/attempt-registry -p 'test_*.py'

The report gives counts by recorded status and phase, per-question attempt counts, and flags missing confirmation or unresolved work. A valid register may contain no successes. Invalid input returns nonzero. No input is changed. IDs must be unique; references must exist; a confirmation must refer to an earlier exploratory result from the same question, and its declared dataset IDs must not overlap those used in the candidate's development. A reproduction is not automatically independent confirmation.

Only public or fictional identifiers belong in the repository. Do not include protected clinical records, secrets, unpublished confidential findings or personal reviewer information. A private institutional system requires separate security, authorization and retention design.

## Limitations

This prototype does not independently establish timestamps, preregistration, actual dataset independence, blinding, novelty, significance, method validity, reviewer independence, consent or authorization. It does not evaluate the scientific truth of a claim or verify a digest against an external artifact. It is not a trial register. Use recognized research registration and appropriate institutional processes separately. The example audit is calculated in JavaScript; Python execution is not claimed.
