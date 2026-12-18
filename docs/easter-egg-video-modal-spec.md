# Copilot task: shared Easter-egg video modal + egg support in `cta`, `promo-hero`, and `cards`

**Repo:** `bst3ck/coworker-lab-bsteck` (AEM Edge Delivery, aem-boilerplate, document authoring on da.live)

**Goal:** Add an "Easter egg" capability where a CTA, instead of navigating, opens a
**modal that plays an embedded YouTube video**. Implement the modal logic **once** as a
shared helper, then consume it from three blocks: a new `cta` block, the existing
`promo-hero` block, and the existing `cards` block. Keep the real link intact in every
case; the egg is an optional, additive behavior that degrades gracefully to a normal link
when off or misconfigured.

Do not break existing behavior of `promo-hero` or `cards`. No inline styles anywhere
(the Edge Delivery HTML pipeline strips them).

---

## 1. Shared helper (write once)

Create `scripts/video-modal.js` exporting two functions:

```js
// Parse a YouTube URL/ID into an 11-char video id, or null if not parseable.
// Accept: https://youtu.be/ID, https://www.youtube.com/watch?v=ID (with extra params),
//         https://www.youtube.com/embed/ID, and a bare ID.
export function parseYouTubeId(input) { /* ... */ }

// Turn an existing anchor into an egg trigger when enabled; otherwise no-op.
// opts: { easterEgg: boolean|string, videoUrl: string, continueHref?: string, title?: string }
// - If easterEgg is truthy (true|yes|on|1, case-insensitive) AND parseYouTubeId(videoUrl)
//   returns an id: attach a click handler that preventDefault()s and opens the modal.
// - Else: leave the anchor exactly as-is (normal navigation).
// Returns true if the egg was wired, false otherwise.
export function enhanceCtaLink(anchor, opts) { /* ... */ }
```

Modal implementation details (inside `video-modal.js`, created lazily on first open):
- Build a single reusable modal: a `<dialog class="video-modal">` (fallback: a div with
  `role="dialog" aria-modal="true"` if `<dialog>` unsupported).
- Content: a 16:9 responsive wrapper holding an `<iframe>` created **on open** with
  `src="https://www.youtube-nocookie.com/embed/{id}?autoplay=1&rel=0"`,
  `allow="autoplay; encrypted-media; fullscreen"`, `allowfullscreen`, `title={title||'Video'}`.
- A close button (✕, `aria-label="Close"`), and — when `continueHref` is provided — a
  "Continue →" link pointing at it.
- Close on: ✕ click, `Esc`, and backdrop click. On close, **remove/blank the iframe src**
  to stop playback and audio.
- Focus management: move focus into the modal on open, trap Tab within it, restore focus
  to the triggering anchor on close.
- Only one modal element total, reused across all blocks (query/create a singleton).
- No inline styles — all visuals in a stylesheet (see §5). Load that CSS via `loadCSS`
  from `aem.js` the first time the modal opens, so pages without an egg never fetch it.

---

## 2. New `cta` block — `blocks/cta/cta.js`, `blocks/cta/cta.css`

Authoring contract (DA table, rows matched by first-cell label, case-insensitive, any order):

| Row        | Required                | Value            |
|------------|-------------------------|------------------|
| Label      | Yes                     | button text      |
| Link       | Yes                     | URL / path       |
| Easter Egg | No (default off)        | `true`/`false`   |
| Video      | Required when Easter Egg is true | YouTube URL |

`decorate(block)`:
1. Read rows into a label→value map.
2. Render `<p class="button-container"><a class="button" href="{Link}">{Label}</a></p>`.
3. Call `enhanceCtaLink(anchor, { easterEgg: map['easter egg'], videoUrl: map['video'], continueHref: map['link'], title: map['label'] })`.
4. Egg on but Video missing/unparseable → helper no-ops, link stays normal.
`cta.css`: style the button to match the site's existing `.button` convention.

---

## 3. Extend `promo-hero` — `blocks/promo-hero/promo-hero.js`

Keep the existing positional rows (image, eyebrow, H1, subtext, CTA, disclosure). Add **two
optional rows AFTER the CTA row and BEFORE the disclosure**, so the final contract is:

| Row | Field      | Required |
|-----|------------|----------|
| 1   | image      | yes      |
| 2   | eyebrow    | no       |
| 3   | heading/H1 | yes      |
| 4   | subtext    | no       |
| 5   | CTA (link) | no       |
| 6   | Easter Egg (`true`/`false`) | no  |
| 7   | Video (YouTube URL)         | no (required if row 6 true) |
| 8   | disclosure | no       |

Backward compatibility is mandatory: a hero authored with the OLD 6-row layout (no egg
rows) must still render identically. Detect the egg rows by content, not by assuming they
exist — e.g. treat row 6 as "Easter Egg" only if its text is a boolean-ish token
(`true/false/yes/no/on/off/1/0`) and row 7 as the video; otherwise fall back to the old
positional mapping where the last row is the disclosure. After building the CTA anchor,
call `enhanceCtaLink(ctaAnchor, { easterEgg, videoUrl, continueHref: ctaHref, title: headingText })`.

(If a purely positional heuristic feels fragile, the acceptable alternative is to read the
hero's CTA/egg/video from a labeled sub-group; pick one approach and keep the old layout working.)

---

## 4. Extend `cards` — `blocks/cards/cards.js`, `blocks/cards/cards.css`

Each card currently is a cell with text + an optional link. Allow any individual card to be
an egg **without changing cards that are not eggs**. Per card, support optional trailing
lines/values the decorator can read:
- an `Easter Egg` flag (`true`/`false`), and
- a `Video` URL,
expressed either as two extra labeled lines in the card cell (e.g. paragraphs
`Easter Egg: true` and `Video: https://youtu.be/ID`) or as extra cells — choose the
convention that's cleanest for this boilerplate and document it in a comment.

For each card:
1. Build the card as today (keep current markup/classes).
2. If the card has a link and an egg flag that is truthy with a parseable Video:
   call `enhanceCtaLink(cardAnchor, { easterEgg, videoUrl, continueHref: cardHref, title: cardTitle })`.
3. Cards without egg data render and behave exactly as now.
Strip the `Easter Egg`/`Video` helper lines from the visible card output so they don't show as text.

---

## 5. Styling — `scripts/video-modal.css` (or `styles/video-modal.css`)

- Centered modal, dimmed full-viewport backdrop, max-width ~900px, width ~90vw.
- 16:9 responsive video wrapper (`padding-top:56.25%` technique or `aspect-ratio`).
- Visible focus states; close button clearly tappable (min 44px touch target).
- Respect `prefers-reduced-motion` for any open/close transition.
- Mobile: near-full-width modal with comfortable padding.
- Reuse existing design tokens from `styles/styles.css` where available.

---

## 6. Acceptance criteria

- `npm run lint` passes (ESLint + Stylelint) with no new errors.
- Shared logic lives in ONE module; `cta`, `promo-hero`, and `cards` all import it (no copy-paste).
- Egg OFF / rows absent: `cta` is a normal button; `promo-hero` and `cards` render and behave
  exactly as before (verified against current pages).
- Egg ON with a valid Video: clicking opens the modal, video autoplays, audio STOPS on close;
  Esc/✕/backdrop all close; focus returns to the trigger; a "Continue →" link to the real URL is present.
- Egg ON but Video missing/invalid: falls back to a normal link (no console error thrown to users).
- No inline styles in any block output; modal CSS is only fetched when a modal first opens.
- Keyboard and screen-reader accessible (dialog semantics, focus trap, labelled controls).

---

## 7. After merge (content side — handled separately in da.live)

Once this code is on `main`, the document-authoring side will: add the optional egg rows to
the home-page `promo-hero`, author a `cta` block (standard + egg variants), optionally make a
`cards` entry an egg, and register `cta` in the DA Library with a sample doc — same flow used
for the existing blocks. No code change needed for that step.
