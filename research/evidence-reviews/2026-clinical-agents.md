# Clinical agents: from reasoning benchmarks to reliable care — review 18

30 November 2026. Targeted AI-assisted source discovery and extraction. Not a systematic review, formal certainty assessment, independent replication or clinical recommendation.

## 1. The frontier is shifting from answers to sequential decisions

The final Science publication by Nori et al. (E248, 22 October 2026) is particularly relevant to the thesis of Healthcare 2040. Instead of supplying all findings in a multiple-choice question, the benchmark allows an agent or physician to request information and form a diagnosis sequentially. The published abstract reports 83.2% versus 36.1% accuracy on complex NEJM cases and 80.3% versus 46.8% on MIMIC-IV-ED cases, comparing the orchestrator and participating generalists. This is a more meaningful test of information acquisition than a static question, although still a controlled simulation.

The final paper supersedes headline comparisons from the 2025 preprint for purposes of reporting this study. E249 is the developer's companion account and describes newer-model experiments and release of selected benchmark artifacts. Do not treat it as replication. All authors listed on PubMed are affiliated with Microsoft. Obtain the full paper and supplement to assess reference-resource access, held-out split, sampling, judges, test costing, diagnosis definitions and case exclusions. Estimated workup cost does not equal an observed health-system saving. The published scores do not establish clinical superiority over physicians in ordinary care.

The appropriate response is to make sequential diagnostic architectures a serious research priority. Compare the strongest feasible model, orchestration, human-only and human–AI arrangements, not a deliberately weak baseline. Measure appropriate information acquisition, missed urgent conditions, unnecessary tests, incomplete information, decision quality, communication, actual clinical consequences and time.

## 2. Realistic simulation is improving

MIRA (E250) integrates interactive history taking and tool-mediated clinical work into a sandboxed EHR. Indexed primary article excerpts report average diagnostic accuracy of 87.8% compared with 78.1% for board-certified physicians and 71.1% for a mixed cohort. These figures are from the selected study simulation, not live patients or a general physician-level outcome. Medication-safety analysis covered a subset of 56 outputs and six predefined domains; that does not characterize all hazards or rare events. Direct publisher retrieval was blocked.

On-premise medical agent research (E251) evaluates local model configurations in simulated encounters. This is a practical opportunity for institutions with data residency, connectivity, cost or privacy constraints. Local deployment is not inherently private or safe: access controls, model governance, hardware, maintenance, logging and evaluation are still required. Compare local and remote models on the same permitted task and measure end-to-end costs and clinical suitability. The study's selection of best-performing temperature settings requires attention to tuning and test separation.

AMIE research extends dialogue to longitudinal management (E252), with three simulated visits for each of 100 standardized patient scenarios, and multimodal assessment (E253), with 105 simulated consultations. These are valuable moves toward evaluating interaction and evolving information. Neither establishes the outcomes of a real patient randomized to autonomous management.

## 3. More agents are not automatically better

E254 evaluates general agent systems with clinical tools across several benchmark families. Results vary and gains can be modest relative to computational and workflow costs. E262 reports positive results for a particular multi-agent conversational framework against older models; the use of model-based scoring and the chosen backbones matter. AgentClinic (E255) helps test interactive acquisition, but simulated patient and evaluator behavior may influence rankings. Compare matched model versions, identical available information, tool permissions and budgets. Include a strong single-model alternative and simpler deterministic components.

Multi-agent consensus can be wrong because agents share training, sources, assumptions or a persuasive initial answer. Agreement is not independence. E263 examines diagnostic instability under challenges. Test changes to initially correct as well as incorrect answers, conditional recovery, introduced error, common failure and cost. An adjudicator is another fallible component, not an oracle.

## 4. Execution is a separate capability

MedAgentBench and its successor (E256–E257) provide simulated EHR environments for tool execution. PhysicianBench (E258) adapts 100 long-horizon tasks from real consultations. Its institutional overview (E259) reports that many observed action-execution failures were cases where the intended action appeared in the note without the corresponding EHR action: 62% of such failures for GPT-5.5 and 73% for Claude Opus 4.6. These are conditional failure breakdowns, not population-level failure rates. Validate exact primary results and version before use.

HealthAdminBench (E260), a preprint, reports 36.3% best end-to-end task success across tested computer-use configurations in 135 simulated tasks. Good performance on individual subtasks did not guarantee completion. MedHarnessBench (E261), also a preprint, provides related prior art in executable healthcare process evaluation. Neither establishes actual treatment or coverage outcomes.

A system must distinguish proposed, authorized, submitted, acknowledged and completed actions. Reading a correct sentence is insufficient evidence of an actual order, appointment or referral. Tool errors, stale versions, duplicate requests and unavailable services need explicit recovery and reconciliation. Test postconditions against independent authoritative state.

## 5. Security and clinical assurance

Retrieved notes, documents, patient messages and tool output are evidence inputs, not authority to change permissions. MPIB (E264) provides defensive prior art for testing misleading instructions in medical contexts. A detector cannot replace a separate permission boundary. Implement least privilege, purpose and patient scope, typed actions, bounded budgets, trustworthy identity, protected audit and reliable recovery; evaluate the complete system using synthetic security fixtures before any live exposure.

There is a strong reason to test whether progressively better generation, verification and execution can make bounded delegation feasible. It is not scientifically defensible to infer a date by which safety is solved across all tasks. Build a reusable evaluation architecture capable of identifying when particular improvements are established, and speed adoption within that evidence.

## 6. Research and retrieval limitations

Search on 30 November 2026 covered sequential diagnosis, clinical agents, multimodal and longitudinal AMIE, MIRA, tool benchmarks, multi-agent collaboration and medical security. E248 published abstract and E249 developer page opened. Other sources inspected through indexed primary or institutional excerpts; full text of some publisher records unavailable. E258, E260 and E261 are registered as preprints. No formal grading, independent assessment, prospective trial or pooled effect. Publication counts include related reports. No PDFs analyzed.

See the [agent architecture](../../implementation/clinical-agents/README.md), [comparative protocol](../protocols/clinical-agent-architectures.md) and [WP011](../working-papers/011-verification-value.md).
