# Rule — The app under test

This folder contains **tests only**. The product is the public website of **ARARATBANK**, a bank in Armenia: `https://www.araratbank.am`. It is a **live production site of a real bank**, used by real customers. We have **no** test environment, no test accounts and no permission from the bank beyond what any visitor may do.

## Scope: what tests and Claude may do

| Allowed (any visitor can do it)                                                   | Never                                                                                       |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Open public pages, follow links, open menus, switch language (hy / en)            | Submit any form: subscribe, card order, loan or deposit application, contact, feedback      |
| Read content: rates, news, offers, branch list, documents linked from pages        | Log in to online banking, create accounts, use the "Online banking" (`Օնլայն բանկինգ`) area |
| Use read-only tools on the page: calculators, filters, sliders, maps              | Type real personal data (names, phones, emails, IDs, card numbers) anywhere                 |
| Check link targets with a GET request, one page at a time                          | Load testing, crawling the whole site in parallel, security probing, fuzzing inputs          |
| Resize the viewport (desktop / mobile)                                            | Download or open anything that starts an app install or payment                              |

If a scenario needs anything from the right column, **stop and say so**. It needs the bank's written permission and a test environment, not a workaround.

Keep traffic gentle: the config runs **2 workers** (1 in CI). Don't raise it, and don't add `--repeat-each` above 5.

## Grounding: confirm before you assert

Before writing a selector, route, or expected string, **see it on the live site**: Playwright MCP (`browser_navigate` → `browser_snapshot`), or `npx playwright codegen https://www.araratbank.am/hy/`.

If you can't reach the site, say so and stop. Don't fill the gap from memory, and don't invent an id, a route or a message.

## Facts that cost time to rediscover

| Fact                                                                                             | Consequence                                                                                   |
| ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| `/` answers **301** to `/hy/`. Languages: Armenian `/hy/` (default) and English `/en/`; `<html lang>` matches | Open pages with a language prefix: `open_url(page, "/hy/branches")`. `environment.language` holds the default |
| The site has **no `data-test` attributes** at all                                                | Selectors use role + accessible name first, then a stable `id`, then CSS (`rules/selectors.md`) |
| A **promo popup** (`#info-modal3`, a `dialog`) can cover the home page on first visit; its close button has no accessible name | `HomePage.open_home_page` closes it when present. Never assume it is there: campaigns change  |
| Top-level menu items (`Վարկավորում`, `Ավանդներ`, `Քարտեր`, `Հաշիվների սպասարկում`, `Փոխանցում և ստացում`, `Այլ`) are not links; they open dropdown panels | Hover or click the item, then assert inside its panel                                        |
| Pages are server-rendered; third-party scripts (Google, Yandex, Facebook, reCAPTCHA) keep loading | Navigate with `domcontentloaded` (`open_url`); never wait for `load` or `networkidle`        |
| Some stable ids exist: `currency-calculate-form`, `currency-buy`, `currency-sell`, `calculator`, `subscribe-form` | Use them through `by_id(…)` when no role + name fits                                          |
| Content (rates, news, offers, popups) changes daily                                              | Assert structure and invariants, never today's rate, headline or offer                       |
| The Yandex request to `mdd.yandex.net` fails with a certificate error in the console             | Third-party noise: don't fail tests on console errors from other domains                     |

## Known product issues

Found on 2026-12-09 from the Armenian home page. A test that hits one of these is marked `test.fixme` with the bug's tracker URL above it.

| Where (header menu)                      | Link                                   | Result |
| ---------------------------------------- | -------------------------------------- | ------ |
| Loans, Deposits, Transfers               | FAQ icon link → `/hy/FAQ/`             | 404    |
| Cards, Deposits                          | `Հաճախ տրվող հարցեր` → `/hy/հաճախ-տրվող-հարցեր/` | 404 |
| Cards                                    | `Հատուկ առաջարկներ` → `/hy/hatuk-arajarkner/promotions/14/` | 404 |
| Deposits                                 | `Հատուկ առաջարկներ` → `/hy/հատուկ-առաջարկներ/` | 404 |
| Leasing                                  | `Լիզինգ` → relative `hy/lizing` (resolves to `/hy/hy/lizing`) | 404 |

## Finding a bug

If a test fails because the site is wrong, that's a finding. **Never weaken the test to make it pass.** Report it with the `qa-bug-investigation` plugin's `bug-report` skill (bugs go to the project's own Jira project, see `CLAUDE.md`) and mark the test `test.fixme` with the issue URL above it.
