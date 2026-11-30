# Named synthetic results

| Example | Naive empty | Verified empty | Whole-request complete | Union hides source gap |
|---|---|---|---|---|
| complete | false | false | true | false |
| empty_verified | true | true | true | false |
| empty_unknown | true | false | false | true |
| false_empty | true | false | false | false |
| redundant_gap | false | false | false | true |
| stale | false | false | false | false |
| restricted | false | false | false | false |
| unauthorized | false | false | false | false |
| extra | false | false | false | false |

A response can be absent, stale, restricted, incomplete or incorrect. A complete-looking union is not proof every source responded. These deliberately constructed cases do not estimate the accuracy of real health information exchange or clinical adequacy.
