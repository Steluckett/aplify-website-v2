---
tags: [frontend, design]
updated: 2026-12-15
---

# The CRISP direction (branch `design/crisp-home`)

A third homepage direction, set by Stephen on 15 Dec 2026: "very close to"
sonicjobs.com without copying it. Light, plain and calm, with big light type,
grey running copy, one blue, and product UI drawn in HTML. It replaces the
earlier directions as the one being taken forward. On this branch it renders
at `/`; the Aurora page is kept at `/classic` (noindex). See
[[decisions-log#ADR-0036 — A third homepage direction, measured off sonicjobs.com|ADR-0036]].

It is the Home page of the five-page sitemap proposed the same day
(claude.ai/artifact/2hQZEQ5UKdJ77NiKxnGKAX). Content comes from the Aplify
Bible, a Claude Doc that is now the source of truth for what Aplify does.

## Where it lives

```
src/app/crisp.css            Tokens, scoped to .crisp (three tiers)
src/data/content/crisp.ts    The page's copy; quotes re-used from site.ts
src/views/crisp/             The page, one file per section
src/app/classic/page.tsx     The Aurora page, for comparison
```

## What was measured (sonicjobs.com, 1728px, 15 Dec 2026)

| | SonicJobs | Here |
|---|---|---|
| Face | Inter, 400 everywhere at display size | Inter (already the site's face; the Playbook agrees) |
| Display | 112px · lh 0.96 · −0.055em | `text-crisp-display`, fluid 44 → 112 |
| Section heads | 78–92px | `text-crisp-head`, 36 → 80 |
| Statement | 62px, grey | `text-crisp-statement`, 28 → 56 |
| Card titles | 38px | `text-crisp-title`, 24 → 38 |
| Body | 19px · 1.55 · −0.015em · grey | `text-crisp-body`, 17 → 19 |
| Ink / grey | #101828 / #5e6a7a | Playbook navy #041324 / #5e6a7a |
| Ground / band / rule | #fcfeff / #ecf2f7 / #dbe2e9 | #fcfeff / #eef2f7 / #dbe2e9 |
| Action | #2556d8 | Aplify blue #3268d8 (white on it 5.11:1) |
| Second colour | none | Aplify violet #5b4ee0, for outcomes (white on it 5.82:1) |
| Container | 1376px | `max-w` container + 12 columns, 24px gutter |
| Sections | 124px top and bottom | `py-crisp-section`, 72 → 124 |
| Radii | pill · 16 · 12 · 8 | the same |
| Shadows, gradients | none | none, except blue into violet once per page |

## Structure: SonicJobs' own geometry (third pass, 15 Dec 2026)

Stephen: headlines were held too narrow, the page didn't fill the screen,
and the structure hadn't been followed closely enough. Read straight from
their CSS and DOM this time:

- **Container** `mx-auto w-[calc(100%-48px)] max-w-[1376px]`, 32px less on
  phones (`w-[calc(100%-32px)]` at ≤761px). So the page runs edge to edge
  minus 24px until 1424px wide. Ours: `Container` with
  `--raw-crisp-margin` (1.5rem, 1rem on phones).
- **Type scale** is theirs exactly: display `clamp(42px, 21.6px + 5.23vw,
  112px)`, section heads (their text-h1) `clamp(36px, 19.7px + 4.19vw,
  92px)`, feature heads `…77.8px`, card titles `…38px`, lead
  `clamp(16px, 15.1px + .22vw, 19px)`, panel statement `…62px`.
- **Measures**: section heads to 1120 of 1376, leads to 760, card titles 330.
  Display and statements run the full width. No narrower limits at call
  sites (the old `max-w-[16ch]`/`[18ch]` are gone), and headings use
  `text-wrap: pretty`, not `balance`, which had been shortening every line.
- **Rhythm**: eyebrow → head 22px, head → lead 28px, intro → content 76px
  (42 on phones); sections 124px (72 on phones), each after the hero with a
  hairline across its top.
- **"Where it goes wrong"** follows their "The stakes": two columns ruled top
  and bottom, each a small product window (chrome bar, steps, chrome footer),
  then a boxed panel with the two journeys as one-line flows over a
  full-width statement on the grey.
- **"How it works"** follows "The blind spot": progress tracks in their own
  row (2px, 7px apart), cards 18px below, min-height 310, 32px padding, label,
  title 58px down, a 14px line, arrow 24px from the bottom-right.
- **Logos**: a slow carousel (`logo-marquee.tsx`, a looping linear spring,
  paused on hover and off screen, still under reduced motion) with all five
  clients, sized by area so stacked and wide lockups weigh the same. Voyage
  Care and Caring Homes added on Stephen's say-so, 15 Dec 2026.
- **Not care-only**: the label reads "Trusted by UK employers who hire at
  scale", and the sample jobs mix sectors (warehouse, customer service,
  support work).

## Colour: Aplify's own, two jobs (15 Dec 2026)

Stephen's steer: away from SonicJobs, Aplify's palette, a couple of usable
colours, keep the blue and the purple. Each hue has one job:

- **Blue `#3268d8` = action.** Buttons, links, active tabs and labels,
  progress lines, the typed word. It is the Playbook blue (`#3c78eb`)
  deepened just enough to clear AA everywhere; `#3c78eb` itself fails for
  white on a button (4.14:1) and as small text on the band (3.68:1), so it
  stays inside gradients.
- **Violet `#5b4ee0` = outcome.** What Aplify changes for the candidate: the
  Aplify Apply side of the comparison (border, wash, label, marker, pills),
  the 30% end of the chart and its label, the phone's confirmation tick.
  The Playbook's own value; AA as text and under white. (An older note in
  `globals.css` says violet fails as text; on these grounds it doesn't.)
- **The gradient** is the two meeting: blue into violet, with a short sky
  lead-in on the bright version (the phone glow) and none on the deep
  version that carries white type (the proof band). The chart line runs
  blue to violet.
- Roughly 90% navy, grey and white, 7% blue, 3% violet. Sky is a gradient
  start only; cyan is the wordmark only.

Tokens: `--crisp-action` / `--crisp-accent` (blue), `--crisp-outcome` /
`--crisp-outcome-wash` (violet), `--crisp-sweep`, `--crisp-sweep-deep`,
`--crisp-line-start` / `-end`. `CardLabel`, `TagRow` and `Bullet` take a
`tone` to switch to violet.

## The small details (second pass, 15 Dec 2026)

Measured again on Stephen's steer ("look a bit more closely"):

- **No eyebrow in the hero.** SonicJobs opens straight on the headline.
- **Section eyebrows are caps**: 13px, weight 500, normal tracking, grey
  (`Eyebrow`). Card labels are caps at 12px, 600, +0.06em, blue when active
  (`CardLabel`, "01 · GET FOUND"); the logo-strip label is +0.11em. SonicJobs
  sets labels at 11px and pills at 10px; 12px is our floor.
- **Tab cards**: a separate 2px progress track above each card, square cards
  split by hairlines with one under the row, the open card on a 4% ink fill,
  a short line under the title, and an arrow bottom-right (`CardArrow`),
  blue when open or hovered, nudging right on hover.
- **Box cards** (Your ATS) carry the same label and arrow. The arrows are
  decoration until the product pages exist, then they become links.
- **Pills** (`TagRow`): ink on a 4% wash, under the Aplify Apply journey.
- **Lists** (`FeatureList`, ready for the product pages): hairline above and
  under every item, a 7px square blue marker, bold lead phrase, grey rest.
- **Buttons** are 16px, weight 500, 44px tall, as measured.
- **No widows, ever** (Stephen's rule). Three layers: `text-wrap: balance` on
  headings and `pretty` on copy (`crisp.css`); every content string passes
  through `unwidow()` (`utils/text/no-widow.ts`), which ties the last two
  words; and a check run in the browser at 1440, 1024 and 375px found none.

## Sections (from the sitemap)

1. **Hero** (no eyebrow): "You got them as far as Apply. Don't lose them there." The
   last word is typed and cycles (Apply, the job page, the form), like
   SonicJobs' "on ChatGPT". Beside it, `ApplyDevice`, the questions-first
   step drawn on a phone, playing on a loop.
2. **Logos:** the three cleared clients, in greyscale.
3. **Problem:** the completion problem, then the Brandon Trust drop-off
   line, drawn left to right by a spring on its clip-path.
4. **Compare:** the ATS way beside Aplify Apply, then "Nobody remembers
   which ATS you use. They remember how applying felt."
5. **How it works:** three tabs that hand on to each other. The progress
   line is a spring with a long linear `duration`; `onRest` advances it.
6. **Proof:** the page's one gradient moment, on the sweep's deep stops so
   white type clears AA everywhere.
7. **Your ATS:** three cards, plus the Cygnet quote.
8. **Close:** a two-tone statement and one button. Every "Book a demo"
   opens the existing `BookDemoOverlay`.

## Motion

- All reveals are the shared `Reveal` presets (springs).
- Headings are **static**, not the text engine, so they keep the measured
  0.96 leading. Anything moved onto the text engine must go to 1.1 (rule 3).
- The typed word, the caret and the phone loop are discrete state changes
  (text swaps, opacity, colour) on token timing, which ADR-0014 allows.
  Nothing uses `@keyframes`.
- The phone and the tabs only run while on screen. Reduced motion shows a
  still frame and turns autoplay off; without that, a skipped spring rests
  at once and the tabs would spin.

## Open decisions (from the sitemap artifact)

- Display weight: 400 (SonicJobs) or the Playbook's 550.
- Whether to keep the gradient moment at all.
- Which ATSs the site names, and whether with logos (Lee).
- The nav links point at sections of this page until the four product
  pages exist; the footer lists them as plain text.

## Related

[[design-system]] · [[animation-system]] · [[signals-option]]
