# Follow-up capacity and financing: a reproducible synthetic planning study

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

5 December 2026. Research-only arithmetic. No patient data, real prices, measured staff savings, clinical outcomes, clinical allocation rule or cost-effectiveness estimate.

## Question

When a proposed AI capability releases review time, can the service actually use that capacity to complete more necessary follow-up? How do a fixed service fee, protected ordinary work, nonfungible coordination capacity and downstream receiving slots change the answer? The [implementation dossier](../../../implementation/portfolio/FOLLOWUP_CAPACITY_FINANCING.md) explains how to replace invented inputs with independently measured local evidence.

The source literature distinguishes budget impact from economic resource valuation and distinguishes implementation, intervention and downstream costs.[^hc-e652][^hc-e632] The arithmetic here illustrates those distinctions; it is not a complete budget-impact or economic evaluation. CHEERS-AI supplies reporting context, not validation of the model.[^hc-e268]

## Domain and exact optimization

Two groups have 800 and 200 original eligible obligations. Group-specific intended opportunity percentages range over 20,30,40; readiness is 60,80,100 percent in both groups. Apply the two integer floors explicitly to calculate ready opportunities. These assumptions are identical across arms; no clinical effect of AI is built into readiness.

Every eligible obligation consumes initial review time: conventional 12 and 8 minutes by group, AI 7 and 8. This stipulates a 4,000-minute release, not measured savings. Additional review per completed action is 6 and 10 minutes conventionally, 6 and 12 with AI. Both require 10 and 15 coordination minutes respectively and one receiving slot. Protected ordinary work is 1,800 review minutes, 1,200 coordination minutes, 240 receiving slots. Review capacity is 13,000,13,800,15,000 or 17,000 minutes; coordination capacity is 4,100,4,500 or 4,900 minutes; receiving capacity is 320,380 or 440 slots. Incremental cash ceilings are 3,500,5,500 or 8,500 fictional units; AI fee is 0,900 or 1,800 units; conventional fee is zero. Each completed action consumes 20 additional cash units, conceptually distinct from the existing funded slot's imputed resource value. Already-funded review and coordination time is valued at one unit per minute and existing receiving slots at twelve units each.

Choose completions a,b in multiples of five, bounded by ready opportunities, with b >= (a+b)/5. This illustrative share restriction is not a clinical triage policy, a validated equity measure or a proposed actual allocation rule. Enumerate all permitted pairs. Reject any violating a resource or cash constraint. Maximize a+b, then minimize resource valuation including ordinary work and cash inputs (each input once under the declared disjoint valuation assumption). The model counts maximum *modeled* completed actions assuming every selected action succeeds. It does not ascertain actual outcomes. It omits contact failures, appointment no-shows, dynamic queues, clinically differing urgency, competing clinical needs, uncertainty, costs of infrastructure and maintenance beyond stipulated fee, time horizons and patient burden. The resource valuation is not a welfare measure.

The factor grid contains 4 × 3 × 3 × 3 × 3 × 3 × 3 × 3 = 8,748 matched contexts and 17,496 arm searches. A positive allocation is replayed for opportunity, capacity, budget, share and cost identity. The independent count check enumerates descending total counts and direct inequalities on a selected 24-arm subgrid; it checks primary objective only, not the tie break. Contexts are deterministic and equally enumerated, not statistically representative or independent patients.

## Results

| Matched comparison | Context count |
|---|---:|
| AI arm has more modeled completions | 3,339 |
| AI arm has fewer modeled completions | 846 |
| Equal modeled completions | 4,563 |
| AI arm has lower total modeled resource value | 6,267 |
| AI arm spends more incremental cash | 6,777 |
| Equal completions and lower AI resource value | 4,563 |
| Equal completions and higher AI cash spend | 2,808 |
| AI arm cannot complete every ready opportunity | 8,688 |

These are synthetic planning scenarios. Lower resource use when fewer actions complete is not a value claim; equal counts also do not establish equal clinical quality or equal outcomes for individuals or groups. At review capacity 13,000, conventional review plus ordinary work exhausts its review minutes, whereas the AI arm has remaining review minutes, so the model deliberately includes a structurally binding review constraint. At capacity 15,000 or 17,000 the model finds no extra AI completions: other constraints bind. Fixed fees can reduce completions because they use part of the same stipulated incremental cash ceiling. Do not extrapolate the scenario frequencies.

## Reproduction

Run from this directory:

    node model.mjs > reproduced.json
    node -e "const fs=require('fs');if(JSON.stringify(JSON.parse(fs.readFileSync('summary.json')))!==JSON.stringify(JSON.parse(fs.readFileSync('reproduced.json'))))process.exit(1)"

The calculation executed in the JavaScript authoring runtime; the committed source was then fetched and re-executed, reproducing the stored parsed JSON exactly. All 24 primary-objective reference comparisons passed. New footnote definitions in the three manuscripts, implementation dossier and study README were structurally checked against the three canonical source IDs. The summary retains exact aggregate counts, twelve review-capacity/fee strata and selected witnesses. It deliberately omits redundant per-context rows; the executable regenerates the full search. The Node commands were not separately executed under Node and repository CI was not awaited. Independent clinical, economic and scientific appraisal remains pending.

## References

[^hc-e652]: Sullivan SD et al. Budget impact analysis-principles of good practice. Value Health. 2014;17(1):5–14. https://doi.org/10.1016/j.jval.2013.08.2291. [Canonical E652](../../../evidence/SOURCES.md#e652). Abstract and record checked 2026-12-05.
[^hc-e632]: Gold HT, McDermott C, Hoomans T, Wagner TH. Cost data in implementation science: categories and approaches to costing. Implement Sci. 2022;17:11. https://doi.org/10.1186/s13012-021-01172-6. [Canonical E632](../../../evidence/SOURCES.md#e632). PMC relevant passages checked 2026-12-05.
[^hc-e268]: Consolidated Health Economic Evaluation Reporting Standards for Interventions That Use Artificial Intelligence (CHEERS-AI). Value Health. 2024. https://doi.org/10.1016/j.jval.2024.05.006. [Canonical E268](../../../evidence/SOURCES.md#e268). Publisher-indexed and EQUATOR records checked 2026-12-05. Full-text direct PMC access blocked.
