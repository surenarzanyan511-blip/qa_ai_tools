---
name: manual-test-cases
description: Design structured manual test cases from a requirement, user story, acceptance criteria, Jira ticket or feature description. Use when asked to write test cases, a test plan for a feature, test scenarios, a checklist for manual testing, or to check coverage of existing test cases — even phrased as just "what should I test here?". Also use when there are no requirements or documentation at all — an existing product, website or app with no test cases — to map the product, derive what to test from the product itself, and build a smoke, regression or exploratory suite from scratch.
---

# Manual Test Cases

Turn a requirement into a complete, reviewable set of manual test cases.

## Inputs

Work from whatever the user gives: a user story, acceptance criteria, a Jira ticket, a spec, a screenshot or a plain description. If something that changes the test design is missing (roles/permissions, input limits, supported platforms), list it under **Open questions** instead of guessing — do not block on it.

## Choose the mode

| Situation | Mode | Process |
|-----------|------|---------|
| There is a requirement, user story, acceptance criteria or spec for the feature | **A. Requirements-based** | **Process** below |
| There are no requirements and no documentation, but the product exists (a live website or app, often with no test cases either) | **B. No requirements — existing product** | **Process for an existing product without requirements** below |
| Documentation exists only for some areas, or is clearly out of date | **A + B** | Mode A for documented areas, Mode B for the rest; where the docs and the product disagree, record a discrepancy instead of picking a side |

Missing documentation is never a reason to stop. In Mode B the product itself, comparable products, standards and common user expectations become the test basis, and every assumption is written down for the product owner to confirm.

## Process

1. **Understand the feature.** Restate in 2–4 bullets what the feature does, who uses it, and what is in and out of scope.
2. **Identify test conditions.** List everything that can be verified: each acceptance criterion, business rule, input field, state transition, role and integration point.
3. **Apply test design techniques.** For each condition pick the techniques that fit — see `references/test-design-techniques.md`:
   - Equivalence partitioning and boundary value analysis for inputs with ranges or formats
   - Decision tables for combinations of rules or conditions
   - State transition for workflows and statuses
   - Error guessing for known risk areas (empty, special characters, double-submit, session expiry, concurrency)
4. **Write the test cases** in the format from `references/test-case-template.md`. Cover, in order:
   - Positive (happy path) cases
   - Negative and validation cases
   - Boundary and edge cases
   - Role / permission cases, if roles exist
   - Non-functional checks worth doing manually (UI/UX, accessibility basics, responsiveness), only when relevant
5. **Build the traceability matrix** mapping each requirement / acceptance criterion to its test case IDs. Flag any requirement without a test.
6. **Review** against the checklist below before presenting.

## Process for an existing product without requirements

Use this when the product is already built but nobody wrote down what it should do and there are no test cases. The goal is the same as Mode A (runnable, prioritised, traceable test cases), but the requirements are reconstructed from the product and other sources first.

1. **Agree the scope and the rules of engagement.** Before designing anything, write down:
   - Product, environment and URL; whether it is production or a test environment
   - What testers may and may not do there (on a live production system: no real payments, no form submissions that reach real staff, no real personal data, no destructive actions, no load or security testing without written permission)
   - Accounts and roles available, platforms (desktop / mobile / app), browsers, languages
   - Any constraint that makes a test impossible now: list it, and mark the affected cases **Needs test environment** instead of dropping them silently

2. **Collect test oracles** — the sources that tell you what "correct" means when no requirement does. Use the HICCUPPS heuristic from `references/test-design-techniques.md`: history (earlier versions, release notes), image (brand and tone), comparable products (competitors, industry norms), claims (marketing text, help pages, terms, FAQ, app store text), user expectations, product consistency (the product's own behaviour elsewhere, e.g. one language version against another), purpose, and statutes / standards (law, regulator rules, accessibility, security). Record which oracle each expected result comes from.

3. **Map the product (feature inventory).** Explore the product systematically, not randomly: main menu and every sub-menu, footer, site map or `sitemap.xml`, search, user journeys, settings, languages, mobile layout. Use the SFDIPOT product elements (structure, function, data, interfaces, platform, operations, time) so no dimension is forgotten. Write each feature as a row in a **feature inventory** with an ID (`F-01`, `F-02`, …), its location (URL or menu path), and a one-line description, in the format from `references/test-case-template.md`.

4. **Write the observed behaviour down as provisional requirements.** For each feature, state what the product does today and what it should do according to the oracles, as numbered statements (`OBS-01: The header offers a language switch between Armenian and English; each page opens in the chosen language`). Give each one a **source** (which oracle) and a **status**: *Observed* (seen in the product, not confirmed by anyone), *Confirmed* (the product owner agreed), or *Discrepancy* (the product and an oracle disagree).

5. **Assess risk and prioritise.** Score each feature for **impact** if it fails (money, legal/regulatory, security, reputation, number of users) and **likelihood** of failure (complexity, recent changes, integrations, defects already seen), 1–3 each. Risk = impact × likelihood. Test the highest risk first, and let risk decide the depth: high-risk features get techniques from Mode A (EP, BVA, decision tables, state transition); low-risk features may get one happy-path case.

6. **Build the suites in layers**, smallest first, so something useful exists early:
   1. **Smoke suite** — 10–30 cases, runnable in under 30 minutes, covering only "is the product alive and are the critical journeys reachable": the product opens, main navigation, each critical journey's entry point, key content renders, language / platform switch, contact channels. Every smoke case is High priority.
   2. **Functional / regression suite by feature** — for each feature in risk order, apply the Mode A techniques to the observed behaviour.
   3. **Exploratory charters** for areas that are too unknown, too dynamic or too risky to script yet — see the charter format in `references/test-case-template.md`. Findings from a charter become new OBS statements and new test cases.

7. **Write the test cases** in the usual format (`references/test-case-template.md`). The **Requirement** column refers to the feature and OBS IDs (`F-03 / OBS-07`). Expected results come from the oracle, never just from what the product happens to do today.

8. **Never encode a bug as expected behaviour.** If what the product does looks wrong against an oracle (a broken link, an untranslated page, a calculation that does not add up), the expected result states the correct behaviour, the OBS status is *Discrepancy*, and the finding goes to the bug-report process. A test case that "expects" a 404 hides the defect forever.

9. **Trace coverage to the product map.** The traceability matrix maps feature and OBS IDs to test cases and charters, with the same **Test Designed** column as Mode A. Features with no case and no charter are visible gaps, not silent ones.

10. **Close the loop with the product owner.** Present the feature inventory, the OBS list (especially every *Observed* and *Discrepancy* item) and the open questions for confirmation. Confirmed OBS statements are the product's first written requirements: keep them in the repository or test-management tool and update test cases when they change.

See `references/examples.md` → **Worked example 2** for a public website with no documentation.

## Writing rules

- One test case verifies one thing. Split cases whose expected result says "and also".
- Steps are concrete actions with concrete data ("Enter `abc@` in Email"), not "enter invalid email".
- Every step that changes something has an observable expected result.
- Preconditions state the user role, data state and environment needed — the test must be runnable by someone who did not write it.
- Titles follow `Verify <behavior> when <condition>`.
- Priority: **High** = core flow or data loss/security risk; **Medium** = important alternative flows and validation; **Low** = cosmetic and rare edge cases.
- On a live product whose content changes (prices, rates, news, offers), expected results check structure and rules ("rates are shown for USD, EUR and RUB with buy and sell values"), not today's values.
- When the product has several languages or platforms, write the case once and list the languages / platforms it runs on in Preconditions or Test Data, instead of copying the case per language.
- Mark cases that cannot run in the current environment (they need a test account, a test payment method or written permission) with the type **Needs test environment** and keep them in the suite.

## Output

Default to a Markdown table per section (see the template). If the user asks for CSV, TestRail, Xray, Zephyr or Gherkin, use the matching format from `references/test-case-template.md`.

End with:
- **Traceability matrix** — its last column is **Test Designed** (✅ = at least one test case is written for the requirement, ❌ = none yet). It shows design coverage only, never execution status. Do not call this column "Covered", "Passed" or "Tested", which suggest the tests have been run.
- **Open questions / assumptions**
- **Test case summary**: count of designed cases by type and priority

See `references/examples.md` for a complete worked example.

In **Mode B**, the output also starts with (before the test cases):
- **Scope and rules of engagement**
- **Feature inventory** with risk scores
- **Observed behaviour (OBS) list** with source and status
- **Exploratory charters**, if any

and the traceability matrix maps feature / OBS IDs instead of acceptance criteria.

When the cases will be imported into a test-management tool (Qase, TestRail, Xray, Zephyr), use that tool's import format from `references/test-case-template.md`, and group the cases into suites that match the feature inventory (one suite per feature or area, plus a **Smoke** suite).

## Review checklist

- [ ] Every acceptance criterion has at least one positive and one negative case
- [ ] Boundaries tested at min−1, min, max, max+1 where limits exist
- [ ] No duplicate or overlapping cases
- [ ] Expected results are specific and verifiable
- [ ] Test data is concrete
- [ ] Assumptions are stated, not hidden in steps

Additionally in Mode B:

- [ ] Scope and rules of engagement are written down; no case asks for an action the rules forbid on this environment
- [ ] Every feature in the inventory has a risk score and at least one test case or exploratory charter
- [ ] Every expected result names its oracle (OBS ID); nothing relies only on "it works like this today"
- [ ] No test case expects a defect; discrepancies are flagged and sent to bug reporting
- [ ] The smoke suite has 10–30 High-priority cases and runs in under 30 minutes
- [ ] Expected results on changing content check structure and rules, not today's values
- [ ] Open questions and every *Observed* / *Discrepancy* OBS item are listed for the product owner
