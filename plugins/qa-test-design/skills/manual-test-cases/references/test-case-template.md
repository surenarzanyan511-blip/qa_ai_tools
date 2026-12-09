# Test Case Templates

## Default: Markdown table

| ID | Title | Priority | Type | Preconditions | Steps | Test Data | Expected Result |
|----|-------|----------|------|---------------|-------|-----------|-----------------|
| TC-001 | Verify ... when ... | High | Positive | ... | 1. ...<br>2. ... | ... | ... |

- **ID**: `TC-<NNN>`, or `<FEATURE>-TC-<NNN>` when the user gives a feature key.
- **Type**: Positive, Negative, Boundary, Permission, UI, Accessibility, Integration.
  In Mode B (no requirements) also: **Smoke**, **Consistency** (language / platform parity), **Needs test environment** (cannot run on the current environment, kept in the suite).

## Detailed (single case)

```
ID:             TC-001
Title:          Verify <behavior> when <condition>
Requirement:    AC-1 / JIRA-123
Priority:       High | Medium | Low
Type:           Positive | Negative | Boundary | ...
Preconditions:  - ...
Test Data:      - ...
Steps:
  1. ...
  2. ...
Expected Result:
  1. ...
  2. ...
Postconditions: ...
```

## CSV (TestRail / Xray / Zephyr import)

```csv
ID,Title,Priority,Type,Preconditions,Steps,Expected Result,Requirement
TC-001,"Verify ... when ...",High,Positive,"...","1. ...\n2. ...","...",AC-1
```

Quote every text field; separate steps with `\n` inside the quoted cell.

## Gherkin

```gherkin
Feature: <feature name>

  Scenario: <title without "Verify">
    Given <precondition>
    When <action>
    Then <expected result>
```

Use `Scenario Outline` with `Examples` when cases differ only in data.

## Traceability matrix

| Requirement | Description | Test Cases | Test Designed |
|-------------|-------------|------------|---------|
| AC-1 | ... | TC-001, TC-004 | ✅ |
| AC-2 | ... | — | ❌ |

---

# Mode B templates (no requirements)

## Scope and rules of engagement

```
Product:            <name>, <URL or app>
Environment:        production | staging | test        Platforms: desktop, mobile (<sizes or devices>)
Languages:          <list>                              Browsers: <list>
Accounts / roles:   <available test accounts, or "none: guest only">
Allowed:            <e.g. open public pages, use read-only calculators and filters, switch language>
Not allowed:        <e.g. submit forms, log in, real payments, real personal data, load or security testing>
Needs test env:     <journeys that cannot be tested here and why>
```

## Feature inventory

| ID | Feature | Location (URL / menu path) | Description | Impact (1–3) | Likelihood (1–3) | Risk | Suite |
|----|---------|----------------------------|-------------|--------------|------------------|------|-------|
| F-01 | Home page | `/hy/` | Hero, rates, news, offers | 3 | 2 | 6 | Smoke |
| F-02 | Header navigation | Header → all menus | 6 sections with dropdown panels | 3 | 3 | 9 | Smoke, Navigation |

## Observed behaviour (provisional requirements)

| ID | Feature | Statement (what should happen) | Source (oracle) | Status |
|----|---------|--------------------------------|-----------------|--------|
| OBS-01 | F-02 | Every link in the header menu opens a page (HTTP 200), never an error page | User expectations | Discrepancy — 5 links return 404 |
| OBS-02 | F-01 | The English home page shows the same sections as the Armenian one | Product consistency | Observed |

Status: **Observed** (seen, not confirmed) · **Confirmed** (product owner agreed) · **Discrepancy** (product and oracle disagree; goes to bug reporting).

## Exploratory charter

```
Charter:      Explore <target area> with <resources / techniques / data>
              to discover <information or risks>
Time box:     60–90 min           Tester: <name>         Date: <date>
Setup:        <environment, language, device>
Notes:        <what was done and seen>
Findings:     <bugs (link the reports), new OBS statements>
Questions:    <for the product owner>
Follow-up:    <test cases to write, areas to explore next>
```

## Qase import (CSV)

Qase imports test cases from CSV into suites (Repository → Import). Download the template from that screen once and keep its exact column names; a typical set is:

```csv
suite,title,description,preconditions,postconditions,priority,severity,type,behavior,automation,status,steps_actions,steps_result,steps_data
"Smoke","Verify the Armenian home page opens with its main sections","Feature F-01; OBS-02","Guest, desktop and mobile","","high","critical","smoke","positive","not-automated","actual","1. Open https://example.com/hy/
2. Close the promo popup if shown","1. Home page opens in Armenian
2. Rates, news and blog sections are visible",""
```

- One row per test case; `suite` creates or reuses the suite of that name (use the feature inventory's suite names).
- Steps and their results are numbered lines inside the quoted `steps_actions` / `steps_result` cells, step N of one matching line N of the other.
- Map priority **High / Medium / Low** to `high` / `medium` / `low`; put the feature and OBS IDs in `description` so traceability survives the import.
- If the import screen rejects a column, follow the template you downloaded: column names can differ between Qase versions.
