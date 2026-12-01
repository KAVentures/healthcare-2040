# Role-specific competency matrices and retained-performance evaluation

HC2040-07, HC2040-22, HC2040-18. Working curriculum and research design, 1 December 2026. **No actual learner, patient, participant, examination, validation or professional qualification is represented.** This module extends the [education assessment design](../ASSESSMENT.md) and [workforce programme](../../workforce/README.md).

## Proposed curriculum

The [readable matrix](MATRIX.md) and [machine-readable version](matrix.json) contain 24 competency objectives across physicians, nurses, allied-health professionals and administrators. Each competency includes a foundation, assisted performance, delayed independent transfer, practical performance, recovery exercise and a critical concern. Allied-health professions differ substantially; select and independently review the specific profession rather than impose the generic example. No item changes clinical authority or established professional requirements.

The four dimensions are not substitutes. A participant may use the target assistant effectively but be unable to transfer the skill independently or recover during an interruption. A participant may also perform well independently yet be unfamiliar with the assisted configuration. Practical assessment uses role-specific supervised simulation rather than treating written answers as physical competence. No single score or pass/fail threshold is proposed.

## Fictional comparative assessment

The [model](model.mjs) freezes a declared roster, training arms, role-specific item assignments and assessment windows. Each manually coded observation identifies the declared assessment case and configuration, independent coder, observation and recording time, and two separate codes: demonstrated/partial/not demonstrated/not assessed, and critical concern. The target assistant is explicitly declared only during the assisted assessment; retained transfer must use a different case version.

This is an accounting and research-design prototype, not an assessment of natural-language responses. It cannot verify that a case is genuinely novel, that an assessor is independent or competent, that a tool was absent, or that the declared ratings are valid. The categorical counts do not measure clinical competence. Actual study design, assessment validity, lawful participation, local professional standards and expert review remain external.

The fictional fixture contains 32 invented participants, 192 assigned competency-item pairs, 768 planned assessments and 851 coded observations. Some assessments are missing, recorded late, not assessed or disputed. The fixture deliberately stipulates code patterns, including a change in some assisted codes by training arm. It is not randomization, empirical performance or a treatment effect.

## Illustrative final-cutoff counts

| Dimension | Mature | Demonstrated code | Partial | Not demonstrated | Missing / not assessed / disputed | Critical concern |
|---|---:|---:|---:|---:|---:|---:|
| Assisted | 192 | 102 | 15 | 24 | 51 | 14 |
| Retained | 192 | 88 | 30 | 24 | 50 | 14 |
| Practical | 192 | 105 | 35 | 0 | 52 | 0 |
| Recovery | 192 | 93 | 25 | 24 | 50 | 14 |

Critical concern is a separate dimension; its absence is not evidence that an exercise is safe or valid. The practical fixture's zero observed concerns is a stipulated pattern and establishes nothing about actual practical skill.

The report also preserves paired assisted and retained results for the same declared competency. It distinguishes both demonstrated, assisted only, retained only, neither and unresolved. Different cases, different assessment conditions and selected resolved pairs mean these counts do not estimate individual skill loss or learning effects.

## Reproduction

From repository root:

    node implementation/education-2040/role-matrices/test_model.mjs
    node implementation/education-2040/role-matrices/cli.mjs verify
    node implementation/education-2040/role-matrices/cli.mjs example 50

The exact pure model and regression bodies passed 2,221 adapted assertions in isolated JavaScript, including 51 historical cutoffs, delayed recording, role/item isolation, coder disagreement and aggregate reconciliation. Native filesystem invocation and independent reproduction remain pending.

See [data and interpretation contract](DATA.md) and [study design supplement](../../../research/protocols/role-competence-comparison.md). Keep actual learner records, contact details, patient data and sensitive institutional records outside the public repository.

## References

Project-derived curriculum: [assessment design](../ASSESSMENT.md), [curriculum](../CURRICULUM.md), [workforce programme](../../workforce/README.md), [education research protocol](../../../research/protocols/education-competence.md). Numerical findings: [fictional fixture](fixture.mjs), [model](model.mjs), [summary](example-summary.json). No external empirical effect estimate or credentialing claim is asserted.
