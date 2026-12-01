import assert from "node:assert/strict";
import {extractUrls,buildRegistry,migrate} from "./reference-migration.mjs";
const cases=[
  [
    "https://doi.org/10.1016/S0140-6736(22)01841-4",
    [
      "https://doi.org/10.1016/S0140-6736(22)01841-4"
    ]
  ],
  [
    "[paper](https://doi.org/10.1016/S0140-6736(22)01841-4).",
    [
      "https://doi.org/10.1016/S0140-6736(22)01841-4"
    ]
  ],
  [
    "<https://doi.org/10.1000/a(b)>.",
    [
      "https://doi.org/10.1000/a(b)"
    ]
  ],
  [
    "(https://example.edu/paper).",
    [
      "https://example.edu/paper"
    ]
  ],
  [
    "https://example.edu/a; https://example.edu/b",
    [
      "https://example.edu/a",
      "https://example.edu/b"
    ]
  ],
  [
    "https://example.edu/a?q=1&x=2#section",
    [
      "https://example.edu/a?q=1&x=2#section"
    ]
  ]
];
for(const [input,expected] of cases)assert.deepEqual(extractUrls(input),expected);
const registry=buildRegistry("## E001\nStudy. https://doi.org/10.1016/S0140-6736(22)01841-4\n\nIndexed.\n",JSON.stringify({claims:[{id:"C001",sources:["E001"]}]}));
const result=migrate("x/a.md","The [study](https://doi.org/10.1016/S0140-6736(22)01841-4).",registry);
assert.equal(result.status,"changed");
assert.equal(result.supplemental,0);
assert(result.content.includes("[^hc-e001]"));
console.log("Balanced DOI and canonical mapping regression checks passed.");
