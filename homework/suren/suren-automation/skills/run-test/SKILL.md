---
name: run-test
description: Runs Playwright tests and explains each failure as a test bug, an app bug or a flaky test. Call it as /run-test with a spec file, a test name or a tag.
argument-hint: [spec file, test name or @tag]
disable-model-invocation: true
allowed-tools: Bash(npx playwright test *)
---

# /run-test

A command (course Lesson 4): you start it, Claude doesn't run it on its own.

Run: `npx playwright test $ARGUMENTS`

Run it from the test project's folder (e.g. `toolshop-automation/`). Examples:
`/run-test tests/smoke`, `/run-test -g "TC09"`, `/run-test --grep @smoke`.

If every test passes: say how many passed and how long it took.

If a test fails:
1. Show the error and the failing line.
2. Read the trace, screenshot and video in `test-results/`.
3. Classify it:
   - **Test bug**: wrong selector, wrong expected value, missing wait
   - **App bug**: the app behaves wrongly. Hand it to `suren-bug-investigation:bug-core`
   - **Flaky**: passes on a re-run, or fails only on timing. Say what looks unstable
4. Give the evidence for the classification.

Don't change any code.
