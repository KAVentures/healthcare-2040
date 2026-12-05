# Reproduction and independent review

The three standalone JavaScript entry points have no third-party package dependencies. From this directory:

    node model.mjs > reproduced-one-round.json
    node adaptive.mjs > reproduced-repeat-error.json
    node expanded-fault.mjs > reproduced-expanded-fault.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-one-round.json'],['adaptive-summary.json','reproduced-repeat-error.json'],['expanded-fault-summary.json','reproduced-expanded-fault.json']]){if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)}"

The calculation functions were executed in the authoring runtime. All three source calculations were fetched back and reproduced their stored JSON summaries in the JavaScript authoring runtime; the expanded variant was additionally rerun after adding an explicit equality assertion. The committed entry points and shell reproduction commands were not separately executed under Node. No CI wait was requested.

The expanded-fault entry point intentionally retains the previous experiment's complete grid and comparator architecture with a changed second-reading relation for the common-fault mode. Five comparator architectures are unchanged; their repeated computations are not independent evidence. The summaries preserve factor strata and selected witnesses rather than all repeated events.

## Independent review checklist

- Check factor counts, observation supports, and every mask's domain.
- Confirm the distinction between absence from union and absence from intersection.
- Re-derive duplicate safety as a universal compatibility condition.
- Check expired items are excluded from retries but remain in the original denominator.
- Verify capacity includes the selected verification's demand.
- Verify every second query is selected only after the first observed result.
- Re-derive the finite min-max branch factorization and information inclusion relations.
- Distinguish a missing reading from a flipped reading.
- Verify that the repeat-error model can bypass corruption with an empty first query and the expanded support removes this loophole.
- Confirm that the deliberately naive comparator's planned score is not a robust score.
- Check reported primary exactness without assuming global secondary tie optimization.
- Independently reimplement both reference algorithms and challenge shared fixture assumptions.
- Inspect source locators, limited historical applicability and missing-data methodology scope.
- Validate clinical relevance and locally justified repeat-action semantics before any field claim.

No clinical deployment, field validation, mathematical novelty or independent publication approval is implied.
