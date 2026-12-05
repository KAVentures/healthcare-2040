# Executed redundancy experiment

All calculation assertions listed below passed in the authoring runtime. The Node filesystem wrappers and repository CI were not independently executed.

| Quantity | Count |
|---|---:|
| Recomputed fictional pathway simulations | 31,104 |
| Simulated daily periods | 870,912 |
| Inherited pathway assertions | 11,321,856 |
| Matched design combinations | 576 |
| Architecture rows | 8,064 |
| Optimizations, including reference calls | 8,680 |
| Candidate branch evaluations | 3,798,584 |
| Candidate scenario-edge visits, including early rejection | 40,607,246 |
| Rejected candidate branches | 816,336 |
| Direct selected-edge checks | 677,632 |
| Objective relation checks | 16,128 |
| Decoder and equivalence checks | 515 |
| Complete-vector brute comparisons | 32 |
| Complete candidate vectors enumerated | 8,398,976 |
| Raw/compressed objective comparisons | 40 |

The 32 exhaustive comparisons cover four architectures at budget 2, no fee, zero tolerance, no prefix gate, four delays and two weight settings. The 40 raw/compressed checks cover five architectures at the same selected settings. These are selected algorithmic checks, not independent review or exhaustive validation of every possible input.

## Primary regret: equal-fee blind comparison

Each row has 576 designs. No architecture was worse than its same-fee blind comparator, since it can ignore information.

| Architecture | Better | Tied |
|---|---:|---:|
| Single perfect | 196 | 380 |
| Single erasure | 0 | 576 |
| Dual one erasure | 196 | 380 |
| Dual one error | 8 | 568 |
| Dual consensus | 0 | 576 |
| Dual selective common | 0 | 576 |
| Dual universal common | 0 | 576 |
| Triple one error | 196 | 380 |
| Triple two erasure | 196 | 380 |
| Triple two error | 0 | 576 |
| Triple majority two error | 0 | 576 |
| Triple selective common | 0 | 576 |
| Triple universal common | 0 | 576 |

The recoverable channels matched single perfect in all three objective coordinates. Dual one error retained maximum information advantage 334 proxy units; its consensus coarsening retained none in this grid. Single perfect, dual one erasure, triple one error and triple two erasure each attained maximum information advantage 4,337 proxy units. The highest net loss relative to unpaid blind was 5,427 proxy units for every architecture. Perfect or recoverable measurement was worse than unpaid blind in 256 designs, tied in 184, better in 136. These are comparisons of hypothetical score values, not actual hospital benefits.

## Pricing sensitivity

Among 192 design settings excluding the fee dimension, a stipulated one-unit surcharge for dual feeds and two-unit surcharge for triple feeds was compared against an optimistic perfect no-fee single feed. Dual one erasure tied that ideal in 64 settings and was worse in 128. Triple one error tied in 32 and was worse in 160. Neither can improve over the ideal in this constructed comparison. This sensitivity is not a cost-effectiveness analysis or evidence that redundancy is not worth funding against an imperfect real comparator.

## Interpretation

Distinguish correct decoding, useful partial information, worst-case decision value, feasibility and affordability. Repeated feeds help only to the extent that their joint faults remain within a justified uncertainty set. The selective common-failure channel eliminated all observed primary information advantage, but the result is grid-specific. The universal common-failure result follows analytically.

## Reproduction

Run `node model.mjs` from this directory. The script regenerates summary.json, channel-cells.json and four per-delay CSV files (2,016 data rows each). The paired table's mask vector follows the corresponding architecture's ordered groups in channel-cells.json. Each group lists all raw labels and compatible scenario indices. The early and final five-bit masks follow the predecessor action ordering. Fee, budget, weight and gate tolerance are invented. The unpaid full-budget scenario oracle is shared by all comparisons within a design. The summary records extrema and all comparison counts.

See [fault expansion](HOLDOUT.md) for a distinct calculation using the same scenario bank. No clinical evidence is generated.
