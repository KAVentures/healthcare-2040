# Multimodal diagnostic information architecture

Design worksheet, not a live clinical system.

A clinical encounter may involve patient descriptions, examination findings, measurements, images, traces, laboratory results, pathology, prior records and genetic findings. These have different acquisition processes and error modes. A multimodal model should not collapse them into one unqualified narrative.

## Source and context contract

For each item retain its authorized source, patient and episode association, acquisition time, report time, version, units where relevant, quality assessment, original versus derived status and access scope. Distinguish an original image from its report, a measured value from a transcription, and a patient statement from an independently verified fact.

A missing modality is not a negative finding. An invalid or inaccessible input remains unavailable. A generated description is not an acquisition. A historical result may be correct yet irrelevant to the current clinical question. Corrections must preserve the link to prior versions and affected downstream work.

## Integration workflow

- Establish the question and relevant context under appropriate clinical authority.
- Retrieve only authorized relevant material, preserving provenance.
- Identify incomplete, conflicting or quality-limited information.
- Prepare candidate interpretations and alternatives with explicit uncertainty.
- Refer unresolved material to the appropriate accountable service.
- Distinguish a proposal from a decision and actual completed work.

No default requirement to acquire all modalities. The candidate system must not invent a physical examination, convert ambiguous findings to confirmed facts, or automatically broaden access. Evaluate actual decision and outcome improvements relative to simpler alternatives.

## Failure analysis

Study wrong-patient association, stale records, differing units, image quality, specimen mix-up, copied reports, contradictory measurements, correlated model errors, unavailable sources, external confirmation and version changes. Use synthetic data before authorized local evaluation. A source reference alone does not authenticate data or establish clinical correctness.
