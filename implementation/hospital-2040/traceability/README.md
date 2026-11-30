# Synthetic hospital event traceability auditor

A read-only structural prototype for evaluating administrative state evidence. All fixtures contain fictional identifiers and abstract obligations, not patient records. No diagnosis, prescription, triage, clinical instruction, real integration, or action execution. It does not determine that care was appropriate, establish legal authority or verify that an external event actually occurred.

## Why this exists

The hospital design distinguishes an action proposed from one authorized, attempted, externally observed and resolved. An episode can have several outstanding obligations at once. A corrected artifact, incomplete handoff or lost acknowledgment must not be hidden by an optimistic status label. This prototype provides a small deterministic contract to evaluate those properties before considering integration with actual services.

## Event contract

Each record contains a unique event ID, a nonnegative sequence number, an episode ID, an obligation ID, an event type, and event-specific data. Sequence is ordering within this fixture only, not a trusted timestamp. Identical replay of an event ID and payload is ignored; reuse of the ID with different content fails. Accepted distinct events must have strictly increasing sequence. Events are never repaired silently.

An obligation has one kind (result, handoff, or administrative task), an accountable owner, and one current lifecycle state. These states represent declared information, not clinical or legal states. An ownership proposal does not change the accountable owner. The receiving party must acknowledge before a declared transfer is committed. A completion attempt is not completion; a confirmation must refer to the current attempt and carry a separate declared evidence reference. A correction reopens a confirmed obligation and invalidates the previous completion for current reporting, while preserving the original event in input history.

## Commands

From the repository root:

    python implementation/hospital-2040/traceability/audit.py implementation/hospital-2040/traceability/fixtures/recovery.json
    python -m unittest discover -s implementation/hospital-2040/traceability -p 'test_*.py'

The report lists current outstanding obligations, owners, pending handoffs, unknown actions, corrected obligations and historical event counts. Invalid input returns nonzero. The auditor makes no changes. It never sends an order or writes to a clinical system.

## Limits

The declared owner, authorization and evidence reference are assertions inside a fixture. The auditor does not authenticate identities, access external records, infer clinical importance, confirm permission, establish evidence validity or assess the quality of care. This is intentionally not an HL7/FHIR conformance implementation. An actual implementation requires separate security, privacy, authoritative data contracts, local clinical review, incident processes and independent validation. No real data should be submitted to this public example. Python execution is not claimed.
