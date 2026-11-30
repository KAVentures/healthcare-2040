# Temporal observation and provenance contract

Research data design; no production interface or clinical inference.

For each observation retain an authorized identity, encounter association, source, acquisition time, availability time, version and correction status. A record may be available only after the time to which it refers. A corrected value must not retroactively alter what a historical decision-maker could know.

## Distinct temporal concepts

| Field | Meaning |
|---|---|
| Event time | Time attributed to the actual observation |
| Available time | First documented availability to the evaluated system |
| Version | Identity of the recorded revision |
| Correction | Relationship to an earlier revision |
| Quality | Independently documented acquisition limitations |
| Decision cutoff | Time at which a configuration is evaluated |

A historical replay must restrict material to the observed available time. A later reference judgment may determine the outcome, but must not be used as an earlier model input. Clock synchronization and incomplete availability histories require explicit investigation. Do not impute a missing time from the order of chart entries and describe it as known.

## Research cases

Study late records, corrections, repeated measurements, device disconnects, wrong association, varying sampling frequency, stale context, unavailable source and identical event times. Preserve a documented distinction between unknown and absent. The temporal replay laboratory uses invented integer times, abstract source identifiers and nonclinical status tokens only.

A real implementation needs independently verified identity, clock and source integrity, authorization, privacy, transport semantics and appropriate clinical interpretation. This contract does not authenticate data or determine any clinical priority.
