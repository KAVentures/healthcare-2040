# Synthetic replay results

The fixed example contains 24 abstract encounters with 12 observation chains each and eight evaluation cutoffs. Across 192 snapshots, 154 have at least one retrospective record unavailable at the cutoff. The event-only comparator includes 479 future record appearances, of which 331 add an observation absent from the valid replay and 148 replace a visible revision. 148 replacements change abstract status or token. Counts repeat across cutoffs and are not distinct patient events.

The grid varies only designed data mechanisms. It illustrates how a retrospective event-time filter can leak both newly available observations and later corrections. It does not estimate the magnitude of clinical benchmark inflation. Availability timestamps themselves may be wrong or missing in a real system; the prototype assumes they are supplied correctly.
