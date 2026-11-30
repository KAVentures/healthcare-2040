# Mental healthcare continuity laboratory

A fictional fluid accounting network for nonurgent, clinically eligible service obligations. This model is not a treatment protocol, diagnostic tool, crisis response, clinical outcome model, patient allocation rule, country forecast or staffing prescription. Acute or emergency presentations are outside the modeled population and require separate established human-led service arrangements. The model does not detect distress or determine suitability.

Three abstract settings and two invented access groups are not real populations. Intake assessment is a stipulated capacity stage. An independently appropriate and voluntarily accepted digital route is represented by an illustrative fraction of assessed work; people who do not select it retain ordinary care. The digital route includes initiation, ongoing participation, reassessment and potential specialist referral. Withdrawal returns to ordinary care; it is not counted as success or disappearance. Each stage processes its starting stock before adding transfers or arrivals. Administrative closures do not imply recovery, symptom improvement, safety or adequate treatment.

Digital participation slots are distinct from clinical appointments. Guided participation consumes a fictional half-contact per processed slot; this is not a staffing recommendation. The combined package also expands conventional capacity and is not an isolated AI effect. The digital-offer variant is hypothetical, not authorization for an autonomous therapy chatbot.

The full factorial grid contains 576 configurations across settings, modes, opt-in, withdrawal, support capacity, specialist capacity and demand. Each spans 52 weeks and two groups. All 59,904 weekly group records are reproducible through the CLI; the repository stores the complete summary and representative weekly records, not all large generated trajectory files. No empirical rates or prices are used.

    node research/simulations/mental-health-continuity/cli.mjs verify
    node research/simulations/mental-health-continuity/cli.mjs summary
    node research/simulations/mental-health-continuity/cli.mjs weekly district

Exact pure JavaScript functions executed: 1163 explicit assertions and 778752 internal assertions across principal grid runs. Node filesystem CLI and independent reproduction remain pending. CSV values are rounded; full-precision conservation is checked internally.
