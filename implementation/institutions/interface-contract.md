# Cross-institution care interface contract

A proposed implementation artifact for local adaptation. It is not a legally binding agreement or a certified healthcare data standard.

## Required fields

| Field | Meaning |
|---|---|
| Service boundary | Sending and receiving organizations, intended use and affected population |
| Responsibility | Named accountable role at each state and after-hours backup |
| Trigger | Approved event, eligibility, scope and duplicate handling |
| Context | Verified identity, lawful data access, provenance, relevant information and missingness |
| Request | Precise clinical or administrative question/action, purpose and version |
| Acceptance | Receiver confirms receipt and responsibility or provides an exception |
| Completion | Defined evidence of actual appropriate resolution, not message delivery |
| Time | Locally established timing requirements and escalation |
| Recovery | Unavailable recipient, timeout, identity conflict, duplicate, cancellation or partial action |
| Patient | Communication, choices, accessibility and responsibility for next steps |
| Economics | Who provides resources and bears costs, including downstream work |
| Assurance | Independent validation, monitoring, incidents and material-change policy |

## Example: a specialist request

The sending practice prepares a clinical question and relevant authorized records. The receiving service either accepts responsibility for answering or identifies an approved alternative. If there is no response, the original task remains unresolved and follows the agreed escalation. A drafted answer is not specialist approval; a signed answer is not necessarily completion of subsequent care. The contract identifies who coordinates the next action.

## Example: discharge coordination

The hospital retains defined responsibility until a receiving service has accepted the relevant handoff according to local arrangements. A forecast of readiness is not a clinical discharge decision. A receiving service must have actual staffing and capability. Outstanding results, equipment, medication information and follow-up responsibilities remain visible and are reconciled.

## Technical checks

Validate permitted interfaces and semantic mappings, identity, authorization, status transitions, version conflicts, duplicate prevention, inaccessible endpoints, delayed acknowledgments and manual reconciliation. Use synthetic fixtures for public development. Avoid copying patient data into public research systems.

## Evaluation

Measure resolved and unresolved tasks, time to appropriate care, duplicate work, patient experience, errors and safety, staff burden, costs and distribution. Test both routine and adverse scenarios. Clinical permissions are governed separately from technical ability.
