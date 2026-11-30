# Clinical reasoning and independent verification

## What an advanced medical agent should be able to do

A candidate system should be evaluated on incremental information acquisition, relevant evidence retrieval, handling contradictory observations, recognition of missing information, differential reasoning, appropriate next-step proposals, patient communication and uncertainty. Medical knowledge questions are useful regression tests but do not cover the whole task.

Use case-specific information access rather than assuming a complete record. An observation can be present in a record but outdated, linked to another episode, or inconsistent with a later result. Distinguish observed, reported, inferred, missing and disputed information. Avoid converting absence of a record into absence of a condition.

## Competing configurations

| Candidate | Main question |
|---|---|
| Strong single model | Does orchestration add value beyond a strong baseline? |
| Sequential tool use | Does information acquisition improve appropriateness at acceptable burden? |
| Independent parallel reasoning | Does disagreement reveal material uncertainty? |
| Critique and revision | Are incorrect answers corrected without damaging correct ones? |
| Generator plus deterministic checks | Can known integrity violations be prevented reliably? |
| Generator plus reviewer | Does the reviewer catch errors conditional on generator failure? |
| Professional and agent collaboration | Which interaction design improves real decisions? |

Hold task, information access, compute budget or cost comparison, and scoring definition fixed as appropriate. Record exact versions and tool availability. Distinguish tests needed for development from held-out confirmation. More inference can improve performance but can also create delay or new errors; measure the entire cost frontier.

## Verification record

For each candidate, identify the material claims or actions, their evidence, the initial output, independent finding, final outcome, whether correction was appropriate, whether new errors were introduced, and resource burden. Use reference standards and adjudication appropriate to the task. A disagreement is a signal for assessment, not proof either party is wrong.

A reviewer should receive necessary independent evidence, rather than only the generator's summary, when feasible. Evaluate dependence due to shared input errors, sources and model families. Do not infer independence from different vendor names.

## Clinical boundaries

No model may derive its authority from its conclusion. An independently verified recommendation can still require clinical review or be outside the validated intended use. Incomplete cases must have an appropriate receiving service. A patient may need physical assessment even if reasoning quality is high.

Measure all-case outcomes, not accepted-case accuracy alone. See [WP011](../../research/working-papers/011-verification-value.md).
