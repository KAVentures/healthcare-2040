# Evidence and editorial policy

Each substantive empirical claim receives a stable claim ID and links to source records. The registry must capture exact claim, population, setting, task, model/version when applicable, comparator, endpoint, time horizon, effect and uncertainty, risk of bias, evidence status, limitations, contradictory evidence, reviewer, date and source locator. If a number cannot be verified, remove it or mark it unverified and keep it out of recommendations.

## Separate dimensions

- **Claim type:** observation, synthesis, projection, proposal, hypothesis or illustrative model.
- **Evidence status:** discovery (candidate source), extracted (source checked), independently reviewed, replicated, superseded or withdrawn.
- **Certainty:** high, moderate, low, very low or not assessed; assess per outcome rather than assign a grade to an entire technology.
- **Evidence design:** randomized, prospective observational, retrospective, benchmark, simulation, qualitative, official policy, or other.
- **Deployment readiness:** research only, local pilot candidate, scale candidate following local gates, or not appropriate for deployment. No universal authorization implied.

A randomized vignette study is not evidence that an intervention improves mortality. A regulatory authorization is not proof of superiority to standard care. A model benchmark score is not a safety certificate. A simulation is not clinical validation. A policy document is evidence of institutional policy, not causal evidence of benefit.

## Review and publication

Independent review means a qualified person or genuinely independent empirical replication, not simply a second prompt to the same system. Record AI assistance, dates, source retrieval status, and conflicts. Keep original results and negative evidence accessible. Prefer primary sources and exact DOIs; respect copyright, do not upload proprietary texts, and use only authorized data. No fabricated citations, placeholder effect sizes presented as facts, or unsupported novelty claims.

Do not infer that a newer model inherits safety certification from an earlier model. Do not equate lack of reported harm with safety. Report absolute risk, denominators, uncertainty intervals, subgroup performance, missing cases and consequences where data allow.

## Audience integrity

The three editions derive from the same claim IDs and certainty assessments. Plain language can simplify explanations but cannot silently strengthen evidence or omit material risk. Optimism is expressed in achievable goals, scenarios, and actionable steps, not selective evidence.

See [initial source register](evidence/SOURCES.md) and [claim ledger](evidence/claims.json).

## Inline footnotes and document bibliographies

Every externally checkable empirical, historical, legal, regulatory, technical-standard or statistical assertion must carry a citation at the sentence or smallest clearly attributable passage. A claim ID or a link to the shared registry alone is not sufficient for a reader-facing text. Use GitHub Markdown footnotes (`[^hc-eNNN]`) with an end-of-document **References** section; each definition contains the source's bibliographic identity, persistent DOI/PMID or authoritative URL, and link to its canonical evidence record. Reuse an identifier for the same source within a document; cite all sources needed for compound or comparative assertions. Prefer exact source locators, dates, version and jurisdiction for legal and regulatory statements. Include references in all three audience editions, country guides, evidence reviews, technical and implementation documents, working papers and other prose containing external claims. Internal links may support project-specific design or simulation results but must not be presented as external evidence.

When retrospectively migrating text, first recover source identity from the explicit claim ID, source ID, exact URL or a documented source-to-claim match. Expand explicit inclusive ID ranges and retain existing citation links and limitations. Do not assign references by keyword resemblance alone. Where a claim is untraceable or the source cannot be accessed, mark it for editorial review; remove or qualify unsupported factual claims before publication. Distinguish bibliographic identity, access status, claim-level source support, and independent appraisal. Never invent authors, publication dates, DOI, PMID, effect estimates, or a verification status. A valid footnote is not proof of factual accuracy. Each publication release must include a prose-level audit of uncited claims, a structural audit of orphaned and unresolved footnotes, and recorded independent appraisal for claims requiring it.

During retrospective editing only, an existing external locator that cannot yet be mapped uniquely may be retained as a document-local `[^hc-local-NNN]` reference. Clearly mark its source identity, bibliographic metadata and independent appraisal as pending; never count alternate locators as independent evidence. These provisional entries are a remediation queue, not an exemption from the publication requirements above. Resolve each against canonical records and authoritative primary metadata before release.

Stable source identifiers may refer to a declared common bibliographic identity. The [source-alias registry](evidence/audit/SOURCE_ALIASES.json) records exact-primary-locator matches with an explicit identity rationale; do not delete legacy identifiers or their extraction limitations. Prefer the designated identifier in new prose when the source identity is established. Review the union of dependent claims when a common source changes. Distinct locator counts do not measure independent publications, study cohorts or clinical effects. Alternate locators and overlapping study families still require manual reconciliation.
