# WP032 — Capacity, attrition and time in therapeutic translation

30 November 2026. AI-assisted methodological note using standard stock-flow conservation, serial processing and elementary resource bounds. No new theorem, empirical prediction, laboratory procedure or clinical recommendation.

## 1. Pipeline accounting

Consider an abstract finite sequence of n research stages. At a period boundary let Q_i be queued candidate-equivalents and W_i be active candidate-equivalents in stage i. Let A be exogenous new candidate-equivalents, M_i be matured work, U_i be new starts and p_i in [0,1] be a stipulated advancing fraction. The quantity p_i M_i moves to the next stage (or exits the perimeter successfully if i=n). The quantity (1-p_i)M_i leaves the perimeter unsuccessfully. These quantities are not clinical probabilities for actual treatments.

For the first stage the queue receives A; for the remaining stages it receives p_(i-1) M_(i-1). The active stock increases with U_i and decreases with M_i. Summing all stage and active balances cancels every internal transfer. Write S for the total unresolved stock, F=sum_i (1-p_i)M_i for unsuccessful exits and Z=p_n M_n for final exits. Then

    S' = S + A - F - Z.

Over a finite horizon, total initial stock plus arrivals equals total unsuccessful and final exits plus terminal stock. A candidate counted as processed at one stage is not a new independent candidate at the next stage. A negative finding can be scientifically useful; the accounting classification unsuccessful describes progression only.

## 2. Capacity and fixed duration

Let stage i have a start capacity C_i per period, concurrent active capacity K_i and fixed positive integer duration L_i. Starting an amount u consumes active capacity for L_i periods. Thus the long-run mean start rate cannot exceed min(C_i,K_i/L_i). For an infinite stationary regime, the active-stock time sum includes L_i units of occupation per unit of completed work, with only bounded initial and terminal work corrections. Dividing by the number of periods yields the concurrent-capacity bound. This is a fixed-duration version of ordinary occupancy accounting, not an actual trial-duration estimate.

For a zero-initial-stock finite horizon, final exits cannot occur before the sum of durations plus the model's intake-to-start convention. With the convention of new intake at the end of period one and work starting in period two, the earliest final completion is period 2+sum_i L_i. Subsequent delays can be much longer. A stationary bound should not be multiplied by a short horizon as if startup and transients did not exist.

## 3. Necessary output ceiling

Suppose capacities, pass fractions and lags are fixed. Let a be the mean external intake. In a bounded steady regime the stage i start rate must equal a times the product of upstream pass fractions. More generally, over long horizons with finite initial stock and bounded active capacity, each final exit must be supported by all preceding stage flows. A necessary long-run output ceiling is

    z <= min(a product_j p_j,
             min_i [min(C_i,K_i/L_i) product_(j>=i) p_j]).

For example, increasing a while a later-stage expression is already the smallest cannot increase this ceiling. Changing the first pass fraction may increase load on later stages. It can leave the ceiling unchanged where a later resource remains binding. A low pass fraction may reduce downstream workload without improving the underlying clinical value of research. The expression does not justify optimizing progression at the expense of evidence.

When all applicable pass fractions are positive, a target long-run final output z requires stage i service at least z/product_(j>=i) p_j. If any remaining fraction is zero, a strictly positive target is infeasible under the stipulated model. These conditions are necessary, not general sufficient conditions for variable, stochastic or correlated systems. Actual stage dependencies, uncertainty, regulatory requirements and physical capacity must be measured independently.

## 4. Costs and censoring

Let resource cost per new start in stage i be c_i and intake cost c_0. A finite-horizon resource ledger is c_0 times arrivals plus sum_i c_i times starts. It includes work that fails and work not yet completed. Dividing it by final exits, where nonzero, produces a horizon-dependent accounting ratio, not a lifetime development cost. A lower ratio can arise from delayed or omitted work. A larger unresolved stock may include ordinary transit and an excessive waiting queue; distinguish them.

A useful portfolio evaluation requires actual benefits, harms, costs, alternatives and complete cohort histories, not simply positive results. Early publication and selection of successful candidates can create survivor bias. No real drug-development success rate or price is identified by this model.

## 5. Empirical research

Independently define cohorts and stage transitions, measure actual work, durations, dependencies, negative findings, regulatory evidence and delivery. Compare strong conventional methods and exact AI-enabled configurations. Observe manufacturing and actual patient access separately from research progression. Use independent evaluation and account for censoring, candidate dependence, heterogeneity, and patient outcomes. No model result establishes clinical benefit or authority to accelerate a required stage.

The [synthetic laboratory](../simulations/therapeutic-translation/README.md) implements twelve 60-period scenarios, 576 sensitivity cases and 60 stage-specific stationary bounds. Its fictional integrated configuration increases final throughput relative to the stipulated baseline, but retains considerable unfinished work. Neither this result nor a capacity ceiling is a forecast.
