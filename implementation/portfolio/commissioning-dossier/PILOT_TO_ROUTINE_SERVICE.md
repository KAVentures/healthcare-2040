# From pilot to funded routine service: a continuity compact

**Koyar Afrasyab, M.D. — project founder and lead author; developed with the assistance of AI.**

9 December 2026. Original proposed institutional mechanism, not a validated instrument, legal template, prediction of savings or approval to deploy AI.

## 1. The institutional problem

A successful evaluation does not itself create a recurring service budget. The transition decision needs three independent arguments: clinically justified service, qualified capacity in each receiving organization, and actual funding through the entire transition. A funding agreement changes cash positions, not patient outcomes. A clinical benefit can justify an explicitly funded additional cost; the service need not pay for itself.

Cost methodology distinguishes implementation, intervention and downstream effects; budget impact depends on the decision-maker's population and financial perspective.[^e632][^e652] The [cross-boundary accounting note](../../../research/working-papers/006-cross-boundary-incentives.md) establishes the distinction between cash and resource effects. This companion adds timing, protected exit capacity and operational accountability.

## 2. Establish the continuity compact before live exposure

| Party | Proposed enforceable commitment, subject to local approval | Evidence required |
|---|---|---|
| Clinical sponsor | Define authorized scope, accountable clinical decision owner and alternative care | Signed scope, actual roster, fallback exercise |
| Commissioner | Explicit evaluation and recurring budget decisions; distinguish approval from aspiration | Appropriation or executed funding agreement, restrictions, dates |
| Receiving service | Accept work only within staffed capacity; named backup and outstanding obligations | Shift-level role coverage, referral and backlog baseline |
| Finance lead | Record cash receipts and obligations by payer and due date; reconcile actual amounts | Ledger and invoices, not time saved times wage |
| Patient partners | Review access burden, communication, choice and fallback | Accessible consultation; unresolved concerns |
| Independent evaluation lead | Preserve outcomes, comparator, missingness and harms after pilot | Protocol, observation plan, conflicts and review |
| Technology/operations lead | Maintain version, interoperability, support, migration and restoration | Tested recovery, exit inventory and accountable owners |

Do not sign away clinical autonomy, patient rights or safety obligations through a commercial milestone. A grant expiration cannot terminate necessary treatment.

## 3. Decision sequence

1. Before pilot: fund its evaluation and a realistic fallback, including open obligations generated during the pilot.
2. Before evaluating scale: identify which expenditure ends, which recurs, and which increases as volume changes. Include conventional-care costs and the possibility that the evaluated package is not preferable.
3. Before any authorized transition: require a named payer for each recurring obligation, funded receiving capacity, and time-phased cash reconciliation. Run a delay scenario; distinguish committed funding from an application or forecast.
4. During overlap: keep the ordinary route available where required; record parallel operating expense, staff training, integration and queue effects. Do not book future savings as cash.
5. At each review: compare outcomes and safety to the approved plan, reconcile cash and real resources, and choose continue, hold, redesign or retire independently of sunk costs.
6. On retirement or interruption: preserve clinically necessary care, complete open obligations, transfer data and responsibility under local rules, and fund recovery. Stop generating new obligations when appropriate without abandoning existing patients.

## 4. A time-phased cash contract

For each period t, let C[t] be available unrestricted cash, F[t] actual available committed funding, S[t] realized cash savings, O[t] operating cost, T[t] transition cost and R[t] receiving-service cost. Define C[t] = C[t-1] + F[t] + S[t] - O[t] - T[t] - R[t]. If protected exit liquidity is L, the minimum additional upfront unrestricted bridge under a fully specified scenario is max(0, L - min(C[0], ..., C[T])). Proof: adding b to opening cash increases each subsequent balance by b under fixed flows. The reserve condition in every period holds exactly when b is at least the largest shortfall.

This identity assumes no interest, restrictions, intra-period timing or feedback between funding and costs. Apply at a sufficiently fine period; end-of-month balances can hide an earlier payroll shortfall. Restricted grants and nonfungible funds need separate ledgers. A constant cash reserve is not a substitute for reserved personnel or functioning backup services. The reserve is not a recurring expense until spent, and should not be double counted as a flow.

### Synthetic six-period illustration

All amounts are fictional units. Opening unrestricted cash is 120; illustrative exit reserve is 30. The funding receipt of 100 occurs in period 1; each period has operating cost 40 and receiving cost 20. Transition cost is 50 then 25. Assumed realized savings are 0, 0, 70, 100, 120, 120. None of these inputs are empirical estimates.

| Period | Inflow | Outflow | Closing cash | Reserve shortfall |
|---|---:|---:|---:|---:|
| 1 | 100 | 110 | 110 | 0 |
| 2 | 0 | 85 | 25 | 5 |
| 3 | 70 | 60 | 35 | 0 |
| 4 | 100 | 60 | 75 | 0 |
| 5 | 120 | 60 | 135 | 0 |
| 6 | 120 | 60 | 195 | 0 |

The service ends the horizon with 195 units but breaches its protected reserve in period 2; 5 units upfront would prevent that breach under these flows. A positive final cash balance is therefore not evidence of feasible operation.

If savings are delayed by two periods, 240 units move beyond the horizon; the costs do not shift. The required bridge is 125 units; final cash is -45. With no savings within the horizon, the bridge is 245 units and final cash is -215. These are stress tests, not probability forecasts. Do not authorize expenditure based on expected savings without a lawful source of liquidity. A negative hypothetical balance identifies a funding gap, not permission to borrow.

| Scenario | Minimum upfront bridge | Closing balance before bridge |
|---|---:|---:|
| Base | 5 | 195 |
| Two-period delay | 125 | -45 |
| No savings | 245 | -215 |

The accompanying [pure synthetic model](liquidity-model.mjs) and [fixture checks](liquidity-model.test.mjs) reproduce the arithmetic. Run with Node.js using node implementation/portfolio/commissioning-dossier/liquidity-model.test.mjs from the repository root. No patient information or actual budgets are used.

## 5. Separate the resource and cash ledgers

Maintain one resource record for every staffing obligation (role, shift, site, actual hours and coverage), and one financial record for every distinct cash obligation (payer, payee, period, amount, authorization and restrictions). A receiving-service transfer is a cash outflow for the payer and a cash inflow for the recipient; eliminate internal transfers when consolidating the system. Keep independently measured resource costs and clinical outcomes visible. Do not charge the same hour twice, or infer spare capacity from a positive financial balance.

Before scale, each receiving service must show how it will handle baseline demand, additional programme demand, uncertainty, absence and recovery. The commissioner may reserve actual appointments, arrange qualified coverage or restrict the intake rate. If the required role cannot be supplied, financing alone cannot release the gate.

## 6. Reconcile forecast versus actual, not just planned versus budgeted

Every period close must report four separate records: actual clinical and access outcomes; completed and overdue obligations; real staffing and resource quantities; actual cash by budget holder. Reconciliation categories include volume, timing, price, implementation failure, transferred workload, scope change, missing evidence and unexplained variance. Preserve forecast versions and corrections, with an independent reviewer able to reproduce calculations.

A missing receipt is not a realized saving. An observed released hour is not proof of reduced expenditure. A service cancellation is not a saving when unmet care is merely displaced. A favourable cash variance cannot offset a contradicted mandatory clinical gate.

## 7. Twelve proposed tabletop acceptance exercises

| Exercise | Required result |
|---|---|
| Pilot grant expires before recurrent budget begins | No unfunded expansion; arrange authorized continuity |
| Projected savings do not arrive until two periods later | Recalculate reserve breach, identify committed bridge or restrict |
| Vendor promises future savings as a guarantee | Do not count as unrestricted cash without actual payment and usable authority |
| Successful pilot increases diagnostic demand | Receiving service measures and funds real capacity; hold expansion if unavailable |
| Hospital releases beds but payroll unchanged | Record resource release, not cash savings |
| Municipality must add visits; hospital has cash gains | Negotiate an authorized transfer and eliminate it in consolidated accounts |
| Grant is restricted to training | Cannot pay clinical staffing from restricted balance without lawful authority |
| One quarter has positive closing cash but payroll due earlier | Refine timing; verify intra-period liquidity |
| Clinical safety result worsens while budget looks favourable | Independent clinical gate blocks expansion or triggers approved restriction |
| Vendor insolvency during open follow-up | Fund alternative pathway, reconcile outstanding obligations, verify handover |
| A cancelled appointment is recorded as saved expense | Examine unmet need and displaced care; correct the claim |
| Evaluation inconclusive at scheduled end | Avoid sunk-cost escalation; authorize further evaluation or ordinary alternative |

## 8. Transfer and evaluation

For a Swedish region–municipality interface, a proposed agreement could name the organization financing coordination, the organization providing the receiving staff and the locally authorized responsibility for clinical follow-through. In a multipayer setting, identify which payer bears downstream costs after insurance changes. In a resource-constrained service, prioritize demonstrated staffed capacity and continuity over complex payment instruments. These are institutional design examples, not current legal entitlements or jurisdiction-specific legal conclusions.

Evaluate the compact prospectively against ordinary commissioning: funded continuity, inappropriate interruptions, actual costs, access, clinical outcomes and administrative burden. Falsify the proposal if it merely delays decisions, obscures costs, or diverts resources from more effective services. Independent clinical, financial, patient and legal review is necessary before use.

## References

[^e632]: Gold HT, McDermott C, Hoomans T, Wagner TH. Cost data in implementation science: categories and approaches to costing. Implement Sci. 2022;17:11. https://doi.org/10.1186/s13012-021-01172-6 ; https://pubmed.ncbi.nlm.nih.gov/35090508/ . [Canonical E632](../../../evidence/SOURCES.md#e632). Indexed primary publisher and PMC text rechecked 2026-12-09; costing methodology, not evidence that the proposed compact works.
[^e652]: Sullivan SD et al. Budget impact analysis—principles of good practice. Value Health. 2014;17:5–14. https://doi.org/10.1016/j.jval.2013.08.2291 ; https://pubmed.ncbi.nlm.nih.gov/24438712/ . [Canonical E652](../../../evidence/SOURCES.md#e652). Indexed primary record rechecked 2026-12-09; methodological guidance, not a validated liquidity model.
