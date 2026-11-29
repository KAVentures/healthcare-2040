# Security, privacy and continuity by design

Working assurance chapter for #18 and #19. Uses NIST AI risk resources (E083–E084), the European Commission healthcare cybersecurity action plan (E085), and local security and data protection obligations. This is a proposed design checklist, not proof of compliance.

## Threat and failure classes

| Hazard | Control direction | What to verify |
|---|---|---|
| Unauthorized access | Least privilege, purpose-specific authorization, secure identities, revocation | Wrong user/patient access denied; review privileged accounts |
| Data disclosure | Minimize and isolate sensitive data, encrypted transport/storage, retention control | No unintended egress, logs or training use; deletion and access tests |
| Untrusted input influencing workflow | Treat notes, retrieved content and model responses as data; separate trusted instructions and permissions | Content cannot alter action scope or bypass required review |
| Wrong patient or stale context | Explicit identifiers, versions and freshness constraints | Conflicts and missing data block affected actions |
| Unsafe or unauthorized action | Structured proposal, allowlisted scope, independent controls and approval | Denied operations have no side effects; audit retained |
| Duplicate or partial execution | Idempotency, version checks, acknowledgments and reconciliation | Retry and timeout do not duplicate or silently drop critical work |
| Model or vendor failure | Monitoring, approved fallback, modular adapters and material-change policy | Continuity, recovery and re-evaluation after change |
| Service outage | Backup workflow, offline/degraded mode, trained staff, recovery exercises | Clinical continuity and maximum tolerable interruption by task |
| Common-mode error | Diverse checks where feasible, independent validation and incident learning | Conditional detection under correlated failures |
| Discriminatory or inaccessible design | Patient participation, subgroup evaluation and accessible alternatives | Outcomes, not merely interface availability |
| Log or audit misuse | Protected access, minimization, integrity and retention policies | Audit trail supports investigation without becoming an unnecessary sensitive data store |

## Continuity requirements

Inventory critical workflows and their dependencies. Define recovery objectives based on clinical consequences, not only generic uptime targets. Maintain an approved fallback that staff know how to use. Exercise service outages, loss of a model provider, unavailable EHR interfaces, network isolation and partial transactions. Define who has authority to suspend the workflow, how affected tasks are identified, and how care is reconciled after restoration.

A reliable fallback is more than a button: staff, records, procedures and receiving services must remain available. If essential care cannot continue safely, that dependency must be addressed before scale.

## Data governance

Specify controller/processor and other applicable roles, processing purposes, authorization, retention, access, sharing, patient notice/choice and lawful basis under current local rules. Consent is not the only possible legal basis, and not all secondary use is authorized by care access. Avoid collecting raw inputs or full records in application logs unless required and appropriately protected. Use synthetic data for public research and development. Do not send sensitive data to unapproved services.

## Incident learning

Define reporting routes, severity classification, containment, continuity, notification obligations, investigation and corrective action. Preserve appropriate evidence securely; record model, policy, workflow and data versions. Review near misses and recurring low-severity failures as well as severe events. Revalidate before restarting. Avoid blaming individual users for system design failures while retaining clear accountability.

## Limitations

Security controls do not establish clinical effectiveness or acceptable residual harm. Clinical safety, privacy, cybersecurity, accessibility, resilience and legal authority require coordinated but distinct assessment.
