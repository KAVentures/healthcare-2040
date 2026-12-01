# Audience review data contract

The prototype accepts **fictional coded records only in this public repository**. All IDs are abstract strings, not identities or proof of consent. The code cannot detect personal information disguised as an ID and does not provide anonymization. A real study requires independently approved data handling and disclosure rules.

## Scenario bank

Each scenario includes a unique ID, title, fictional vignette, domain, intended concept, critical misunderstanding, one question for each audience (public, professional, policy), and discussion cues. Freeze the bank version before evaluation. The facilitator may present the scenario without the answer cues using the CLI prompt command. The cues are not a validated answer key or clinical competence threshold.

## Review plan

| Field | Type | Meaning |
|---|---|---|
| schema | integer 1 | Schema version |
| studyId | synthetic ID | Declared review round |
| bankVersion | string | Must match scenario bank |
| manuscriptRevision | 40 lowercase hex digits | Declared exact revision; no Git lookup by the prototype |
| planned | array | Planned sessions, each with a unique id, one audience and a nonempty array of unique scenario IDs |

The plan freezes the items offered for review. It does not assert that participants were recruited, representative, consented, or randomly allocated. The fixture uses a deliberately fictional revision string.

## Coded records

Header fields must exactly match the review plan. Two arrays: attendance and observations.

Attendance entry: session, state. Allowed states: completed, partial, declined, no-show, withdrawn, unknown. An absent attendance entry remains unrecorded; it is not inferred to be no-show. Each session has at most one entry in this static review snapshot.

Observation entry: session, scenario, reviewer, comprehension, critical, access. Only planned items in a completed or partial session may have observations. Up to four distinct coders per item. One code per coder per item. A coding correction should produce a separately versioned reviewed record; this toy ledger is not an append-only history.

| Field | Allowed values |
|---|---|
| comprehension | understood, partial, misunderstood, not-assessed |
| critical | present, absent, not-assessed |
| access | barrier-reported, none-reported, not-assessed |

A single code of understood cannot coexist with a present critical misunderstanding. Unknown fields, unplanned observations, duplicate records and mismatched versions are rejected. No raw answers, medical details or free-text participant fields are needed.

## Report denominators

Planned items are session-scenario pairs, not people. A session can have more than one item. Eligible observed items belong to completed or partial sessions, regardless of whether a code exists. Recorded items have at least one observation. The recorded coverage denominator is all planned items. Nonattendance and nonassessment remain visible.

Among items with at least one comprehension code, agreement means all nonmissing codes are identical. A single assessed coder can produce an agreed code; the output retains single versus multiple coder counts separately. A disputed item has at least two distinct nonmissing codes. An item where every code is not-assessed has no comprehension code. Disputed items are included in the denominator of understoodAmongAssessed and not its numerator.

For critical and access codes, report a distinct disputed category when present and absent/none-reported coexist. A concern includes either a positive report or a dispute. The queue retains the concern categories and counts by audience and scenario without outputting session or coder identifiers. These are flags for editorial review, not severity estimates.

Pairwise agreement counts unordered pairs of distinct coders per item with both codes assessed. A pair agrees when its codes match exactly. Multiple pairs from one item are not independent. Missing pairs do not contribute. A null value means no comparable pairs; it does not mean zero agreement. Raw agreement does not adjust for chance, prevalence or repeated participants.

The report reconciles audience, scenario and audience-scenario item totals with overall totals. Small-cell aggregate results may reveal sensitive information and must not be released without review. The schema provides no disclosure-control mechanism or population inference.

## Fictional example

Seven planned sessions, 16 planned items, eight recorded items, seven assessed comprehension items, four agreed understood, one partial, one misunderstood, one disputed, one not assessed among the recorded items. Four comparable coder pairs, three matching. Two critical concerns and two accessibility concerns. The generated JSON is a toy result from stipulated codes; these are not real reader outcomes.

## References

Internal project methods and outputs: [scenario bank](scenarios.json), [model](model.mjs), [fixture](fixture.mjs), [example report](example-report.json), [facilitator protocol](FACILITATOR.md). This data format is not a clinical or accessibility standard.
