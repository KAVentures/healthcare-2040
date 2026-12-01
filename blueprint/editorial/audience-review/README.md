# Audience comprehension, accessibility and implementation review

Working toolkit for HC2040-21, HC2040-22, HC2040-23, HC2040-24 and HC2040-25. Prepared 1 December 2026. **No participant has been recruited or tested.** This is an original set of fictional review exercises, not a validated comprehension scale, professional competence examination, patient triage system or clinical authorization.

The three editions make a shared argument using different levels of detail. The review should test whether a reader can explain the same material qualifications, not whether they agree with the project's proposals. Use this toolkit alongside independent clinical, methodological and legal review.

## Materials

- [Scenario bank](scenarios.json): 18 original vignettes, 54 audience-specific prompts, intended concepts and critical misunderstandings.
- [Facilitator and recruitment protocol](FACILITATOR.md): how to plan voluntary review, collect feedback, protect confidentiality and revise materials.
- [Data contract](DATA.md): frozen review plan, manually coded observations and output interpretation.
- [Public glossary and practical questions](../../public/GLOSSARY.md).
- [Professional training exercises](../../healthcare-professionals/TRAINING_CARDS.md).
- [Policymaker decision exercises](../../policymakers/DECISION_CARDS.md).
- [Accessibility review checklist](../../public/ACCESSIBILITY_REVIEW.md).

A facilitator may use ideas from AHRQ's teach-back guidance: invite people to explain the message in their own words and treat confusion as an opportunity to improve communication, not a personal failing. Use the CDC Clear Communication Index as a separate communication design aid. For a web edition, use versioned WCAG 2.2 criteria as a technical accessibility reference and test actual output with relevant assistive technologies. These references do not validate this original toolkit or establish conformance. [^hc-e460][^hc-e461][^hc-e462]

## Reproduce the fictional example

From repository root:

    node blueprint/editorial/audience-review/test_model.mjs
    node blueprint/editorial/audience-review/cli.mjs verify
    node blueprint/editorial/audience-review/cli.mjs prompt public
    node blueprint/editorial/audience-review/cli.mjs prompt professional
    node blueprint/editorial/audience-review/cli.mjs prompt policy

The CLI can summarize a separately prepared fictional plan and coded records:

    node blueprint/editorial/audience-review/cli.mjs report PLAN.json RECORDS.json

The exact pure JavaScript model and adapted regression bodies were executed during preparation (84 assertions). The [fictional report](example-report.json) was generated from [fixture.mjs](fixture.mjs). Native filesystem invocation and independent reproduction remain outstanding.

## What this report can show

The example has seven fictional sessions and 16 planned scenario items. Only eight items have any coded observation. Seven have a comprehension code, of which four have an agreed understood code among coders supplying nonmissing values. Two items have a critical concern, and two have an accessibility concern; one item has disagreement on comprehension. Three of four comparable coder pairs agree. These are counts of manually stipulated toy records, not participant feedback, a validated measurement or an estimate of audience understanding.

The report retains missing attendance and missing observations; it does not delete nonparticipants to make coverage appear higher. Disagreement and critical flags remain visible and are never averaged into a release score. A lack of reported barriers is not proof of accessibility. It is the accountable human editor's responsibility to review the actual material, address serious misunderstandings and preserve appropriate uncertainty. Small cells can be sensitive; do not publish actual participant data without appropriate review.

## References

[^hc-e460]: Agency for Healthcare Research and Quality. Health Literacy Universal Precautions Toolkit, 3rd Edition: Use the Teach-Back Method (Tool 5). https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html [Source record E460](../../../evidence/SOURCES.md#e460).

[^hc-e461]: Centers for Disease Control and Prevention. Clear Communication Index User Guide. https://www.cdc.gov/ccindex/tool/ [Source record E461](../../../evidence/SOURCES.md#e461).

[^hc-e462]: World Wide Web Consortium. Web Content Accessibility Guidelines (WCAG) 2.2, W3C Recommendation, 12 December 2024. https://www.w3.org/TR/2024/REC-WCAG22-20241212/ [Source record E462](../../../evidence/SOURCES.md#e462).
