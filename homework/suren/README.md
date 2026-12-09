# Suren: homework

My work for the *AI in QA: End to End* course. Everything in this folder is mine.
Changes I make elsewhere in the repo, such as new skills under `plugins/`, are
listed under [Contributions outside this folder](#contributions-outside-this-folder).

GitHub: [@surenarzanyan511-blip](https://github.com/surenarzanyan511-blip)

## Homework

| # | Assignment | Folder | Branch |
|---|------------|--------|--------|
| 1 | Telegram AI news bot: daily digest, CI result and PR-merged notifications, on-demand button | [`ai-news-telegram-bot/`](ai-news-telegram-bot/) | `homework/suren-telegram-ai-news` |
| 2 | My QA plugins, the same split as the course plugins (structure only): | | `homework/suren-qa-roles` |
|   | Test design: testing types (API, smoke, UAT, exploratory) on a shared `qa-core` skill | [`suren-test-design/`](suren-test-design/) | |
|   | Bug investigation: `bug-core` (Jira fields + flow) and one bug skill per testing type | [`suren-bug-investigation/`](suren-bug-investigation/) | |
|   | Automation: `/run-test` command (Lesson 4) | [`suren-automation/`](suren-automation/) | |

## How my plugins fit together

Three plugins, the same split as the course plugins. Each has one **core** skill that the others build on:

| Plugin | Core skill | Builds on it | Agents | Commands |
|---|---|---|---|---|
| [`suren-test-design`](suren-test-design/) | `qa-core`: how a QA works, report format | `smoke-testing`, `regression-checklist`, `api-`, `uat-`, `exploratory-testing` | one tester per type | — |
| [`suren-bug-investigation`](suren-bug-investigation/) | `bug-core`: investigation flow + Jira fields | one bug skill per type | `bug-investigator` | — |
| [`suren-automation`](suren-automation/) | — | — | — | `/run-test` |

- **Skill = how** (a recipe), **agent = who** (a worker that follows skills), **command = a skill you start with `/name`**.
- Agents are read-only: they look and report, they don't change code or create Jira issues without approval.
- Test design and bug reports themselves reuse the course skills (`manual-test-cases`, `bug-report`) instead of copying them.
- Install on this PC from the local marketplace in [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) (`suren-qa`).

## Test reports

| Date | Report | Result |
|------|--------|--------|
| 2026-11-27 | [Toolshop smoke test](reports/2026-11-27-toolshop-smoke/) | 7/7 passed, 0 defects |

## Contributions outside this folder

None yet.

## Conventions

- Each assignment gets its own subfolder here: `homework/suren/<assignment>/`.
- Each assignment is developed on its own branch, `homework/suren-<topic>`, and
  merged through a pull request.
- No secrets are committed. Each project has an `.env.example`; the real `.env`
  stays on my machine and is git-ignored.

## Notes on the Telegram bot

- Tests: `cd homework/suren/ai-news-telegram-bot`, then
  `pip install -r requirements-dev.txt` and `python -m pytest`
  (79 passed, 1 skipped on purpose to demo skipped-test counting). All tests use
  fixtures and mocks: no network, no Telegram.
- The workflows in `ai-news-telegram-bot/.github/workflows/` are kept for review.
  GitHub only runs workflows from the repository root, so they don't run in this
  repo. They run in the bot's own repository, where the Telegram secrets live.
