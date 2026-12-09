# Worked Example 1: from acceptance criteria (Mode A)

## Input

> **User story:** As a registered user, I want to reset my password via email so I can regain access to my account.
>
> **Acceptance criteria**
> - AC-1: "Forgot password?" link on the login page opens the reset form.
> - AC-2: Entering a registered email sends a reset link; the page shows a generic confirmation message.
> - AC-3: Entering an unregistered email shows the same generic message (no account enumeration).
> - AC-4: The reset link expires after 30 minutes and can be used only once.
> - AC-5: New password must be 8–64 characters with at least one digit.

## Feature summary

- Self-service password reset via emailed one-time link
- Users: registered, unauthenticated users
- Out of scope: SSO accounts, admin-initiated resets

## Test cases

### Positive

| ID | Title | Priority | Type | Preconditions | Steps | Test Data | Expected Result |
|----|-------|----------|------|---------------|-------|-----------|-----------------|
| TC-001 | Verify reset form opens when user clicks "Forgot password?" | High | Positive | Logged out, on login page | 1. Click "Forgot password?" | — | Reset form with Email field and Submit button is shown |
| TC-002 | Verify reset email is sent when a registered email is submitted | High | Positive | User `qa.user@test.com` exists | 1. Open reset form<br>2. Enter email<br>3. Click Submit | `qa.user@test.com` | Generic confirmation shown; reset email received within 2 min |
| TC-003 | Verify password is changed when a valid new password is set via the link | High | Positive | Reset email from TC-002 | 1. Open link<br>2. Enter new password twice<br>3. Submit<br>4. Log in with new password | `NewPass123` | Success message; login with new password succeeds; old password rejected |

### Negative

| ID | Title | Priority | Type | Preconditions | Steps | Test Data | Expected Result |
|----|-------|----------|------|---------------|-------|-----------|-----------------|
| TC-004 | Verify generic message is shown when an unregistered email is submitted | High | Negative | Email not registered | 1. Open reset form<br>2. Enter email<br>3. Submit | `nobody@test.com` | Same message and response time as TC-002; no email sent |
| TC-005 | Verify validation error when email format is invalid | Medium | Negative | On reset form | 1. Enter email<br>2. Submit | `abc@` | Inline error "Enter a valid email"; no request sent |
| TC-006 | Verify reset link is rejected when used a second time | High | Negative | Link already used in TC-003 | 1. Open the same link again | — | "Link is invalid or expired" page; password unchanged |
| TC-007 | Verify reset link is rejected after 30 minutes | High | Negative | Reset email requested | 1. Wait 31 min<br>2. Open link | — | "Link is invalid or expired" page |

### Boundary

| ID | Title | Priority | Type | Preconditions | Steps | Test Data | Expected Result |
|----|-------|----------|------|---------------|-------|-----------|-----------------|
| TC-008 | Verify password is rejected when it has 7 characters | Medium | Boundary | Valid reset link | 1. Enter password<br>2. Submit | `Abcde12` | Error "8–64 characters" |
| TC-009 | Verify password is accepted when it has 8 characters | Medium | Boundary | Valid reset link | 1. Enter password<br>2. Submit | `Abcdef12` | Password updated |
| TC-010 | Verify password is accepted when it has 64 characters | Medium | Boundary | Valid reset link | 1. Enter password<br>2. Submit | 63 × `a` + `1` | Password updated |
| TC-011 | Verify password is rejected when it has 65 characters | Medium | Boundary | Valid reset link | 1. Enter password<br>2. Submit | 64 × `a` + `1` | Error "8–64 characters" |
| TC-012 | Verify password is rejected when it has no digit | Medium | Negative | Valid reset link | 1. Enter password<br>2. Submit | `Abcdefgh` | Error "Must contain at least one digit" |
| TC-013 | Verify link still works at 29 minutes | Low | Boundary | Reset email requested | 1. Wait 29 min<br>2. Open link | — | Reset form opens |

## Traceability matrix

| Requirement | Test Cases | Test Designed |
|-------------|------------|---------|
| AC-1 | TC-001 | ✅ |
| AC-2 | TC-002, TC-005 | ✅ |
| AC-3 | TC-004 | ✅ |
| AC-4 | TC-006, TC-007, TC-013 | ✅ |
| AC-5 | TC-003, TC-008–TC-012 | ✅ |

## Open questions / assumptions

- Does requesting a second reset link invalidate the first? (Assumed yes — add a case once confirmed.)
- Is there rate limiting on reset requests?
- Are active sessions logged out after a password change?

## Test case summary

| Type | High | Medium | Low | Total |
|------|------|--------|-----|-------|
| Positive | 3 | 0 | 0 | 3 |
| Negative | 3 | 2 | 0 | 5 |
| Boundary | 0 | 4 | 1 | 5 |
| **Total** | 6 | 6 | 1 | 13 |

---

# Worked Example 2: existing product, no requirements (Mode B)

## Input

> We have to start testing the public website of a retail bank, `https://www.example-bank.am`. It exists in Armenian (`/hy/`, default) and English (`/en/`), on desktop and mobile. There are no requirements, no documentation and no test cases. We only have the production site, no test accounts. Start with a smoke suite.

## Scope and rules of engagement

```
Product:            Example Bank public website, https://www.example-bank.am
Environment:        production (live customers)    Platforms: desktop 1366 px, mobile 412 px
Languages:          Armenian (hy), English (en)     Browsers: Chrome
Accounts / roles:   none: guest visitor only
Allowed:            open public pages, menus, read-only calculators and rate tables, language switch
Not allowed:        submitting any form (subscribe, card order, loan application, contact),
                    logging in to online banking, real personal data, load or security testing
Needs test env:     card order and loan application submission, online banking
```

## Oracles used

User expectations (links open pages, each section reachable), product consistency (Armenian vs English, desktop vs mobile), claims (the bank's own menu labels and offer pages), statutes and standards (the central bank requires published tariffs and requisites; WCAG basics).

## Feature inventory

| ID | Feature | Location | Description | Impact | Likelihood | Risk | Suite |
|----|---------|----------|-------------|--------|------------|------|-------|
| F-01 | Home page | `/hy/`, `/en/` | Hero slider, rates, news, offers, blog | 3 | 2 | 6 | Smoke |
| F-02 | Header navigation | 6 top menus with dropdown panels; burger menu on mobile | Entry to all products | 3 | 3 | 9 | Smoke, Navigation |
| F-03 | Language switch | Header → language button | hy ↔ en | 2 | 2 | 4 | Smoke |
| F-04 | Exchange rates | Home → rates block | Buy / sell per currency, tabs | 3 | 2 | 6 | Smoke, Rates |
| F-05 | Branches and ATMs | Header → map, `/hy/branches` | Map and lists of branches, ATMs | 2 | 2 | 4 | Smoke |
| F-06 | Card order form | Home → "Order" | Online card application | 3 | 2 | 6 | Needs test environment |
| F-07 | Footer and legal pages | Footer | Tariffs, privacy policy, requisites, contacts | 2 | 1 | 2 | Footer |

## Observed behaviour (provisional requirements)

| ID | Feature | Statement | Source | Status |
|----|---------|-----------|--------|--------|
| OBS-01 | F-01 | The home page opens in the chosen language with rates, news and blog sections | User expectations | Observed |
| OBS-02 | F-02 | Every link in the header menus opens a page, never an error page | User expectations | Discrepancy — 5 menu links return 404 |
| OBS-03 | F-03 | Switching language opens the same page in the other language | Product consistency | Observed |
| OBS-04 | F-04 | Rates are shown for USD, EUR and RUB with buy and sell values | Comparable products | Observed |
| OBS-05 | F-01 | All headings on the English page are in English | Product consistency | Discrepancy — main heading is in Armenian |
| OBS-06 | F-07 | Tariffs, privacy policy and bank requisites are linked from every page | Statutes / regulator | Observed |

OBS-02 and OBS-05 go to bug reporting. The smoke cases below still expect the correct behaviour.

## Exploratory charter

```
Charter:   Explore the header menus on desktop and mobile with a link check and both languages
           to discover broken, untranslated or inconsistent menu entries
Time box:  60 min        Setup: production, Chrome, 1366 px and 412 px, hy and en
```

## Smoke test cases

| ID | Title | Priority | Type | Preconditions | Steps | Test Data | Expected Result |
|----|-------|----------|------|---------------|-------|-----------|-----------------|
| SMK-001 | Verify the home page opens with its main sections when opened in Armenian | High | Smoke | Guest; desktop and mobile | 1. Open `/hy/`<br>2. Close the promo popup if shown | — | Page title "Example Bank"; page language hy; rates, news and blog sections visible (OBS-01) |
| SMK-002 | Verify the home page opens with its main sections when opened in English | High | Smoke | Guest; desktop and mobile | 1. Open `/en/`<br>2. Close the promo popup if shown | — | Same sections as SMK-001, all headings in English (OBS-01, OBS-05) |
| SMK-003 | Verify all 6 top-level menus are listed when the header is shown | High | Smoke | Guest; desktop | 1. Open `/hy/`<br>2. Look at the header menu | — | Loans, Deposits, Cards, Account service, Money transfers, Other are visible (F-02) |
| SMK-004 | Verify every header menu link opens a page when followed | High | Smoke | Guest; desktop | 1. Open each top menu<br>2. Follow every link in its panel | All links in the 6 panels | Every link opens a page; none shows an error page (OBS-02) |
| SMK-005 | Verify the mobile menu opens when the burger button is tapped | High | Smoke | Guest; mobile 412 px | 1. Open `/hy/`<br>2. Tap the burger button | — | Menu panel opens with the sections and "Branches and ATMs" (F-02) |
| SMK-006 | Verify the English page opens when the language is switched from Armenian | High | Smoke | Guest; on `/hy/` | 1. Open the language button<br>2. Choose ENG | — | `/en/` opens; page language en; same sections (OBS-03) |
| SMK-007 | Verify exchange rates are shown when the home page opens | High | Smoke | Guest | 1. Open `/hy/`<br>2. Look at the rates block | — | Rows for USD, EUR and RUB, each with buy and sell values; no empty cells (OBS-04) |
| SMK-008 | Verify the branches page opens when the map link is used | High | Smoke | Guest; desktop (header link) and mobile (burger menu) | 1. Open `/hy/`<br>2. Open the map / "Branches and ATMs" link | — | Branches page opens with "Branches" and "ATMs" sections (F-05) |
| SMK-009 | Verify tariffs, privacy policy and requisites are linked when the footer is shown | High | Smoke | Guest | 1. Scroll to the footer<br>2. Open each of the 3 links | — | Each opens its page or document (OBS-06) |
| SMK-010 | Verify the card order form opens when "Order" is clicked | High | Needs test environment | Guest | 1. Click "Order" on the card block | — | Form opens; **do not submit** on production. Submission needs a test environment (F-06) |

## Traceability matrix

| Feature / OBS | Test Cases / Charters | Test Designed |
|---------------|-----------------------|---------------|
| F-01 / OBS-01 | SMK-001, SMK-002 | ✅ |
| F-01 / OBS-05 | SMK-002 | ✅ |
| F-02 / OBS-02 | SMK-003, SMK-004, SMK-005, charter | ✅ |
| F-03 / OBS-03 | SMK-006 | ✅ |
| F-04 / OBS-04 | SMK-007 | ✅ |
| F-05 | SMK-008 | ✅ |
| F-06 | SMK-010 (form opens only) | ✅ |
| F-07 / OBS-06 | SMK-009 | ✅ |

## Open questions for the product owner

- Should every page have both language versions, or are some Armenian-only by design?
- Is the first-visit promo popup expected on every page or only on the home page?
- Can we get a test environment and test accounts for card orders, loan applications and online banking?
- Which currencies must the rates block always show?

## Test case summary

| Type | High | Medium | Low | Total |
|------|------|--------|-----|-------|
| Smoke | 9 | 0 | 0 | 9 |
| Needs test environment | 1 | 0 | 0 | 1 |
| **Total** | 10 | 0 | 0 | 10 |
