# Replaceable hospital intelligence architecture

Conceptual software and service interfaces, not an implementation of a regulated clinical system.

## Components

A context adapter reads authorized source data with version, timestamps and provenance. A task envelope defines intended use, allowed information, actions, owner, constraints and evidence status. A reasoning component produces a candidate output. A verifier checks the appropriate material claims and state; the value and limitations of each verification arrangement require evidence. A separate authority mechanism establishes permitted actions. Execution uses a narrowly scoped interface and independent state confirmation. A monitoring and recovery function reconciles outstanding work.

These are logical responsibilities, not necessarily separate vendors or a centralized platform. Preserve portability and local authority. Minimize data access and do not give a model unrestricted clinical write access. Consider privacy, access controls, correlated errors, version changes, availability and recovery.

## Interface contract

| Field | Meaning |
|---|---|
| Episode reference | Authorized local identity and scope, not a public identifier |
| Task and version | Exact intended function and configuration |
| Input provenance | Source, time, version and known missingness |
| Candidate output | Distinct from a final reviewed decision |
| Authority | Actual permitted action and accountable owner |
| Execution status | Pending, attempted, independently confirmed, failed or unknown |
| Receiving state | Actual acknowledgment and completion where required |
| Recovery | Responsible function and unresolved work |

A generic text response is not an authoritative clinical record. Preserve clinical observations and patient communications in appropriate systems. Do not silently overwrite source records. Resolve conflicting identity or permissions through established processes.

## Evaluation and substitution

Test exact versions and representative environments, including missing context and failed execution. Compare ordinary deterministic software where appropriate; not every coordination task requires an LLM. A model substitution may affect tool behavior even if APIs are unchanged. Evaluate material changes independently, retain rollback and preserve continuity. No component is authorized merely by conforming to this conceptual contract.

## Example event-state audit

The [synthetic traceability contract](traceability/EVENT_CONTRACT.md) implements a restricted administrative obligation lifecycle. It models declared ownership and evidence references, not authority authentication or verified clinical events. No patient data, real integration or clinical execution.
