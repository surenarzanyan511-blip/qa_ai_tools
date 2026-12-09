# Test Design Techniques

## Equivalence Partitioning (EP)

Split inputs into classes the system should treat the same way; test one value per class.

*Age field, valid 18–65:* invalid `< 18`, valid `18–65`, invalid `> 65`, invalid non-numeric, empty.

Use for: any input with a range, format or category.

## Boundary Value Analysis (BVA)

Defects cluster at edges. For a range `min..max` test `min−1, min, max, max+1` (add `min+1, max−1` for high-risk fields).

*Password 8–64 chars:* 7, 8, 64, 65.

Also apply to: string length, file size, dates (start/end of month, leap year), counts (0, 1, many), pagination (last item on page, first on next).

## Decision Table

List conditions as columns, combinations as rules, and the expected action per rule. Collapse rules where a condition doesn't matter.

| Rule | Logged in | Has permission | Item exists | → Result |
|------|-----------|----------------|-------------|----------|
| R1 | N | – | – | Redirect to login |
| R2 | Y | N | – | 403 message |
| R3 | Y | Y | N | 404 message |
| R4 | Y | Y | Y | Item shown |

Use for: business rules with several interacting conditions.

## State Transition

Draw states and the events that move between them. Test every valid transition and the important invalid ones.

*Ticket:* Draft → Submitted → In Review → Approved / Rejected → (Rejected) → Draft.
Invalid: Draft → Approved directly; editing an Approved ticket.

Use for: workflows, statuses, wizards, sessions.

## Pairwise / Combinatorial

When many parameters each have several values, cover every *pair* of values instead of every combination.

Use for: browser × OS × role × locale matrices.

## Error Guessing (risk checklist)

- Empty, whitespace-only, very long input
- Special characters, emoji, HTML/script tags, SQL-like strings
- Leading/trailing spaces, mixed case
- Double click / double submit, back button after submit
- Refresh mid-flow, session timeout, multiple tabs
- Concurrent edits by two users
- Slow or lost network, API error responses
- Timezones, locale date/number formats
- Permissions changed while the user is logged in
- Deleted or archived referenced data

---

# Techniques when there are no requirements

Use these in **Mode B** (an existing product without requirements or documentation). They replace the missing specification with systematic exploration and named sources of truth.

## Test oracles: HICCUPPS

An oracle is anything that tells you whether a result is right. Without requirements, check the product against these, and name the one you used in each expected result:

| Oracle | Question | Example (public bank website) |
|--------|----------|-------------------------------|
| **H**istory | Does it behave as it did before? | An archived page, release notes, an earlier screenshot |
| **I**mage | Does it fit the brand and tone the company wants? | Logo, colours and wording are consistent on every page |
| **C**omparable products | Does it work like similar products users know? | Other banks' sites show rates as buy / sell per currency |
| **C**laims | Does it do what the company says it does? | Marketing text, FAQ, help pages, terms, app-store text, press releases |
| **U**ser expectations | Would a reasonable user expect this? | A menu link opens a page, not a 404 |
| **P**roduct consistency | Is it consistent with itself? | The English page has the same sections as the Armenian one |
| **P**urpose | Does it serve the obvious purpose of the feature? | A calculator returns a usable amount for typical inputs |
| **S**tatutes and standards | Does it meet laws, regulators and standards? | Central-bank disclosure rules, WCAG accessibility, privacy policy present |

## Product map: SFDIPOT

Walk through every product element so the feature inventory has no blind spots:

| Element | Look at |
|---------|---------|
| **S**tructure | Pages, menus, site map, files and documents the product serves |
| **F**unction | Everything the product does: search, calculators, filters, forms, downloads |
| **D**ata | What it shows and accepts: rates, prices, dates, numbers, languages, empty states |
| **I**nterfaces | Links between pages, third-party widgets (maps, chat, payment, analytics), APIs, emails |
| **P**latform | Browsers, desktop / mobile layouts, operating systems, app versions |
| **O**perations | How real users use it: first visit, returning visitor, popups, cookies, typical journeys |
| **T**ime | Dates and time zones, content that changes daily, expiry of offers, session timeouts |

## Exploration tours

Short, goal-driven ways to explore an unknown product. Each tour fills part of the feature inventory:

| Tour | What you do |
|------|-------------|
| Guidebook tour | Follow the product's own help, FAQ or "how to" text and check it is true |
| Landmark tour | Visit the main sections in different orders through the main navigation |
| Money tour | Follow everything that earns money or that customers came for: products, prices, applications |
| Back-alley tour | Visit the least-used places: footer links, legal pages, old news, error pages |
| Language / platform tour | Repeat the same journey in each language and on each screen size |
| Garbage-collector tour | Check every link and document on a page, systematically |

## Risk-based prioritisation

Score each feature 1–3 for **impact** (money, legal or regulatory exposure, security, reputation, number of users affected) and **likelihood** (complexity, recent changes, integrations, defects already seen). Risk = impact × likelihood (1–9).

| Risk | Test depth |
|------|-----------|
| 6–9 | Smoke case + full Mode A techniques (EP, BVA, decision table, state transition) + exploratory charter |
| 3–4 | Smoke case if it is a critical journey + happy path and main negative cases |
| 1–2 | One happy-path case or a checklist line |

## Smoke-suite selection

A smoke case answers "is the product alive, and can users reach what they came for?". Pick:

- The product opens (each language, each platform)
- Main navigation and every top-level section opens
- Entry point of each critical journey (for a bank site: products, rates, branches and ATMs, contacts, online banking login page — the page, not the login)
- Key dynamic content renders (rates, news, offers)
- Search, if any, returns results for an obvious term
- Contact channels shown (phone, address)

Keep it to 10–30 cases, all High priority, runnable in under 30 minutes, and free of anything the rules of engagement forbid.

## Session-based exploratory testing

For areas too unknown to script, run time-boxed sessions (60–90 minutes) against a written **charter**: *Explore <target> with <resources / techniques> to discover <information>*. Record notes, findings, new OBS statements and questions; turn repeatable findings into test cases afterwards.

## Consistency checks for multi-language and multi-platform products

- Every page in one language exists in the others, with the same sections and working links
- Headings, buttons and page titles are translated; no text left in another language
- Numbers, dates and currencies use the locale's format
- The same journey works on desktop and mobile layouts (menus, popups, tables, maps)
