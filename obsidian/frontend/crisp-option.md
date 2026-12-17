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

Update, 17 Dec 2026: no page may imply an ATS is required. The Home hero
says "between your jobs and the people looking for them", and "Keep the
ATS." became "Keep what you run." on Home and Platform. The ATS as the
thing candidates abandon still stands.

## Home is the overview (17 Dec 2026)

Stephen: Home was "focusing too much in on Aplify Apply. It's the whole
experience." Home is the one-stop overview of everything Aplify does; the
other pages hold the detail. Order: hero, logos, the completion problem
(which covers the whole journey, not only the form), "What Aplify does"
(one sentence and the five stages in one frame, each linking down), then a
chapter per stage in journey order, each problem first with a link to its
page, then proof, ATS and close. Chapters reuse the inner pages' own scenes
so a visitor recognises the page they land on. Anything that is only about
the application (the race) lives on Aplify Apply, not Home.

## Scenes: the pattern (17 Dec 2026)

Stephen approved Home's job search scene and said every animation from now
on follows it. The pattern:

- The product being used, in one self-playing take on a loop (10 to 15
  seconds), only while on screen. Not a still, and not a phone sat there.
- A camera. Push in on the part being filled in, far enough (about 1.5x)
  that it bleeds off the card; pull back for the result.
- Things are typed, picked and filled in; results arrive first to last
  (`useArrive`).
- The card is the device: the scene runs edge to edge in the chapter's
  card, taller than the copy beside it, and is not drawn as a phone or a
  browser. Light scene: one grey hairline. Dark scene (navy, with
  `crisp-accent-light` / `crisp-outcome-light`): no border.
- Mix dark and light so the scenes do not all look alike. Forms stay on
  white.
- Lay a scene out after the real product screen, but copy only the layout:
  invent every name, figure and client. Never draw UI the product does not
  have.
- One self-contained file per scene (`views/crisp/home-*.tsx`), so any can
  be swapped for an animation crafted elsewhere.

## The race (17 Dec 2026)

Home's "Where it goes wrong" section is one animated comparison, not two
grids: `CrispRace` (`views/crisp/race.tsx`). It took three cuts the same
day, and the first two are the lesson:

1. Two hairline tracks on open white: "weak, floaty and plonked".
2. The same on the deep sweep panel with drawn tiles: "cheap" and "messy",
   and the gradient is wanted for the callouts further down Home.
3. Kept: a white frame with one grey hairline, and zoomed in. Each lane is
   a window that follows its candidate, one stop in focus at a time, large,
   panning on a spring. The ATS window keeps moving and runs out into
   nothing; the Aplify window rests on a tick.

So: for a process, travel it, don't map it. Don't draw the whole journey
small. A step counter ("3 of 5") is allowed because the counts are real;
never add timings without approved figures. Tokens `--raw-crisp-race-tile`
and `--raw-crisp-race-gap`.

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

## The inner pages (redesigned 15 Dec 2026)

The first build of the six inner pages was rejected by Stephen: "no design
consideration at all... not just copy and paste the same bad styles across
every section... you need to really consider every section of every page",
and then, of the first redesign, "you're still not considering the page
holistically as a user experience". Every section had been the same shape
(an 80px heading, a paragraph, then a grid of icon cards or a small window
beside a bulleted list). They were rebuilt on these rules, taken from how
Productboard, Tailwind, Microsoft Clarity, Balsamiq and Graphite compose
feature sections:

1. **One idea a section**, said in a heading at 30 to 48px
   (`text-crisp-section`) and at most one sentence. The 80px size is for the
   hero and the close only.
2. **One large piece of drawn product a section**, on a tinted stage. No
   walls of icon cards, no bullet lists.
3. **No two neighbours alike.** Each section has a different composition or
   ground from the ones beside it, so chapters can't run into each other.
4. **No loose text.** Every line belongs to the picture it explains (a note
   under its screen, a label in its card). Nothing is listed apart.
5. **One gradient a page at most**, used as the chapter break (`Statement`).
6. **Review the whole page zoomed out**, as one scroll, and on a phone,
   before it is shown.

**The secondary-page hero** (set on Get found, 15 Dec 2026, signed off and
rolled out the same day to Job search, Aplify Apply, Platform and Talent
pool): `StageHero layout="center"`. A headline can run to two rows, the
second in blue (`accent`), as on Get found: "Better jobs start / with better
data." The
label (caps), headline, one sentence and the Book a demo button are stacked
and centred, in a block 62% of the screen high so the headline has air. The
product follows on a whole grey stage, starting above the fold and running
past it. The centred button sits well clear of the one in the header, which
the old right-aligned one did not. No page uses `layout="left"` now; it stays in
`stage.tsx` in case one needs it.

**Eyebrows are caps** on the inner pages too (`EYEBROW` in `stage.tsx`):
they had drifted to sentence case.

**Get found's four channel sections** (15 Dec 2026, Stephen). "Where your
jobs go" was one section with a switch. It is now an index panel and a full
section each for Google for Jobs, organic search, AI search and job boards
(`src/views/crisp/found/channels.tsx`, anchors `#google-for-jobs`,
`#organic-search`, `#ai-search`, `#job-boards`). Three things are new here:

- **Problem before fix.** Each of the four says why the job is not found
  today (and why the ATS alone does not fix it) in a short paragraph, then
  three ruled points for what Aplify does, then one drawing. These sections
  are allowed to run longer than the one-sentence rule, because the fix
  means nothing until the problem is understood. The rest of the page keeps
  the short rule.
- **Platform marks.** Google, Bing, ChatGPT, Gemini and Perplexity marks sit
  beside the labels, in small white discs (`src/views/crisp/marks.tsx`,
  files in `public/assets/marks/`, from svgl.app). They are the platforms'
  own artwork, so their colours are not tokens. The panels beside them are
  still Aplify's own drawings: a mark is shown, a screen is never copied.
  This relaxes V2_HANDOVER 6.4 on Stephen's say.
- **Still no ranking promise.** The copy says what Google and assistants can
  read, never where a job will appear.

The job board names in the feed drawing are placeholders. The hero's section
no longer has bottom padding: the next section brings the gap, so hero and
next section sit one section-space apart, not two.

**Job search, deepened the same way** (15 Dec 2026). Three sections were
added, each problem first, using the shared `Brief` block in `stage.tsx`
(label, heading, a short paragraph on what goes wrong today, three ruled
points; Get found's channels use it too): the problem (the ATS's keyword
search against Aplify's, drawn as the same search twice), list, grid or map
(a working switch), and the job page and closed jobs. Campaign's sentence
now states its problem. Events moved to copy left on a grey band so no two
neighbours share a shape. The problem paragraphs are the Bible's "The
problem it solves", close to verbatim.

**Aplify Apply, deepened the same way** (15 Dec 2026). "Questions first"
and "Into your dashboard" now use `Brief` (problem, then points), and a new
"Your form" section shows a form being built: six fields, one conditional.
The four reasons band now carries its sentence. The problem paragraphs here
are written for the site from the Bible's facts, not the Bible's words.

**Platform, deepened the same way** (15 Dec 2026). A new dashboard section
(four headline figures and one person's timeline), and the two side-by-side
tiles for emails and sources became two full `Brief` sections, candidate
emails and reporting, each problem first in the Bible's words. Distance in
the hero table is now the dashboard's own bands (Local, Nearby, Further
out), not miles. Reporting never claims cost per hire.

**Talent pool, deepened the same way** (15 Dec 2026), which completes the
five inner pages. A problem section after the hero ("What happens to the
good people you don't hire?", the Bible's wording, drawn as the same
applicants without a pool and with one, no figures), the weekly email as a
`Brief`, and a new "Search for the person, not the keyword" section showing
a job and the people in the pool who fit. Profile checks was left as it
was: whether the site mentions scoring is still an open decision.

**Platform marks on Home** (15 Dec 2026). The "Get found" tab of How it
works carries the same marks as the Get found page: on the tab card (from
`sm` up) and, with a "Sent to" label and a link to `/get-found`, in its
panel. Data is `crispHow.tabs[0].sent` in `crisp.ts`.

**Get found, reordered** (15 Dec 2026, Stephen). Where the jobs go comes
first: the hero's picture is now the four ways in as one panel of quick
links with the platforms' marks (`StageHero bare` + `ChannelStrip`), not the
before-and-after drawing. The four channel sections follow straight away.
The before-and-after drawing opens the second half of the page on a grey
band ("One clean job, before it goes anywhere"), then the gradient, then the
import.

**Tall stages** (`Stage tall`, token `--raw-crisp-stage-tall`, 45rem). A
stage beside a `Brief` is at least 720px high from `lg`, a little taller
than it is wide, so the copy is never the taller of the two. `Stage` also
has a `white` tone for a stage that sits on the grey band. On Get found
first, then rolled out the same day to every stage beside a `Brief` on Job
search, Aplify Apply, Platform and Talent pool.

**Drawings, not text in a box** (15 Dec 2026, Stephen). Where a drawing
stands for something a person would recognise, draw that thing. AI search
on Get found is now a chat (`AskScene` in `found/scenes.tsx`): the question,
a "reading job pages" beat, the answer, then the job with its facts and
source, arriving in turn on the scene loop, with the assistants' marks in
its header. It is Aplify's own chat, not a copy of anyone's screen, and it
says underneath that nobody can promise the answer. The hero's four-link
panel is white, ruled into four, with a round arrow that fills on hover.

**Get found: "What you might find" under Google for Jobs** (15 Dec 2026,
Stephen: show the problem and what it costs the client). A second section
on the same grey band (`GoogleSeen`, copy `foundSeen`): three listings
drawn as a results list, numbered, and the same numbers beside it. Someone
else's fuller listing above yours; yours there through a job board, whose
apply leads to the long ATS form; a closed job still listed. It makes NO
ranking claim: it says what the other listing shows, never that missing
facts are why yours is lower. The job board point rests on the Bible's
Indeed module plus one observed case, not a measured figure. Organic search
and job boards swapped sides so the run still alternates.

**Ask Aplify** (15 Dec 2026). A pill beside Book a demo opens a full-screen
overlay (`src/views/crisp/ask/`, mounted once in the shell) that dissolves
in on a spring, as Book a demo does, over a faint blue and violet light
(`--crisp-glow`). Nothing is framed: a large title, one fully rounded
question box that grows on focus (a spring on its width) with the brand
gradient as a soft halo behind it, the starter questions as open pills, and
an answer laid out like a section of the site
(headline, a sentence or two, one approved proof as a violet figure, ruled
points, links, Book a demo). It is a search, not a chat. The answer comes
from `app/api/ask`; see the ADR in [[decisions-log]] for how it is kept to
what Aplify may say. UI words are in `crisp-ask.ts`.

**Book a demo, restyled** (15 Dec 2026). The CRISP shell now mounts
`src/views/crisp/book-demo.tsx` (`CrispBookDemo`), a copy of the Aurora
form in the CRISP look: same seven screens, same spring motion (overlay
dissolve, steps out then in, cascade, drawn tick), on the ground and faint
glow Ask Aplify uses, with fully rounded bordered fields, the brand
gradient as the focus halo and progress line, blue for action and violet
for the tick. The Aurora original (`views/site/book-demo.tsx`) is untouched
and still serves `/classic` and the styleguide. Words come from
`crisp-demo-form.ts`, which overrides only the topic names. Submission is
still not wired, and "within one working day" is still unconfirmed.

The building blocks are in `src/views/crisp/stage.tsx`: `Intro` (how a
section speaks), `Stage` (the tinted panel), `StageHero` (headline, then the
product rising out of a grey stage), `Statement` (the gradient chapter),
`Steps` (a real sequence on a line) and `Spec` (a spec sheet of label and
value). `ui.tsx` has `Chrome` and `Segments`. `sections.tsx` keeps only
`CloseBand`.

| Page | Hero | Then |
|---|---|---|
| **Job search** | The search on a map; a travel switch re-orders it | Gradient: one job, three journey times · campaign flow with a note under each screen · a page mock with tabs · an event ticket · a brand switch |
| **Get found** | One job before and after, lighting field by field | Gradient: what Aplify Intelligence never does · last night's import in three figures · one clean job with a switch for Google, AI search and job boards |
| **Platform** | The applications list | The Cygnet quote in type alone · gradient: keep your ATS, as a three-node line · an email tile and a sources tile · security as a spec sheet · getting started as steps |
| **Aplify Apply** | The ATS way fading out beside the phone that finishes | Four reasons as tabs, one large drawing each · the "not suitable" page · gradient: Brandon Trust and the cost example · the dashboard record · with it and without it |
| **Talent pool** | The pool's search | Joining as four steps · the weekly email · one profile with its score and reasons · records as a spec sheet. No gradient, no proof |
| **Book a demo** | The ask, beside what happens next as three steps | Five questions set large |

Google for Jobs, AI search and job boards are one section on Get found, not
three: they are one idea (where the clean job goes) seen three ways.

The header links the five product pages; the footer links them plus Book a
demo and Security. `sitemap.xml` lists all six. Still to do: the header has
no menu below 768px, so on a phone the pages are reached from the footer.

## Home v2 (now the home page at `/`, 15 Dec 2026)

Stephen made v2 the home page on 15 Dec 2026. `/` renders
`CrispHomeV2View`; the first Home is kept at `/v1`, noindexed, for
comparison; `/v2` no longer exists. What follows was written while it was
still a side-by-side option.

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
- The nav links now go to the five product pages. Privacy notice, Cookies
  and Terms are still plain text in the footer.
- **AI and people.** The Talent pool page says the AI reads profiles there;
  the Bible's line elsewhere is "works on adverts, not on people". One
  agreed wording is needed (Stephen and Lee).
- Home's close and Aplify Apply's close both open on "How many people start
  your application". The sitemap gives that line to Aplify Apply; Home's
  needs a different one, and the sitemap's own suggestion for Home repeats
  the hero.

## Related

[[design-system]] · [[animation-system]] · [[signals-option]]
