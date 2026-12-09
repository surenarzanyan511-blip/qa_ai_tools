---
name: smoke-testing
description: Quick smoke check or release check that the main user flows of an app still work on a new build, deploy or environment, with a pass/fail summary in minutes. Use when asked for a smoke test, sanity check, release check, "is the build OK?" or a morning check. Not for deep testing of one feature (use api-testing, uat-testing or exploratory-testing) and not for writing automated tests.
---

# Smoke / Release Check

> Always apply `qa-core` first. This skill adds only what is specific to smoke testing.

## Scope

A smoke test answers one question: **can users still do the main things?** It is wide and
shallow: one happy path per main flow, no edge cases. If a smoke case fails, the build is not
ready for deeper testing.

Out of scope: negative cases, boundaries, every product or role, payment with real money.

## Inputs

- The URL and build or version under test
- One test account per role the main flows need (customer at least)
- The list of main flows. For Toolshop, use the checklist below

## Approach

1. Check the app is reachable before anything else. If not, every case is **Blocked**, not Failed.
2. Run the checklist in order. Each case is one happy path with concrete data.
3. Wait for **content**, not page load: Toolshop renders lists and the cart after the page reports it has loaded.
4. A failed case: repeat once, then hand it to `bug-core`. Keep going with the other cases.
5. Stop before anything irreversible (placing an order, paying, deleting data).
6. Report with `qa-core`'s template. The recommendation is **Not ready** if any High case fails.

## Toolshop smoke checklist

| ID | Check | Expected | Priority |
|----|-------|----------|----------|
| SMK-01 | Open the home page as a guest | Product list with names and prices | High |
| SMK-02 | Search `pliers` | Caption "Searched for: pliers"; every result contains "pliers" | High |
| SMK-03 | Open a product from the list | Same name and price as the card; Add to cart is shown | High |
| SMK-04 | Add the product with quantity 1 | Toast "Product added to shopping cart"; cart badge `1` | High |
| SMK-05 | Open the cart | One row with the product, quantity 1, correct total | High |
| SMK-06 | Log in as the demo customer | Lands on "My account"; user name in the menu | High |
| SMK-07 | Proceed to checkout from the cart | The Sign in step is shown | Medium |

Run on `https://practicesoftwaretesting.com` (clean) or `https://with-bugs.practicesoftwaretesting.com` (with planted bugs).
Assert properties, not exact counts: the demo data is shared and can change.

## Output

The `qa-core` test report, with the cases above as the per-case table. Add the console errors
seen, even when every case passes: they are early warnings.

## Scheduled smoke (optional)

The same checklist can run every morning with `/schedule` (course Lesson 3). The prompt must
work alone: say what to check, what counts as a failure, and where to report.
