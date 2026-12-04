# Corrections are not duplicates

A completed state may be contradicted by later clinical evidence. Simply overwriting the old record destroys the audit trail; treating every later message as a duplicate can leave necessary care unaddressed. The proposed correction requires a new authoritative event, a matching current attempt, an explicit reference to the current completion identity, and a verified prerequisite flag. It creates a new revision and returns ownership to origin in the abstract model. It does not erase the earlier completion record from the input journal.

A stale reopening referring to a different completion freezes the ordered projection at that sequence. An unverified reopening does not progress. A valid reopening does not by itself establish that new care is indicated: it represents an independently authorized reassessment obligation. Subsequent completion requires a new verified event in the new revision. Actual clinical responsibility and action must follow local approved workflows.

| Case | Expected handling |
|---|---|
| Identical repeat of completion | Duplicate, no new count |
| Same event ID with changed evidence | Conflict, automatic progression frozen |
| New event with same sequence | Conflict, independent reconciliation |
| New authorized reopening referencing current completion | New revision, retain prior journal |
| Unverified or stale reopening | Invalid transition, freeze ordered projection |
| Corrected clinical outcome | New evidence and separately reviewed analysis extract |

HL7 FHIR Provenance provides context for version-specific resource history.[^hc-e599] This prototype does not implement FHIR correction semantics, clinical amendments, resource versioning or legal record retention.

## References

[^hc-e599]: HL7 International. FHIR Release 5, version 5.0.0: Provenance resource. https://hl7.org/fhir/R5/provenance.html [E599](../../../../evidence/SOURCES.md#e599).
