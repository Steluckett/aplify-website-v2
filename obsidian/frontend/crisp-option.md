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
src/views/crisp/             Home, one file per section
src/views/crisp/shell.tsx    The frame every CRISP page shares (nav, overlay, main, footer)
src/views/crisp/apply/       Aplify Apply, one file per section
src/data/content/crisp-apply.ts   Its copy
src/app/aplify-apply/        Its route
src/app/classic/page.tsx     The Aurora page, for comparison
```

## What was measured (sonicjobs.com, 1728px, 15 Dec 2026)

| | SonicJobs | Here |
|---|---|---|
| Face | Inter, 400 everywhere at display size | Inter (already the site's face; the Playbook agrees) |
| Display | 112px · lh 0.96 · −0.055em | `text-crisp-display`, fluid 42 → 96, lh 1.02 |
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
  (42 on phones); sections 124px (72 on phones). A hairline runs across the
  top of a section only where two white sections meet (`SECTION_RULE`):
  none on a grey section or against one.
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

## Headlines (fourth pass, 15 Dec 2026)

Stephen: no phone in any hero for now, the typed word at the end of the
sentence, looser leading, and never a single word at the end of a line
starting the next sentence.

- **Home's hero fills the first screen** (`100svh` less the header): the
  headline centred in the space and the logo carousel along its foot, inside
  the hero section rather than as a section of its own. The carousel's loop
  is now started by hand as soon as the row has a width, so it moves within
  a second of load instead of waiting.
- **Heroes are the headline alone**, full width. `ApplyDevice` and
  `JourneyDevice` stay in the folder, unmounted.
- **Home's headline** is now "You got them this far. Don't lose them at
  the job search / the job page / the apply form." (the three places people
  drop out, in the order they meet them). The typed word closes it, so nothing
  follows it to be pushed around. `TypedWord` holds the width of its longest
  word invisibly and types over it, with "at" travelling with the word, so
  the line never reflows as the word changes.
- **Sentences hold together** (`Sentences` in `primitives.tsx`, used by
  `Heading`): in a headline of two or more sentences each is an
  inline-block, so one that doesn't fit beside the last starts a new line
  whole ("Candidates don't compare ATSs." / "They compare experiences.").
  Inside a sentence the lines are balanced and the no-widow tie is dropped,
  because on a phone the tie could strand the first word ("They") alone.
  Single-sentence headlines are untouched and still wrap "pretty". A grey
  second line is held together only when it is its own sentence.
- **Type stops growing where the container does.** SonicJobs' sizes grow to
  a 1728px screen but the container stops at 1424px, so on a 16-inch
  MacBook Pro each line held fewer words and headlines broke differently
  than on a laptop ("They have a / completion problem."). The four headline
  sizes are now capped at their 1424px values (display 96, heads 80, feature
  68, statement 56; theirs run to 112 / 92 / 77.8 / 62), and the section
  head measure is 1280, not 1120. Breaks are now identical from 1024 to
  1728px wide.
- **Leading**: display and heads 0.96 → 1.02; card titles get their own
  `leading-crisp-title` at 1.1 (at 0.96 the descenders of one line touched
  the ascenders of the next).

## Three copy rules (Stephen, 15 Dec 2026)

They bind every CRISP page, and are written at the top of
`src/data/content/crisp.ts`:

1. **"Aplify Intelligence", never "AI"**, for anything Aplify's own
   technology does. "AI search" stays, because it names other people's
   tools (ChatGPT and the like).
2. **Applications land in the client's Aplify dashboard.** Never promise
   they land in the ATS: that depends on an integration existing. An ATS
   connection is done on request, and is worded that way.
3. **No ATS is named**, anywhere: not Eploy, not TribePad, not Workday.

These replace V2_HANDOVER §5 and §6.3, which allowed Eploy by name, and the
Bible where it lists ATSs. What changed on the pages: Home's third "How it
works" tab ("…it lands in your dashboard"), the "Your ATS" card and its
section heading ("Nothing replaced. Connected where you need it."), the nav
label ("Your setup"); Aplify Apply's "Into your dashboard" section and its
record; Talent pool's wording, which no longer names OpenAI. The ATS as the
thing candidates abandon ("the ATS form", "Keep the ATS. Lose the
friction.") is unchanged.

## Icons (15 Dec 2026)

Stephen: "we're missing icons, they will add a lot". One set, lucide
(`lucide-react`), at one stroke width (`ICON_STROKE`, 1.5). Two uses only,
both in `primitives.tsx`:

- **`CardIcon`**: a 40px tile, blue on a blue wash, at the top of a plain
  card (Home's "Your ATS" cards, Talent pool's Joining and Profile checks).
- **`LabelIcon`**: 16px, inline before a card's caps label, where the card
  is a tab or already carries a drawing (How it works, Aplify Apply's "Why
  people give up"). It takes the label's colour, so it turns blue on the
  open tab.

An icon names its card's subject; none is decoration. `CardArrow`, the
record's ticks and the search glyph come from the same set. Lists keep their
7px square markers.

## Sections (from the sitemap)

1. **Hero** (no eyebrow): "You got them this far. Don't lose them at the job
   search." The last words are typed and cycle (the job search, the job
   page, the apply form), like
   SonicJobs' "on ChatGPT". No phone for now (see Headlines above).
2. **Logos:** five clients in greyscale, a carousel at the foot of the hero.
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

## Aplify Apply (`/aplify-apply`, 15 Dec 2026)

The second page of the sitemap, built from the Bible's "Module: Aplify
Apply". Seven sections in the sitemap's order, all from the Home page's
primitives:

1. **Hero** (with an eyebrow, because a product page should say which
   product it is): "No account. No redirect. Just apply.", the last two
   words in the action blue. `JourneyDevice` (the whole application on one
   phone under a step rail) is built but out of the hero for now.
2. **Why people give up:** four cards, each headed by a small still drawing
   (a password field, an address bar changing, a twenty-field grid, a desk
   form on a phone). Generic form furniture only, never a product's screen.
3. **What changes** (5 + 7): `FeatureList`, beside the "not suitable" page in
   the Home comparison's product window.
4. **Proof:** the page's one gradient. The figures run to their values once
   (`CountUp`, a spring; 30% counts down from 85%). Under it, on plain
   ground and labelled "An example, not a client result", the Bible's cost
   example drawn as how many of 300 people finish.
5. **Into your ATS** (7 + 5): `HandoffRecord`, one application's record from
   Aplify's side, its four events lighting in turn. No ATS screen is drawn
   (V2_HANDOVER §6.4).
6. **Your choice:** with Aplify Apply and without it, two ruled columns.
7. **Close:** the two-tone statement and one button.

Shared parts added for it: `CrispShell`, `useLoopStep` (the on-screen,
reduced-motion-aware frame loop the drawn scenes use) and `CountUp`. The
header's "Aplify Apply" link and the footer's now go to the page; the other
three header links still point at Home's sections.

Claims are audited at the top of `crisp-apply.ts`: Eploy is the only ATS
named, the 85 → 30 is always "application drop-off rate", and sample people
sit on reserved example domains.

## Talent pool (`/talent-pool`, 15 Dec 2026)

Not in the sitemap's launch set (it sat under "phase two, when a client is
live"). Stephen, 15 Dec 2026: it is ready to use, so it goes on the site
now whether or not anyone is using it yet. Built from the Bible's "Module:
Talent pool", with only the features marked Live or Ready to launch.

1. **Hero:** "You already paid for that candidate." / "Keep them."
2. **Joining:** six cards (join by choice, no password, a CV fills the
   profile, what and where, a weekly job email, their data).
3. **For recruiters** (7 + 4): `SearchScene`, a plain-words search for
   "dementia care nights" returning three people whose own words differ,
   beside the list.
4. **Profile checks:** the AI score, timeline and CV check, said plainly,
   with a line naming OpenAI.
5. **Records and consent**, then the **close**.

No proof section, logo or figure: no client uses it yet, and nothing on the
page implies one does. Left off because planned or unreleased: one-click
apply from the pool, sending a job to members, saved searches, the personal
dashboard, company stories, "recommend a friend". It is in the header (after
Aplify Apply), the footer and `sitemap.xml`.

## Home v2 (`/v2`, 15 Dec 2026)

A second version of Home, kept beside the first (Stephen: "on a new v2 of
the page, I want to keep where we are up to"). `/` is untouched. v2 is
`src/views/crisp/v2/`, noindexed and not in `sitemap.xml`; every section
under the hero is Home's own component, so Home's changes carry into it.

The difference is the hero, where the demo is the focus (second pass,
Stephen: "bigger and more engaging... the demo should be the obvious
focus"). Every competitor shows a screenshot of a form; Aplify sells a form
people finish, so this one can be finished.

- **Headline** at full display size, top left, held to 1040px so it sets on
  three lines and its two short lines leave the right of the screen free.
- **`LiveApply`** is the top half of a large phone (a dark frame, rounded
  top, flat foot) rising from the hero's bottom-right corner into that
  space: 448px wide, 512px from 1536px up. It speaks at statement size, one
  thing at a time, with 56px buttons, the largest on the page. No job title
  on it.
- **It opens on a job search, not the form** (third pass: "there's a
  danger we look like that's all we do"). Step 1 of 6 is "Jobs near you.":
  three jobs nearest first, and a Car / Bus / On foot switch that re-orders
  them. Tapping a job opens its page. The status reads "Try me",
  and the clock starts on the first tap, so the last screen says "Found a
  job and applied in N seconds." Six bars and one line ("Step 3 of 6 ·
  Questions") replace the row of step labels, which don't fit a phone.
- **A job page sits between the search and the form** (fourth pass). Step 2
  of 6 is the job's own page: title, place and travel time, hours, the pay
  up front, a short summary, "Apply now" and "Back to jobs". It is what
  Aplify's job clean-up produces. Pay is illustrative.
- **Screens use the phone's whole height** (fifth pass: "use available
  height"). What a screen says sits at the top; what you tap sits at the
  foot, 32px above the phone's cut-off edge. The CV drop zone and the
  thank-you fill the space between.
- **The job description is fuller, and fades.** Each job now has a summary,
  "What you'll do" and "What you get". The description takes the height
  left between the pay and the Apply button and fades out at its foot when
  there isn't room; its own bottom padding is as deep as the fade, so when
  it all fits nothing is faded. Nothing scrolls.
- Because screens adapt, the hero's floor drops to 640px
  (`--raw-crisp-hero-min`) and on a 720px-high window every button is above
  the fold. Below 1280px the phone is a fixed 656px tall, so it doesn't
  change height from step to step.
- **A pointing finger bobs beside "Try me"** (lucide `Pointer`, turned to
  point down) until the first tap, then stops for good. It is a looping
  spring, not a keyframe, and never starts under reduced motion.
- **The phone sits higher**: 80px down, not 208. It stands beside the
  headline, whose longest line ends short of it.
- **The headline floats** midway between the header and the copy, not
  against the top.
- **Copy and buttons** bottom left. **Logos** move under the fold, into a
  strip after the hero.
- Below 1280px the three stack (headline, copy, phone), because the
  headline's short lines would run under the phone.

- Start, three yes/no questions (a "no" shows the kind "not suitable" page),
  an optional first name, a sample CV, then a thank-you with **how long it
  took them**, timed from the first tap.
- Nothing leaves the browser: it is not a `<form>`, nothing is posted, no
  file picker opens. It says so before the first tap and after the last
  (V2_HANDOVER §6.7). Copy in `data/content/crisp-v2.ts`.
- Real buttons and a labelled input, an `aria-live` region for the step
  changes, and no looping motion, because the visitor drives it.

## Motion

- All reveals are the shared `Reveal` presets (springs).
- Headings are **static**, not the text engine, so they can sit at 1.02
  leading. Anything moved onto the text engine must go to 1.1 (rule 3).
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
- The nav links point at sections of Home until the remaining three product
  pages exist (Aplify Apply has its own); the footer lists those as plain
  text.
- **AI and people.** The Talent pool page says the AI reads profiles there;
  the Bible's line elsewhere is "works on adverts, not on people". One
  agreed wording is needed (Stephen and Lee).
- Home's close and Aplify Apply's close both open on "How many people start
  your application". The sitemap gives that line to Aplify Apply; Home's
  needs a different one, and the sitemap's own suggestion for Home repeats
  the hero.

## Related

[[design-system]] · [[animation-system]] · [[signals-option]]
