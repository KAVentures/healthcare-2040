# Primary-source recheck: robustness, malfunction and detection

3 December 2026. Targeted discovery and bounded extraction of existing E008–E010; no systematic search, independent review, dataset execution or supplement appraisal. Searches used the exact three article titles, DOI strings and study-specific outcome terms. Indexed primary publisher and PMC HTML supplied main-text excerpts for E008–E009; E010 was limited to the indexed publisher abstract and model-use disclosure. Direct E009 and E010 opening failed. No PDF examined.

## E008: adaptive robustness

Pan and colleagues report 15 models overall (16 for MedQA), median initial MedQA performance of 86%, 100 initially correct questions sampled per model and up to five adaptive rounds. The 94% reported failure summary is called a mean in the figure caption and a median in the discussion; aggregation remains unresolved. The HealthBench evaluation used 192 selected items, with an average reported failure fraction of 76% in the six top-tier models. These are selected and adaptively challenged items, not random real patient requests. [^e008]

The study motivates separately reporting the baseline roster, selection into stress testing, attack validity, search budget, stopping rule, per-case first failure and exact tested model configuration. A test failure is not actual injury. Do not equate repeated adversarial attempts with independent patient exposures.

## E009: oversight under declining reliability

Schlicker and colleagues randomized 48 participants (24 per presentation-order group; 18 were final-year medical students). They each classified 40 recorded heart sounds in four ordered blocks. Programmed AI correctness decreased from 90% to 60%, 50% and finally 0%; the final block also included mismatched cues. Assisted mean accuracy fell from 81.45% to 58.33%. The final-block means were 64.58% with AI shown first and 52.08% when an initial unaided decision preceded AI. Six participants noticed deterioration without prompting; 18 reported it when asked. [^e009]

No clinical outcome is measured. Repeated decisions do not constitute independent participants; the fixed block order and compound final manipulation confound interpretation of block changes. No universal benefit or harm of cognitive forcing is established.

## E010: recognition of generated hallucinations

The accepted article released on 24 September reports recognition of 15.8% of selected hallucinations and no detections by 13.1% of junior clinicians. Outputs were produced using the July 2024 GPT-4o web interface without live search. Exact immutable backend is unknown. The indexed abstract and disclosure do not establish false-positive rates, actual correction, or patient outcomes; the participant and item counts remain null in this bounded extraction. [^e010]

## Review questions

Retrieve the version of record and full methods, supplement, item selection, reference definitions, paired outcomes, clustering, correction status, conflicts and actual scope. Independently appraise all three reports. Preserve the difference between challenge-set performance and clinically representative exposure; do not combine these studies into a common estimate.

## References

[^e008]: Pan J, Jian B, Hager P et al. Addressing benchmarking gaps in large language models for health and medicine with dynamic red-teaming. Nat Health. 2026;1:1254–1270. https://doi.org/10.1038/s44360-026-00152-8 ; https://pubmed.ncbi.nlm.nih.gov/42978863/ [E008](../../../evidence/SOURCES.md#e008).
[^e009]: Schlicker N et al. Challenges for human oversight in detecting system malfunctions in AI-assisted medical diagnostics. npj Digit Med. 2026;9:889. https://doi.org/10.1038/s41746-026-03410-x ; https://pubmed.ncbi.nlm.nih.gov/43026209/ [E009](../../../evidence/SOURCES.md#e009).
[^e010]: Zhang Y, Zhou J, Zhang Z et al. A multicenter assessment of human oversight of generative AI outputs in simulated clinical decision making. npj Digit Med. Accepted article published 24 September 2026. https://doi.org/10.1038/s41746-026-03294-x [E010](../../../evidence/SOURCES.md#e010).
