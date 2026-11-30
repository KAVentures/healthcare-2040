# WP037 — Time-faithful evidence, repeated notifications and response bottlenecks

30 November 2026. AI-assisted methodological working note using standard information-set accounting, deterministic fluid queues and conservation. Not a new mathematical theorem, clinical prediction model, triage rule or treatment protocol.

## 1. Information available at a decision time

Let a record revision r have observation identity i(r), event time e(r), first documented availability time a(r), and revision index v(r). At decision cutoff t define the candidate information set

    V(t) = {r : e(r) <= t and a(r) <= t}.

A retrospective event-time-only comparator instead uses W(t)={r:e(r)<=t}. V(t) is a subset of W(t). For each observation identity choose the highest-index eligible revision within the relevant set. Let R_V(t) and R_W(t) be the resulting selected records.

Every observation represented in R_V is represented in R_W, since membership in V implies membership in W. If R_W selects a different revision for an observation already represented in R_V, its selected record must have availability later than t: otherwise it would be in V and contradict maximality of the selected V revision. If R_W represents an observation absent from R_V, its record must likewise be unavailable at t. Conversely a selected W record unavailable at t must either add an observation or replace a visible revision. Thus, counting selected records,

    future W appearances = added observations + replaced visible revisions.

This is an exact partition for the specified selection convention, not a measure of predictive bias or patient harm. Multiple cutoffs can count the same record many times. A later correction may change status, not merely numerical content. Withdrawn or uncertain observations must not be interpreted as normal results.

For two valid ledgers with identical visible prefixes, the as-of selection is identical. The toy implementation validates the full supplied ledger before replay, so invalid future material can cause rejection; the invariance claim is restricted to valid ledgers. Real systems need trusted availability histories, clock synchronization, authorization, source integrity, independently established reference labels and correction semantics.

The [temporal replay laboratory](../simulations/acute-temporal-replay/README.md) implements this partition. Its fixed fictional example has 192 snapshots, 154 with at least one future appearance in the event-only comparator, and 479 future record appearances (331 new observations, 148 replacements). These are consequences of invented delays and corrections, not measured clinical benchmark inflation.

## 2. Episode versus notification accounting

Suppose each period has E independently defined reference episodes and N reference non-episodes. Let c be stipulated input coverage, d detection conditional on coverage, and r the fraction of detected episode representatives retained after hypothetical grouping. Then the partition is

    E = E(1-c) + Ec(1-d) + Ecd(1-r) + Ecdr.

The first term lacks input coverage, the second is missed conditional on coverage, the third loses a representative in grouping, and the final term produces a retained representative. This partitions the modeled episode denominator. It does not imply a reference episode is a patient, and ordinary care outside this model may recognize episodes that the pathway misses.

Let k be mean repeated notices per detected episode, u the retained repeat fraction, and f the probability of a notice per covered non-episode. The mean review-item load in the toy model is

    L = Ecdr + Ec d k u + Ncf.

The three terms are representatives, repeat items and false notices. Repeats are defined here as items that consume review work without independently creating receiving work. Real repeats may contain critical new information. The stipulated representative and duplicate retention fractions are oracle-like assumptions, not a method for live grouping or suppression.

The reference-episode reach through this pathway cannot exceed Ecdr per period in a steady bounded regime. A notification-level denominator is unsuitable for estimating the proportion of all reference episodes that receive care.

## 3. Complementary resources

Suppose a reviewed representative generates one unit of receiving work and a reviewed false notice generates a mean alpha units. In the fixed homogeneous fluid model, a stationary regime in which all review items are served requires review capacity at least L. If all resulting receiving work is served, it requires receiving capacity at least

    M = Ecdr + alpha Ncf.

These are necessary mean-load conditions, not sufficient conditions for variable, stochastic or clinically prioritized services. Repeat work can raise L without raising M. Detecting more episodes can raise both. Expanding one resource alone may move the bottleneck to the other. The model assumes no abandonment or loss at either resource stage.

For a finite horizon, conservation applies separately to the three review classes and two receiving classes. For example, cumulative retained representatives equal cumulative reviewed representatives plus unresolved representative review; cumulative reviewed representatives equal completed reference receiving work plus unresolved reference receiving work. Consequently cumulative reference completions cannot exceed cumulative retained representatives. These identities are checked at every simulated period.

The [alert-response laboratory](../simulations/acute-alert-response/README.md) implements these relationships. It models arbitrary cohorts and slots rather than actual patients, clinical urgency or intervention.

## 4. Why higher detection need not imply better timeliness

A counterexample within the model illustrates the distinction between reach and timeliness. With fixed review and receiving resources, increased detection can increase offered load beyond available capacity. Delays may rise enough to reduce the fraction of independently defined episodes whose modeled receiving work completes within an arbitrary observation window, even while total completed work increases.

In the named fictional configurations, the baseline has approximately 786 completed reference episodes and a 58.9% window-observable completion fraction. Increasing conditional detection from .8 to .95 raises total completions to approximately 807 but lowers the window-specific fraction to 11.9%. Integrated resource and grouping changes reach 72%, as does a stronger conventional proxy. The numbers are entirely generated, are not a clinical warning threshold or deadline, and provide no comparative evidence about AI or any actual acute-care system.

Grouping loss can paradoxically improve a short-window completion fraction in some overloaded toy systems by reducing load, while reducing reachable reference episodes and total completions. No single administrative metric determines welfare. Measure misses, actual appropriate care, harms, choice and alternatives; no output from this model may be used to withhold or suppress a clinical alert.

## 5. Right censoring

Let each arrival cohort have an independently specified observation window of length W and let T denote the reporting cutoff. A cohort arriving at t is window-observable if t+W<=T. The window-specific denominator includes all reference episodes in these cohorts, including those without usable inputs or notifications. The numerator counts modeled reference receiving completions within each window. Later cohorts remain visible in overall counts and are marked censored for this specific endpoint.

This simple administrative endpoint is not a survival-analysis estimator and does not address deaths, transfers, competing events, informative follow-up, patient refusal or independently assessed clinical appropriateness. Real study designs must handle those issues using qualified methods. The arbitrary time window is not a clinical recommendation.

## 6. Empirical application

Independently define the eligible cohort, episode, reference and time of availability. Compare exact configurations with strong conventional practice. Report actual notices, repeated information, response, receiving care, clinically meaningful outcomes, safety and burdens. Evaluate both flagged and unflagged periods, missing data, reference disagreements and changes in observation intensity. Study outages and recovery without exposing patients to deliberately false or withheld clinical output. No authorization follows.

The two computational laboratories provide reproducible synthetic inputs and generated datasets, not empirical calibration. Independent scientific review and Node filesystem reproduction remain outstanding.
