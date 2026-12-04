# Exposure, correction and accountable repair

A snapshot can be fresh when applied and become obsolete later. Conversely, an obsolete snapshot can be accepted and later cleared. Final receiver state therefore cannot measure the full history of transient errors.

The interval metric counts time when an accepted revision-one administrative display remains visible after a source correction. An invalidation clears the display; independent repair clears it and supplies current correction knowledge. An event that arrives before use cannot retroactively repair a subsequently applied stale snapshot. A display still obsolete at cutoff remains a residual unresolved technical state.

These are deliberately narrow engineering endpoints. A patient may never have seen the status, may have received appropriate care despite it, or may have experienced consequences that persist after repair. The model cannot tell.

## Proposed real reconciliation sequence

1. Preserve original notification, correction, receipt and effect evidence.
2. Identify all affected obligations, patients, services, records and downstream decisions.
3. Independently confirm actual clinical indication, responsibility, location and necessary care.
4. Escalate serious concerns immediately through a staffed clinical route.
5. Apply authorized record correction with provenance and notify affected responsible services as appropriate.
6. Verify actual downstream consequences, accessible communication and necessary follow-up.
7. Keep unresolved obligations open; document independent completion evidence and reviewer.
8. Review ordinary-care displacement and any recurrence before restart.

FHIR R5 Provenance describes resource creation/revision provenance and version-specific references.[^hc-e599] This is design context, not a FHIR profile, an implementation of record amendment or a clinical authorization.

A repair message is not a clinical outcome. Do not infer restored care from a green status, acknowledgement, cache expiry or recovered connectivity.

## References

[^hc-e599]: HL7 International. FHIR Release 5, version 5.0.0: Provenance resource. https://hl7.org/fhir/R5/provenance.html [E599](../../../../evidence/SOURCES.md#e599).
