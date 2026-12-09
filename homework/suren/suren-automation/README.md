# suren-automation

Commands and skills for automated tests (course Lessons 4–5).

> **Status:** `/run-test` has content. More commands come with the automation lessons.

## Commands

| Command | What it does |
|---|---|
| `/run-test <spec, name or @tag>` | Runs Playwright tests and explains each failure: test bug, app bug or flaky |

A command is a skill with `disable-model-invocation: true`: only you start it, with `/name`.
`allowed-tools` lets it run `npx playwright test` without asking, and nothing else.

## What belongs in the plugin vs the test repo

Lesson 4 splits an AI-ready framework into four parts:

| Part | What it does | Where it lives |
|---|---|---|
| Rules | Tell Claude how (`CLAUDE.md`, `.claude/rules/`) | The test repo, e.g. `toolshop-automation/` |
| Permissions | Limit what Claude may do (`.claude/settings.json`) | The test repo |
| Hooks | Make sure something always happens | The test repo (a plugin can bring hooks too) |
| Commands | Repeat the same task with one `/name` | **This plugin**, so they work in any test repo |

Rules, permissions and hooks are about one repo, so they stay there. Commands are reusable,
so they go here.

## Install on this PC

```
claude plugin marketplace add C:\Users\Goya\PycharmProjects\qa_ai_tools\homework\suren
claude plugin install suren-automation@suren-qa
```

After editing a skill: `claude plugin marketplace update suren-qa`, then restart Claude.
