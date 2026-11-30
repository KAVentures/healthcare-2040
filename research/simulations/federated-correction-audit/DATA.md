# Data dictionary

Every CSV is synthetic, deterministic, and contains only invented receiver numbers, event-mode labels and integer values. Each profile/scope pair has 1,000 unique case identifiers and 3,000 receiver rows. The join key is case_id; the receiver-level key is (case_id, receiver). Receiver indices are zero-based. Booleans are 0/1; missing event times are empty fields. All timestamps are abstract ticks and the default cutoff is 9. There is no clock synchronization or real clinical timing claim.

Case columns:
- affected: count of receivers with prior reliance on a superseded version
- duties: count with independently stipulated affected responsibility
- fresh: permitted, matching current receipt without conflict or unexpected version
- reviewed: fresh receipt followed by matching later review
- completed: linked later matching completion, regardless of assigned duty
- outstanding: assigned affected duties without linked completion
- unauthorized: receivers with observable events outside stipulated scope
- conflicts: receivers with conflicting current-version receipt
- permitted: receivers with stipulated permitted scope
- allPermittedFresh: nonempty permitted set, all fresh
- allDutiesLinked: nonempty duty set, all linked completion
- noOutstanding: zero outstanding stipulated duties, possibly no duties
- naiveReceiptComplete: all three receivers have at least one observable receipt

Receiver columns:
- receiver: receiver index
- allowed: externally stipulated permitted scope
- used: independent historical version relied on, zero for none
- affected: historical reliance on superseded version
- duty: affected and independently assigned responsibility
- observedCount: events at or before cutoff
- lateCount: events after cutoff, known only in offline reference
- receiptCount: observable receipt events
- duplicateCount: repeated version/digest pairs beyond first receipt
- latestVersion: maximum observed receipt version, zero for none
- lastVersion: last arrival version, zero for none; ties follow input order and are diagnostic only
- conflict: current-version receipt with different digest
- unexpected: receipt version greater than reference
- unauthorized: any observed event under denied stipulated scope
- fresh: permitted current matching receipt without conflict or unexpected version
- reviewed: matching review strictly after first valid receipt
- linkedCompletion: matching completion strictly after linked review
- outstanding: stipulated affected duty without linked completion
- receiptTime: first qualifying receipt tick
- reviewTime: first qualifying review tick
- completionTime: first qualifying completion tick

No patient identifiers or clinical terminology. Synthetic reference version and digest are not validated digital signatures. Scope is an input, not an access-control decision. Future events and the complete reference are available only in the offline test. The generated examples cannot establish whether a real receiver is clinically safe or an obligation legally discharged.
