# Attempt register v1 contract

The top-level object contains questions and attempts. IDs are local unique strings in their respective collections. Dates are ISO calendar dates, not trusted timestamps. All identifiers in the public example are invented.

| Question field | Meaning |
|---|---|
| id | Stable question identifier |
| question | Defined answerable research question |
| status | Open or closed |
| disposition | Explanation; required for a closed question |

| Attempt field | Meaning |
|---|---|
| id, question_id | Stable attempt and linked question |
| phase | Exploration, confirmation or reproduction |
| status | Pending, failed, candidate, inconclusive, no_result, reported_positive, reported_negative |
| started, finished | Declared calendar dates; finish null if pending |
| data_ids | Declared input identifiers; no actual records |
| plan_id | Declared frozen plan or reproduction plan identifier, required for nonexploration |
| parent_attempt | Earlier exploratory candidate for confirmation/reproduction |
| reviewer_relationship | Declared independent, not independent, unknown or not reviewed (machine tokens in example) |
| result | Textual disposition; null for pending |

A reported positive or negative result is still a reported outcome, not a certified discovery. The prototype deliberately disallows this label on exploration. A candidate may have failed, inconclusive or uncompleted confirmation. A reproduction can use the development input, but it does not then establish independent confirmation. A closed question needs a disposition and cannot have pending attempts. A question may close because no result was possible.

The audit checks structural constraints and identifies declared pending work. It does not prove a plan actually preceded outcome access or that distinct data IDs identify genuinely disjoint data. In real research these require verified provenance, access controls, appropriate registration, independent scientific review and external replication where needed. Additional metadata may be necessary for a particular study; no general-purpose research compliance claim is made.
