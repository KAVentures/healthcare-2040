# Reproduction and independent review

Both models are standalone JavaScript with no third-party packages. From this directory:

    node model.mjs > reproduced-reservation.json
    node recovery.mjs > reproduced-recovery.json
    node -e "const fs=require('fs');for(const [a,b] of [['summary.json','reproduced-reservation.json'],['recovery-summary.json','reproduced-recovery.json']]){if(JSON.stringify(JSON.parse(fs.readFileSync(a)))!==JSON.stringify(JSON.parse(fs.readFileSync(b))))process.exit(1)}"

The calculation functions were executed in the authoring runtime and the structured summaries were committed. These shell commands and wrappers were not separately run under Node. No repository CI wait was requested.

The first experiment retains factor strata and examples rather than all repeated event visits. The second retains factor strata and all selected policy witnesses for up to eight illustrative disagreements, not all individual branch records. The JSON is generated research output, not independently authored code. Some scenarios coincide when modeled capacity loss is zero; the operation counts include them.

## Independent review checklist

- Verify grid counts, policy domain and deterministic tie-breaking.
- Re-derive componentwise static capacity equality without assuming independent shocks.
- Inspect the distinction between an infeasible mask and a feasible empty mask.
- Confirm authorization expiry is not used by initial admission, and why that is an intentional stress assumption.
- Inspect actual-capacity and expiry checks for renewed subset execution.
- Check obligation conservation, including invalid execution and no unauthorized substitution.
- Re-derive robust two-period value and the information-relaxed clairvoyant upper bound.
- Confirm deadline-only work cannot be executed in the second period.
- Check that missing confirmation is not interpreted as evidence of nonexecution.
- Check every independently referenced source and the limits of its use.
- Seek independent mathematical reproduction and local clinical, economic and statistical review before any field claim.

The two models use different units and fixture generators. Direct reference checks cover declared subgrids, not all possible inputs. No actual clinical deployment, independent field validation or publication approval is implied.
