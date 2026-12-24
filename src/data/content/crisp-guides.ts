/**
 * The guides (`/guides`, 23 Dec 2026): one plain answer each to a question a
 * recruiter types into a search engine, linking into the product page it
 * belongs to. Lee's point, that people search for help by name, is why they
 * exist; seven to start (one leads the index, six fill the grid under it),
 * because a few good ones beat thirty thin ones.
 *
 * Rules, on top of the three at the top of `crisp.ts`:
 * - Teach first. Aplify comes last, once, as "Where Aplify comes in".
 * - No invented figures. The only number is the approved one (Brandon Trust,
 *   application drop-off rate 85% to 30%). Nothing says "X% of candidates".
 * - No ranking promise, no go-live time, no ATS or job board named.
 * - Each has a checklist somebody can run on their own careers site, which
 *   is the page's working part (`guides/checklist.tsx`).
 * - The picture is one of the adverts' (`public/assets/creative-art/`, made
 *   for `/creative`), and `line` is that advert's own words, so a guide and
 *   the advert that leads to it look and sound like the same company.
 * - `updated` is not shown on the page (Stephen: no publish dates). It goes
 *   in the page's structured data and the sitemap, where search engines use
 *   it to judge how fresh a page is. Change it when a guide is rewritten.
 * - In text, `[words](/path)` is a link to another page of the site.
 */
import { unwidow } from "@/utils/text/no-widow";

export type GuideBlock =
  | { readonly kind: "p"; readonly text: string }
  | { readonly kind: "list"; readonly items: readonly string[] }
  | {
      readonly kind: "steps";
      readonly items: readonly {
        readonly lead: string;
        readonly text: string;
      }[];
    }
  | {
      readonly kind: "swap";
      readonly from: string;
      readonly to: string;
      readonly rows: readonly { readonly from: string; readonly to: string }[];
    }
  | { readonly kind: "note"; readonly text: string };

export type GuideSection = {
  readonly id: string;
  readonly heading: string;
  readonly blocks: readonly GuideBlock[];
};

export type Guide = {
  readonly slug: string;
  /** The short name, for cards and links. */
  readonly label: string;
  readonly title: string;
  readonly description: string;
  /** The line on a guide's card, in the site's own voice. `description` is
   *  written for search results and reads like it. */
  readonly card: string;
  readonly standfirst: string;
  readonly minutes: number;
  readonly updated: string;
  readonly topic: string;
  /**
   * Decorative: the picture repeats the line beside it, so it has no alt
   * text. `ground` is one of the adverts' grounds, and the six are mixed on
   * purpose (Stephen, 23 Dec 2026): grey, the blue and the black. `place`
   * is where the cut-out sits along the foot; `left` also turns it to face
   * in, so they are not all ranged bottom right.
   */
  readonly art: {
    readonly src: string;
    readonly ground: "band" | "azure" | "night";
    readonly place: "left" | "centre" | "right";
    /** A tall subject (a man in a hat, a ring of keys): crop into it less on a card, or its top is lost. */
    readonly tall?: boolean;
    /** The subject stands well to the right of its artwork: slide it further across to centre it on a card. */
    readonly far?: boolean;
    /** Set larger at the top of its own guide: a subject that can take it. */
    readonly big?: boolean;
    /**
     * How much of the artwork is empty above the subject, as a share of its
     * height (measured from the file, rounded down). At the top of a guide
     * the picture may rise that far past the room under the line and still
     * clear the words.
     */
    readonly head: number;
  };
  readonly line: { readonly setup: string; readonly punch: string };
  readonly sections: readonly GuideSection[];
  readonly check: {
    readonly heading: string;
    readonly intro: string;
    readonly items: readonly string[];
    /** Said for none or few ticked, some, and all or nearly all. */
    readonly verdicts: readonly [string, string, string];
  };
  readonly aplify: {
    readonly text: string;
    readonly links: readonly {
      readonly label: string;
      readonly href: string;
    }[];
  };
  readonly ask: string;
  readonly related: readonly string[];
};

export const guidesMeta = {
  title: "Guides - Getting your jobs found and your applications finished",
  description:
    "Short, plain guides for recruitment teams: Google for Jobs, AI search, SEO for job adverts, job titles, application forms and knowing where your hires come from.",
  path: "/guides",
} as const;

export const guidesIntro = unwidow({
  eyebrow: "Guides",
  lead: "Straight answers.",
  accent: "No webinar required.",
  standfirst:
    "Short guides on getting your jobs found and your applications finished. Each one ends in a checklist you can run on your own careers site this afternoon.",
  read: "min read",
  open: "Read the guide",
  listLabel: "All guides",
} as const);

/** The words around an article that every guide shares. */
export const guideChrome = unwidow({
  eyebrow: "Guide",
  back: "All guides",
  contents: "In this guide",
  checkLabel: "Checklist",
  tally: "ticked",
  reset: "Start again",
  aplify: "Where Aplify comes in",
  ask: "Ask Aplify about this",
  related: "Keep reading",
  close: {
    line: "Rather see it than read about it?",
    /* "Fifteen minutes, your own jobs." came out (Stephen, 23 Dec 2026): a
       feed takes longer than that to map, so no time is promised. Showing
       someone their own jobs is true when they send a feed before the call. */
    muted: "Send us your job feed and we'll show you on your own jobs.",
    cta: "Book a demo",
  },
} as const);

const ART = "/assets/creative-art";

export const guides: readonly Guide[] = unwidow([
  {
    slug: "jobs-showing-via-a-job-board-on-google",
    label: "Via a job board on Google",
    title: "Why your jobs show \u201cvia a job board\u201d on Google",
    description:
      "Why Google for Jobs lists your vacancy under a job board's name instead of yours, what that costs you in applications, and how to get your own listing shown.",
    card: "Your job is in Google's jobs box, under somebody else's name. Why, and how to fix it.",
    standfirst:
      "You search for one of your own jobs, and there it is in the jobs box. With somebody else's name under it. Here's why that happens, what it costs, and how to put it right.",
    minutes: 4,
    updated: "2026-12-23",
    topic: "Google for Jobs",
    art: {
      src: `${ART}/thames.png`, head: 0.29,
      ground: "night",
      place: "right",
      tall: true, far: true,
    },
    line: {
      setup: "If your job feed was a river, it would be the Thames. In 1832.",
      punch:
        "Aplify Intelligence cleans it up before anyone has to swim in it.",
    },
    sections: [
      {
        id: "what-via-means",
        heading: "What \u201cvia\u201d actually means",
        blocks: [
          {
            kind: "p",
            text: "Google for Jobs doesn't hold jobs of its own. It reads job pages across the web and lists what it finds. Under each listing it says where it found it, and that's the \u201cvia\u201d.",
          },
          {
            kind: "p",
            text: "So \u201cvia a job board\u201d doesn't mean the board posted your job to Google. It means Google read the board's copy of your job, and either never found yours or couldn't make sense of it.",
          },
        ],
      },
      {
        id: "why-google-chose-the-board",
        heading: "Why Google chose the board's copy over yours",
        blocks: [
          {
            kind: "p",
            text: "Job boards are built to be read by Google. Every job has its own page, and each page carries its facts in labels a machine can read: the title, the employer, the pay, the place, the date it closes.",
          },
          {
            kind: "p",
            text: "The same job on your own careers site often has none of that. It tends to fall down in one of three ways:",
          },
          {
            kind: "list",
            items: [
              "It sits on your ATS's web address, not yours, so Google doesn't connect it with your careers site at all.",
              "The page builds itself after it loads. Google arrives, sees an empty page and moves on.",
              "The page is there, but the facts aren't labelled, so Google can't tell the pay from the postcode.",
            ],
          },
          {
            kind: "p",
            text: "Given one copy it can read and one it can't, Google shows the one it can read. It isn't a judgement on you. It's a machine taking the easy option.",
          },
        ],
      },
      {
        id: "what-it-costs",
        heading: "What it costs you",
        blocks: [
          {
            kind: "p",
            text: "The listing looks fine. The damage is in what happens when somebody clicks Apply.",
          },
          {
            kind: "steps",
            items: [
              {
                lead: "They land on the job board.",
                text: "Surrounded by other employers' jobs, some of them paying more.",
              },
              {
                lead: "They click Apply again.",
                text: "Now they're on your ATS, being asked to create an account.",
              },
              {
                lead: "They leave.",
                text: "You were found. Then you lost them, two websites later.",
              },
            ],
          },
          {
            kind: "p",
            text: "If that listing was a paid one, you also paid for the privilege.",
          },
        ],
      },
      {
        id: "how-to-fix-it",
        heading: "How to get your own listing shown",
        blocks: [
          {
            kind: "p",
            text: "Give Google a better copy than the board's, on your own site. That means four things, for every job:",
          },
          {
            kind: "list",
            items: [
              "A page of its own for each job, on your own web address.",
              "The whole job in the page when it loads, not added by a script afterwards.",
              "The facts labelled the way Google asks: title, description, date posted, employer and location at the least, and pay and closing date if you have them.",
              "The page closed or removed on the day the job closes, so Google doesn't keep sending people to it.",
            ],
          },
          {
            kind: "note",
            text: "Nobody can promise where Google puts a listing, or that it will always prefer yours. What you control is whether it has a complete, current page of yours to choose.",
          },
        ],
      },
    ],
    check: {
      heading: "Check one of your own jobs",
      intro:
        "Open a private window, search for a live job by its title and town, and tick what's true.",
      items: [
        "The job appears in Google's jobs box.",
        "The listing carries our name, not a job board's.",
        "Apply takes people to our own site.",
        "The listing shows the pay.",
        "The listing shows a real place, not a code.",
        "A job we closed last month is nowhere to be seen.",
      ],
      verdicts: [
        "Google is reading somebody else's copy of your jobs, or none at all. Start with a page for every job on your own site.",
        "You're in, but not in control of it. The gaps you've left are what a job board fills.",
        "That's how it should look. Check a second job from a different part of the business before you relax.",
      ],
    },
    aplify: {
      text: "Aplify gives every job its own page on your site, labels it the way Google asks, and closes it when the job closes in your ATS. Apply then goes to your own short form, not back to the ATS.",
      links: [
        {
          label: "Google for Jobs, explained",
          href: "/get-found/google-for-jobs",
        },
        { label: "Aplify Apply", href: "/aplify-apply" },
      ],
    },
    ask: "Why do my jobs show via a job board on Google for Jobs?",
    related: [
      "why-your-jobs-dont-show-in-search",
      "can-ai-read-your-job-adverts",
    ],
  },
  {
    slug: "can-ai-read-your-job-adverts",
    label: "Can AI read your job adverts?",
    title: "How to check whether AI can read your job adverts",
    description:
      "Three quick tests to see whether ChatGPT, Gemini and other AI assistants can read your job adverts, and what to fix first if they can't. GEO for recruitment, without the jargon.",
    card: "Three tests, ten minutes, no software. Find out whether an assistant can read your jobs.",
    standfirst:
      "People have started asking AI assistants for jobs the way they used to ask Google. An assistant gives one answer, and your job is in it or it isn't. Three tests, ten minutes, no software.",
    minutes: 5,
    updated: "2026-12-23",
    topic: "AI search",
    art: {
      src: `${ART}/keys.png`, head: 0.05,
      ground: "azure",
      place: "centre",
      tall: true,
    },
    line: {
      setup: "Some things are hard to find.",
      punch: "Your jobs shouldn't be one of them.",
    },
    sections: [
      {
        id: "why-it-matters",
        heading: "Why this is different from Google",
        blocks: [
          {
            kind: "p",
            text: "A search engine gives a page of links and lets the person choose. Being fourth is survivable. An AI assistant reads the pages itself and gives one answer, so there's no fourth place.",
          },
          {
            kind: "p",
            text: "You'll see this called GEO, for generative engine optimisation, or AEO, or AI SEO. The names are new. The work isn't: an assistant can only recommend what it can read.",
          },
        ],
      },
      {
        id: "test-one",
        heading: "Test one: ask it",
        blocks: [
          {
            kind: "p",
            text: "Pick a job you have live. Open an assistant and ask the way a candidate would, with the town and something specific:",
          },
          {
            kind: "list",
            items: [
              "\u201cNight warehouse jobs near Holbeck paying over £13 an hour.\u201d",
              "\u201cSupport worker jobs in Headingley that don't need experience.\u201d",
              "\u201cWho is hiring kitchen assistants in Leeds right now?\u201d",
            ],
          },
          {
            kind: "p",
            text: "Look at where the answer comes from, not just whether you're in it. If your job appears but the source is a job board, the assistant read the board's copy, and that's where it will send people.",
          },
          {
            kind: "note",
            text: "Assistants don't all work the same way and they change often, so one missing answer proves little. Three or four misses across different jobs is a pattern.",
          },
        ],
      },
      {
        id: "test-two",
        heading: "Test two: switch the scripts off",
        blocks: [
          {
            kind: "p",
            text: "Open one of your job pages, then turn off JavaScript in your browser's settings and reload it. What's left is roughly what a machine sees when it visits.",
          },
          {
            kind: "p",
            text: "If the title, the pay and the description are still there, good. If you're looking at a logo and a blank page, the job is being added by a script after the page loads, and a lot of machines never wait for it.",
          },
        ],
      },
      {
        id: "test-three",
        heading: "Test three: read it like a machine",
        blocks: [
          {
            kind: "p",
            text: "Now read the advert as if you knew nothing about your organisation. An assistant answering \u201cjobs over £13 an hour near Holbeck\u201d needs three plain facts. Check each one.",
          },
          {
            kind: "swap",
            from: "Hard to use",
            to: "Easy to quote",
            rows: [
              {
                from: "WHSE OP - Nights (Grade 2)",
                to: "Night warehouse operative",
              },
              { from: "Competitive salary", to: "£13.40 an hour" },
              { from: "Various locations", to: "Holbeck, Leeds" },
              { from: "4ON4OFF NIGHTS 12HR", to: "Nights, four on, four off" },
            ],
          },
          {
            kind: "p",
            text: "Adjectives give a machine nothing to match. Facts do.",
          },
        ],
      },
      {
        id: "what-to-fix-first",
        heading: "What to fix first",
        blocks: [
          {
            kind: "steps",
            items: [
              {
                lead: "Get the job onto your own site.",
                text: "A page for each job, at your own address, with the whole job in it when it loads.",
              },
              {
                lead: "Say the facts plainly.",
                text: "A title people would say out loud, pay as a number, an exact place, the hours.",
              },
              {
                lead: "Label them.",
                text: "The same labels Google for Jobs reads. It's one piece of work, used twice.",
              },
              {
                lead: "Take closed jobs down.",
                text: "A stale advert that gets recommended is worse than no advert.",
              },
            ],
          },
          {
            kind: "p",
            text: "You don't need a special file, a plugin or a consultant for any of that. You need job pages that say what the job is.",
          },
        ],
      },
    ],
    check: {
      heading: "Could an assistant recommend this job?",
      intro: "Take one live job and tick what's true of its page.",
      items: [
        "The job has a page of its own on our own web address.",
        "The job is still on the page with scripts switched off.",
        "The title is something a person would say out loud.",
        "The pay is a number, not \u201ccompetitive\u201d.",
        "The place is a town or a postcode, not \u201cvarious\u201d.",
        "The job comes down on the day it closes.",
      ],
      verdicts: [
        "As things stand, an assistant has very little to go on. Start with test two: if the page is empty without scripts, nothing else matters yet.",
        "Readable in places. The boxes you couldn't tick are the facts an assistant would have to guess, and it won't guess.",
        "This is a job a machine can read. Nobody can promise it gets recommended, but nothing on the page is stopping it.",
      ],
    },
    aplify: {
      text: "Aplify puts every job on its own page on your site, with the facts in the page and labelled. Aplify Intelligence tidies the title, pay, place and hours once, for every job, working on the advert's words and never its facts.",
      links: [
        { label: "AI search and GEO, explained", href: "/get-found/ai-search" },
        { label: "Aplify Intelligence", href: "/aplify-intelligence" },
      ],
    },
    ask: "How does Aplify get my jobs ready for AI search?",
    related: [
      "job-titles-people-search-for",
      "jobs-showing-via-a-job-board-on-google",
    ],
  },
  {
    slug: "why-your-jobs-dont-show-in-search",
    label: "Why your jobs don't show in search",
    title: "Why you can't find your own jobs on Google",
    description:
      "Four reasons job adverts on an ATS rarely appear in ordinary search results, and what a job page needs so search engines can find, read and list it. Recruitment SEO in plain English.",
    card: "Your careers site is nowhere and a job board comes first. Four reasons, and what to change.",
    standfirst:
      "Search for one of your own vacancies by its title and town. If the first thing you see is a job board, and your careers site is nowhere, you're in good company. Here's what's going on.",
    minutes: 4,
    updated: "2026-12-23",
    topic: "SEO for job adverts",
    art: { src: `${ART}/haystack.png`, head: 0.18, ground: "band", place: "left" },
    line: {
      setup: "Have you ever searched for one of your own jobs on Google?",
      punch: "Be honest.",
    },
    sections: [
      {
        id: "the-test",
        heading: "First, do the search",
        blocks: [
          {
            kind: "p",
            text: "Use a private window, so Google isn't flattering you with your own history. Type the job title and the town, nothing else. Then look at the ordinary results, under the adverts and the jobs box.",
          },
          {
            kind: "p",
            text: "You're looking for a result that goes to your own careers site, for that job. Most employers don't find one, and it's rarely because of anything they wrote.",
          },
        ],
      },
      {
        id: "four-reasons",
        heading: "Four things an ATS job page tends to do",
        blocks: [
          {
            kind: "p",
            text: "An ATS is built to process applications and keep records straight, and it's good at both. Being found by a search engine was never in the brief.",
          },
          {
            kind: "steps",
            items: [
              {
                lead: "It lives on someone else's address.",
                text: "The job is on the ATS's website. Whatever it earns in search, it earns for them. Your careers site gets nothing.",
              },
              {
                lead: "It loads empty.",
                text: "The page assembles itself after it opens. A search engine that doesn't wait sees a blank and files it as one.",
              },
              {
                lead: "Its address is a code.",
                text: "A string of numbers and letters tells nobody, human or machine, what the job is.",
              },
              {
                lead: "It never leaves.",
                text: "Closed jobs stay up, or turn into error pages. Search engines learn that your links lead nowhere.",
              },
            ],
          },
        ],
      },
      {
        id: "what-a-job-page-needs",
        heading: "What a job page needs to be found",
        blocks: [
          {
            kind: "p",
            text: "Nothing exotic. It's what every other page on your website already has.",
          },
          {
            kind: "list",
            items: [
              "A page of its own for each job, on your own site.",
              "An address a person can read, with the job in it.",
              "The title, pay, place and description in the page when it loads.",
              "A title and a place written the way people search, not the way the ATS files them.",
              "A place in your sitemap while the job is open, and out of it when the job closes.",
            ],
          },
          {
            kind: "p",
            text: "It's just never been done for the jobs, because the jobs were never really on your site.",
          },
        ],
      },
      {
        id: "what-it-wont-do",
        heading: "What this won't do",
        blocks: [
          {
            kind: "p",
            text: "It won't put you first. Search engines decide the order, and anybody who guarantees a position is selling something else.",
          },
          {
            kind: "p",
            text: "What it does is make every job count towards your own site, month after month, without paying for the click. It's slow, it compounds, and it's yours.",
          },
        ],
      },
    ],
    check: {
      heading: "Check one of your job pages",
      intro: "Open a live job from your careers site and tick what's true.",
      items: [
        "The address in the browser is our own website, not our ATS's.",
        "I can tell what the job is from the address alone.",
        "The job is still on the page with scripts switched off.",
        "The title is how somebody would search for the job.",
        "The page shows the pay and a real place.",
        "A job we closed recently no longer opens as if it were live.",
      ],
      verdicts: [
        "Your jobs are on the internet, just not on your website. Everything they earn in search is going to somebody else.",
        "Halfway there. The unticked boxes are usually the first two, and they're the ones that matter most.",
        "These are pages a search engine can work with. Now it's a matter of time and of keeping them current.",
      ],
    },
    aplify: {
      text: "Aplify gives each job a page of its own on your site, with the whole job in it, and keeps your sitemap current as jobs open and close. Nothing changes in your ATS.",
      links: [
        {
          label: "SEO for job pages, explained",
          href: "/get-found/seo-for-jobs",
        },
        { label: "Job search", href: "/job-search" },
      ],
    },
    ask: "How does Aplify help my jobs show up in search results?",
    related: [
      "jobs-showing-via-a-job-board-on-google",
      "job-titles-people-search-for",
    ],
  },
  {
    slug: "job-titles-people-search-for",
    label: "Job titles people search for",
    title: "How to write job titles people actually search for",
    description:
      "Why job titles from an ATS are full of codes, grades and reference numbers, what a good job title contains, and how to tidy pay, place and hours without changing the facts.",
    card: "Nobody searches for a reference number. Where titles like that come from, and the fix.",
    standfirst:
      "Nobody has ever typed \u201cREQ-48213 Support Wkr (Nights)\u201d into a search box. Yet that's the title on the advert. Here's where titles like that come from and how to fix them.",
    minutes: 4,
    updated: "2026-12-23",
    topic: "Job adverts",
    art: { src: `${ART}/crossword.png`, head: 0.22, ground: "azure", place: "right" },
    line: {
      setup: "Some things should be cryptic.",
      punch: "Your job titles aren't one of them.",
    },
    sections: [
      {
        id: "where-bad-titles-come-from",
        heading: "Where the codes come from",
        blocks: [
          {
            kind: "p",
            text: "Nobody sets out to write a bad title. The title on your advert was usually written for something else: a requisition, a pay grade, a budget line. It made perfect sense to the person who typed it into the ATS.",
          },
          {
            kind: "p",
            text: "Then the ATS published it, unchanged, to people who have never heard of Grade 2 and don't know what WHSE stands for.",
          },
        ],
      },
      {
        id: "what-a-good-title-has",
        heading: "What a good job title has in it",
        blocks: [
          {
            kind: "list",
            items: [
              "The job, in the words somebody would use to describe it to a friend.",
              "The thing that makes it this job and not a similar one, if it matters: nights, senior, weekend.",
              "Nothing else.",
            ],
          },
          {
            kind: "p",
            text: "What it leaves out is just as important. Reference numbers, grades, cost centres, the site code and \u201curgently required\u201d all belong somewhere else, or nowhere.",
          },
          {
            kind: "swap",
            from: "As the ATS had it",
            to: "As a person would say it",
            rows: [
              {
                from: "WHSE OP - Nights (Grade 2) REF 2231",
                to: "Night warehouse operative",
              },
              {
                from: "REQ-48213 Support Wkr (Nights)",
                to: "Night support worker",
              },
              {
                from: "KIT ASST x2 LDS **IMMEDIATE START**",
                to: "Kitchen assistant",
              },
            ],
          },
        ],
      },
      {
        id: "pay-place-hours",
        heading: "The same goes for pay, place and hours",
        blocks: [
          {
            kind: "p",
            text: "The title gets the attention, but people filter on three other things before they read a word of the description. Each has the same problem.",
          },
          {
            kind: "swap",
            from: "As the ATS had it",
            to: "As a person would say it",
            rows: [
              { from: "Hourly rate 13.40 GBP (nights)", to: "£13.40 an hour" },
              { from: "LDS11 / Holbeck / W.Yorks", to: "Holbeck, Leeds" },
              { from: "4ON4OFF NIGHTS 12HR", to: "Nights, four on, four off" },
            ],
          },
        ],
      },
      {
        id: "the-one-rule",
        heading: "The one rule: change the words, never the facts",
        blocks: [
          {
            kind: "p",
            text: "Tidying a title is not the same as improving the job. Every word in the clean version has to be traceable to the original. If the ATS says nights, you can say nights. You can't add \u201cflexible\u201d because it sounds nicer.",
          },
          {
            kind: "p",
            text: "The same goes for the description. Rewriting it so a person can read it is fine. Adding a duty, a benefit or a requirement that wasn't there is making things up, and somebody will turn up on day one expecting it.",
          },
        ],
      },
    ],
    check: {
      heading: "Check your last ten job titles",
      intro:
        "Pull up the last ten jobs you advertised and tick what's true of all of them.",
      items: [
        "No title has a reference number in it.",
        "No title has a grade, band or cost centre in it.",
        "No title uses an abbreviation a candidate wouldn't know.",
        "No title is in capitals.",
        "Every job shows its pay as a figure.",
        "Every job shows a town or area, not a site code.",
      ],
      verdicts: [
        "Your adverts are still talking to the finance system. People are searching in English.",
        "Some of these are getting through clean. The ones that aren't will be coming from the same few people or the same template.",
        "Your titles are in good shape. If that takes somebody an hour a week to keep up, that's the part worth automating.",
      ],
    },
    aplify: {
      text: "Aplify Intelligence does this for every job as it arrives from your ATS: the title, pay, place, hours, summary and description, tidied once and in your tone of voice. It never adds a duty, a benefit or a requirement.",
      links: [
        { label: "Aplify Intelligence", href: "/aplify-intelligence" },
        { label: "Get found", href: "/get-found" },
      ],
    },
    ask: "What does Aplify Intelligence change in a job advert?",
    related: [
      "can-ai-read-your-job-adverts",
      "why-your-jobs-dont-show-in-search",
    ],
  },
  {
    slug: "how-long-should-a-job-application-take",
    label: "How long should an application take?",
    title: "How long should a job application take?",
    description:
      "Why candidates abandon job application forms, the five things that lose them before the first question, and what to ask up front and what to leave for later.",
    card: "Shorter than yours, probably. What loses people before they reach the first question.",
    standfirst:
      "Shorter than yours, probably. The honest test is to apply for one of your own jobs, on your phone, on the bus. Most people who try it don't get to the end either.",
    minutes: 5,
    updated: "2026-12-23",
    topic: "Applications",
    art: {
      src: `${ART}/monkey-laughing.png`, head: 0.21,
      ground: "night",
      place: "centre",
    },
    line: {
      setup:
        "Your application form looks like it was built by a monkey with a stick.",
      punch: "And you wonder why nobody finishes it.",
    },
    sections: [
      {
        id: "the-honest-test",
        heading: "The honest test",
        blocks: [
          {
            kind: "p",
            text: "Pick a live job. Take out your phone, not your work laptop. Start from where a candidate would start, an advert or a search result, and apply. Time it.",
          },
          {
            kind: "p",
            text: "Count three things as you go: how many websites you pass through, how many times you're asked for something you've already given, and how many times you think about stopping.",
          },
          {
            kind: "p",
            text: "Would you apply for a job using your own application form? Be honest.",
          },
        ],
      },
      {
        id: "five-ways",
        heading: "Five ways to lose a candidate before question one",
        blocks: [
          {
            kind: "steps",
            items: [
              {
                lead: "Ask them to create an account.",
                text: "With a password. And a confirmation email. For a job they haven't decided they want yet.",
              },
              {
                lead: "Send them to a different site to apply.",
                text: "New address, new design, new doubts about whether this is real.",
              },
              {
                lead: "Ask fifty questions.",
                text: "Starting with their life story, most of which is on the CV you're about to ask for anyway.",
              },
              {
                lead: "Make sure none of it works on a phone.",
                text: "Tiny boxes, a file upload that wants a document they don't have with them.",
              },
              {
                lead: "Then say nothing.",
                text: "For weeks. They'll assume it didn't go through, and tell their friends.",
              },
            ],
          },
          {
            kind: "p",
            text: "None of these was anybody's decision. They're what an ATS does by default, because it was built to hold records, not to be pleasant.",
          },
        ],
      },
      {
        id: "so-how-long",
        heading: "So how long should it take?",
        blocks: [
          {
            kind: "p",
            text: "Short enough to finish in one go, on a phone, without having to go and find anything. For most roles that's a few minutes.",
          },
          {
            kind: "p",
            text: "The useful question isn't the number. It's what you actually need in order to decide whether to speak to somebody. For most hiring that's who they are, how to reach them, and two or three things that would rule them in or out.",
          },
          {
            kind: "p",
            text: "Everything else is for later, once they've had a conversation and want the job: the full history, the references, the equal opportunities form. Asking for it up front doesn't get you better candidates. It gets you fewer.",
          },
        ],
      },
      {
        id: "what-to-ask",
        heading: "What to ask, and when",
        blocks: [
          {
            kind: "swap",
            from: "Ask when they apply",
            to: "Leave until later",
            rows: [
              {
                from: "Name and how to reach them",
                to: "Full employment history",
              },
              { from: "The few questions that decide it", to: "References" },
              {
                from: "A CV, if they have one to hand",
                to: "Bank and payroll details",
              },
              {
                from: "Consent to hold their details",
                to: "Anything you already have on the CV",
              },
            ],
          },
          {
            kind: "p",
            text: "Those few deciding questions will differ by job. A driver needs a licence. A night role needs someone who can work nights. Ask those, not the same generic twenty for everyone.",
          },
        ],
      },
      {
        id: "proof",
        heading: "Does it make a difference?",
        blocks: [
          {
            kind: "p",
            text: "It did for Brandon Trust. On their ATS form, the application drop-off rate was 85%. With a short application on their own site, it's 30%. Same jobs, same adverts, same people.",
          },
          {
            kind: "p",
            text: "You can [try that application yourself](/customers) on their live careers site.",
          },
        ],
      },
    ],
    check: {
      heading: "Apply for one of your own jobs",
      intro: "Do it on your phone, then tick what was true.",
      items: [
        "I never had to create an account or a password.",
        "I stayed on one website from the advert to the end.",
        "I was never asked for something I'd already given.",
        "Every question was one I'd need answered before a first conversation.",
        "It all worked with one thumb.",
        "I got an email straight away saying it had arrived.",
      ],
      verdicts: [
        "That form is costing you applicants every day, and your adverts are paying to send people to it.",
        "Better than most, with a few places where people will be quietly giving up. The account and the redirect are the big two.",
        "That's an application people finish. Keep an eye on it, because forms grow a question at a time.",
      ],
    },
    aplify: {
      text: "Aplify Apply is a short application on your own site, built for phones: no account, no password, no redirect. The questions can differ by job family, and the application still lands in your dashboard and your ATS.",
      links: [
        { label: "Aplify Apply", href: "/aplify-apply" },
        { label: "See it on live careers sites", href: "/customers" },
      ],
    },
    ask: "How is Aplify Apply different from my ATS application form?",
    related: ["where-do-your-hires-come-from", "job-titles-people-search-for"],
  },
  {
    slug: "where-do-your-hires-come-from",
    label: "Where do your hires come from?",
    title: "How to find out where your hires actually come from",
    description:
      "Why recruitment source tracking breaks when candidates are redirected to an ATS, the difference between first touch and last click, and what to record so you know which adverts are working.",
    card: "The system says \u201cwebsite\u201d, which is true of everyone. How to keep the real answer.",
    standfirst:
      "Ask where your last hire came from and the system says \u201cwebsite\u201d. Which is true of everyone, and tells you nothing. Here's why the answer got lost and how to keep hold of it.",
    minutes: 4,
    updated: "2026-12-23",
    topic: "Reporting",
    art: { src: `${ART}/ear.png`, head: 0.26, ground: "band", place: "left" },
    line: {
      setup: "Stick your finger in your ear and say \u2018red\u2019 backwards.",
      punch:
        "That's how you look when the boss asks where your last hire came from.",
    },
    sections: [
      {
        id: "why-it-says-website",
        heading: "Why the answer is always \u201cwebsite\u201d",
        blocks: [
          {
            kind: "p",
            text: "When somebody clicks your advert, the link carries a note of where they came from. That note survives as long as they stay on one website.",
          },
          {
            kind: "p",
            text: "Then they click Apply and get sent to the ATS, on a different address. The note doesn't travel. The ATS sees a visitor arriving from your website, and writes down \u201cwebsite\u201d.",
          },
          {
            kind: "p",
            text: "So the one moment you most wanted to measure is the moment the measuring stops.",
          },
        ],
      },
      {
        id: "what-it-costs",
        heading: "What that costs",
        blocks: [
          {
            kind: "p",
            text: "Without a source, budget follows habit. The job board you've always used gets renewed. The campaign nobody can prove gets cut, sometimes while it was the one doing the work.",
          },
          {
            kind: "p",
            text: "And when somebody senior asks what the spend is achieving, the answer is three spreadsheets and a shrug. That's not a report.",
          },
        ],
      },
      {
        id: "first-touch",
        heading: "First touch, not last click",
        blocks: [
          {
            kind: "p",
            text: "People rarely apply the first time they see a job. They see an advert on Monday, think about it, and come back on Thursday by typing your name into a search engine.",
          },
          {
            kind: "p",
            text: "Count the last click and Thursday's search gets the credit. Count the first touch and Monday's advert does, which is the one that earned them. For recruitment, first touch is usually the honest one.",
          },
        ],
      },
      {
        id: "what-to-record",
        heading: "What to record against every application",
        blocks: [
          {
            kind: "list",
            items: [
              "The channel that first brought them: a job board, Google for Jobs, social, a named campaign, an AI tool.",
              "The job they applied for, and where it is.",
              "How far they got: applied, interviewed, offered, hired.",
            ],
          },
          {
            kind: "p",
            text: "The first has to be caught on your own site, before any redirect, and kept with the application all the way through. The third needs your ATS to say what happened next, so it depends on what your ATS can send back.",
          },
          {
            kind: "note",
            text: "Source tracking tells you where applicants and hires came from. It doesn't tell you what each hire cost unless you also bring your spend to it, so be wary of any report that claims a cost per hire out of thin air.",
          },
        ],
      },
    ],
    check: {
      heading: "Could you answer the question today?",
      intro: "Think about your last ten hires and tick what's true.",
      items: [
        "I can say which channel each of them first came from.",
        "\u201cWebsite\u201d or \u201cdirect\u201d isn't the answer for most of them.",
        "I can name the campaign, not just the platform.",
        "The source is recorded automatically, not asked on the form.",
        "I can see applications by channel without building a spreadsheet.",
        "I could show it to a finance director in under a minute.",
      ],
      verdicts: [
        "You're spending without a scoreboard. The likeliest cause is the redirect to your ATS, which is where the trail goes cold.",
        "You have part of the picture. If it depends on candidates telling you where they saw the job, treat it as a rough guide.",
        "You know what's working. Most recruitment teams can't say that.",
      ],
    },
    aplify: {
      text: "Aplify catches the source on your own site, before any redirect can lose it, and keeps it with the application. The channel that first brought someone is remembered for 30 days, and applications are reported by channel in the dashboard.",
      links: [
        { label: "Platform and reporting", href: "/platform" },
        { label: "Aplify Apply", href: "/aplify-apply" },
      ],
    },
    ask: "How does Aplify track where applicants come from?",
    related: [
      "how-long-should-a-job-application-take",
      "jobs-showing-via-a-job-board-on-google",
    ],
  },
  {
    slug: "candidates-who-came-second",
    label: "The candidates who came second",
    title: "What to do with the candidates who came second",
    description:
      "How to keep runner-up candidates and past applicants in touch with a talent pool they choose to join, why \u201cwe'll keep your CV on file\u201d rarely works, and how to look there before you pay to advertise again.",
    card: "You told the runners-up you'd keep their CV on file. Here's what to do with them instead.",
    standfirst:
      "You interviewed three good people and hired one. The other two wanted to work for you, and you told them you'd keep their CV on file. Then the next vacancy came up, and you paid a job board to find someone new.",
    minutes: 4,
    updated: "2026-12-23",
    topic: "Talent pools",
    art: { src: `${ART}/suit.png`, head: 0.23, ground: "azure", place: "right", tall: true, big: true, },
    line: { setup: "You paid a job board to meet them once.", punch: "Then you paid again." },
    sections: [
      {
        id: "already-paid",
        heading: "You've already paid for them",
        blocks: [
          { kind: "p", text: "Every applicant cost something to reach: the advert, the job board, the hours spent reading and interviewing. The person who came second cleared nearly every hurdle. They were good enough to hire, on a day you had one job." },
          { kind: "p", text: "Most organisations then file them under a closed vacancy and never look again. It's the most expensive list nobody uses." },
        ],
      },
      {
        id: "cv-on-file",
        heading: "Why \u201cwe'll keep your CV on file\u201d rarely means anything",
        blocks: [
          { kind: "p", text: "It's said kindly, and usually meant. It just has nothing behind it." },
          {
            kind: "steps",
            items: [
              { lead: "The CV is filed against a job that's closed.", text: "Nobody opens a closed job to look for people." },
              { lead: "You can only search by name.", text: "Which is no help when you're looking for someone you've forgotten." },
              { lead: "They hear nothing.", text: "So they assume, correctly, that it was a polite goodbye." },
              { lead: "Six months pass.", text: "The right job turns up. They work for your competitor now." },
            ],
          },
        ],
      },
      {
        id: "what-makes-people-stay",
        heading: "What makes people stay in a pool",
        blocks: [
          { kind: "p", text: "A list is for the recruiter. People only stay in something that gives them something back." },
          {
            kind: "swap",
            from: "A list of names",
            to: "A pool people stay in",
            rows: [
              { from: "They ticked a box on a form", to: "They chose to join, and know what for" },
              { from: "The odd job email, often irrelevant", to: "Told when a job that fits them goes live" },
              { from: "Nothing to come back to", to: "Somewhere of their own to update their details" },
              { from: "Searchable by name, if at all", to: "Findable by skills, experience and place" },
            ],
          },
        ],
      },
      {
        id: "asking-properly",
        heading: "Ask properly, and make it easy to leave",
        blocks: [
          { kind: "p", text: "Keeping someone's details so you can contact them about future jobs is a different thing from handling their application, and they should agree to it as its own question. Not a pre-ticked box, and not a line buried in the privacy notice." },
          {
            kind: "list",
            items: [
              "Say what they'll get: news of jobs that fit, and how often.",
              "Record that they said yes, and when.",
              "Let them change their details or leave without having to email anybody.",
              "Don't keep people forever. Decide how long, and ask again or delete.",
            ],
          },
          { kind: "note", text: "This is a plain summary, not legal advice. Check the detail with whoever looks after data protection where you work." },
        ],
      },
      {
        id: "how-to-start",
        heading: "How to start, before you buy anything",
        blocks: [
          {
            kind: "steps",
            items: [
              { lead: "Ask at the moment you say no.", text: "The rejection email is where it belongs. \u201cThis one didn't work out. Would you like to hear about others?\u201d" },
              { lead: "Note what they do and where they live.", text: "Role, skills and town are what you'll search by later." },
              { lead: "Send the jobs that fit, not all of them.", text: "One relevant email keeps someone. Ten irrelevant ones lose them." },
              { lead: "Look in the pool before you advertise.", text: "Make it a step in opening every vacancy, not an afterthought." },
            ],
          },
        ],
      },
    ],
    check: {
      heading: "Could you find last year's runner-up?",
      intro: "Think of a role you filled about six months ago, and tick what's true.",
      items: [
        "I could find the person who came second, today.",
        "They chose to stay in touch. We didn't just keep the CV.",
        "They've heard from us since, about a job that suited them.",
        "I can search past applicants by skill and place, not only by name.",
        "We look at who we already know before we pay to advertise.",
        "Anyone can update their details or leave without emailing us.",
      ],
      verdicts: [
        "You're meeting the same people twice and paying both times. Start with the question in the rejection email.",
        "You've kept some of them, but it depends on somebody's memory. A pool only works when it can be searched.",
        "That's a talent pool, not a list. Most organisations say they have one and don't.",
      ],
    },
    aplify: {
      text: "The Aplify talent pool is one people choose to join, with a one-time link and no password. They get alerts for jobs that fit and a dashboard of their own, and your team can search the pool by skills, experience and distance. It's an addition to Aplify, so the two run together.",
      links: [
        { label: "Talent pool", href: "/talent-pool" },
        { label: "Pricing", href: "/pricing" },
      ],
    },
    ask: "How does the Aplify talent pool work?",
    related: ["where-do-your-hires-come-from", "how-long-should-a-job-application-take"],
  },
] as const satisfies readonly Guide[]);

export const guideBySlug = (slug: string) =>
  guides.find((g) => g.slug === slug);
