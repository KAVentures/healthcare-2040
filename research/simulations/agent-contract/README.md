# Synthetic stateful action contract

A small executable research fixture for testing state distinctions and denial of stale or unauthorized operations. **No EHR connection, clinical logic, patient data, network requests or real actions.** The simulated action is attaching an administrative marker to an invented record. The local store is a toy authoritative state, not a security architecture or production transaction implementation.

Run:

    python -m unittest discover -s research/simulations/agent-contract -p 'test_*.py'

The tests distinguish proposal, authorization, dispatch, acknowledgment, verified completion and uncertain recovery. A trusted receipt and independent store read are required for completion. Authorization binds request, record, version and operation. Duplicate dispatch returns the existing receipt rather than changing the record twice. Unknown outcomes are reconciled by reading the store, not blind retry. Actual systems need durable transactions, authentication, concurrent access control, expiry, authorization revocation, cryptographic integrity, protected audit, external validation and clinical safeguards; this fixture does not implement these.

Tests authored but not executed in this session.
