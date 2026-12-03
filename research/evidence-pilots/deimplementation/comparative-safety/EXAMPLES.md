# Worked fictional examples

Every example is invented. They illustrate arithmetic and decision boundaries only.

## A. Missing outcomes

100 assigned opportunities in A, 90 observed, no observed events. B has 100 assigned, all observed, zero events.

- A logical interval [0,.10].
- B logical interval [0,0].
- Risk difference logical upper .10.

A complete-case zero rate would hide ten unknown outcomes. The conservative upper confidence envelope is larger than .10. A fictional 1% margin cannot be cleared.

## B. Nonzero events

A has 1000 assigned, all observed, 4 events. B has 1000 assigned, all observed, 3 events.

The observed risk difference is .001, but the upper confidence limit is not .001. The two one-sided component limits must be calculated. Run the exact comparison below rather than inferring safety from the point estimate.

```js
import {compare} from './model.mjs';
console.log(compare({n:1000,o:1000,k:4},{n:1000,o:1000,k:3}));
```

## C. Shared dependency

A hypothetical zero-event study observes 20 clusters of 100 opportunities. Under the independent-episode assumption the one-sided 95% upper limit is about 0.15%. Under the all-or-none cluster mechanism it is about 13.91%. The same observed count has different meaning because the assumed independent units differ. Neither bound identifies the real dependence structure.

```js
import {clusterUpper} from './model.mjs';
console.log(clusterUpper(20,100,0),clusterUpper(20,100,1));
```

## D. Repeated looks

At four preplanned looks and one endpoint/group, the equal family allocation is .0125 per one-sided comparison. A comparative envelope uses .00625 per component. Looking repeatedly at a nominal .05 interval without adjustment is a different procedure.

## E. Operational failure

Imagine a statistical comparison meeting its fictional margin while a receiving clinic cannot restore missed services. The programme cannot expand under the proposed gate contract. Statistical and operational requirements are separate.
