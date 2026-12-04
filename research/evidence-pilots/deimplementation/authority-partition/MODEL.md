# Deterministic validation-use timeline

## State

At time zero the source has revision one, an abstract completed status, and a captured notification of that revision. The receiver has no displayed status. At a declared correction time c, source revision becomes two (open). If c is absent, source remains revision one. There is at most one correction. No actual clinical meaning is assigned to these labels.

The request is issued at time r. The modeled source read occurs at r+d_r. The reply arrives after an additional d_p. The use occurs after an additional d_u. These times are nonnegative integers. The remote check either returns the revision observed at read or is unavailable when the request channel at read or response channel at reply is blocked. The reply does not perform a second read. A real request can fail at other stages not represented here.

## Revocation and repair

If a correction occurs, an invalidation is scheduled after its declared delay; an independent repair is scheduled after its own delay. Each moves to the end of the relevant partition if its scheduled time lies within a blocked channel interval. A successful invalidation clears an obsolete display. A repair represents the abstract receiver learning the current source revision and clearing the obsolete display. Neither represents completed clinical care. Both count as receiver knowledge of the correction.

At equal timestamps, correction happens before read/use; invalidation and repair happen before use. If a deliberately unprotected policy applies an old notification after either of those events, that event cannot clear the new stale display retroactively.

## Horizon

The observation horizon is 32 integer time units, with intervals indexed 0 through 31. The latest modeled use is 23, within the horizon. Correction time, partition end and repair scheduling are also within the stipulated range. Absent correction is represented internally by a sentinel outside the horizon.

The current source snapshot is fresh at use exactly when use is strictly before correction. The local receiver has correction knowledge if invalidation or repair arrived no later than use. Snapshot age is use time minus zero. The TTL test is strictly less than the chosen bound.

## Exposure formula

For an accepted notification with a correction, let C be the earliest invalidation or repair strictly after use, capped at the horizon. Its stale display starts at max(c,use). Exposure duration is max(0,C−max(c,use)). Residual exposure means that the stale display has not been cleared by any modeled later update before the horizon end. A direct tick-by-tick implementation independently checks this interval arithmetic on small cases.

The model does not simulate actual network messages, asynchronous physical clocks, continuous distributions, transport, clinical deterioration, storage durability, authentication, multiple obligations or human workload. Channel availability is an invented deterministic mask, not a measured outage process.