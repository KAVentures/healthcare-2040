# Reproduction and data dictionary

Run `node model.mjs` using Node.js with ES modules and BigInt. It writes summary.json and experiment.json beside the script. No external dependencies or network. The detailed experiment contains 240 design rows (six group counts, ten seeds, two mixtures and two risk levels); every row contains the exact group input, weights and three uncertainty/coverage variants. The generated detailed file is not committed; the compact summary is committed. Rerunning the calculation should reproduce it exactly.

The oracle grid uses 180 deterministic seeds, two to four groups, population sizes up to four, two mixtures, two coverage modes, two risk levels and three error caps. The sequential test uses four small roster layouts, every true count vector, two mixtures and three risk denominators; for each complete binary sequence tuple, evaluate all prefix vectors and three predictable paths. The scaling experiment uses three to twelve groups and population sizes up to eight, with synthetic deterministic inputs. The design grid is not a random sample from hospitals. Pseudorandom seeds only generate reproducible synthetic inputs.

The experiment fields are H, seed, groups (N,n,x,r), weights, mix, a and variants. Each variant contains mode, budget, total, weighted, marginal maxima, total DP transitions and peak states. The generator produces exact integer projections; the witness ratio strings in individual project() outputs are exact rational representations. Do not confuse computational transitions, oracle leaves, projections or settings.

## Evidence search record

4 December 2026: opened primary arXiv records https://arxiv.org/abs/2006.04347 and https://arxiv.org/abs/2409.06680. Verified author identities, titles, version history and abstracts. E611 v4 revised 8 January 2021; E614 v5 revised 25 August 2026, explicitly describing product test supermartingales and union-of-intersections inference. Publication status of E614 not independently established. Used these as methodological context only, not as evidence for clinical outcomes or novelty. No systematic search or clinical empirical study included. Independent appraisal pending.
