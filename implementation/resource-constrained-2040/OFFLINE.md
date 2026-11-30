# Offline and low-bandwidth architecture

Design the minimum necessary approved function for the actual environment. Separate read-only reference, authorized local work, queued administrative events, remotely verified actions and unavailable functions. Cache only appropriately authorized data with provenance, version, expiry and clear freshness. Do not silently substitute old information for missing current information.

Represent connectivity state, last successful sync, unresolved conflicts, event identity, actor, purpose and ownership. Reconciliation must be explicit, including duplicate or delayed events and revoked permissions. Local operation does not authorize actions outside scope; some work may need ordinary human fallback or deferral within an approved care process. Protect device access, storage, updates and recovery; evaluate lost devices and interrupted power. No sensitive data in this repository.

Test on the actual device class, language, power and connectivity conditions. Measure latency, energy, data use, maintenance, error recovery, accessibility and work. A model that runs offline is not proof of clinical safety or of an operational fallback. Independent technical and clinical evaluation, local governance and patient participation remain necessary.
