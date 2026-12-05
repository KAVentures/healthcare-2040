# Individually feasible calendars can be jointly nonanticipative-infeasible

The main sensitivity grid found no strict difference between the clairvoyant and adaptive feasibility tables. That observation does not establish a general theorem. A separate minimal illustrative problem was explicitly executed and cross-checked by exhaustive placement.

Two chains require two unit tasks each: A=(clinical,clinical), B=(clinical,technical). There are three slots and no measurement. Two possible calendars share the first observed vector:

| Slot | Calendar X (clinical,technical) | Calendar Y (clinical,technical) |
|---|---|---|
| 0 | 1,0 | 1,0 |
| 1 | 2,0 | 1,1 |
| 2 | 0,1 | 1,0 |

In X, the only feasible first move is A's first task: in slot 1 finish A and start B, then finish B in slot 2. Starting B first leaves A unable to complete both clinical tasks because slot 2 has no clinical capacity. In Y, the only feasible first move is B's first task: in slot 1 finish B and start A, then finish A in slot 2. Starting A first would force B's technical task after the last slot with technical capacity. Idling in slot 0 cannot complete both chains in either calendar. Each calendar is feasible separately, but the observed capacity is identical at slot 0 and forces the scheduler to choose the same first move. Therefore no adaptive nonanticipative schedule exists.

The exact recursion returned false, while the independent placement reference enumerated two individually feasible schedules and found no compatible assignment. The record is [counterexample.json](counterexample.json). This is an abstract counterexample with different chains and horizon from the hospital grid, not a clinical workflow. It falsifies the general implication from individual leaf feasibility to online feasibility.
