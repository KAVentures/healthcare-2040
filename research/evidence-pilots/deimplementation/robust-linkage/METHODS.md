# Exact subset dynamic program

The solver processes left vertices one by one. The state contains a used-right mask and eight joint integer counts: represented entities E, affected A, actual recovered R, supported recovered S, missing selected edges g, broken confirmed edges c, affected assertion errors a, recovery assertion errors r. For each left vertex choose no match or an unused right vertex, including absent candidate edges at the stated cost. Choose one of three latent entity states. Add the entity counts and record-level error costs, and charge c if the left vertex does not select its asserted confirmed right partner.

After all left vertices, append each unused right vertex as a singleton and choose its latent state. Deduplicate identical mask/count states at every stage; prune any nonnegative error count exceeding the prespecified maximum budget. Output the distinct complete joint tuples, not matching multiplicities or posterior weights. The solver is capped at eight vertices per source and has an explicit intermediate state limit; it raises an error rather than providing incomplete bounds.

The full candidate graph may be connected through newly permitted omitted edges, so the component decomposition in the previous package cannot automatically be reused. A decomposition must account for possible cross-component omitted edges and globally coupled budgets. For larger tasks consider an independently validated optimization formulation with certified extrema or explicit conservative relaxation; neither is implemented.

The independent verification enumerates edge subsets of the complete small graph, rejects incidence conflicts, then enumerates base-three latent assignments and computes costs directly. It compares all joint tuples to the dynamic program. A second enumerator expands finite omitted-world possibilities and compares analytical endpoints.

## API scope

The tuple generator is truncated to its supplied maximum budget. Do not summarize its output with any larger budget. Use the same or a componentwise smaller budget, or rerun the generator. The calibrated wrapper constructs tuples using precisely the calibrated budget before summarizing. A state-limit exception must be disclosed as an incomplete computation, not an incompatible model.
