/**
 * The creative library (`/creative`, started 23 Dec 2026): every social
 * advert for Aplify, sorted by the part of Aplify it sells.
 *
 * Six parts, in Home's order: the five cards of "What Aplify does", then
 * Aplify Intelligence. Each advert is DATA here and is drawn by
 * `views/crisp/creative/ad.tsx`, so a change of wording is one edit and a
 * fresh export, in all four shapes at once.
 *
 * Two kinds of advert so far:
 *   product   a headline, a line under it and one large piece of drawn
 *             product. Plain and matter of fact.
 *   line      one or two sentences and nothing else. The first sentence
 *             sets it up (grey), the last lands it (ink). Most of these
 *             started in Stephen's notes of 22 Dec 2026; `from` says which
 *             are his lines and which were written to extend a series.
 *
 * The site's copy rules bind here too (see `crisp.ts`): "Aplify
 * Intelligence", never "AI"; no ATS is named; no "Illustrative" labels.
 * The Brandon Trust figures are the approved ones, re-used from Home.
 *
 * Strings are NOT passed through `unwidow()`: an advert is narrow, and a
 * tied pair of long words can overflow it. Headlines are balanced instead.
 */
import { crispProof } from "@/data/content/crisp";
import { intelHero } from "@/data/content/crisp-intel";

export type UspId = "launch" | "found" | "search" | "apply" | "platform" | "talent" | "intel";
/** Who a post is meant to land with. "candidate" is the applicant's side of the story. */
export type AudienceId = "recruiter" | "leader" | "candidate";
/** What the post is arguing for: the outcome, not the feature. */
export type MessageId = "found" | "search" | "quick" | "more" | "budget" | "admin" | "know" | "keep";
export type AdFormat = "square" | "portrait" | "story" | "landscape";
export type AdGround = "white" | "band" | "azure" | "night";
export type SceneId = "found" | "assistant" | "search" | "apply" | "proof" | "platform" | "talent" | "intel";

/** The four shapes, at the size each is exported. */
export const adFormats: Record<AdFormat, { label: string; ratio: string; width: number; height: number }> = {
  square: { label: "Square", ratio: "1:1", width: 1080, height: 1080 },
  portrait: { label: "Portrait", ratio: "4:5", width: 1080, height: 1350 },
  story: { label: "Story", ratio: "9:16", width: 1080, height: 1920 },
  landscape: { label: "Landscape", ratio: "1.91:1", width: 1200, height: 628 },
};
export const adFormatIds = Object.keys(adFormats) as AdFormat[];

/**
 * Launch comms, then the six parts. `brand` and `endline` are the sign-off at the foot of a
 * one-liner ("Aplify Apply. Applying made simple.", which is Stephen's).
 */
export const creativeUsps: readonly { id: UspId; name: string; note: string; brand: string; endline: string }[] = [
  {
    id: "launch",
    name: "Launch comms",
    note: "Announcing Aplify on LinkedIn. Some in the website’s voice, some cheekier.",
    brand: "Aplify.",
    endline: "The recruitment experience candidates actually finish.",
  },
  {
    id: "found",
    name: "Get found",
    note: "Search engines, Google for Jobs, AI search and the job boards.",
    brand: "Aplify.",
    endline: "Your jobs, found wherever people look.",
  },
  {
    id: "search",
    name: "Job search",
    note: "A search people can use, nearest first.",
    brand: "Aplify job search.",
    endline: "Nearest first, on your own site.",
  },
  {
    id: "apply",
    name: "Aplify Apply",
    note: "The application people finish.",
    brand: "Aplify Apply.",
    endline: "Applying made simple.",
  },
  {
    id: "platform",
    name: "Platform",
    note: "Every application in one dashboard, with where it came from.",
    brand: "The Aplify dashboard.",
    endline: "Every application, and where it came from.",
  },
  {
    id: "talent",
    name: "Talent pool",
    note: "The people who want to work for you, kept for next time.",
    brand: "The Aplify talent pool.",
    endline: "The people who want to work for you, kept.",
  },
  {
    id: "intel",
    name: "Aplify Intelligence",
    note: "Every job tidied before anyone sees it.",
    brand: "Aplify Intelligence.",
    endline: "Every job tidied before anyone sees it.",
  },
];

/**
 * The two ways to choose an advert besides its part of Aplify (Stephen,
 * 24 Dec 2026): who the post should land with, and what it argues for.
 * Someone posting today picks a part, an audience and a message, and gets
 * the adverts that fit. `short` reads inside a sentence.
 */
export const creativeAudiences: readonly { id: AudienceId; label: string; short: string; note: string }[] = [
  { id: "recruiter", label: "Recruiters", short: "recruiters", note: "The people doing the hiring day to day." },
  { id: "leader", label: "HR leaders", short: "HR leaders", note: "Budget, results and how the team spends its time." },
  { id: "candidate", label: "Candidates", short: "candidates", note: "How it is better for the person applying." },
];
export const creativeMessages: readonly { id: MessageId; label: string; short: string }[] = [
  { id: "found", label: "Get your jobs found", short: "get your jobs found" },
  { id: "search", label: "Help people find the right job", short: "help people find the right job" },
  { id: "quick", label: "Make applying quicker", short: "make applying quicker" },
  { id: "more", label: "Get more applications", short: "get more applications" },
  { id: "budget", label: "Make the budget go further", short: "make the budget go further" },
  { id: "admin", label: "Save the team time", short: "save the team time" },
  { id: "know", label: "Know what is working", short: "know what is working" },
  { id: "keep", label: "Keep good candidates", short: "keep good candidates" },
];

export interface LineAd {
  kind: "line";
  ground: AdGround;
  /** The sentences that set it up, one a line, in the quieter tone. */
  setup?: readonly string[];
  /** The sentences that land it, one a line. */
  punch: readonly string[];
  /** Leaves the sign-off out, for a carousel's inner cards. */
  bare?: boolean;
  /**
   * A search box over the line, typing these one after another: what people
   * really search for, set against what the line says nobody does.
   */
  search?: readonly string[];
  /** A button drawn in the advert: what a click gets you, in two or three words. */
  cta?: string;
}
export interface ProductAd {
  kind: "product";
  ground: "band" | "azure";
  headline: string;
  sub: string;
  scene: SceneId;
}
/**
 * A one-liner with a picture. Pictures are generated (Codex's image tool,
 * from 23 Dec 2026) and kept in `public/assets/creative-art/`, square.
 * Three looks are in use (Stephen, 23 Dec 2026):
 *   cutout  a halftone cut-out pasted on flat azure, or a studio shot on
 *           the grey. Its background is removed (`scripts/cutout.html`),
 *           so the file is a transparent PNG that sits in the card's lower
 *           right corner on the card's own ground.
 *   photo   a lifelike photograph in a real place. It fills the foot of a
 *           tall card and the right half of a square or landscape one,
 *           edge to edge. `focus` is the part to keep in view when a shape
 *           crops it (a CSS object-position).
 *   collage several cut-outs that arrive one after another between the
 *           set-up and the punch line: `pieces` first, small, then `src`,
 *           the large one. For a line that lists things. Generate each
 *           centred and filling its frame, and keep the orange scrap to
 *           one of them.
 *   cover   a photograph as the whole card, with the words on a blurred,
 *           darkened panel over it (Stephen, 23 Dec 2026: "a full
 *           background image and some blur behind the text"). Generate it
 *           portrait, with the person in the right half and nothing that
 *           matters on the left, where the words go (across the top on a
 *           story, where the picture is set lower to make room). The
 *           ground is ignored: type is white.
 */
export interface ImageAd {
  kind: "image";
  ground: AdGround;
  setup?: readonly string[];
  punch: readonly string[];
  /** A button drawn in the advert: what a click gets you, in two or three words. */
  cta?: string;
  /**
   * `small` draws a cut-out a size down on a square card, for a picture
   * whose top left would otherwise run into the words or the button.
   */
  image: {
    src: string;
    fit: "cutout" | "photo" | "cover" | "collage";
    /** For `collage`: the smaller cut-outs, in the order they arrive, before `src`. */
    pieces?: readonly string[];
    focus?: string;
    /** The part to keep in view in one shape, where it differs from `focus`. */
    focusIn?: Partial<Record<AdFormat, string>>;
    /** For `cover`: slides the picture right by this many hundredths of the card, to clear the words. */
    nudge?: number;
    small?: boolean;
  };
}
/** One field of a job, as it arrived and as people see it. A carousel card. */
export interface SwapAd {
  kind: "swap";
  field: string;
  raw: string;
  clean: string;
}
/**
 * A showstopper (Stephen, 24 Dec 2026: "big headlines, almost like an
 * animated movie"): a headline with the card to itself, as large as it will
 * go. `lines` are broken by hand; `wide` is the same headline broken for a
 * landscape card. The first `soft` lines are in the quieter tone.
 */
export interface BigAd {
  kind: "big";
  ground: AdGround;
  lines: readonly string[];
  wide?: readonly string[];
  soft?: number;
  softWide?: number;
  /**
   * Makes it kinetic (Stephen, 24 Dec 2026: "more motion graphic... I just
   * want impact"). Moving, the headline is first thrown at the screen a
   * piece at a time, each with the card to itself and its own way on and
   * off, and only then settles into `lines`. Asterisks mark the loud word
   * inside `lines`. Still, it is the settled headline.
   */
  frames?: readonly KineticFrame[];
  flash?: AdGround;
}
/**
 * How a kinetic piece comes on or goes off (Stephen, 24 Dec 2026: "the
 * text can move off screen, move on screen... zoom in and out"):
 *   left, right, up, down   it travels on from, or off past, that edge
 *   near                    it comes from, or leaves, far too large: a zoom
 *                           through the camera
 *   far                     it comes from, or shrinks away to, a point
 * Give neighbours matching moves (one out `left`, the next in `right`) and
 * the second pushes the first off.
 */
export type KineticMove = "left" | "right" | "up" | "down" | "near" | "far";
export interface KineticFrame {
  text: string;
  /** Capitals at the heaviest weight, on the `flash` ground, with a wobble. */
  loud?: boolean;
  in?: KineticMove;
  out?: KineticMove;
  /** How many beats it has the screen. One by default, two for a loud one. */
  beats?: number;
  /** Times the size that would fit it on the card: over 1 and it runs off the edge. */
  size?: number;
  /** While it is on, it keeps travelling left by this many hundredths of the card: a pan. */
  drift?: number;
}
export type AdSpec = LineAd | ProductAd | SwapAd | ImageAd | BigAd;

interface Base {
  id: string;
  usp: UspId;
  /** Who it is for. */
  audience: readonly AudienceId[];
  /** What it argues for. */
  message: readonly MessageId[];
  /** The name it goes by in the library. */
  title: string;
  /** One line: what it is for. */
  brief: string;
  /**
   * Words to go with it: the post on LinkedIn, or the text above the advert
   * on Facebook and Instagram. Our tone, as it would run paid. Someone
   * posting it themselves is expected to make it their own.
   *
   * The FIRST paragraph is the opening: the part shown above the advert
   * before "see more". The rest is the full post. Paragraphs are split by
   * a blank line.
   */
  post: string;
  /** A run of adverts on one construction. */
  series?: string;
  /** Whose line it is: Stephen's notes, the website's approved copy, or written new for the library. */
  from: "notes" | "site" | "new";
}
export interface StaticCreative extends Base {
  type: "static";
  ad: AdSpec;
}
export interface CarouselCreative extends Base {
  type: "carousel";
  slides: readonly AdSpec[];
}
export type Creative = StaticCreative | CarouselCreative;

const SOME = "Some things";
const HONEST = "Be honest";
const NOBODY = "Nobody";

/** Undoes `unwidow()`'s tie on a string borrowed from the site. */
const loose = (text: string) => text.replace(/\u00a0/g, " ");

const field = (name: string): SwapAd => {
  const f = intelHero.fields.find((x) => x.field === name);
  if (!f) throw new Error(`No field called ${name}`);
  return { kind: "swap", field: loose(f.field), raw: loose(f.raw), clean: loose(f.clean) } as const;
};

export const creatives: readonly Creative[] = [
  /* ── Launch comms (first pass, 24 Dec 2026) ─────────────────────────────── */
  /* The showstoppers: big headlines, not tied to any one part of the product. */
  {
    id: "launch-next-big",
    usp: "launch",
    audience: ["recruiter", "leader"],
    message: ["more"],
    type: "static",
    from: "new",
    title: "The next big thing",
    brief: "Showstopper: the announcement at full volume.",
    post: "The next big thing in recruitment is here.\n\nIt isn’t another job board, and it isn’t another system to log into. It’s the part everyone skipped: what happens after someone clicks on your job.\n\nAplify is live. Book a demo and see it on your own jobs.",
    ad: {
      kind: "big",
      ground: "night",
      lines: ["The next", "*big* thing in", "recruitment."],
      wide: ["The next *big* thing", "in recruitment."],
      frames: [
        { text: "The", in: "left", out: "up" },
        { text: "next", in: "down", out: "left" },
        { text: "big", loud: true, in: "near", out: "near", size: 1.3 },
        { text: "thing in", in: "far", out: "left" },
        { text: "recruitment.", in: "right", out: "left", size: 2.4, drift: 118, beats: 3 },
      ],
      flash: "azure",
    },
  },
  {
    id: "launch-changed",
    usp: "launch",
    audience: ["recruiter", "leader"],
    message: ["more"],
    type: "static",
    from: "new",
    title: "Recruitment just changed",
    brief: "Showstopper: three words and a full stop.",
    post: "Recruitment just changed.\n\nFor years, applying for a job has meant a keyword box, a wall of text and a form that wants a password. People put up with it because there was nothing better.\n\nNow there is. Aplify is live. Book a demo and see the difference.",
    ad: {
      kind: "big",
      ground: "azure",
      flash: "night",
      lines: ["Recruitment", "just", "*changed.*"],
      wide: ["Recruitment", "just *changed.*"],
      frames: [
        { text: "Recruitment", in: "right", out: "left", size: 2.2, drift: 105, beats: 2 },
        { text: "just", in: "far", out: "up" },
        { text: "changed.", in: "near", out: "near", loud: true },
      ],
    },
  },
  {
    id: "launch-coming-soon",
    usp: "launch",
    audience: ["recruiter", "leader", "candidate"],
    message: ["more", "quick"],
    type: "static",
    from: "new",
    title: "Coming soon to a careers site near you",
    brief: "Showstopper: the cinema line, for the run-up to launch.",
    post: "Coming soon to a careers site near you.\n\nA job search that works. A job page that answers the question. An application people finish.\n\nAplify is on its way. Follow us to see it first.",
    ad: {
      kind: "big",
      ground: "white",
      flash: "azure",
      lines: ["Coming *soon*", "to a careers", "site near you."],
      wide: ["Coming *soon* to a", "careers site near you."],
      frames: [
        { text: "Coming", in: "down", out: "up" },
        { text: "soon", in: "near", out: "near", loud: true },
        { text: "to a", in: "left", out: "left" },
        { text: "careers site", in: "right", out: "left", size: 2, drift: 100, beats: 2 },
        { text: "near you.", in: "far", out: "down" },
      ],
    },
  },
  {
    id: "launch-in-a-world",
    usp: "launch",
    audience: ["candidate", "recruiter"],
    message: ["quick"],
    type: "static",
    from: "new",
    title: "In a world",
    brief: "Showstopper, and cheeky: the film trailer voice, turned on the account wall.",
    post: "In a world where every job wants a password, one company said no.\n\nRead it in the trailer voice. It works better.\n\nAplify is live: apply on the site you’re already on, with no account and no redirect. Book a demo and try it as a candidate would.",
    ad: {
      kind: "big",
      ground: "night",
      flash: "azure",
      soft: 3,
      softWide: 2,
      lines: ["In a world", "where every job", "wants a password,", "one company", "said *no.*"],
      wide: ["In a world where every", "job wants a password,", "one company said *no.*"],
      frames: [
        { text: "In a world", in: "far", out: "near", beats: 2 },
        { text: "where every job", in: "right", out: "left", size: 1.8, drift: 85, beats: 2 },
        { text: "wants a password,", in: "down", out: "up" },
        { text: "one company", in: "down", out: "left" },
        { text: "said", in: "right", out: "far" },
        { text: "no.", in: "near", out: "near", loud: true },
      ],
    },
  },
  {
    id: "launch-wait-over",
    usp: "launch",
    audience: ["recruiter", "leader", "candidate"],
    message: ["quick"],
    type: "static",
    from: "new",
    title: "The wait is over",
    brief: "Showstopper: launch day, in four words.",
    post: "The wait is over.\n\nFor us, because Aplify is live today. For your candidates, because applying no longer means waiting for a confirmation email before the first question.\n\nBook a demo and see how quick it is.",
    ad: {
      kind: "big",
      ground: "band",
      flash: "azure",
      lines: ["The wait", "is *over.*"],
      wide: ["The wait is *over.*"],
      frames: [
        { text: "The", in: "left", out: "up" },
        { text: "wait", in: "far", out: "near", beats: 3 },
        { text: "is", in: "down", out: "left" },
        { text: "over.", in: "near", out: "near", loud: true },
      ],
    },
  },
  {
    id: "launch-never-same",
    usp: "launch",
    audience: ["recruiter", "leader"],
    message: ["more"],
    type: "static",
    from: "new",
    title: "Hiring will never feel the same",
    brief: "Showstopper: the promise, said big.",
    post: "Hiring will never feel the same.\n\nNot for the people applying, who get a search that works and a form they can finish. Not for the team, who get every application in one place with where it came from.\n\nAplify is live. Book a demo.",
    ad: {
      kind: "big",
      ground: "azure",
      flash: "night",
      lines: ["Hiring", "will *never*", "feel the", "same."],
      wide: ["Hiring will *never*", "feel the same."],
      frames: [
        { text: "Hiring", in: "left", out: "up" },
        { text: "will", in: "down", out: "left" },
        { text: "never", in: "near", out: "near", loud: true },
        { text: "feel the", in: "far", out: "left" },
        { text: "same.", in: "right", out: "down" },
      ],
    },
  },
  {
    id: "launch-from-the-people",
    usp: "launch",
    audience: ["recruiter", "candidate"],
    message: ["quick"],
    type: "static",
    from: "new",
    title: "From the people who never finished one either",
    brief: "Showstopper, and cheeky: the film credit, as a confession.",
    post: "From the people who never finished an apply form either.\n\nWe’ve all done it. Got halfway, hit the bit that wanted a password with a symbol in it, and closed the tab.\n\nSo we built the application we’d finish ourselves. Aplify is live. Book a demo and have a go.",
    ad: {
      kind: "big",
      ground: "white",
      flash: "azure",
      soft: 1,
      softWide: 1,
      lines: ["From the people", "who never finished", "an apply form", "*either.*"],
      wide: ["From the people", "who never finished an", "apply form *either.*"],
      frames: [
        { text: "From the people", in: "down", out: "up", beats: 2 },
        { text: "who never finished", in: "right", out: "left", size: 1.8, drift: 90, beats: 2 },
        { text: "an apply form", in: "far", out: "near" },
        { text: "either.", in: "near", out: "near", loud: true },
      ],
    },
  },
  {
    id: "launch-big-news",
    usp: "launch",
    audience: ["recruiter", "leader"],
    message: ["more"],
    type: "static",
    from: "new",
    title: "Big news for anyone who hires anyone",
    brief: "Showstopper: as broad as it gets.",
    post: "Big news for anyone who hires anyone.\n\nThe bit between your job advert and your new starter has been fixed. Search, job page and application, on your own site, the way people expect them to work.\n\nAplify is live. Book a demo and bring a job you’re struggling to fill.",
    ad: {
      kind: "big",
      ground: "band",
      flash: "azure",
      lines: ["*Big* news", "for anyone", "who hires", "anyone."],
      wide: ["*Big* news for anyone", "who hires anyone."],
      frames: [
        { text: "big", in: "near", out: "near", loud: true, size: 1.3 },
        { text: "news", in: "far", out: "left" },
        { text: "for anyone", in: "right", out: "left" },
        { text: "who hires", in: "right", out: "up" },
        { text: "anyone.", in: "down", out: "far" },
      ],
    },
  },
  {
    id: "launch-meet",
    usp: "launch",
    audience: ["recruiter", "leader"],
    message: ["more", "quick"],
    type: "static",
    from: "new",
    title: "Meet Aplify",
    brief: "The plain announcement: what Aplify is, in one line, with the job search on show.",
    post: "Meet Aplify.\n\nIt sits between your jobs and the people looking for them: a job search that works like the apps people already use, a job page that answers the question, and an application people finish.\n\nIt runs on your own careers site. No account for the candidate. No redirect to somewhere else. Applications land in one dashboard, with where each one came from.\n\nBook a demo and we’ll show you it on your own jobs.",
    ad: {
      kind: "product",
      ground: "band",
      headline: "Meet Aplify.",
      sub: "The job search, the job page and the apply form your candidates actually finish.",
      scene: "search",
    },
  },
  {
    id: "launch-no-kidding",
    usp: "launch",
    audience: ["candidate", "recruiter"],
    message: ["quick"],
    type: "static",
    from: "new",
    title: "No kidding",
    brief: "The website’s own promise, with one more on the end.",
    post: "No account. No redirect. No kidding.\n\nAplify is live. People apply on the site they’re already on, in a few short steps, without creating an account or being sent somewhere else to start again.\n\nThat is the whole idea. Most applications are lost between the job advert and the form, and that is the bit we fixed.\n\nBook a demo to try it as a candidate would.",
    ad: {
      kind: "line",
      ground: "azure",
      setup: ["No account. No redirect."],
      punch: ["No kidding."],
      cta: "Meet Aplify",
    },
  },
  {
    id: "launch-this-far",
    usp: "launch",
    audience: ["leader", "recruiter"],
    message: ["more"],
    type: "static",
    from: "new",
    title: "You got them this far",
    brief: "The line from the top of the website, as a launch post.",
    post: "You got them this far. The advert worked. They clicked.\n\nThen comes the job search that can’t find anything nearby, the job page that doesn’t mention pay, and the form that wants an account first. That is where most of them go.\n\nAplify is the part in between, done properly: search, job page and application on your own site.\n\nBook a demo and bring a job you’re struggling to fill.",
    ad: {
      kind: "line",
      ground: "white",
      setup: ["You got them this far."],
      punch: ["Don’t lose them at the apply form."],
      cta: "See how",
    },
  },
  {
    id: "launch-notes",
    usp: "launch",
    audience: ["recruiter"],
    message: ["quick"],
    type: "static",
    from: "new",
    title: "We have notes",
    brief: "Cheeky: we have been through the form your candidates face.",
    post: "We’ve read your apply form. All of it. We have notes.\n\nNote one: nobody needs to create an account to tell you they’re interested. Note two: the same question is in there twice. Note three can wait until you’ve had a coffee.\n\nAplify is live, and it replaces the long form with a short one people finish.\n\nBook a demo and we’ll go through yours together. Kindly.",
    ad: {
      kind: "line",
      ground: "night",
      setup: ["We’ve read your apply form."],
      punch: ["We have notes."],
    },
  },
  {
    id: "launch-timed-out",
    usp: "launch",
    audience: ["recruiter", "candidate"],
    message: ["quick"],
    type: "static",
    from: "new",
    title: "The form timed out",
    brief: "Cheeky: why the launch took a while.",
    post: "We’d have launched sooner. The form timed out.\n\nEveryone has lost an application to a page that logged them out halfway through. Most people don’t start again. They close the tab and apply somewhere easier.\n\nAplify is live now: a short application on your own site, with no account to create and nothing to time out on.\n\nBook a demo and see how long it takes.",
    ad: {
      kind: "line",
      ground: "white",
      setup: ["We’d have launched sooner."],
      punch: ["The form timed out."],
    },
  },
  {
    id: "launch-door",
    usp: "launch",
    audience: ["leader"],
    message: ["budget", "more"],
    type: "static",
    from: "new",
    title: "To the door",
    brief: "For whoever signs off the advertising: the budget does its job, then the site lets it down.",
    post: "Your advertising budget got them to the door. Then the door asked them to create an account.\n\nMost of what you spend on job adverts is spent well. People see the job and click. What happens next decides whether that click was worth paying for.\n\nAplify is the next bit: a search, a job page and an application people finish, on your own site.\n\nBook a demo and we’ll show you where your clicks are going.",
    ad: {
      kind: "line",
      ground: "band",
      setup: ["Your advertising budget got them to the door."],
      punch: ["Aplify gets them through it."],
      cta: "Meet Aplify",
    },
  },
  {
    id: "launch-finished",
    usp: "launch",
    audience: ["recruiter"],
    message: ["admin", "know"],
    type: "static",
    from: "new",
    title: "Applications that arrive finished",
    brief: "For recruiters: what turns up in the dashboard on day one.",
    post: "Applications that arrive finished. That is what launches today.\n\nNo half-completed forms to chase. No guessing which advert someone came from. Every application lands in one dashboard, complete, with the channel that brought it.\n\nAplify works with the system you already have, so nothing needs replacing.\n\nBook a demo and we’ll show you the dashboard with your own jobs in it.",
    ad: {
      kind: "product",
      ground: "azure",
      headline: "Applications that arrive finished.",
      sub: "Straight into one dashboard, with where each one came from.",
      scene: "platform",
    },
  },
  {
    id: "launch-bus",
    usp: "launch",
    audience: ["candidate"],
    message: ["search"],
    type: "static",
    from: "new",
    title: "How long the bus takes",
    brief: "The candidate’s side: a job search that answers the first thing people ask.",
    post: "A job search that knows how long the bus takes.\n\nThe first thing most people want to know about a job is whether they can get there. Most careers sites answer with a keyword box and a list in no particular order.\n\nAplify shows the nearest jobs first, with the travel time on every one, by car, by bus or on foot.\n\nIt’s live today. Book a demo and search for one of your own jobs.",
    ad: {
      kind: "product",
      ground: "band",
      headline: "A job search that knows how long the bus takes.",
      sub: "Nearest first, on your own careers site.",
      scene: "search",
    },
  },
  {
    id: "launch-easy",
    usp: "launch",
    audience: ["leader", "recruiter"],
    message: ["more"],
    type: "static",
    from: "new",
    title: "Until now",
    brief: "Cheeky, and short: a teaser for the day before or the day itself.",
    post: "Careers sites have had it easy. Until now.\n\nFor years the bar has been a keyword box, a wall of text and a form that asks for a password. People put up with it because there was nothing else.\n\nAplify is the something else: search, job page and application, built the way people already use their phones.\n\nBook a demo and compare it with what you have today.",
    ad: {
      kind: "line",
      ground: "night",
      setup: ["Careers sites have had it easy."],
      punch: ["Until now."],
    },
  },
  {
    id: "launch-password",
    usp: "launch",
    audience: ["candidate", "recruiter"],
    message: ["quick"],
    type: "static",
    from: "new",
    title: "Doesn’t start with a password",
    brief: "What is new, said as the candidate would notice it.",
    post: "New today: a way to apply that doesn’t start with a password.\n\nNobody has ever wanted an account with a careers site. They want the job. The account is the first place they give up.\n\nWith Aplify, people apply on your site in a few short steps and you get the application in your dashboard.\n\nBook a demo and apply for one of your own jobs.",
    ad: {
      kind: "line",
      ground: "azure",
      setup: ["New today."],
      punch: ["A way to apply that doesn’t start with a password."],
      cta: "See Aplify Apply",
    },
  },
  {
    id: "launch-given-up",
    usp: "launch",
    audience: ["candidate"],
    message: ["quick"],
    type: "static",
    from: "new",
    title: "So, everyone",
    brief: "Cheeky: who Aplify is for.",
    post: "For everyone who has ever given up on an apply form. So, everyone.\n\nYou know the one. Upload your CV, then type it all out again. Create a password with a symbol in it. Start over because the page refreshed.\n\nAplify is live, and it is the opposite of that.\n\nIf your careers site still works the old way, book a demo. Your candidates will thank you by finishing.",
    ad: {
      kind: "line",
      ground: "white",
      setup: ["For everyone who has ever given up on an apply form."],
      punch: ["So, everyone."],
    },
  },
  {
    id: "launch-turn-up",
    usp: "launch",
    audience: ["leader", "recruiter"],
    message: ["found"],
    type: "static",
    from: "new",
    title: "Your jobs turn up",
    brief: "The launch, from the Get found side: where the jobs appear from day one.",
    post: "From today, your jobs turn up where people are looking.\n\nSearch engines, Google for Jobs, AI search and the job boards. Aplify sends every job out with the title, pay, place and dates those places ask for.\n\nWhen a job closes, it comes down everywhere, so nobody applies for something that has gone.\n\nBook a demo and we’ll search for one of yours together.",
    ad: {
      kind: "product",
      ground: "band",
      headline: "From today, your jobs turn up.",
      sub: "Search engines, Google for Jobs, AI search and the job boards.",
      scene: "found",
    },
  },
  /* ── Get found ───────────────────────────────────────────────────────── */
  {
    id: "found-product",
    usp: "found",
    audience: ["leader", "recruiter"],
    message: ["found"],
    type: "static",
    from: "site",
    title: "Found wherever people look",
    brief: "The plain one: where the jobs go, with one of them in a search result.",
    post: "Most job hunts start on a search engine, an AI assistant or a job board. Not on your careers site.\n\nAplify sends every job out with the title, pay, place and dates those places ask for. And when a job closes, it comes down everywhere.\n\nIf a job is missing its pay, or the location is a site code, most of those places will quietly leave it out. Nobody tells you. The applications just don’t arrive.\n\nAplify reads the jobs from the system you already use, tidies each one, and publishes it in the form search engines, AI assistants and job boards expect. You don’t retype anything.\n\nYour jobs, found wherever people look. Book a demo and we’ll show you yours.",
    ad: {
      kind: "product",
      ground: "band",
      headline: "Your jobs, found wherever people look.",
      sub: "Search engines, Google for Jobs, AI search and the job boards.",
      scene: "found",
    },
  },
  {
    id: "found-computer-says-no",
    usp: "found",
    audience: ["leader", "recruiter"],
    message: ["found"],
    type: "static",
    from: "notes",
    title: "Computer says no",
    brief: "Somebody asks an AI assistant for work nearby, and it cannot read your jobs.",
    post: "More and more job hunts start with a question to an AI assistant. “Any warehouse work near me?” “What care jobs can I get to by bus?”\n\nThe assistant can only recommend what it can read. If your job has a reference number for a title, pay written as a code and a site number for a location, the honest answer is that it found nothing. Not because the job isn’t there. Because it can’t tell what it is.\n\nAplify puts every job into plain words with a real title, real pay and a real place, and publishes it in the form AI search, search engines and job boards ask for.\n\nSo when somebody asks, your job is there to be found. Book a demo and we’ll ask about yours.",
    ad: {
      kind: "product",
      ground: "band",
      headline: "Computer says no.",
      sub: "If an AI assistant can’t read your jobs, it can’t recommend them.",
      scene: "assistant",
    },
  },
  {
    id: "found-hard-to-find",
    usp: "found",
    audience: ["recruiter", "leader"],
    message: ["found"],
    type: "static",
    from: "new",
    series: SOME,
    title: "Hard to find",
    brief: "Keys, the end of the sellotape, a plumber in December. Your jobs should not be on that list.",
    post: "Keys. The end of the sellotape. A plumber in December.\n\nYour jobs shouldn’t be on the list. Aplify gets them in front of people wherever they’re looking: search engines, Google for Jobs, AI search and the job boards.\n\nMost careers sites are built for people who already know your name and have already decided to look. Everyone else starts on a search engine, an AI assistant or a job board, and never gets as far as your site.\n\nAplify sends each job out properly labelled, with a page of its own on your site for search engines to read. When a job closes, it comes down everywhere, so nobody chases a ghost.\n\nBook a demo and we’ll search for one of yours together.",
    /* Was "Some things should be hard to find. Your jobs aren't one of
       them." with a needle in a haystack. Stephen, 23 Dec 2026: the post
       copy was the stronger idea, so the advert now shows its list (keys,
       the end of the sellotape, a plumber in December) and says "are",
       not "should be". */
    ad: {
      kind: "image",
      ground: "white",
      setup: ["Some things are hard to find."],
      punch: ["Your jobs shouldn’t be one of them."],
      cta: "Get your jobs found",
      image: {
        src: "/assets/creative-art/plumber.png",
        fit: "collage",
        pieces: ["/assets/creative-art/keys.png", "/assets/creative-art/tape.png"],
      },
    },
  },
  {
    id: "found-drawer",
    usp: "found",
    audience: ["recruiter"],
    message: ["found"],
    type: "static",
    from: "site",
    title: "In a drawer",
    brief: "A good advert with the wrong labels is invisible to a search engine.",
    post: "You can write the best job advert of your career. If the pay is a riddle and the location is a site code, no search engine will show it to anyone.\n\nAplify labels every job properly before it goes out, so the advert you wrote gets read.\n\nSearch engines don’t read adverts the way people do. They look for a job title a person would type, a real figure for pay, a place a map can find, and the dates. Get those wrong and the rest of the advert never gets seen.\n\nIt’s nobody’s fault. The system the job was written in was built to run hiring, not to publish adverts.\n\nAplify puts those labels right on every job, every time, without anyone on your team typing more carefully. Book a demo to see it on your own jobs.",
    ad: { kind: "line", ground: "azure", setup: ["Write a cracking advert.", "Label it wrong."], punch: ["It may as well be in a drawer."] },
  },
  {
    id: "found-honest",
    usp: "found",
    audience: ["recruiter"],
    message: ["found"],
    type: "static",
    from: "new",
    series: HONEST,
    title: "Searched for your own job?",
    brief: "Asks the recruiter to try what a candidate does first.",
    post: "Try it. Open Google, type the job title and the town, and see where you come up.\n\nIf the answer is page three, or nowhere, that’s where candidates are losing you. Aplify fixes how your jobs are sent out, so they turn up where people look.\n\nCandidates don’t type your reference number. They type the job and the town, and they pick from what comes up.\n\nAplify gives every job its own page on your site, with the title, pay, place and dates laid out the way search engines ask for. The same clean feed goes to Google for Jobs, AI search and your job boards.\n\nIt takes about ten seconds to check. Then book a demo, and we’ll show you what the same search looks like with Aplify.",
    ad: {
      kind: "line",
      ground: "band",
      setup: ["Have you ever searched for one of your own jobs on Google?"],
      punch: ["Be honest."],
      search: ["warehouse jobs near me", "night shifts Leeds", "care assistant jobs Bramley"],
    },
  },

  /* ── Job search ──────────────────────────────────────────────────────── */
  {
    id: "search-product",
    usp: "search",
    audience: ["candidate", "recruiter"],
    message: ["search"],
    type: "static",
    from: "site",
    title: "An hour's drive away",
    brief: "The plain one: nearest first, with the travel time on every job.",
    post: "A keyword box and a very long list isn’t a job search. It’s homework.\n\nWith Aplify, people say where they live and see the nearest jobs first, with the time it takes to get there by car, by bus or on foot. On your own careers site, in your brand.\n\nPeople don’t want every job you have. They want the one they can get to, at the hours they can work, for pay that’s worth the journey.\n\nAplify’s job search starts with where they live. Results come back nearest first, each with its travel time and its pay, and they can look at them as a list, a grid or a map.\n\nIt sits on your own careers site and landing pages, in your brand. Book a demo and try it from your own postcode.",
    ad: {
      kind: "product",
      ground: "azure",
      headline: "Forty jobs in, the one they liked is an hour’s drive away.",
      sub: "Aplify puts the nearest first, with the travel time on every job.",
      scene: "search",
    },
  },
  {
    id: "search-earring",
    usp: "search",
    audience: ["candidate"],
    message: ["search"],
    type: "static",
    from: "notes",
    title: "The back of an earring",
    brief: "How it feels to look for a job on most careers sites.",
    post: "Most careers sites make people work this hard to find a job they’d happily do.\n\nAplify’s job search asks one thing, where they live, then shows the nearest jobs first with the travel time on each.\n\nA keyword box. A list in no particular order. Titles written in code. No idea how far away anything is.\n\nPeople give up, and you never see them go. They weren’t the wrong candidates. They just couldn’t find the right job.\n\nWith Aplify, the nearest jobs come first, with the journey time by car, by bus or on foot, and filters for the things that matter: role, hours, region. Book a demo and have a go yourself.",
    ad: {
      kind: "image",
      ground: "night",
      setup: ["Like looking for the back of an earring on your bedroom floor.", "With one eye closed.", "The lights off.", "While sitting on the moon."],
      punch: ["Finding a job on your careers site shouldn’t feel like this."],
      cta: "Try the search",
      image: { src: "/assets/creative-art/moon-earth.png", fit: "cutout" },
    },
  },
  {
    id: "search-prayer",
    usp: "search",
    audience: ["candidate", "recruiter"],
    message: ["search"],
    type: "static",
    from: "site",
    series: NOBODY,
    title: "A keyword box and a prayer",
    brief: "The website's own line, on its own.",
    post: "People don’t search for jobs the way a system files them. They want to know what’s near, what it pays and when the shifts are.\n\nAplify gives them a search that answers that, on your own site.\n\nA keyword box only works if you already know what the job is called. Most people don’t. They know roughly what they can do and how far they’ll travel.\n\nAplify’s search asks where they live and shows the nearest jobs first, with the travel time on every one. They can filter by role, hours and region, and switch between a list, a grid and a map.\n\nNo praying required. Book a demo and see it on your own jobs.",
    ad: {
      kind: "image",
      ground: "band",
      punch: ["Nobody finds a job with a keyword box and a prayer."],
      cta: "Try the search",
      image: { src: "/assets/creative-art/prayer.png", fit: "cutout" },
    },
  },
  {
    id: "search-honest",
    usp: "search",
    audience: ["recruiter", "candidate"],
    message: ["search"],
    type: "static",
    from: "new",
    series: HONEST,
    title: "The nearest job to your house",
    brief: "Most careers sites cannot answer the first thing people want to know.",
    post: "It’s the first thing anyone wants to know about a job: how far is it from my front door?\n\nMost careers sites can’t say. Aplify puts the nearest jobs first, with the journey time on every one.\n\nIf the answer is no, every candidate who visits has the same problem. And a job that’s an hour away isn’t a job they’ll take, however good the advert.\n\nAplify gives every job a real place on the map, so the search can put the nearest first and show the journey time by car, by bus or on foot.\n\nIt runs on your own careers site and landing pages. Book a demo and try it with your own address.",
    ad: { kind: "line", ground: "azure", setup: ["Could you find the nearest job to your house on your own careers site?"], punch: ["Be honest."] },
  },

  /* ── Aplify Apply ────────────────────────────────────────────────────── */
  {
    id: "apply-product",
    usp: "apply",
    audience: ["candidate", "recruiter"],
    message: ["quick", "more"],
    type: "static",
    from: "site",
    title: "Create an account first",
    brief: "The plain one: a short application with no account and no redirect.",
    post: "An account. A password. A confirmation email. All before the first question.\n\nAplify Apply skips the lot. People apply on the site they’re already on, in a few short steps, with one thumb.\n\nThink about when people apply. On a phone, on a break, with ten minutes to spare. An account wall at that moment isn’t security. It’s a closed door.\n\nAplify Apply starts with a few quick questions, so people find out early whether the job is right for them. Then their details, on the same site. Big buttons, short steps, nothing to pinch or zoom.\n\nApplications land in your Aplify dashboard, with where each one came from. Book a demo and apply for one of your own jobs.",
    ad: {
      kind: "product",
      ground: "band",
      headline: "Nobody ever said “I’d love to create an account first.”",
      sub: "A short application on the same site. No account, no redirect.",
      scene: "apply",
    },
  },
  {
    id: "apply-proof",
    usp: "apply",
    audience: ["leader"],
    message: ["more"],
    type: "static",
    from: "site",
    title: "85% to 30%",
    brief: "The Brandon Trust result, as two bars.",
    post: "Brandon Trust changed one thing: the application form.\n\nSame traffic, same jobs, same team. 85% of people used to give up on the ATS form. With Aplify Apply it’s 30%.\n\nThey weren’t short of traffic. People were clicking through to the jobs and starting to apply. Then most of them met the form and left.\n\nAplify Apply replaced it with a short application on the same site: no account, no redirect, a few questions first. More of the people who started, finished.\n\nIf your numbers look like theirs did, the fix probably isn’t more advertising. Book a demo and we’ll show you where yours drop out.",
    ad: {
      kind: "product",
      ground: "band",
      headline: loose(crispProof.heading),
      sub: "Brandon Trust. Same traffic, same jobs, same team.",
      scene: "proof",
    },
  },
  {
    id: "apply-walls",
    usp: "apply",
    audience: ["candidate", "leader"],
    message: ["quick", "more"],
    type: "static",
    from: "notes",
    series: SOME,
    title: "Some walls are useful",
    brief: "The account wall in front of an application.",
    post: "Garden walls. Sea walls. The big one in China.\n\nThe wall in front of your application form, the one that wants an account and a password before anyone can apply, isn’t doing the same sort of work. Aplify Apply takes it down.\n\nNobody decides to put a wall in front of their jobs. It arrives with the system, and after a while everyone stops seeing it. Except the candidates, who meet it every time.\n\nWith Aplify Apply, people apply on the site they’re already on. No account, no password, no confirmation email to go and find.\n\nAplify is already integrated with major ATSs, so the application still ends up where your team needs it. Book a demo and we’ll show you the difference.",
    ad: { kind: "line", ground: "white", setup: ["Some walls are useful."], punch: ["Your ATS registration wall isn’t."] },
  },
  {
    id: "apply-hours",
    usp: "apply",
    audience: ["candidate"],
    message: ["quick"],
    type: "static",
    from: "notes",
    series: SOME,
    title: "Some forms should take hours",
    brief: "Long forms have their place. This is not it.",
    post: "A mortgage application. A tax return. Anything involving a passport.\n\nA job application shouldn’t be on that list. With Aplify Apply it’s a few questions and a few details, on the same site, and it’s done.\n\nMost application forms weren’t designed to be long. They got that way one extra question at a time, each one reasonable, until the whole thing took longer than the interview.\n\nAplify Apply asks a few questions first, so people know early whether the job fits. Then the details you need to start a conversation. The rest can wait until you’ve spoken to them.\n\nShort steps, big buttons, one thumb. Book a demo and time yourself.",
    ad: {
      kind: "image",
      ground: "night",
      setup: ["Some forms should take hours."],
      punch: ["Your application form shouldn’t."],
      cta: "See Aplify Apply",
      /* She sits in the right half with her face a fifth of the way down,
         so the words go down the left, over the street and the bus. */
      image: {
        src: "/assets/creative-art/break.jpg",
        fit: "cover",
        focus: "100% 58%",
        focusIn: { portrait: "100% 40%", landscape: "100% 30%", story: "100% 100%" },
      },
    },
  },
  {
    id: "apply-honest",
    usp: "apply",
    audience: ["recruiter", "leader"],
    message: ["quick", "more"],
    type: "static",
    from: "notes",
    series: HONEST,
    title: "Would you apply?",
    brief: "The strongest of the notes. Nothing to add to it.",
    post: "On your phone. On a ten-minute break. With the bus about to turn up.\n\nIf you wouldn’t finish it, your candidates aren’t finishing it either. Aplify Apply is the version you would.\n\nIt’s an uncomfortable test, which is why hardly anyone does it. Most teams haven’t applied for one of their own jobs since the form was built.\n\nAplify Apply is the application you’d finish: a few questions first, a short form on the same site, no account and no redirect.\n\nTry yours tonight. Then book a demo and try ours.",
    ad: { kind: "line", ground: "band", setup: ["Would you apply for a job using your own application form?"], punch: ["Be honest."], cta: "Try ours instead" },
  },
  {
    id: "apply-monkey",
    usp: "apply",
    audience: ["recruiter", "leader"],
    message: ["quick"],
    type: "static",
    from: "notes",
    title: "A monkey with a stick",
    brief: "For forms nobody has looked at since they were built.",
    post: "Somebody built your application form once, a long time ago, and nobody has dared touch it since.\n\nAplify Apply replaces it with a short form on your own site. No account, no redirect, nothing to pinch or zoom.\n\nIt’s rarely anyone’s fault. The form came with the system, the system came before smartphones did most of the applying, and changing it always felt like a job for next quarter.\n\nMeanwhile people open it on a phone, pinch, zoom, meet the account wall and leave.\n\nAplify Apply is built for a thumb: big buttons, short steps and a few questions first. Applications land in your dashboard, with where they came from. Book a demo and see how it feels.",
    ad: {
      kind: "image",
      ground: "azure",
      setup: ["Your application form looks like it was built by a monkey with a stick."],
      punch: ["And you wonder why nobody finishes it."],
      cta: "See Aplify Apply",
      image: { src: "/assets/creative-art/monkey-laughing.png", fit: "cutout", small: true },
    },
  },
  {
    id: "apply-clyde",
    usp: "apply",
    audience: ["candidate", "recruiter"],
    message: ["quick"],
    type: "static",
    from: "notes",
    title: "Clyde",
    brief: "Asking for too much, too soon, does the same for a form as for a dating profile.",
    post: "Clyde shared a lot, very early. Clyde has no matches.\n\nYour application form asks for a lot, very early. It has the same problem. Aplify Apply asks a few questions first and leaves the rest for later.\n\nThere’s a time for the full life story. It isn’t the first thirty seconds.\n\nA form that asks for everything up front gets abandoned by exactly the people you wanted: the ones with other options and ten minutes to spare.\n\nAplify Apply starts with a few quick questions, takes the details you need to begin a conversation, and stops there. No account, no redirect. Book a demo. Clyde’s still waiting on his.",
    ad: {
      kind: "image",
      ground: "night",
      setup: ["“I’m Clyde. I collect human teeth and nails. And sometimes hair.”"],
      punch: ["Clyde’s dating profile is doing about as well as your application form."],
      /* The lighter portrait is kept on file as `clyde.jpg` (Stephen, 23 Dec 2026). */
      /* The full-background style, as on "Some forms should take hours"
         (Stephen, 23 Dec 2026). He sits right of centre in a dark room. */
      image: {
        src: "/assets/creative-art/clyde-dark.jpg",
        fit: "cover",
        focus: "100% 40%",
        focusIn: { landscape: "100% 28%", story: "88% 100%" },
        nudge: 10,
      },
    },
  },
  {
    id: "apply-five-ways",
    usp: "apply",
    audience: ["recruiter", "leader"],
    message: ["more", "quick"],
    type: "carousel",
    from: "new",
    title: "Five ways to lose a candidate",
    brief: "The cuts from Home, one a card, then what Aplify Apply does instead.",
    post: "A reliable method for making sure nobody applies for your jobs, in five steps.\n\nOr there’s Aplify Apply: no account, no redirect, and a form people finish on their phone.\n\nEvery step on this list feels reasonable from the inside. An account keeps things tidy. Another site is where the form lives. The questions are all things somebody once needed.\n\nFrom the candidate’s side it’s five chances to give up, and most people take one of them.\n\nAplify Apply removes them: a short application on the site they’re already on, a few questions first, built for a phone. Book a demo and count the steps.",
    slides: [
      { kind: "line", ground: "azure", punch: ["Five ways to lose a candidate before question one."], bare: true },
      { kind: "line", ground: "white", setup: ["One."], punch: ["Ask them to create an account. With a password. And a confirmation email."], bare: true },
      { kind: "line", ground: "band", setup: ["Two."], punch: ["Send them to a different site to apply. They love that."], bare: true },
      { kind: "line", ground: "white", setup: ["Three."], punch: ["Ask fifty questions. Start with their life story."], bare: true },
      { kind: "line", ground: "band", setup: ["Four."], punch: ["Make sure none of it works on a phone."], bare: true },
      { kind: "line", ground: "white", setup: ["Five."], punch: ["Then say nothing. For weeks."], bare: true },
      { kind: "line", ground: "night", setup: ["Or don’t."], punch: ["No account.", "No redirect.", "One thumb."] },
    ],
  },
  {
    id: "apply-nobody-said",
    usp: "apply",
    audience: ["candidate"],
    message: ["quick", "search"],
    type: "carousel",
    from: "site",
    series: NOBODY,
    title: "Things nobody has ever said",
    brief: "The whole journey in four things a candidate never says.",
    post: "We’ve listened carefully. Nobody looking for a job has ever said any of these.\n\nAplify is the job search and the application people would have asked for, if anyone had asked them.\n\nHiring software gets bought by the people who run hiring. The people who have to use it to find a job and apply for it were never in the room.\n\nSo we built the bit they’d have asked for: a search that puts the nearest jobs first, and an application with no account and no redirect.\n\nAplify wasn’t built by software people trying to understand recruitment. It was built by recruitment people who got tired of the software. Book a demo.",
    slides: [
      { kind: "line", ground: "band", punch: ["Things nobody looking for a job has ever said."], bare: true },
      { kind: "line", ground: "white", punch: ["“I’d love to create an account first.”"], bare: true },
      { kind: "line", ground: "azure", punch: ["“Let me just search for REQ‑48213.”"], bare: true },
      { kind: "line", ground: "white", punch: ["“Forty results and no idea how far away any of them are. Perfect.”"], bare: true },
      { kind: "line", ground: "band", punch: ["“I’ll finish this application later, on a laptop.”"], bare: true },
      { kind: "line", ground: "azure", setup: ["Aplify wasn’t built by software people trying to understand recruitment."], punch: ["It was built by recruitment people who got tired of the software."] },
    ],
  },

  /* ── Platform ────────────────────────────────────────────────────────── */
  {
    id: "platform-product",
    usp: "platform",
    audience: ["leader", "recruiter"],
    message: ["know"],
    type: "static",
    from: "site",
    title: "Where did your last hire come from?",
    brief: "The plain one: every application with the channel that brought it.",
    post: "It’s a fair question, and most teams answer it with three spreadsheets and a guess.\n\nIn Aplify, every application lands with the channel that brought it. So when someone asks what’s working, you can tell them.\n\nYou paid for the advert, the board, the social post and the careers site. Somebody applied. Which of those did it?\n\nMost teams can’t say, so next quarter’s budget gets split the same way as last quarter’s, and the channel that actually works never gets more.\n\nAplify puts every application in one dashboard with its source next to it: a search engine, a job board, social, your own site. Book a demo and see what yours would show.",
    ad: {
      kind: "product",
      ground: "azure",
      headline: "Where did your last hire come from?",
      sub: "Every application lands with the channel that brought it.",
      scene: "platform",
    },
  },
  {
    id: "platform-red",
    usp: "platform",
    audience: ["leader"],
    message: ["know"],
    type: "static",
    from: "notes",
    title: "Say ‘red’ backwards",
    brief: "Makes the reader do something daft, then names the moment it stands for.",
    post: "Go on. Nobody’s watching.\n\nThat’s roughly the look when someone asks where the last hire came from and nobody knows. Aplify records where every application came from, so the answer takes about four seconds.\n\nIt’s not that the answer doesn’t exist. It’s spread across a job board login, a social account and a spreadsheet somebody keeps meaning to update.\n\nIn Aplify, every application lands in one dashboard with the channel that brought it, the job, and how far away the candidate lives.\n\nSo when the question comes, you answer it, and then you ask for more budget for the thing that’s working. Book a demo.",
    ad: {
      kind: "image",
      ground: "white",
      setup: ["Stick your finger in your ear and say ‘red’ backwards."],
      punch: ["That’s how you look when the boss asks where your last hire came from."],
      cta: "See the dashboard",
      image: { src: "/assets/creative-art/ear.png", fit: "cutout" },
    },
  },
  {
    id: "platform-shrug",
    usp: "platform",
    audience: ["leader"],
    message: ["know"],
    type: "static",
    from: "new",
    series: SOME,
    title: "Some questions deserve a shrug",
    brief: "Reporting on what worked, without the spreadsheet.",
    post: "“What’s for tea?” “Did you see the match?” Shrug away.\n\n“Where did that hire come from?” needs an answer. In Aplify, every application carries the channel that brought it.\n\nGuessing is expensive. If you can’t tell which channel brings applications, you keep paying for all of them, including the ones that bring nobody.\n\nAplify records the source on every application as it arrives, so the report writes itself: which channels bring people, which jobs they apply for, and where they drop out.\n\nBook a demo and we’ll show you what that looks like for a month of your jobs.",
    ad: { kind: "line", ground: "band", setup: ["Some questions deserve a shrug."], punch: ["“Where did that hire come from?” isn’t one of them."] },
  },
  {
    id: "platform-toilet",
    usp: "platform",
    audience: ["leader"],
    message: ["budget", "know"],
    type: "static",
    from: "notes",
    series: SOME,
    title: "Down the toilet",
    brief: "Spend you cannot trace is spend you cannot defend.",
    post: "If you can’t say which advert, board or post brought your applications, you can’t say which ones to stop paying for.\n\nAplify shows where every application came from, so the budget goes where the candidates are.\n\nNobody sets out to waste a recruitment budget. It goes a little at a time: a board that stopped delivering a year ago, a campaign nobody measured, a listing still running for a job that’s been filled.\n\nAplify shows the source of every application, and takes a job down everywhere the moment it closes.\n\nSpend on what brings people. Stop paying for what doesn’t. Book a demo and we’ll show you how.",
    ad: {
      kind: "image",
      ground: "band",
      setup: ["Some things belong down the toilet."],
      punch: ["Your recruitment budget isn’t one of them."],
      cta: "See where it goes",
      image: { src: "/assets/creative-art/toilet.png", fit: "cutout", small: true },
    },
  },
  {
    id: "platform-spreadsheets",
    usp: "platform",
    audience: ["recruiter"],
    message: ["admin", "know"],
    type: "static",
    from: "site",
    title: "Three spreadsheets and a shrug",
    brief: "The website's own line, on its own.",
    post: "One for the job boards. One for social. One called FINAL v3 that nobody will admit to making.\n\nAplify puts every application in one dashboard, with where it came from.\n\nEach one made sense when it started. Together they take an afternoon a month to reconcile, and they still don’t agree.\n\nAplify replaces the lot with one dashboard: every application, the job it was for, the channel it came from, and where it’s up to. Candidates get emails in your voice at every step, so they’re not left guessing either.\n\nBook a demo, and delete FINAL v3 with a clear conscience.",
    ad: { kind: "line", ground: "white", punch: ["Three spreadsheets and a shrug is not a report."] },
  },

  /* ── Talent pool ─────────────────────────────────────────────────────── */
  {
    id: "talent-product",
    usp: "talent",
    audience: ["recruiter"],
    message: ["keep", "admin"],
    type: "static",
    from: "site",
    title: "Kept for the right job",
    brief: "The plain one: search the pool by skills and see why someone fits.",
    post: "Some people search and don’t find the right job. Others apply and just miss out. Either way, they wanted to work for you.\n\nAplify’s talent pool keeps them in touch, and lets you search them by skills, in plain words, when the right job turns up.\n\nMost of them you’ll never hear from again, and not because they lost interest. Nobody kept in touch, and the next job that would have suited them went to a stranger from a job board.\n\nWith Aplify’s talent pool they get a dashboard of their own and an email when a job that fits goes live. You get a pool you can search in plain words, with a quality score and the reasons behind it.\n\nBook a demo and we’ll show you who’s already been through your door.",
    ad: {
      kind: "product",
      ground: "band",
      headline: "The people who want to work for you, kept for the right job.",
      sub: "Search them by skills, in plain words, with the reasons behind every score.",
      scene: "talent",
    },
  },
  {
    id: "talent-rent",
    usp: "talent",
    audience: ["leader"],
    message: ["budget", "keep"],
    type: "static",
    from: "notes",
    /* Was "You don't own your candidates. You rent them from a job board."
       (Stephen's note). He queried it on 23 Dec 2026: nobody rents a
       candidate, they pay the board for an introduction, and then pay
       again. This wording says that. */
    title: "Paid to meet them twice",
    brief: "The commercial argument: you pay a job board for the same people twice.",
    post: "Every time you need the same sort of person, you pay a job board to introduce you again. Often to people who have already applied to you once.\n\nWith a talent pool of your own, the people who wanted to work for you are still there next time.\n\nIt’s a good business, if you’re the job board. The same people, introduced to you again each time you have a vacancy, at full price.\n\nA lot of those people have already searched your site or applied to you before. You just had nowhere to keep them.\n\nAplify’s talent pool is that place. People who want to work for you stay in touch and hear about jobs that fit them. Next time, you start with them. Book a demo.",
    ad: {
      kind: "image",
      ground: "azure",
      setup: ["You paid a job board to meet them once."],
      punch: ["Then you paid again."],
      cta: "Keep your candidates",
      image: { src: "/assets/creative-art/suit.png", fit: "cutout" },
    },
  },
  {
    id: "talent-on-file",
    usp: "talent",
    audience: ["candidate", "recruiter"],
    message: ["keep"],
    type: "static",
    from: "new",
    series: SOME,
    title: "We'll keep your CV on file",
    brief: "The promise every rejection email makes and nobody keeps.",
    post: "Everyone says it. Almost nobody can find the file.\n\nAplify’s talent pool makes the promise true: people stay in touch, hear about jobs that fit them, and you can find them again in seconds.\n\nIt’s meant kindly. But the CV goes into a system nobody searches, and the next time a job comes up the advert goes out to strangers.\n\nAplify’s talent pool keeps people properly: they sign in with an email link, see jobs that fit them, and hear from you when something new goes live. You can search the pool by skills, in plain words.\n\nA promise you can keep. Book a demo.",
    ad: { kind: "line", ground: "white", setup: ["Some promises are easy to keep."], punch: ["“We’ll keep your CV on file” should be one of them."] },
  },
  {
    id: "talent-competitor",
    usp: "talent",
    audience: ["leader", "recruiter"],
    message: ["keep"],
    type: "static",
    from: "site",
    title: "Working for your competitor",
    brief: "What happens to the people who just missed out.",
    post: "They searched, or they applied and just missed out. Then they heard nothing, and somebody else hired them.\n\nAplify’s talent pool keeps those people close, and tells them when the right job comes up.\n\nIt isn’t dramatic. Nobody storms off. They simply take the next decent offer, and it wasn’t yours because you didn’t know they were still looking.\n\nAplify’s talent pool catches both kinds of people: the ones who applied and just missed out, and the ones who searched and found nothing that fitted. They’re told when the right job goes live.\n\nKeep the people who already chose you. Book a demo.",
    ad: {
      kind: "line",
      ground: "band",
      setup: ["They wanted to work for you."],
      punch: ["By the time the right job turned up, they worked for your competitor."],
    },
  },

  /* ── Aplify Intelligence ─────────────────────────────────────────────── */
  {
    id: "intel-product",
    usp: "intel",
    audience: ["recruiter"],
    message: ["admin", "found"],
    type: "static",
    from: "site",
    title: "Your ATS wasn't built for this bit",
    brief: "The plain one: one job, as it arrived and as people see it.",
    post: "It’s nobody’s fault. An ATS was built to run hiring, not to publish adverts.\n\nSo Aplify Intelligence puts every job right before anyone sees it: title, pay, place, summary and the full description.\n\nTen recruiters type the same job ten ways. One puts the town in the title, another the shift. Pay turns up as an hourly rate, a salary band, or a code.\n\nEach is fine on its own. Together they’re a job search nobody can filter, and adverts a search engine can’t read.\n\nAplify Intelligence reads every job as it arrives and puts it right before anyone sees it. Nobody has to type more carefully. Book a demo and see it on your own feed.",
    ad: {
      kind: "product",
      ground: "band",
      headline: "Your ATS wasn’t built for this bit.",
      sub: "Aplify Intelligence puts every job right before anyone sees it.",
      scene: "intel",
    },
  },
  {
    id: "intel-thames",
    usp: "intel",
    audience: ["recruiter"],
    message: ["found", "admin"],
    type: "static",
    from: "notes",
    title: "The Thames, 1832",
    brief: "The job feed as a river nobody would swim in.",
    post: "Shouted titles. Pay written five different ways. Places no map has heard of.\n\nThat’s what most job feeds look like on the way out. Aplify Intelligence cleans up every job before a candidate gets anywhere near it.\n\nIt isn’t carelessness. The system those jobs live in was built to run hiring, and it’s good at that. Publishing an advert a person wants to read was never its job.\n\nAplify Intelligence takes each job as it arrives and puts it right: a title someone would search for, pay as a real figure, a place a map can find, and a summary written for the job card.\n\nClean jobs get found, and they get applied for. Book a demo and bring your worst one.",
    ad: {
      kind: "image",
      ground: "white",
      setup: ["If your job feed was a river, it\u00a0would be the Thames. In 1832."],
      cta: "See a job cleaned up",
      punch: ["Aplify Intelligence cleans it up before anyone has to swim in it."],
      image: { src: "/assets/creative-art/thames.png", fit: "cutout" },
    },
  },
  {
    id: "intel-req",
    usp: "intel",
    audience: ["candidate", "recruiter"],
    message: ["search", "found"],
    type: "static",
    from: "site",
    series: NOBODY,
    title: "REQ‑48213",
    brief: "The website's own line: job titles written for a system, not a person.",
    post: "Job titles get written for the system, not for the person searching. Reference numbers, abbreviations, the shift pattern in brackets.\n\nAplify Intelligence turns each one back into something a person would type.\n\nA person looking for work types what they want: the job, the town, maybe the shift. If your title is a reference number and three abbreviations, they will never find it, however good the job is.\n\nAplify Intelligence reads each title and rewrites it the way a person would say it, then does the same for pay, place and hours.\n\nYour team keeps working the way they do now. The jobs just come out readable. Book a demo.",
    ad: {
      kind: "line",
      ground: "azure",
      punch: ["Nobody has ever searched for “REQ‑48213 Support Wkr (Nights)”."],
      search: ["night support worker jobs near me", "care jobs in Headingley", "support worker nights Leeds", "jobs I can get to by bus"],
    },
  },
  {
    id: "intel-cryptic",
    usp: "intel",
    audience: ["candidate"],
    message: ["search"],
    type: "static",
    from: "new",
    series: SOME,
    title: "Some things should be cryptic",
    brief: "Crosswords, yes. Job titles, no.",
    post: "Crosswords. Wordle. Whatever your teenager just said.\n\nJob titles are meant to be the easy bit. Aplify Intelligence rewrites the cryptic ones so people can find them and understand them.\n\nSomewhere in your feed there’s a job called something like WHSE OP - NIGHTS (GRADE 2) REF 2231. It’s a good job. It pays well. Nobody outside the building knows what it is.\n\nAplify Intelligence turns it into “Night warehouse operative”, with the pay as a real figure and the place as somewhere people have heard of.\n\nEvery job, before anyone sees it. Book a demo and we’ll decode a few of yours.",
    ad: {
      kind: "image",
      ground: "band",
      setup: ["Some things should be cryptic."],
      punch: ["Your job titles aren’t one of them."],
      cta: "Decode your job titles",
      image: { src: "/assets/creative-art/crossword.png", fit: "cutout", small: true },
    },
  },
  {
    id: "intel-what-arrived",
    usp: "intel",
    audience: ["recruiter"],
    message: ["admin", "found"],
    type: "carousel",
    from: "site",
    title: "What your ATS sent",
    brief: "One real-looking job, a field a card: how it arrived, and how people see it.",
    post: "One job, as it left the ATS and as people see it once Aplify Intelligence has tidied it.\n\nNobody did anything wrong. It just reads a lot better now.\n\nTitles in capitals with the reference number attached. Pay as a string of figures. A place written as a site code.\n\nAplify Intelligence goes through each field in turn and puts it right: title, pay, place, hours, and a summary written for the job card. It even fills in what the feed left out.\n\nEverything else Aplify does, the search, the application, getting found, stands on jobs that read properly. Book a demo and see a before and after of your own.",
    slides: [
      { kind: "line", ground: "azure", setup: ["What your ATS sent."], punch: ["What people actually see."], bare: true },
      field("Title"),
      field("Pay"),
      field("Place"),
      field("Hours"),
      { kind: "line", ground: "band", setup: ["Nobody did anything wrong."], punch: ["The job still reads badly."] },
    ],
  },
];

/** Films, before there is anything to play: the ideas, and how far each has got. */
export const creativeFilms: readonly { title: string; usp: UspId; brief: string; status: string }[] = [
  {
    title: "The bouncer",
    usp: "apply",
    brief: "One jobsworth on the door is bad enough. Your application form is ten of him. Aplify lets people in, and still turns Dave away when it should.",
    status: "Script to write",
  },
  {
    title: "The date",
    usp: "search",
    brief: "You like them, but you only have half their number and a street of a thousand houses. That is job search on most careers sites.",
    status: "Script to write",
  },
  {
    title: "Clyde",
    usp: "apply",
    brief: "A dating profile that asks for far too much. No takers, no surprise. Neither has the 65-question form.",
    status: "Script to write",
  },
  {
    title: "The Thames, 1832",
    usp: "intel",
    brief: "An afternoon dip in the job feed as it arrives, then the same water once Aplify Intelligence has cleaned it.",
    status: "Script to write",
  },
  {
    title: "The big suit",
    usp: "talent",
    brief: "Job board head office, where the candidates you already paid for are sold to you a second time.",
    status: "Script to write",
  },
  {
    title: "Say ‘red’ backwards",
    usp: "platform",
    brief: "Finger in ear, word backwards. Cut to the meeting where someone asks where the last hire came from.",
    status: "Script to write",
  },
];

/** The words on the page itself. */
export const creativePage = {
  meta: { title: "Creative | Aplify" },
  /** The heading on the sign-in box, wherever the site is deployed. */
  gate: "Aplify creative",
  heading: "Creative",
  intro: "Every advert for Aplify. Say what you want to post about and who it’s for, then copy the words and download it.",
  brief: { about: "I want to post about", who: "for", say: "to" },
  anyPart: "any part of Aplify",
  anyone: "anyone",
  anything: "say anything",
  more: (n: number) => `+${n} more`,
  clear: "Clear",
  showing: (n: number, all: number) => (n === all ? `All ${all} adverts` : `${n} of ${all} adverts`),
  nothing: "Nothing fits all three yet. Loosen one of them.",
  forLine: "For",
  shape: "Shape",
  show: "Show",
  kinds: [
    { id: "all", label: "All" },
    { id: "product", label: "Product" },
    { id: "line", label: "One-liners" },
    { id: "carousel", label: "Carousels" },
  ],
  parts: "Part of Aplify",
  audience: "Who it is for",
  message: "What it says",
  open: "Look closer",
  close: "Close",
  download: "Download PNG",
  downloadCard: "This card as a JPEG",
  downloadPdf: "PDF, for LinkedIn",
  downloadJpgs: "JPEGs, for Facebook and Instagram",
  previous: "Previous card",
  next: "Next card",
  post: "Words to post with it",
  motion: "Motion",
  motions: [
    { id: "still", label: "Still" },
    { id: "moving", label: "Moving" },
  ],
  storyMoves: "Stories always move.",
  downloadVideo: "Download MP4",
  videoToCome: "No video in this shape",
  copy: "Copy",
  copied: "Copied",
  sponsored: "Sponsored",
  learn: "Learn more",
  card: (i: number, n: number) => `Card ${i} of ${n}`,
  kindLabel: { product: "Product", line: "One-liner", carousel: "Carousel" },
  count: (n: number) => (n === 1 ? "1 advert" : `${n} adverts`),
  films: {
    id: "films",
    name: "Films",
    note: "Nothing is shot or generated yet. These are the ideas in line for a script.",
  },
  testimonials: {
    id: "testimonials",
    name: "Client testimonials",
    note: "Nothing filmed yet. Client films go here once they are shot.",
  },
} as const;

export type KindId = (typeof creativePage.kinds)[number]["id"];
export type MotionId = (typeof creativePage.motions)[number]["id"];

/** The words of an advert, for a screen reader and for a file's alt text. */
export const adText = (ad: AdSpec): string => {
  if (ad.kind === "line" || ad.kind === "image") return [...(ad.setup ?? []), ...ad.punch].join(" ");
  if (ad.kind === "product") return `${ad.headline} ${ad.sub}`;
  if (ad.kind === "big") return ad.lines.join(" ").replace(/\*/g, "");
  return `${ad.field}. As it arrived: ${ad.raw}. As people see it: ${ad.clean}.`;
};

/** The file an advert is exported to, under `/assets/creative/`. */
export const exportName = (id: string, format: AdFormat, slide?: number, ext: "png" | "jpg" = "png") =>
  `${id}${slide === undefined ? "" : `-${slide + 1}`}-${format}.${ext}`;
/** The moving version of an advert, as a video. */
export const videoName = (id: string, format: AdFormat) => `${id}-${format}.mp4`;
/** A carousel's two bundles: one PDF (LinkedIn takes a carousel as a PDF) and a zip of its cards as JPEGs. */
export const deckName = (id: string, format: AdFormat, kind: "pdf" | "zip") => `${id}-${format}.${kind === "pdf" ? "pdf" : "jpg.zip"}`;
/** The two shapes a carousel comes in. */
export const deckFormats = ["square", "portrait"] as const;
