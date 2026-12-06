# Staged financial commitment under uncertain realized receipts

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

6 December 2026. Research and proposed organizational decision framework. No patient-level allocation, clinical authorization, legal opinion, or demonstrated cost-effectiveness.

## 1. A separate cash-flow model

A single fictional budget holder begins with opening cash O. At time zero it can commit to a package, prepare a staged package, or do neither. At time one an additional appropriation g and realized cash amount s are available. Here g is stipulated as an available receipt at time one, not merely authority to spend. No borrowing, transfer, interest or additional period is modeled.

The committed package requires irreversible initial payment i and mandatory later payment m. The staged package requires initial preparation payment p. Once the actual time-one receipt is observed, it can proceed for cost c or terminate for cost k. All these quantities are invented. The staged and committed packages may differ in costs; no assumption of identical service effects is made. Proceeding represents a fictional completed investment action, not completed clinical care.

The scenario support is s in {0,h/2,h}, with h positive and even. These are allowed possibilities without probabilities. The optimistic forecast uses h only, while robust financial feasibility requires every support scenario to be funded.

## 2. Exact conditions

Commitment is feasible for every scenario if and only if

    O >= i and O - i + g + min(s) >= m.

Necessity follows because the initial payment must be covered before receipts arrive, and the smallest receipt must cover the mandatory later payment. Sufficiency follows because all other receipts are at least the minimum. The optimistic forecast replaces min(s) by h and is only a relaxation; it can hide an unfunded commitment.

For staging, first require O>=p. In each observed scenario, the remaining available cash is R(s)=O-p+g+s. At least one later action is affordable if and only if R(s)>=min(c,k). A staged policy satisfying all scenarios exists exactly when this holds in every scenario. Among financially feasible policies, the maximum number of support scenarios in which the investment proceeds is the number with R(s)>=c. This follows because the action may depend on the observed receipt and choices have no coupled resource or other constraints. If no action is affordable in some scenario, there is no robustly feasible staged policy.

The number of scenarios in which a policy proceeds is not an expected benefit or probability. The method would need a different information structure if receipts were not observed before the decision, and it would need further constraints if future actions were coupled.

Staging is not unconditionally superior: preparation may consume scarce cash; termination can be costly; and a decision to defer or terminate must preserve any necessary clinical care. Do not use the model to cancel an actual service.

## 3. Executed finite grid

O in {0,2,4,6}; g in {0,2,4}; i in {1,3,5}; m in {2,4,6}; p in {1,2}; c in {2,4,6}; k in {0,2,4}; h in {2,4,6}. Enumerate all 5,832 contexts and all eight possible proceed/terminate policies over the three observed receipt scenarios. Compare to the direct condition above.

| Check/result | Count |
|---|---:|
| Contexts | 5,832 |
| Optimistic commitment feasible | 2,664 |
| Robust commitment feasible | 1,566 |
| Optimistic but not robust commitment | 1,098 |
| Staged policies evaluated | 46,656 |
| Direct reference comparisons | 5,832 |
| Robust staged policy proceeds in at least one scenario | 3,708 |
| Robust staged policy proceeds in all three | 2,754 |
| Robust staged policy proceeds in some scenario, robust commitment infeasible | 2,174 |
| Robust staged policy proceeds in all scenarios, robust commitment infeasible | 1,404 |
| No robustly funded staged policy | 1,998 |
| Initial preparation unaffordable | 1,458 |
| Retain-cash feasibility checks | 5,832 |

The no-staged-policy count includes unaffordable preparation and unaffordable later actions. Differences between packages may arise from the stipulated costs, not solely from flexibility. Do not interpret them as a measured value of staging or evidence that staged procurement is generally cheaper.

## 4. Worked examples

O=2, g=0, i=1, m=2, p=1, c=2, k=0, support (0,1,2). Committing initially leaves one unit, and the mandatory later cost is two. At receipt zero there is a one-unit shortfall; at receipt two it is funded. The forecast passes but robust commitment fails. Staging permits safe termination in the zero scenario and proceeding in the other two, within this fictional accounting.

If termination instead costs two, the same zero-receipt scenario cannot afford either action. Staging is not robustly feasible. A real decision must fund contractual exit obligations and actual continuity of care before relying on an option to stop.

## 5. Application boundary and reproduction

An actual service must reconcile legally available funds, accruals, invoices, contractual commitments, forecast uncertainty, actual payments and approved transfers. The timing model does not prescribe financial accounting or local budget rules. Financing should distinguish implementation, intervention and downstream costs and actual budget perspective.[^e632][^e652] Before clinical exposure, actual fallback and receiving resources require separate evidence and authorization.

    node cash-timing.mjs > reproduced-cash.json
    node -e "const fs=require('fs');if(JSON.stringify(JSON.parse(fs.readFileSync('cash-timing-summary.json')))!==JSON.stringify(JSON.parse(fs.readFileSync('reproduced-cash.json'))))process.exit(1)"

The calculation ran in the JavaScript authoring runtime. The committed model was fetched and re-executed, reproducing the stored parsed JSON exactly. The independently written direct feasibility condition checks exact policy enumeration. No separate Node run, repository CI result, actual financial forecast or independent appraisal is claimed.

## References

[^e731]: Mitton C, Donaldson C. Health care priority setting: principles, practice and challenges. Cost Eff Resour Alloc. 2004;2:3. https://doi.org/10.1186/1478-7547-2-3. [Canonical E731](../../../evidence/SOURCES.md#e731). Publisher full HTML, economic principles, PBMA process and challenges checked 2026-12-06. Methodological guide based on experience and literature, not an AI effectiveness study or empirical validation of this proposal.
[^e732]: Daniels N, Sabin JE. Accountability for reasonableness: an update. BMJ. 2008;337:a1850. https://doi.org/10.1136/bmj.a1850. [Canonical E732](../../../evidence/SOURCES.md#e732). Publisher-indexed text and PubMed indexed bibliographic record checked 2026-12-06; direct publisher retrieval failed. Ethical framework, not a local law or guarantee of fairness.
[^e652]: Sullivan SD et al. Budget impact analysis-principles of good practice. Value Health. 2014;17(1):5–14. https://doi.org/10.1016/j.jval.2013.08.2291. [Canonical E652](../../../evidence/SOURCES.md#e652). Previously source-checked methodological background.
[^e632]: Gold HT et al. Cost data in implementation science: categories and approaches to costing. Implement Sci. 2022;17:11. https://doi.org/10.1186/s13012-021-01172-6. [Canonical E632](../../../evidence/SOURCES.md#e632). Previously source-checked cost methodology.

Independent appraisal and local clinical, financial, ethical and legal review remain outstanding.
