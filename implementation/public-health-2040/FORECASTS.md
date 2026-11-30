# Forecasts with uncertainty, baselines and dated vintages

Specify what is predicted: a particular observed service demand, reported indicator, time horizon and location. A conditional scenario is not a forecast of the actual future. Document inputs, publication cutoff, exact method, output and later verification.

## Evaluation

Use rolling-origin evaluation and preserve the original available inputs. Compare recent-value, seasonal and other appropriate conventional baselines with proposed methods. Probabilistic forecasts should be judged using proper scores, interval coverage and width, calibration, bias, relevant horizons and performance during changes in trend. A single national average may conceal local weakness or substantial temporal variation.

The weighted interval score (WIS) combines median absolute error, interval widths and penalties for observations outside intervals. It is not a measure of clinical outcome or a universal ranking for operational decisions. Ensure models are evaluated on a common target set; missing submissions and reference revisions matter.

## Ensembles

Combining models can improve robustness but shared information and errors can limit diversity. Weights trained on prior performance require out-of-sample evaluation. The CDC FluSight evaluations show useful ensemble performance but also difficulty when trends change. RespiCast provides a European institutional precedent. No universal ensemble superiority is asserted.

## Operational use

Compare actual planning decisions and outcomes, including the cost of acting on an erroneous forecast and of missing genuine demand. A forecast with a lower error score may have little operational value when resources cannot be prepared in time. Keep decisions with the responsible institutions.
