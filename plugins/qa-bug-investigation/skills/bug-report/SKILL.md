---
name: bug-report
description: Write a clear, reproducible bug report from rough notes, a failed test case, logs, screenshots or a verbal description of a problem. Use when asked to write, log, file or format a bug, defect or issue, turn notes into a Jira bug, improve an existing bug report, or decide bug severity — even phrased as just "this is broken, help me report it". Also use to file a bug or improvement note in a Notion bug database, to recheck existing bug reports after a fix, or to sort observations into bugs, improvements and "not sure".
---

# Bug Report

Create a bug report that a developer can reproduce and fix without asking follow-up questions.

## Inputs

Work from whatever the user gives: rough notes, a failed test case, console or server logs, screenshots, a screen recording description, a Jira ticket or a chat message.

Also ask, or infer from the request, **where the report goes**: Jira (default), a Notion bug database, or a table in a test report. The destination decides the format, the severity scale and the language (see **Destinations**).

## Bug, improvement or "not sure"

Decide what the observation is before writing anything:

| Type | When | How it is filed |
|------|------|-----------------|
| **Bug** | The product contradicts a requirement, acceptance criterion, its own UI text, or clear common sense | A bug report (this skill) |
| **Improvement** | The product works as designed, but clarity, copy, layout or convenience could be better | Same structure, title marked as an improvement, usually Low / Trivial severity |
| **Not sure** | The requirement is missing, ambiguous or possibly out of date, so it is unclear whether this is a bug | Do not file a bug. List it with what was seen, the question to ask, and whom to ask (usually the product owner or the author of the requirement) |

- A flow that still reaches the right outcome is not a bug just because it has one extra step.
- When the build differs from the requirement but the requirement may be outdated, say so in the report and name how to confirm (e.g. "check the approved design for this release").

## Required information

Do not create the bug report until all of the following are known:

- **What goes wrong** — a one-line summary of the problem
- **Bug type** — one of:
  - **FE** (Front end) — client-side logic: wrong behavior in the browser/app, JS errors, broken validation, wrong data shown although the server response is correct
  - **BE** (Back end) — server side: wrong API response or status code, wrong data saved, server errors (5xx), business logic on the server
  - **UI** — visual/layout only: alignment, colors, fonts, typos, overlapping or cut-off elements, responsiveness
- **Steps to reproduce** — from a clear starting state, with concrete data
- **Expected result**
- **Actual result**
- **Environment** — OS, browser version (or app), device, environment (dev/staging/prod), URL, user role

If any item is missing or unclear, stop and ask the user for exactly the missing items in one short list. Do not invent, guess or fill in placeholders. Write the report only after every required item is provided.

### Recommended information

Not required to start, but add it whenever it is known, and ask for it when it matters for this bug:

- **Reproducibility** — how often it happens (`Always`, `3 of 5 attempts`, `Sometimes`, `Once`) and what was *not* verified (e.g. "a second run on a fresh profile was not recorded"). An intermittent bug says so in the title too (e.g. `iOS · Sometimes: …`).
- **Test context** — only the state this result depends on: account type or plan, balance, level, feature flags, client (web / desktop app / mobile app). Describe the state ("account with an expired premium plan"), never personal data such as phone numbers, emails or real names.
- **Related requirement or test** — the requirement line, acceptance criterion or test case ID the bug fails (e.g. `PRD 5.1`, `TC-12`, `SCRUM-17 SRCH-04`).
- **Area / section** — the part of the product (Checkout, Catalog, Profile…), so bugs can be grouped.
- **Device and build** — device model, OS version and app build for mobile and desktop apps (e.g. `iPhone 16 Pro · iOS 26.6.1 · App 202.04`).
- **Impact** — one line on what it costs the user or the business ("the user believes the order is paid when no payment was made"). Impact is a consequence of the observed behavior, not a root-cause guess.

## Process

1. **Understand the problem.** Restate in 1–2 sentences what goes wrong, where, and for whom.
2. **Check required information.** Compare the input with **Required information** above. If anything is missing, ask for it and wait — do not continue.
3. **Check it is one bug.** If the input describes several independent problems, split them into separate reports.
4. **Reconstruct the steps to reproduce.** Start from a known state (logged out, fresh page, specific account) and list the minimum actions that trigger the bug, with concrete data.
5. **Separate expected from actual.** Expected comes from the requirement, acceptance criteria or common sense — say which. Actual is only what was observed: error text, wrong value, status code, UI state.
6. **Capture the environment.** OS, browser version (or app), device, environment (dev/staging/prod), URL, user role.
7. **Assess severity** using the definitions below.
8. **Collect evidence.** Reference screenshots, videos, logs, network requests, console errors. Quote error messages exactly.
9. **Write the report** in the format from `references/bug-report-template.md`.
10. **Review** against the checklist below before presenting.
11. **Create the bug marked NOT REVIEWED**, then give the user its ID or link. See **Creating the bug and review status** below. (In approval mode: present the draft and wait for approval instead.)

### Before you conclude

- **Check it on more than one setup when behavior may differ** — another browser, client (web vs. desktop app), device size or account state. Write in the report which ones were checked; never call something broken or fixed after one setup if the others may behave differently.
- **Before reporting that something did *not* happen** (a bonus, a notification, a refund, an email), look for the system's own message and compare the value before and after (balance, end date, counter). A "missing" result often arrives late or in another place.
- **Compare with a clean environment when one exists** (e.g. a production-like or bug-free build): the same steps without the bug support the report.
- **Be honest about gaps.** If your evidence does not confirm a detail (which level, which attempt, whether the action really completed), say so in the report rather than smoothing it over.

### Safety while reproducing

- Never complete a real payment, spend credits or money, or submit real personal data to reproduce a bug. Stop at the confirmation screen and write "Payment was not made."
- Use test accounts and test data only. Confirm destructive actions (deleting data, clearing history) with the user first, and restore settings you changed.
- Don't send messages to real people (support chats, other users) as part of reproduction.

## Writing rules

- One report describes one bug.
- Title format: `[<Bug type>] <Area/Page>: <what goes wrong> when <condition>`, where Bug type is `FE`, `BE` or `UI` — e.g. `[FE] Checkout: total not updated when coupon is removed`, `[BE] Login: API returns 500 when password contains emoji`, `[UI] Header: logo overlaps menu when window is narrower than 768px`. No vague words like "broken", "doesn't work", "issue with".
- Steps are numbered, concrete and minimal ("Enter `test@mail` in Email", not "enter invalid email").
- Expected and Actual results are specific and comparable — the same aspect, two different outcomes.
- State only observed facts. Do not add guesses about the root cause.
- Quote error messages, codes and log lines exactly, in code formatting.
- Neutral, professional tone — describe the system, never blame people.
- Write steps the way a user moves through the product: the exact button and menu names they press, in quotes, with a command or URL in brackets when there is one (e.g. `Click "My account" (/account) → "Top up balance"`).
- Quote UI text exactly as it appears, in the product's own language (e.g. `"Order placed!"`). Record exact numbers: prices, counts, timers, balances.
- Expected result says what the user should see or be able to do instead, including the recovery path when there is one (e.g. "a message that payment was not completed, with a way back to payment").
- Write the report in the language of the destination: if the team's tracker or Notion database is in Russian, the whole report is in Russian, and the product is tested in that UI language so quoted strings match.
- If the user explicitly wants a suspected cause recorded, keep it out of Steps, Expected and Actual: put it in a separate, clearly labelled section ("Suspected cause — needs confirmation") together with what would confirm it, and mark the title as unconfirmed.
- Cross-reference related reports by their ID (e.g. "see BUG-12") instead of repeating them. If fixing one bug would remove the only way to reproduce another, merge them into one report.

## Severity

Severity = impact on the system / user.

| Severity | Meaning |
|----------|---------|
| Critical | Crash, data loss, security hole, core flow fully blocked, no workaround |
| Major | Important feature broken or wrong result, workaround is hard |
| Minor | Feature works with a small defect or an easy workaround |
| Trivial | Cosmetic: typo, alignment, color |

Some teams and Notion databases use a four-level **Critical / High / Medium / Low** scale instead. Use the scale the destination uses, and map between them like this:

| Jira scale | Four-level scale | Typical examples |
|------------|------------------|------------------|
| Critical | Critical | Crash, data loss, security hole, core flow blocked with no workaround |
| Major | High | Money or access is wrong: wrong price or charge, broken purchase, wrong plan or permission gate, payment methods missing, "success" shown when the action failed |
| Minor | Medium | A flow is broken or misleading but the user can get around it: dead button, wrong language, no back button, missing terms text |
| Trivial | Low | Clarity, copy, cosmetic issues and improvements |

Justify the level in one line based on impact on the user, not on how hard the fix looks. Priority (how soon to fix) is the team's decision: leave it empty unless the user sets it.

## Output

Always use the Jira format from `references/bug-report-template.md`.

See `references/examples.md` for a complete worked example.

## Destinations

### Jira (default)

Use `references/bug-report-template.md` as described in **Output**.

### Notion bug database

When the team keeps bugs in a Notion database, follow that database instead of the Jira template:

1. **Read the database first:** its properties (e.g. Type, Severity, Status, Area, Device) and their allowed values, and its bug template page if there is one. Fill properties only with values that already exist in the database.
2. **Title:** a two-digit sequence number continuing the existing ones, then the summary: `NN — <what goes wrong> when <condition>` (e.g. `13 — "Order placed" page shown after the payment window is closed`). Improvements use the same numbering. Keep numbering continuous: if notes are deleted or merged, renumber the rest and fix references to them.
3. **Body**, in the database template's order, each label in bold on its own line:
   - **Environment** — device / OS / browser or client
   - **Test context** — only when the result depends on account or data state
   - **Steps to reproduce** — numbered list
   - **Actual result**
   - **Expected result**
   - **Impact** or **Comment** — optional, one or two sentences
   - **Attachments** — screenshots or a video, each with a one-line caption
4. **Lists must restart at 1.** Put every label in its own paragraph with a blank line before the next list; otherwise Notion merges Steps, Actual and Expected into one long numbered list. After writing, read the page back once and check the numbering.
5. **Edit safely:** fetch the page right before changing it (people edit bug pages by hand) and keep existing images and videos.
6. Set Status to the database's "not started" value for new bugs. The **NOT REVIEWED** marking (and approval mode, when requested) applies here exactly as for Jira.

### Bug table in a test report

When bugs are listed as rows in a test report (e.g. a home assignment or a release report), use one row per bug with columns `# · Requirement / test · Steps · Expected · Actual · Severity`. Keep each cell to one or two sentences. Write full reports only for the bugs the user picks, with these fields:

`ID` · `Summary` · `Related test / requirement` · `Steps to reproduce` · `Actual result` · `Expected result` · `Reproducibility` · `Severity` · `Priority` (empty unless given) · `Status` (Open) · `Assignee` (Unassigned) · `Reporter` · `Device / environment` · `Attachments`

## Rechecking existing reports

When asked to retest bugs after a fix or a new build:

1. Read every report first and reproduce each one exactly as written, in the same environment and account state.
2. Classify each result: ✅ Fixed · 🟡 Partly fixed (say which part remains) · ❌ Still reproduces · ⚪ Not checked (say what was missing) · 🆕 Changed — behaves differently but is still wrong.
3. Report a summary table first: `# · Title · Severity · Result · What was observed · Evidence`.
4. Update the reports only when the user asks:
   - Rewrite the report so it describes the **current** behavior (Actual, Expected, title). Don't append "retest" lines that leave outdated text above them.
   - If only part of the problem remains, rewrite the report around that part; it may become an improvement with a lower severity.
   - Status: Fixed → Done; Changed but still wrong → In progress; otherwise leave it.
   - New problems found during a recheck are listed in the summary. File them only after the user asks; when filed, each one is marked NOT REVIEWED like any other bug Claude creates.

## Creating the bug and review status

**Default: create the bug automatically, and always mark it NOT REVIEWED.** A person must review every bug Claude creates before anyone acts on it.

Once every required item is known and the report passes the review checklist, create it in the destination (Jira, the Notion bug database, or the file the user named) without waiting for approval, and mark it in **all** of these places:

| Where | Jira | Notion database | File / report table |
|-------|------|-----------------|---------------------|
| Title | Summary starts with `[NOT REVIEWED]`, before the bug type: `[NOT REVIEWED] [FE] Checkout: …` | Title starts with `[NOT REVIEWED]` after the number: `13 — [NOT REVIEWED] …` | Title or row starts with `[NOT REVIEWED]` |
| Tag | Label `not-reviewed` | A "Not reviewed" option only if the database already has one; never add new property values | — |
| First line of the body | `⚠️ NOT REVIEWED — created automatically by Claude. A person must review this bug before work starts.` | Same line, as a callout or bold paragraph at the top | Same line |

Rules:

- **The required-information gate still applies.** If anything required is missing, ask for it first; never create a bug with invented or placeholder content just because creation is automatic.
- **Search for duplicates before creating.** Look in the destination for an open bug with the same area and symptom. If one exists, don't create a new one: tell the user and suggest adding the new evidence to it.
- **If no destination is known** (no tracker or database named in the request or the project), ask once where to create it.
- **After creating,** tell the user the ID or link of each bug and that it is marked NOT REVIEWED.
- **Only a person clears the mark.** Remove `[NOT REVIEWED]`, the label and the warning line only when the user says this bug has been reviewed. Claude editing its own bug later does not count as a review: the mark stays.
- One bug, one mark: every bug Claude creates gets it, including bugs split out of one input and bugs filed during a recheck.

### Approval mode (on request)

When the user asks to approve bugs before they are created ("draft only", "show me first", "ask before creating"), or the destination is one where the user asked for approval, use this stricter mode instead:

**Never create the bug without the user's explicit approval.**

- Always show the full draft first and ask: "Do you approve creating this bug?"
- Only an explicit "yes" / "approve" / "create it" from the user counts as approval. Silence, "looks good so far" or a request for changes is not approval.
- If the user asks for changes, update the draft, show it again and ask for approval again.
- This applies to every way of creating the bug: Jira (including through a Jira/Atlassian tool), any other issue tracker, or saving it as a file.
- One approval covers one bug only. Each new bug needs its own approval.

A bug created in approval mode was reviewed by the user, so it does not get the NOT REVIEWED mark.

## Review checklist

- [ ] All required information was provided by the user — nothing invented
- [ ] Title starts with the bug type `[FE]`, `[BE]` or `[UI]` provided by the user
- [ ] Title says where, what and when — readable without opening the report
- [ ] Steps start from a clear state and reproduce the bug with no extra steps
- [ ] Expected and actual results are specific and differ on the same point
- [ ] Environment is stated
- [ ] Severity is set and justified
- [ ] Evidence is referenced; error messages are quoted exactly
- [ ] Only observed facts — no root-cause guesses
- [ ] Bug created with `[NOT REVIEWED]` in the title, the `not-reviewed` label (Jira) and the warning line at the top of the body — or, in approval mode, not created until the user explicitly approves
- [ ] No duplicate of an existing open bug; the user got the new bug's ID or link
- [ ] It is really a bug, not an improvement or a "not sure" question for the product owner
- [ ] Reproducibility is stated, including what was not verified
- [ ] Test context names only the state the bug depends on, with no personal data
- [ ] UI text is quoted exactly, in the product's language; numbers are exact
- [ ] Severity uses the destination's scale (Critical/Major/Minor/Trivial or Critical/High/Medium/Low)
- [ ] Format, language, title numbering and properties match the destination (Jira, Notion database, or report table)
- [ ] Each attachment has a one-line caption, and personal data is cropped out
