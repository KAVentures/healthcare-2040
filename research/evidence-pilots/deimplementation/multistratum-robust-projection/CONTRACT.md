# Implementation contracts and examples

## Input

The model accepts a nonempty array of group objects {N,n,x,r}, an integer shared cap B, a nonnegative integer weight vector of matching length, reciprocal family risk a>=2, mode predictable or all-prefix, and mixture uniform or low. N>=0, 0<=n<=N, 0<=x<=n, and 0<=r<=n. A cap larger than the sum of local radii is safely reduced to that sum. All objective scores must fit safe JavaScript integers; likelihood arithmetic uses BigInt. The model accepts empty individual strata with N=n=x=r=0 but not an empty group collection. A production audit must separately decide whether an empty or missing stratum is meaningful or unevaluable.

The return value contains upper, all retained integer scores, witness latent and candidate counts and errors, exact witness ratio numerator/denominator strings, transition count and peak layer states. A malformed input throws rather than silently normalizing an invalid roster. Computational exhaustion is not handled by a production timeout policy in this prototype.

## Examples

- With no reviewed records in any group, all count vectors are retained, so the upper projection is sum_i w_i N_i.
- With definitive census labels, each group has exactly one compatible count. The projection equals the observed weighted total.
- At census with uncertain labels and a shared cap, the largest plausible weighted count depends on how errors may be allocated. Even a census cannot certify an uncertain reference.
- Two groups may each have a marginal maximum of four but a joint total maximum of five. These maxima are not interchangeable. The project computes the joint total directly.
- A zero weight excludes a group from that objective but does not exclude it from the joint evidence model.
- The all-prefix threshold is at least as conservative as the predictable threshold for the same observations and envelope. It cannot reduce an upper projection.
- A cap of zero admits only the center vector; if that center is not independently defensible, zero is not a valid cap.

## Integration schema

Keep roster version, reference version, group definition, endpoint, registered weights, risk denominator, coverage mode, mixture, uncertainty justification, exact projection values, witness, design checksum and resource status. Store personally identifying information only in authorized clinical systems. Publish protected aggregates with small-cell suppression when appropriate. Keep confidence bounds, clinical review outcome and decision authorization as separate typed fields.
