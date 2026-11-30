# A reusable evaluation laboratory for healthcare agents

Proposed research infrastructure. Existing benchmarks E248, E255–E261 are prior art and candidates for reuse. Do not create another benchmark solely to increase the number of scores.

## Evaluation levels

| Level | Example | Claim supported if valid |
|---|---|---|
| Static knowledge | Held-out evidence questions | Specific response quality |
| Sequential reasoning | Information revealed as requested | Simulated decision process |
| Stateful workflow | Synthetic EHR tasks and postconditions | Technical execution in tested environment |
| Human interaction | Standardized patients, actual professional reviewers | Interaction and workflow performance |
| Silent local evaluation | Authorized representative local inputs, no action | Local applicability within observed data |
| Prospective comparative study | Authorized use with independent review | Defined clinical/operational outcomes |
| Monitored operation | Versioned exposure and incident follow-up | Continued performance within scope |

A high score at one level cannot bypass the evidence required at another. A model may need fewer evaluations of genuinely unchanged components, but transferability must be established.

## Benchmark registration

Record version, task definition, case source, selection and exclusions, information access, reference standards, exposure to development, patient simulator, judge, comparator, action environment, model configuration, tool set, budget, outcome and uncertainty. Report all attempts and missing outputs. Freeze confirmatory cases; refresh separate prospective and stress sets.

Compare matched architectures at equal or explicitly measured budgets, including latency distributions, clinician work, rework, and failure recovery. A stronger model should not be disadvantaged by obsolete prompts or unnecessarily constrained tools; nor should a comparison give only the candidate access to decisive information.

## Clinical outcome review

Independently define clinically material errors, omissions and severity. Evaluate false reassurance, unavailable input, delayed response, inappropriate workup, patient preferences, accessibility and actual service completion. Use a clinically appropriate comparator. Report both relative and absolute results, confidence intervals, missingness and limitations. No single composite score authorizes practice.

## Release packet

Include reproducible configurations where lawful, synthetic data, source version, comparator, all-case results, adverse findings, independent review, local applicability and residual limitations. Security and privacy restrict what can be released. Negative results are necessary information, not failed marketing.
