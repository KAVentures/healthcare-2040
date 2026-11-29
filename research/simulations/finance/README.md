# Synthetic financing and capacity-dividend model

Research prototype for #20 and #6; not calibrated, not execution-tested in this research session, and not a business case for a real deployment. Uses abstract currency units at a constant price level and a simple discrete annual timeline. Python standard library only.

    python research/simulations/finance/model.py
    python -m unittest discover -s research/simulations/finance -p 'test_*.py'

## Model

For each period: uses = eligible episodes × adoption; successful uses = uses × success rate; gross hours = successful uses × gross saving minutes / 60. Subtract review, correction and fixed recurring staff hours. A negative net balance implies extra work. For positive net hours, allocate nonoverlapping fractions to cash realization and potential additional care. Other positive hours remain noncash time for quality, wellbeing, training or other use.

Additional appropriate episodes are limited by allocated hours divided by marginal staff time, unmet demand, and downstream headroom. The model separately counts downstream marginal expense per realized extra episode. Cash savings use realized hours × relevant marginal cash value; the model does not value every released hour as cash. Extra work uses a specified marginal cost assumption.

Cash impact = fixed recurring cost + variable cost + additional care cost + cost of extra staff work - cash savings. Upfront integration and exit costs are explicit. Positive incremental budget impact means higher spending; negative means lower spending. The discounted impact uses a specified real discount rate, annual end-of-period timing, and upfront cost at time zero. It is a cost model, not an outcome valuation or cost-effectiveness analysis.

## Worked synthetic example

With 10,000 eligible episodes/year, adoption 0.8, successful use fraction 0.9, saving 8 minutes/success, review 1 minute/use, correction probability 0.1 and correction time 5 minutes, gross release is 960 hours and review/correction consumes 200 hours. With 60 fixed staff hours, net release is 700 hours. These are arithmetic assumptions, not empirically sourced AI effects.

If 20% is genuinely cash-realized at 60 currency units/hour, cash saving is 8,400 units. If 50% is allocated to care at 0.5 hours per episode, the staff-time ceiling is 700 episodes; headroom and demand may reduce it. The remaining 30% is available for other noncash benefits. A fixed contract of 20,000, per-use cost of 0.6, marginal downstream cost 15/episode and 300 episodes of downstream headroom yields an illustrative annual budget increase, not a financial saving. Staff wellbeing or health benefits are not monetized.

## Interpretation

An intervention can be useful even with positive budget impact; clinical outcomes, access and quality must be evaluated separately. A negative budget impact does not demonstrate benefit or safety. A shift in costs across organizations may not be a consolidated saving. Test alternative assumptions, simpler workflows and no-AI comparators.

## Extensions

Obtain authorized local aggregate parameter data, actual costs, multiple staff groups, multi-organization transfer accounting, ramp and uncertainty estimates, inflation/discount conventions and clinical outcomes. Independently validate arithmetic and model semantics, compare prospective outcomes, document uncertainty, and add health economic analysis using appropriate jurisdiction-specific methodology. Do not treat this simplified model as an HTA.
