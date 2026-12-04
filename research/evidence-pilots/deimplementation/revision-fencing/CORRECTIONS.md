# Correction and downstream revision history

A source correction can arrive after a completion notification has been prepared, sent or applied. The receiver must not assume the previous completion remains current simply because it has a valid historical event identity.

The model's source update increments revision and changes the abstract phase. A claim retains its captured revision. The authoritative policy rejects a snapshot if it no longer matches current revision, even if its lease has not expired. The monotone receiver rejects a regression only after a higher revision has been observed. Neither automatically corrects previously delivered effects.

## Proposed real workflow

- Retain previous clinical evidence and the reason for amendment.
- Identify affected notifications, decisions, services and actual patient obligations.
- Obtain authorized review of the revised clinical record.
- Reconcile actual downstream state independently of acknowledgement.
- Issue an appropriate correction or follow-up with version-specific provenance.
- Verify whether necessary care remains outstanding and who is responsible.

FHIR R5 Provenance discusses recording activities and entities involved in creation and revision of resources and version-specific references.[^hc-e599] This is standards context only. The model's integer revision is not a FHIR version, and this document is not a clinical amendment policy or FHIR profile.

A disputed record must remain visible for clinical reconciliation. Do not equate rejecting an outdated notification with cancelling actual care.

## References

[^hc-e599]: HL7 International. FHIR Release 5, version 5.0.0: Provenance resource. https://hl7.org/fhir/R5/provenance.html [E599](../../../../evidence/SOURCES.md#e599).
