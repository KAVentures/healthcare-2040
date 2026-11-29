# Case study: an AI-native emergency department is a hospital-wide problem

Illustrative design, not an evaluated intervention or clinical protocol. Linked #8. Evidence anchors E016–E017, E033–E036.

## Scenario

An ED faces long waits, high occupancy and delayed inpatient transfer. Leaders are offered a documentation tool, a diagnostic assistant and a discharge-coordination system. Each is promising; none creates staffed beds simply by being intelligent.

A simplistic strategy buys whichever has the highest task-level time saving. A pathway strategy first observes patient trajectories, identifies queues, examines urgent and nonurgent groups separately, and identifies the constraints on assessment, tests, treatment, admission, transfer and community support.

## Candidate interventions

| Location | Candidate change | Gate |
|---|---|---|
| Before ED | Accessible navigation, primary care coordination | Do not divert urgent patients inappropriately; receiving services must exist |
| Entry | Administrative automation and structured intake | Maintain immediate escalation and human/non-digital access |
| Assessment | Context assembly, retrieval and documentation | Validate clinical relevance and avoid adding unchecked suggestions |
| Diagnostics | Coordination and result acknowledgment | Ensure correct patient, urgency and responsible receiver |
| Admission | Forecasting and bed allocation support | Staffed capacity, fair allocation, human exception route |
| Inpatient stay | Discharge planning and task coordination | Clinical readiness and safe receiving environment |
| After discharge | Bounded follow-up and escalation | Monitor missed results and access to professional care |

## Evaluation plan

Before choosing a vendor, measure arrivals by hour and acuity; available staffed resources; clinician, nursing and diagnostic work; disposition; time from admission decision to transfer; length of stay; left-without-being-seen; revisit and clinical outcomes. Stratify by relevant vulnerable groups. Observe weekends and demand surges.

Compare conventional capacity or discharge redesign, documentation assistance, information coordination and combined interventions. Quantify both time saved and shifted work. Record whether diagnostic improvements create increased admission requests, whether discharge support changes treatment outcomes, and whether queues move beyond the ED boundary.

## Example decision

If inpatient beds bind, speeding initial assessment could improve early treatment without increasing total flow. If assessment is the bottleneck, the same investment may instead raise throughput. A hospital should be ready to exploit advances in AI by improving several constraints in parallel and reevaluating after each change.

The [portfolio model](../../../research/simulations/portfolio/README.md) provides transparent synthetic scenarios, not local predictions. A future discrete-event model should represent bed blocking, shared nursing resources, acuity, prioritization, staffing variation, rework and downstream capacity. Validate against local observations before making staffing or clinical decisions.
