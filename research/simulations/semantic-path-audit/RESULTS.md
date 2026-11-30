# Synthetic semantic path results

| Example | Final meaning | All edges exact | Hidden intermediate change | Wrong declarations |
|---|---|---|---|---|
| exact | equal | true | false | 0 |
| broader | broader | false | false | 0 |
| narrower | narrower | false | false | 0 |
| overlap | overlap | false | false | 0 |
| closed_loss | equal | false | true | 0 |
| closed_addition | equal | false | true | 0 |
| closed_disjoint | equal | false | true | 0 |
| wrong | equal | false | true | 2 |
| unknown | equal | true | false | 0 |

Among 3,375 constructed closed paths, only 15 have all representations equal (one per possible starting set). The other 3,360 contain intermediate semantic change despite an equal endpoint. This follows from exhaustive enumeration, not a measured frequency in actual healthcare systems. Independently validate the relevant mappings and context; do not treat these results as clinical conformance.
