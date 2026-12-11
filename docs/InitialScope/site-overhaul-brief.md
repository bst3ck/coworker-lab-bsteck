# Site Overhaul Brief

**Site:** https://main--coworker-lab-bsteck--bst3ck.aem.live/
**Prepared:** 2026-12-11
**Owner:** Ben Steckler

## 1. Objective

Overhaul the current single-focus site into a multi-page banking site with a clear
information architecture: a home page, product category pages, and a starter set of
individual product pages. The structure must scale so additional product pages can be
added later without rework.

## 2. Scope

**In scope**
- 1 home page
- 5 product category pages
- A small starter set of product detail pages (3–5), each linked from its category page
- Shared navigation and footer that tie the pages together

**Out of scope (for now)**
- Full product-page coverage (only a few built now; more added later)
- Transactional/account features, auth, forms back-ends
- Visual rebrand beyond basic layout and content structure

## 2a. Competitive Benchmark (Zions Bank, KeyBank, Mountain America CU)

Based on a page-level review of zionsbank.com, key.com, and macu.com (nav DOM, home,
a category page, a product page, and trust pages; captured 2026-12-11). Both banks use an
**audience-first** top nav (Zions: `personal` / `business` / `wealth`; Key: `Personal` /
`Small Business` / `Wealth Management` / `Businesses & Institutions` / `About`). The credit
union (MACU) is product-first with eight top-level items. Since we are a **bank**, we follow
the audience-first model.

Findings applied to this brief (ranked by value from the review):

| # | Pattern observed | Source | Action in this brief |
|---|---|---|---|
| 1 | Persistent insurance statement — a strip above the header on every page, repeated in footer, plus a dedicated coverage page | Zions, Key (strip); MACU (footer badge) | FDIC strip on every page + footer + a coverage page |
| 2 | Rates-and-fees "at a glance" labeled table near the top of each product page | Key `Free Checking Account Overview`; Zions `Gold Account Details` | Product template leads with a rates/fees table |
| 3 | Home-page rate snapshot with tabs and an inline footnote beneath it | MACU (`Certificates`/`Mortgage`/`Auto`/`Credit Cards` tabs) | Add tabbed rates snapshot to home with adjacent disclosure |
| 4 | Dedicated comparison page with filter pills + side-by-side grid | Zions `Compare Checking Accounts` | Category template links to a compare page |
| 5 | Category cards with big-number fee + interest stats and a consistent CTA set (`Open Now`/`Learn More`/`Rates & Fees`) | Key | Standardize category card stats + CTA set |
| 6 | Mega-menu panels with a "which is right for me?" link + a promo tile | Zions Products; MACU | Add guided-choice link + promo slot to menus |
| 7 | Education as a top-level destination (featured articles, calculators, tag filters) | Key `Financial Wellness`; MACU `EDUCATION` | Elevate Resources/Education to top-level nav |
| 8 | Inline superscript footnotes → numbered block at page bottom, with dated rate tables | Key, Zions | Adopt as the disclosure component pattern |
| 9 | Security/fraud hub with a prominent `Report Fraud` action + phone | MACU hub; Zions Security Center | One fraud hub linked from nav + footer |
| 10 | Intent-matched paired CTAs + FAQ accordions with `Expand All` | all three | `Open account` + `Talk to a banker`; FAQ accordion per page |

**Correction to the earlier draft:** Wealth is its own top-level audience on both banks
(Zions `wealth`, Key `Wealth Management`), not a category nested under Personal. IA updated
below to reflect this.

**Anti-patterns to avoid (observed on these sites):** a catch-all `Services` menu (Zions);
the same resources list duplicated under every tab (Key); duplicated nav entries across menus
(MACU); `#` placeholder links; and conflicting offer dates / APY-vs-APR labels between a page
and its footnote (Key, MACU).

## 3. Information Architecture

```
Home
├── Personal (audience)
│   ├── Deposit Products (category)
│   │   ├── Your Way Checking (product)
│   │   └── Secured Savings (product)
│   ├── Lending Products (category)
│   │   └── Premier Auto Loan (product)
│   └── Credit Cards (category)
│       └── Cash Rewards Credit Card (product)
├── Small Business Banking (audience)
│   └── (business deposit, lending, cards, services — placeholders)
├── Wealth (audience)
│   └── Wealth Products (investing, retirement/IRAs, advisory, trust & estate — placeholders)
└── Resources / Education (top-level: education hub, rates, compare, security/fraud, locator)
```

Three audience tabs — **Personal**, **Small Business**, **Wealth** — match the bank model
(Zions/Key). The five product categories from the original request map as: Deposit, Lending,
and Credit Cards sit under Personal; Small Business is its own audience; Wealth is its own
audience. **Resources/Education** is a top-level destination (not buried in a catch-all
Services menu), carrying the education hub, a consolidated rates page, the compare tool,
security/fraud hub, and the branch/ATM locator. For this first build, Personal is fully
populated; Small Business and Wealth get a landing page with placeholder product lists.

### Category pages (5)
1. **Deposit Products** — checking, savings, CDs, money market
2. **Lending Products** — personal loans, auto loans, mortgages, HELOC
3. **Credit Cards** — rewards, cash-back, travel, secured, business cards
4. **Small Business Banking** — business checking, merchant services, lines of credit, payroll
5. **Wealth Products** — investing, retirement/IRAs, advisory, trust & estate

Each category page lists the products in that category as cards/tiles with a short
description and a link. A few of those links resolve to a built product page; the rest are
placeholders ready to be filled in later.

### Product pages (starter set, confirmed)
Building these four now, so navigation is demonstrable end to end:
- **Your Way Checking** (Deposit)
- **Secured Savings** (Deposit)
- **Premier Auto Loan** (Lending)
- **Cash Rewards Credit Card** (Credit Cards)

Each product page includes: overview, key features/benefits, a rates & fees "at a glance"
table near the top, eligibility, a primary CTA (`Open account` / `Apply`), and required
disclosures. Deposit category gets both product pages; Lending and Credit Cards get one each,
with remaining category links as placeholders for later.

## 4. Page Templates / Content Blocks

- **Global insurance strip (all pages):** FDIC statement above the header — `FDIC-Insured -
  Backed by the full faith and credit of the U.S. Government` — plus FDIC mark in the footer.
- **Home:** hero/offers carousel, quick-link chips, **tabbed "today's rates" snapshot with an
  inline footnote beneath it**, category overview grid, promotional offers tiles, education
  article cards, trust/recognition strip, app promo, footer.
- **Category:** breadcrumb, category hero/intro, **product card grid where each card shows a
  big-number fee + interest stat and a consistent CTA set (`Open account` / `Learn more` /
  `Rates & fees`)**, link to a **dedicated compare page** (filter pills + side-by-side grid),
  FAQ accordion (`Expand all`), numbered disclosures.
- **Product:** breadcrumb, offer banner (if any), hero with qualifying bullets + CTA, **a
  labeled "rates & fees at a glance" table near the top**, features/benefits, eligibility,
  closing CTA, cross-sell, numbered footnote disclosures.
- **Compare (per category):** filter pills + side-by-side grid with `Apply`/`Open` per column.
- **Resources / Education:** education hub (featured articles, tag filters, calculators),
  consolidated rates page, security/fraud hub with a prominent `Report fraud` action + phone,
  branch/ATM locator.
- **Global header:** audience nav (Personal / Small Business / Wealth), mega-menu panels each
  with a "which account is right for me?" link + a promo tile, persistent `Open account` CTA,
  sign-in, search, locator link.
- **Global footer:** product links, legal, disclosures, FDIC mark + Equal Housing Lender +
  NMLS#, security/privacy, contact + phone, app badges.

## 5. Content Principles (bank)

- Plain, compliant language; no promissory or guaranteed-return claims.
- Rates/fees shown as illustrative placeholders, clearly marked, until real figures supplied;
  surface a tabbed "today's rates" snapshot on home and a consolidated rates page in Resources.
- Keep each rate/fee claim adjacent to its disclosure; use inline superscript footnotes that
  resolve to a dated, numbered block at the bottom of the page. Avoid conflicting dates/labels
  (e.g. APY vs APR) between a card and its footnote.
- FDIC insurance statement on every page (strip + footer) plus a dedicated coverage page;
  Equal Housing Lender mark + NMLS# where lending is shown; non-deposit/investment carve-out
  where wealth products appear.
- Standardize CTAs: `Open account` / `Learn more` / `Rates & fees` on cards, plus a persistent
  header `Open account` CTA and intent-matched pairs (`Open account` + `Talk to a banker`).
- Lead with audience (Personal / Small Business / Wealth), then product category.
- Avoid the observed anti-patterns: no catch-all Services menu, no duplicated nav entries, no
  `#` placeholder links, consistent product labels across pages.

## 6. Decisions (resolved)

1. **Starter product pages:** Your Way Checking, Secured Savings, Premier Auto Loan, Cash
   Rewards Credit Card.
2. **Rates/fees:** fictional but realistic figures (plausible APY/APR/fees), clearly marked
   as illustrative in disclosures. Not real published rates.
3. **Brand/style:** open to recommendation — see Section 7.
4. **Launch:** preview first, always; publish only after review on preview.

## 7. Brand / Style Recommendation

A clean, trustworthy banking look that reads as a regional bank. Proposed working brand
(easy to rename later):

- **Working name:** "Summit Financial" (placeholder — swap for the real name anytime).
- **Palette:**
  - Primary deep navy `#0B2447` (headers, nav, trust).
  - Secondary teal/green `#1B8A6B` (CTAs, rate highlights — growth/positive cue).
  - Accent gold `#C8A24B` (premium/featured tiles, sparing use).
  - Neutrals: near-white `#F7F8FA` backgrounds, slate `#475569` body text, white cards.
- **Typography:** a humanist sans (e.g. Inter / Source Sans) for body and UI; a slightly
  heavier sans for headings. Large, legible numerals for rate/fee stats.
- **Tone:** plain, confident, reassuring. Short sentences, benefit-first, no jargon. Trust
  cues (FDIC, security) always visible but never alarmist.
- **Imagery:** real-life, optimistic lifestyle photography; avoid stock-cliché handshakes.
- **Components:** rounded cards, clear CTA buttons (teal primary, outline secondary),
  big-number stat blocks, tabbed rates snapshot, accordion FAQs.

## 8. Proposed Next Steps

1. ✅ IA and starter product list confirmed.
2. Confirm brand direction in Section 7 (or supply the real name/colors/logo).
3. Confirm how pages are authored into the aem.live site (content repo vs. document source)
   so the build output lands in the right place.
4. Build Personal nav, home page, 3 Personal category pages, and the 4 product pages.
5. Add Small Business and Wealth audience landing pages with placeholder product lists.
6. Review on **preview**, iterate, then publish.
