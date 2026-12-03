# Measurement under overlapping detection and partial verification

A mathematical and methodological proposal. The reference assessment may itself be incomplete. All numerical examples below are fictional.

## 1. Define the unit before measuring

Choose a patient, eligible episode, event, opportunity or person-time denominator depending on the question. One admission may contain multiple events; one event may generate many reports; one report may describe multiple distinct events. Maintain links rather than assuming these entities coincide. Define a binary event-positive episode for the following equations and report event multiplicity separately. If an event definition changes, preserve the old version and re-adjudicate a representative sample rather than comparing incomparable rates.

Let N be the number of eligible episodes, T_i the independently assessed binary event label, and A_i/B_i two signal channel indicators. A missing signal record is not a negative; retain an explicit missing channel state in operational data. For the simplified model assume complete signal-pattern classification.

## 2. Directional overlap

For event-positive episodes with marginal detection probabilities a and b, intersection j lies in [max(0,a+b−1), min(a,b)]. Union detection a+b−j lies in [max(a,b), min(1,a+b)]. Different channel names do not establish independent errors. Under an explicitly hypothetical independence assumption j=ab. For event-negative episodes use separate false-positive marginals and intersection. A single overlap percentage conditional on a trigger-tool positive cannot establish sensitivity against all true events.

If marginals are 0.6 and 0.5, the intersection can vary from 0.1 to 0.5. Union sensitivity can therefore range from 0.6 to 1.0; independence yields 0.8. Reporting only the two marginal sensitivities does not identify union performance.

## 3. Stratified probability verification

Let h index mutually exclusive signal-pattern strata, each with N_h eligible episodes, and draw a simple random sample of n_h without replacement. Let y_h verified event-positive labels and u_h uncertain/unavailable labels among sampled episodes. Require 0<n_h≤N_h for each nonempty stratum when estimating a population total. For fully verified binary labels, the expansion estimator for total event-positive episodes is sum_h N_h*y_h/n_h. Divide by N for prevalence. For estimating missed event-positive episodes, restrict the same weighted total to signal-negative strata; for flagged event-positive episodes use flagged strata.

For a fully classified sample with n_h>1, estimate design variance of the stratum total as N_h^2(1−n_h/N_h)*s_h^2/n_h, with s_h^2 = n_h/(n_h−1)*p_h(1−p_h). Sum variances for independent stratum samples. Census strata have variance zero. Single-observation noncensus strata cannot support this variance estimate. Zero estimated variance with no observed events is not proof of no uncertainty; use appropriate rare-event or finite-population methods and independent statistical review. Ratio estimators such as sensitivity and PPV require appropriate variance estimation; do not divide confidence limits mechanically.

If labels are uncertain, the observed sampled event fraction has logical bounds [y_h/n_h,(y_h+u_h)/n_h]. Expanding the bounds produces bounds on the **weighted sample estimate**, not exact bounds on the population total unless all units are reviewed. Add sampling uncertainty separately; do not label these intervals confidence intervals. Without probability sampling or a justified model, known verified positives and negatives alone imply population-count bounds [y_h,N_h−(n_h−y_h−u_h)] where all observed labels are assumed correct. If reference labels may themselves be wrong, further sensitivity analysis is required.

## 4. Why detected-only review fails

Fictional 1,000-episode population: 100 flagged episodes, 20 confirmed event-positive; 900 unflagged episodes are unreviewed. Observed flagged PPV is 20% if fully verified. Without reference sampling of the 900 unflagged, total events can range from 20 to 920, and sensitivity from 20/920 to 1. The observed data do not determine true safety. Random sampling of unflagged episodes narrows uncertainty at a review cost; it does not create perfect ground truth.

## 5. Reporting change versus harm change

Let true event-positive prevalence p, union sensitivity s, false-positive rate f. Observed candidate fraction equals p*s+(1−p)*f. Both surveillance and clinical changes alter this fraction. A transition from p=.04,s=.25,f=.01 to p=.03,s=.70,f=.01 yields candidate fractions .0196 and .0307 despite a decrease in true prevalence. Conversely reduced sensitivity can conceal worsening harm. This is a hypothetical illustration, not an estimate of actual prevalence. Preserve the reference sampling frame and definitions before and after deployment.

## 6. Identification and uncertainty

Capture-recapture methods may require assumptions about linkage, population closure, heterogeneity, source dependence and correct event definitions. Do not use a naive two-list estimator as a headline total where shared documentation and dependent sources are plausible. The synthetic model explicitly varies overlap instead of presuming independence. Estimate each channel's incremental detections, overlap, missingness and verification burden; estimate prevention under an independently maintained outcome process.

## 7. Decision requirements

Before deployment require independent clinical review of event definitions, observable all-opportunity denominator, nonzero sampling of negative strata, response capacity, transparent uncertainty, subgroup checks and approved escalation. For severe or rare events, predefine sample requirements and independent statistical methods. A higher detected-event rate may be a useful signal to investigate; it is not by itself a quality score or proof of deterioration. An aggregate improvement cannot offset a failed serious-harm gate.
