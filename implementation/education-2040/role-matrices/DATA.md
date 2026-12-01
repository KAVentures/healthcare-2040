# Competency assessment data and interpretation contract

This is a fictional research schema, not a personnel database, credentialing system, clinical authorization engine or anonymization tool. The format does not authenticate case versions, assessors or configuration identifiers.

## Plan

A version-1 plan identifies a matrix version, training arms and reference arm, freeze time, dimension-specific assessment windows and declared cohort. Each invented learner has a unique ID, role, assigned arm, assignment time and nonempty set of competency items specific to that role. The delayed retained window follows the assisted window. Time is an abstract nonnegative integer. A roster does not prove enrollment, randomization, representativeness or consent.

## Coded observations

An observation has a unique ID, declared learner/item/dimension, assessor, case version, configuration, observation time, recording time, rating and critical concern code. Only an assisted observation carries the declared target-assistant configuration. Other dimensions have null configuration. This records a declared boundary; it cannot detect actual tool use. The retained case version must differ from the assisted case version for that learner/item if both are recorded. Different identifiers do not establish case novelty.

Observation time falls inside the frozen assessment window. Recording time may be later. Up to four distinct coders may submit a record for the same declared assessment, with matching observation time, case version and configuration. Corrections are not modeled; a revised dataset must have its own externally governed version.

Rating values: demonstrated, partial, not-demonstrated, not-assessed. Critical values: present, absent, not-assessed. A single record cannot simultaneously claim demonstrated and present critical concern. Distinct raters may disagree. A critical concern can coexist with a demonstrated category if another coder did not assess the rating; the concern remains separately visible and is never treated as a pass.

## Report

A planned unit is a learner-item-dimension combination, not a person. Before the declared window end it is not due, including assignments whose planned start is after the cutoff. Mature units have completed their observation window. A mature item with no record visible by cutoff is missing. Among recorded items, all assessed ratings agree or they are disputed; all missing ratings produce notAssessed. A single coder can generate an agreed category, so coder counts remain distinct.

The interval [demonstrated / mature, (demonstrated + missing + disputed + notAssessed) / mature] is a descriptive hull treating unresolved ratings as potentially demonstrated or not. It does not account for misclassification, critical concerns, assessor validity, case difficulty, clustering or statistical sampling uncertainty. It is not a clinical competence bound. No interval exists when the mature denominator is zero.

Raw pair agreement counts comparable pairs of coded ratings within the same assessment. It is not adjusted for chance or repeated learners. Critical flags and discrepancies are separate outcomes. No individual scores or pass/fail decisions are output. Small cells can be sensitive in real evaluations; the tool provides no disclosure controls.

Paired assisted/retained counts preserve the planned learner-item denominator and maturity. Resolved categories are demonstrated, partial or not demonstrated. Other categories are unresolved. The paired counts are not effects of training or measurements of change on identical tests.

## References

Internal project: [matrix](matrix.json), [model](model.mjs), [fictional fixture](fixture.mjs), [summary](example-summary.json).
