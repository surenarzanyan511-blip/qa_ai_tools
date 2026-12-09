# suren-bug-investigation

Bug investigation by testing type, on a shared `bug-core` skill.

```
bug skill  =  bug-core  +  <type>-bug-investigation
```

> **Status:** `bug-core` and the `bug-investigator` agent have content. The type skills are partly TODO.

## Skills

| Skill | What it does |
|---|---|
| `bug-core` | The investigation flow (triage → reproduce → root cause → report), then the Jira fields: fills what the project requires, puts the rest in the description, creates the bug after approval |
| `api-bug-investigation` | API bugs: requests, responses, status codes |
| `smoke-bug-investigation` | Bugs that block a main flow on a new build |
| `uat-bug-investigation` | Bugs against acceptance criteria |
| `exploratory-bug-investigation` | Bugs found while exploring, from session notes |

## Agent

| Agent | Loads | What it does |
|---|---|---|
| `bug-investigator` | `bug-core` | Investigates one bug end to end and answers REPRODUCED / NOT REPRODUCED with evidence, the root cause (with proof) and a bug draft. Read-only: it can't edit files and never creates a Jira issue on its own |

Run it (course Lesson 3):

- **Automatic:** "Investigate SCRUM-12": Claude picks it from the description
- **By name:** "Use the bug-investigator agent on SCRUM-12"
- **Always this agent:** `@agent-suren-bug-investigation:bug-investigator <steps, expected, actual>`
- **Whole session:** `claude --agent suren-bug-investigation:bug-investigator`

## How it fits with the course plugin

The report text (title format, required information, severity, approval) comes from
`qa-bug-investigation:bug-report`. This plugin adds the Jira field flow and the
type-specific investigation, so nothing is copied.

## Jira fields (SCRUM project, checked 2026-11-27)

- **Required:** Project, Issue Type, Summary
- **Optional and used:** Description, Labels, Linked Issues, Attachment
- **Not available:** Severity, Priority, Environment, so they go in the description

## Install on this PC

```
claude plugin marketplace add C:\Users\Goya\PycharmProjects\qa_ai_tools\homework\suren
claude plugin install suren-bug-investigation@suren-qa
```

After editing a skill: `claude plugin marketplace update suren-qa`, then restart Claude.
