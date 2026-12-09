---
name: regression-checklist
description: Builds a risk-ranked manual regression checklist from a code change, fix or pull request - reads the diff, finds the pages, APIs and flows that use the changed code, and ranks what could break as high, medium or low risk. Use when asked "what could this fix break?", "what should we re-test?" or for a regression checklist for a PR or release. Not for designing test cases for a new feature (use qa-test-design:manual-test-cases).
---

# Regression Checklist

> Always apply `qa-core` first. This skill turns a change into a list of things to re-test.

## Inputs

- The change: a diff, a commit, a PR, or the files that were changed
- The ticket the change fixes, if there is one

## Approach (course Lesson 3)

1. **Read the change.** What does it do, and which files and functions does it touch?
2. **Find what uses it.** Search the code for every page, API endpoint and flow that calls the changed code.
3. **Rank by risk.**
   - **High:** money, checkout, payment, login, data saved, the flow the fix was for
   - **Medium:** other flows that call the same code
   - **Low:** text, layout, rarely used pages
4. **Write the checklist.** Steps and expected result for each item, ready to run by hand or by subagents.

Read only: don't change any code.

## Output

| # | Area | Check | Steps | Expected result | Risk | Why it could break |
|---|------|-------|-------|-----------------|------|--------------------|
| R-01 | … | … | … | … | High | Calls the changed function `…` |

End with: what was **not** included and why.

## Running it

- Few items: run them yourself.
- Many items: split by area and run them with subagents in parallel, one area each (Lesson 3).
  Each one reports PASS/FAIL per item with evidence, and the results go into one `qa-core` report.
