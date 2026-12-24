---
tags: [frontend, creative]
updated: 2026-12-23
---

# The creative library (`/creative`)

Every social advert for Aplify in one place, for the team. Started 23 Dec 2026
after Stephen saw the page a colleague built for a client's campaign: that one
is a nine-page proposal; this one is a library, sorted by what each advert
sells. Open while it is being built, `noindex`, unlinked. See
[[changelog]] (2026-12-23) and [[decisions-log]] ADR-0038.

## Where it lives

```
src/data/content/crisp-creative.ts     Every advert, the six parts, the films list, the page's words
src/data/content/creative-exports.json The PNGs that exist (written by the export script)
src/views/crisp/creative/index.tsx     The page, and the one-advert frame view
src/views/crisp/creative/board.tsx     The two controls and the grid (client)
src/views/crisp/creative/carousel.tsx  A carousel as a sponsored post in a phone
src/views/crisp/creative/lightbox.tsx  An advert opened large, with its words and downloads
src/views/crisp/creative/parts.tsx     The copy button, the post copy block, the download link
src/views/crisp/creative/ad.tsx        Draws one advert from its data
src/views/crisp/creative/scenes.tsx    The drawn product inside a product advert
src/app/creative/                      /creative, /creative/frame/[id] (one advert) and /creative/print/[id] (a carousel, a card a page)
src/app/api/creative/route.ts          The export script's file list
scripts/export-creative.mjs            Saves every advert as a PNG (carousels as PDF and JPEGs)
scripts/export-video.mjs               Films every moving advert as an MP4
scripts/cutout.html                    Cuts a generated picture off its flat background
public/assets/creative/                The PNGs
```

## Adding an advert

Add an entry to `creatives` in `crisp-creative.ts`. Give it a `usp` (which of
the six parts it sells), a `title`, a one-line `brief`, a `post` (the words to
go with it: our tone, as it would run paid) and an `ad`:

- `line`: `setup` sentences (grey) and `punch` sentences (ink), one a line.
  Size is chosen from the length. `ground` is white, band, azure or night;
  keep night rare ([[crisp-option]]: little black).
- `product`: `headline`, `sub` and a `scene` from `scenes.tsx`.
- A carousel has `slides`, each a `line` (with `bare: true` to drop the
  sign-off on inner cards) or a `swap`.

- `image`: a one-liner with a picture. `image.fit` is `cutout` (transparent
  PNG, lower right corner, on a flat ground), `photo` (fills the foot or
  the right half; `focus` is the CSS object-position to keep in view) or
  `cover` (the photograph is the whole card and the words sit on a blurred
  panel down the left, across the top on a story; generate it portrait with
  the person in the right half; `focusIn` sets the crop for one shape).

- `cta` (on a `line` or `image`): a button drawn in the advert, two or three
  words saying what a click gets you ("Try the search"). Not every advert
  needs one; the platforms add their own under an advert.

Words never leave a widow: `tie()` in `ad.tsx` handles every line, so do not
add non-breaking spaces by hand unless a particular break reads badly. When a
picture is replaced, give the file a NEW name: `next/image` caches by path.

`from` records whose line it is: `notes` (Stephen's), `site` (approved copy
re-used) or `new`. The site's copy rules apply: "Aplify Intelligence", never
"AI"; no ATS named; approved figures only.

## How an advert scales

An advert is never an image in the page and never CSS-transformed. `.ad` is a
size container; inside it Tailwind's spacing step is re-pointed to
`--raw-ad-unit` (4px on a 1080 artboard, as `cqmin`), so `p-18` is 72 artboard
pixels at any display size. Type uses `text-ad-*`, corners `rounded-ad-*`,
rules `border-ad`. **A rem utility (`text-crisp-*`, `rounded-crisp-*`) inside
an advert will not scale: do not use one.**

A scene takes `tall` (0 square or landscape, 1 portrait, 2 story) and shows
more rows on a taller card, so the card always runs off the foot. A story's
padding keeps words clear of the top and bottom, where the apps put controls.

## Moving adverts

`<Ad moving />` plays the advert in. It runs through a number of beats
(`motion.tsx`), then holds complete and starts again, only while on screen.
Give each new piece a beat: wrap it in `<Rise at={n}>`, or use `<Grow>` for
a bar, `<Typed>` for a field being filled. A scene's beats start at `FIRST`
(`scenes.tsx`). Still is every beat at once, and is what the export saves.
A story always moves.

Use the declarative `useSpring({ ... })` form. `useSpring(() => ...)` with
`api.start` does not move values in this project.

## Exporting

```
npm run build && npm run start -- -p 3200
CREATIVE_URL=http://localhost:3200 node scripts/export-creative.mjs
```

Statics become PNGs in four shapes. A carousel, in square and 4:5, becomes a
PDF (how LinkedIn takes one), a JPEG a card and a zip of the JPEGs. Then build
again, so the page picks up the new list. An optional argument
exports only files whose name starts with it (`apply-`). Use a production
build: the dev server has served stale pages in this folder.

## Pictures

Generated with Codex's image tool, which runs on Stephen's ChatGPT login (no
API key) and counts against that plan, so generate deliberately:

```
codex exec -s workspace-write --skip-git-repo-check "Use your built-in image generation tool to generate ONE image and save it in the current directory as name.png. ..."
```

Ask for a square, no text or logos, and the subject low and to the right with
empty space above and to the left. Three looks are approved (Stephen, 23 Dec
2026): a studio shot on the light grey, a lifelike photograph in a real place,
and a black-and-white halftone cut-out on flat azure `#2e67ff`. For photographs
he wants higher fidelity: name a full-frame camera and a prime lens, natural
skin texture, and "not CGI".

A cut-out's blue never quite matches the token, so remove it:
`scripts/cutout.html` (its header has the command) writes a transparent PNG.
Save pictures to `public/assets/creative-art/` (JPEG for photographs).

## Exporting video

```
node scripts/export-video.mjs               every static advert, three shapes
node scripts/export-video.mjs apply-        only files starting "apply-"
node scripts/export-video.mjs "" story      only the reel shape
```

It skips films that are already there, so a long run can be stopped and
picked up; `FORCE=1` films everything again (do that after changing an
advert). The full set of 84 takes about 20 minutes.

Same needs as the still export (production build running, Chrome), plus
ffmpeg, which it finds on the PATH or inside `video/node_modules`. Then build
again. The script's header explains how it films: it replaces the page's
clock and steps it frame by frame, so anything new that moves on
`setTimeout`, `setInterval`, `requestAnimationFrame` or a spring is filmed
exactly. Anything driven by CSS transitions is NOT on that clock: a colour
change on token timing will simply snap in the film, which is fine, but do
not build real motion that way (hard rule 1 says the same).

A film is one loop, from the empty card to the held finished advert. Its
length is the advert's beats: about 6 seconds for a one-liner, 14 for a
product advert.

## Not built yet

A password (the plan is the `/insights` pattern with its own variable), the
films themselves, client testimonials, and a status
per advert (draft, approved, live).

## Two traps

- An advert inside a `<button>` inherits `text-align: center`; `Ad` sets
  `text-left` on its root for that reason.
- The site's smooth scroll (Lenis, in the root layout) takes every wheel
  event, so a box that scrolls inside the page does not move. The page's
  root carries `data-lenis-prevent`, which hands scrolling back to the
  browser for the whole page (Stephen, 23 Dec 2026: no smooth scroll here).
- The lightbox `<dialog>` must not carry the `crisp` class (it sets a white
  ground over the dimmed page).

## The brief at the top (24 Dec 2026)

The top of `/creative` is a sentence with three tick lists (`picker.tsx`):
"I want to post about [part of Aplify] for [audience] to [message]". Nothing
ticked in a list means no limit from it. Under it sits the view row (shape,
kind, still or moving), drawn by `Choice` in `board.tsx`.

- Every advert in `crisp-creative.ts` carries `audience` (recruiter, leader,
  candidate) and `message` (found, search, quick, more, budget, admin, know,
  keep). The lists are `creativeAudiences` and `creativeMessages`. A new
  advert must be tagged; the type requires it.
- Each card prints its fit: "For recruiters and HR leaders: get more
  applications."
- A part with nothing that fits is not drawn. The jump links are gone; the
  part list replaces them.
- `launch` is a part like the others ("Launch comms"), listed first, with
  twelve first-pass adverts. No downloads exist for them yet: nothing is
  exported before Stephen signs the creative off.

## Big headlines (24 Dec 2026)

A fifth drawing, `big` (`BigAd`, drawn by `Big` in `ad.tsx`): a headline
with the card to itself, for the Launch comms showstoppers. Lines are broken
by hand in the data (`lines`, and `wide` for landscape); the first `soft`
lines are in the quieter tone. The size is worked out from the longest line
and the number of lines against `BIG_ROOM`, so it is set in `cqw` by inline
style, not a type token. In Moving each line lands with `Slam` (`motion.tsx`):
a little large, settling to size.

### Kinetic headlines

A `big` advert with `frames` is kinetic. Moving, each frame has the card to
itself for a beat (`Thrown` in `ad.tsx`): thrown in from small, held, then
grown out through the screen as the next arrives. A frame in asterisks is
the loud one: capitals, weight morphing to 900, tilted and wobbling as it
lands, held for two beats on the `flash` ground. Then the frames settle into
`lines`, where the same asterisks mark the loud word. Still is the settled
headline. First tried on `launch-next-big` (24 Dec 2026); the other
showstoppers wait on Stephen's view of the format.

Second pass the same day: frames are objects (`KineticFrame`), each with its
own `in` and `out` move (`KineticMove`: left, right, up, down, near, far),
optional `beats`, `size` (over 1 runs off the card) and `drift` (a pan while
it is on). Matching moves on neighbours make a push. `OFF` in `ad.tsx` holds
where each move starts or ends.
