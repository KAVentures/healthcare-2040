# Field comparison data contract

Research-only. This schema is for invented data and is deliberately narrower than a clinical or trial system. Never submit actual patient, service or reviewer identifiers to this public repository.

## Study identity

Each study registers a unique identifier, context, site, version, owner, workflow, comparator and distinct arm labels. The endpoint signature is a fixed ordered set of fields:

| Field | Intended meaning |
|---|---|
| construct | Independently defined outcome concept |
| unit | Person, episode or other prospectively specified unit |
| cohort | Independently defined source eligibility |
| origin | Prespecified start event |
| horizon | Positive integer abstract time window |
| reference | Independent reference/adjudication definition |
| intercurrent | Declared handling of competing events and choices |
| missingness | Declared policy for unresolved outcomes |
| direction | Whether occurrence represents benefit or harm |

Exact equality is a necessary structural condition within this toy tool, not proof of clinical equivalence. Text identifiers cannot establish actual endpoint meaning, study validity or legal authority.

## Evidence history

Each gate evidence event declares ID, study, version, gate, actor, reviewer, reference, observed and recorded time, valid-until time, kind, status and superseded event ID. The gate vocabulary is clinical scope, ordinary alternative, information permissions, technical integrity, receiving capacity, patient access, independent safety, finance sustainability and evaluation governance.

Kinds separate national policy, synthetic tests, local observation and declared independent local review. Only the last may produce a declared pass. A local observation or national policy might warrant concern or further inquiry, but does not establish a passed gate. Wrong versions, mismatched supersession, backwards observed chronology or declared reviewer conflicts are blocked. Missing, retracted, expired, failed and insufficient assessments are distinct. A failed gate remains failed until a valid superseding record; passage of time does not cure failure. A retracted assessment does not resurrect earlier evidence.

The prototype only checks identity strings, chronology and categorical conditions. It cannot verify the actual contents or authenticity of evidence, independence, legal scope, permission, actual staffed capacity or local applicability. Even an all-declared-pass record always returns liveAuthorization=false.

## Cohort and outcome history

The declared roster includes unique case ID, study, assigned arm, stratum and opening time. It does not derive clinical eligibility, representativeness or assignment. All valid roster entries opened by cutoff remain in the denominator, even without events. A separate local ascertainment study is necessary for unknown eligibility.

Outcome records declare ID, case, version, source actor, reviewer, reference, observed and recorded time, status and superseded record. Positive outcomes must be observed within the declared horizon; negative outcomes require adjudication at that horizon. Unknown and retracted outcomes are unresolved. Only records recorded by cutoff can affect a historical report. Events cannot move observed chronology backwards; consequently a correction that supplies an earlier actual event time after a later observation cannot be represented directly by this toy ledger. Real studies need a richer bitemporal correction model separating effective clinical time from adjudication and correction time.

## Output semantics

For each registered study, arm and stratum, report opened, mature and pending cohort counts; positive, negative and unknown mature outcomes. The positive fraction is bounded by verified positive / mature and (verified positive + unknown) / mature. Zero mature denominator yields null rather than zero. No sampling variance, model fitting, adjustment, causal effect, clinical direction optimization or country ranking is computed.

Structurally compatible studies can be compared descriptively using interval differences. No pooling is implemented. An endpoint labeled harm is still counted as an occurrence; the tool does not reinterpret signs or select a winner. Study validity, common clinical meaning, comparable interventions, actual overlap and causal transportability must be reviewed independently.

## References

Project design: [field protocol](PROTOCOL.md), [readiness workbook](READINESS.md), [outcome accountability](../../implementation/deployment/outcome-accountability/README.md), [transfer dossier](../TRANSFER_DOSSIER.md). No external empirical claims.
