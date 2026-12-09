---
name: bug-core
description: Shared foundation for investigating a bug and creating it in Jira. Runs the investigation flow (triage, reproduce, root cause, report), then finds which fields the Jira project requires for a Bug, fills them, and puts everything else in the description. Use when a bug is reported, a test fails, or a bug has to be created or updated in Jira, together with the course's bug-report skill. Not for writing the report text itself (bug-report does that).
---

# Bug Core

The shared foundation for every bug skill in this plugin. It answers three questions:
**how to investigate a bug**, **which Jira fields the bug needs**, and **where each piece of
information goes**. The type skills (API, smoke, UAT, exploratory) add what is specific to
their kind of bug.

The report's content and format come from `qa-bug-investigation:bug-report` (title format,
required information, severity, Jira template, approval). This skill doesn't repeat them.

## Investigation flow

From a vague ticket to a bug with evidence (course Lesson 3).

| # | Step | What to do | Output |
|---|------|------------|--------|
| 1 | **Triage** | Read the ticket (Atlassian MCP). Summarise the bug in one line. List the steps. List what is missing: browser, user role, product, quantity, version | One-line summary + list of missing information |
| 2 | **Reproduce** | Follow the steps in a real browser (Playwright MCP). Collect console errors and failed API calls. Find the edge of the bug: try values around it (e.g. quantity 1, 2, 9, 10, 11) | **REPRODUCED** or **NOT REPRODUCED**, with evidence and the rule ("wrong from 10 items") |
| 3 | **Root cause** | Read-only (plan mode). Find where the behaviour comes from: the failing API call, then the code or log behind it. Use `git log` / `git blame` to see when it broke | File, line and log, or "root cause not found" |
| 4 | **Report** | Write the bug with `bug-report`, create it with the Jira flow below | Bug key, created only after approval |

If the bug is NOT REPRODUCED, stop and ask what was different (account, data, browser), instead
of guessing.

### Check the result like a new tester's work

- **Proof, not a story.** A root cause needs a file, a line and a log. "Probably" is not proof.
- **Predict a new case.** If the cause is right, it names a new input that also fails. Try it.
- **Compare with clean.** Run the same steps on the clean site. No bug there is a good sign.

The root cause goes in the investigation result for the developer, **not** in the bug report
itself. The report states only observed facts, as `bug-report` requires.

### Environments

| Site | Use it for |
|---|---|
| `https://with-bugs.practicesoftwaretesting.com` (API: `api-with-bugs.…`) | Practice: bugs are planted here |
| `https://practicesoftwaretesting.com` (API: `api.…`) | The clean version, to compare against |

Test accounts only. Never production or customer data.

## What every bug must contain

Taken from `bug-report`. A bug is not created until all of these are known:

| Information | Where it goes |
|---|---|
| Bug type: `FE`, `BE` or `UI` | Summary prefix + label |
| What goes wrong, where, when | Summary |
| Environment: OS, browser/app, device, env, URL, user role | Description → Environment |
| Preconditions | Description → Preconditions |
| Steps to reproduce, with concrete data | Description → Steps to Reproduce |
| Expected result, with its source | Description → Expected Result |
| Actual result, with exact errors | Description → Actual Result |
| Severity: Critical / Major / Minor / Trivial | Description → Severity |
| Evidence: screenshots, logs, requests | Attachment field + Description → Attachments |

## Flow: from Jira fields to a created bug

1. **Find the project and issue type.** Use the project from the ticket under test, e.g. `SCRUM`.
   The issue type is `Bug`.
2. **Ask Jira for the fields.** With the Atlassian MCP, run `getJiraIssueTypeMetaWithFields`
   (`projectIdOrKey`, `issueTypeId`, `requiredFieldsOnly: false`). Get `issueTypeId` from
   `listJiraProjectIssueTypesMetadata`. Projects differ, so never assume the fields: always check.
3. **Fill every required field.** If a required field has `allowedValues`, use one of them
   exactly. If a value is unknown, ask the user. Never guess.
4. **Fill the optional fields that exist** (see Field rules below). Skip any that the project
   doesn't have.
5. **Put everything else in the Description**, using the `bug-report` template sections in
   the same order. The MCP takes Markdown, so convert `h3.` → `###`, `#` → `1.`, `{code}` → triple backticks.
6. **Show the full draft** (fields and description) and wait for an explicit "yes", as
   `bug-report` requires.
7. **Create the bug** with `createJiraIssue`, then add the links and attachments.
8. **Report back** the new key and link, e.g. `SCRUM-48`.

## Field rules

| Field | Rule |
|---|---|
| Project | The project of the ticket under test |
| Issue Type | `Bug` |
| Summary | `[<FE/BE/UI>] <Area/Page>: <what goes wrong> when <condition>`. No vague words |
| Description | All `bug-report` template sections. Nothing invented, no `<...>` placeholders |
| Labels | The bug type in lower case (`fe`, `be`, `ui`) and the testing type (`api`, `smoke`, `uat`, `exploratory`) |
| Linked Issues | "relates to" the story or ticket under test, e.g. `SCRUM-12` |
| Attachment | Screenshots, videos, HAR or log files that the description lists |
| Priority, Assignee, Sprint, Due date | Leave empty. Triage sets them, not the tester |

## Fields in the SCRUM project (checked 2026-11-27)

| Required | Optional, useful for bugs | Not available on create |
|---|---|---|
| Project, Issue Type, Summary | Description, Labels, Linked Issues, Attachment, Parent | Severity, Priority, Environment, Components |

That's why Severity and Environment live in the description in this project. Re-check with
step 2 if the project changes.

## Rules

- One bug per issue. Split independent problems.
- Search for duplicates first: run a JQL search for the same page or area and error text.
  If a match exists, add a comment to it instead of creating a new bug.
- Only observed facts. No root-cause guesses in the bug itself.
- No real customer data, passwords or tokens in any field or attachment.
