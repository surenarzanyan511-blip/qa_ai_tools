# Rule — Testing standards

Always in context. Depth lives in the `automation-conventions` skill; load it before writing a spec.

## Spec shape — load-bearing, not stylistic

```js
import { test } from "@playwright/test";
import { HomePage } from "../../module_object/HomePage";

test.describe("Home page", { tag: "@smoke" }, () => {
  test("TC01 Open the home page and verify the main sections are shown", async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.open_home_page();
    await homePage.assert_main_sections_visible();
  });
});
```

- One `test.describe` per file, tagged **`@smoke`** (in `tests/smoke/`) or **`@regression`** (in `tests/regression/`).
- Every `test` is **independent**: it gets a fresh browser context, opens its own page through an `open_*` method, and never relies on another test having run first. `fullyParallel: true` will run them in any order.
- Every test runs in **two projects**, `desktop-chrome` and `mobile-chrome`. A test that only makes sense on one size checks `test.info().project.name` in the module object, never in the spec; prefer writing it so both sizes pass.
- Test data goes in `beforeAll("Test data preparation")` as `let` variables; expected UI text lives in `support/messages.js`.
- Titles: `TC<nn> <action> and verify <outcome>`, written as plain language. **85 characters at most**: the list reporter and the HTML report truncate titles, and the cut-off words are the ones that say what the test proves.

## Hard rules

| Rule                                                                  | Why it bites                                                                                       |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Public, visitor-only actions (`rules/app-under-test.md` → Scope)      | It is a real bank's production site; anything else needs the bank's permission                     |
| Never submit a form or type personal data                             | A submitted form reaches real bank staff and systems                                                |
| Static waits (`page.waitForTimeout(<ms>)`) are allowed               | Prefer a web-first assertion when one exists; use a fixed wait when you need it                    |
| No `.only`; `forbidOnly: true` in config                              | It silently drops every other test from the run                                                    |
| `retries` is 1 (config). **Max 3** anywhere                           | A high retry count hides a race instead of fixing it                                               |
| Workers stay at 2 (1 in CI)                                           | Keeps the load on the live site to what a couple of visitors would cause                            |
| No `page.goto` in a spec; use an `open_*` method                      | `open_url` waits for `domcontentloaded` and the page object handles the promo popup                 |
| No assertions (`expect`) in specs                                     | They belong in `assert_*` methods on the module object (`rules/assertions.md`)                     |
| No hardcoded selectors, personal data, or expected UI strings in specs | `support/selectors.js`, `support/messages.js`                                                      |
| Methods `snake_case`, variables, args and fields `camelCase`          | Matches the existing code. Every method starts with a verb                                         |
| No comments in committed code, except the issue URL above a skip      | The method name is the documentation                                                               |

**The one permitted comment** sits directly above a `test.skip` / `test.fixme` and carries the issue URL:

```js
// Cards menu "FAQ" link opens 404 — https://<your-site>.atlassian.net/browse/ARB-1
test.fixme("TC05 Open the FAQ from the Cards menu and verify the FAQ page opens", async ({ page }) => {});
```

## The site is live and changes daily

- **Assert invariants, not content.** "The exchange-rate table lists USD, EUR and RUB with buy and sell values" survives tomorrow; "USD buy is 384.5" does not.
- **Language is part of the scenario.** Name the language in the test (`hy` or `en`) and take expected text from the matching block in `messages.js`.
