# Dependency inventory and common-cause failure

For each service route, enumerate actual upstream components and their owners: identity, authorization, network, records, terminology, retrieval, model endpoint, hosting, storage, workflow engine, receiving team, physical equipment, staff and support. Record version and location where appropriate without publishing security-sensitive details.

Identify common dependencies across nominally different vendors, including subcontractors, shared cloud regions, identity providers, connectivity, record systems, common datasets and support teams. Distinguish shared physical infrastructure from correlated model errors; neither independence nor perfect correlation should be assumed without evidence.

For each failure scenario record what work remains possible, which data are current and authorized, the fallback capacity, actual response time, affected population, unresolved work and recovery process. A manual route is not independent if it requires the same unavailable information or staff. Offline operation does not authorize stale or inappropriate data use.

Compare the nominal uptime calculation with joint failure records, actual staffed backup and exercises. The synthetic dependency model illustrates structural upper bounds; it does not estimate local outage frequency. Define acceptable interruption through qualified clinical and operational governance, not a generic software SLO.
