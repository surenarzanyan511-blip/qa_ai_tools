# Rule — Assertions

Always in context. Depth lives in `automation-architecture` §3 and `automation-stabilization`.

## Assertions live in module objects, never in specs

```js
// spec: declarative steps only
await header.open_branches_page();
await branchesPage.assert_branches_page_opened();

// module object: the assertion
async assert_branches_page_opened() {
  await PlaywrightMethods.assert_page_url_includes_text(this.page, "/branches");
  await PlaywrightMethods.assert_element_visible(this.page, SELECTORS.branchesPageHeading);
}
```

## Expected text lives in `support/messages.js`

Group by area and by language, camelCase keys, and use functions for parameterized text:

```js
export const headerLabels = {
  hy: { branches: "Քարտեզ", onlineBanking: "Օնլայն բանկինգ" },
  en: { branches: "…copied from the English page…" },
};
```

Copy the string from the live site, character for character (Armenian punctuation such as `՝`, `․`, `՛` included). Don't translate or paraphrase it.

## Use web-first assertions; never compare a one-shot read

`await expect(locator).toHaveText(...)` retries until the DOM settles. `expect(await locator.innerText()).toBe(...)` reads once, often **before** a dropdown, slider or popup finishes animating, and fails or (worse) passes on stale data. When a value has to be computed ("every rate is a positive number", "every link returns 200"), wrap the read in `expect.poll(...)`.

## `assert_` vs `check_`

- `assert_`: pure assertion, no side effects.
- `check_`: navigates or interacts first, then asserts.

Name the method for the observable outcome: `assert_exchange_rates_listed`, not `assert_text_present`.

## An absence assertion must not be able to pass vacuously

"The promo popup is closed" is equally green when the page never loaded. **Anchor it**: assert something that must be *present* first, then assert the absence.

```js
async assert_promo_popup_closed() {
  await PlaywrightMethods.assert_element_visible(this.page, SELECTORS.homeExchangeRatesHeading);
  await expect(PlaywrightMethods.get_element(this.page, SELECTORS.promoPopup)).toBeHidden();
}
```

## Assert what the visitor sees, and the link target when it matters

A menu link being visible doesn't mean it leads anywhere. When a test follows a link, assert the page that opened (URL and a heading), not just the click. To check many links at once, request each target with `PlaywrightMethods.assert_link_targets_respond` (one GET at a time, gentle on the live site) instead of clicking each one.
