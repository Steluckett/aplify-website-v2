/**
 * Copy for the Customers page (`/customers`, 23 Dec 2026): careers sites
 * running Aplify today, each with a link out to the live page. Stephen: it
 * is here for proof, and so a buyer can go and use the thing.
 *
 * - The four addresses are the clients' own live pages, given by Stephen on
 *   23 Dec 2026, and the logos are used with their say-so.
 * - What each runs is stated exactly: Brandon Trust, Cygnet and Caring Homes
 *   run the job search AND Aplify Apply; Voyage Care runs the job search
 *   only, so nothing beside its name mentions applying.
 * - The only figure is the approved one (Brandon Trust, application
 *   drop-off rate 85% to 30%), shown by Home's own proof band. No figure is
 *   given for anyone else, and nothing describes a client's business.
 * - `shot` is a picture of the top of each live page, taken on 23 Dec 2026
 *   with its cookie banner declined (`public/assets/customers/`, 1280 by
 *   889; the card shows the top of it). Retake one when a client redesigns.
 * - Each client is to add a "powered by Aplify" link back, which is where
 *   the search value is; ours out to them are for the reader.
 */
import { unwidow } from "@/utils/text/no-widow";

export const customersMeta = {
  title: "Customers - Careers sites running Aplify today",
  description:
    "See Aplify live on real careers sites. Open one, search for a job near you and start an application: Brandon Trust, Cygnet, Caring Homes and Voyage Care.",
  path: "/customers",
} as const;

export const customersHero = unwidow({
  eyebrow: "Customers",
  lead: "Don't take our word for it.",
  accent: "Go and use it.",
  standfirst:
    "Aplify is live on these careers sites today. Open one, search for a job near you and start an application. None of it is a demo, so maybe don't finish the application.",
  primary: "Book a demo",
} as const);

export const customersLive = unwidow({
  label: "Careers sites running Aplify",
  /* After the name of each part: "Job search, live on their site". */
  running: "live on their site",
  visit: "See it live",
  jump: "Live on",
  /** Read out after the link's label: it opens the client's own site. */
  external: "opens their site in a new tab",
  sites: [
    {
      name: "Brandon Trust",
      logo: "/assets/case-studies/brandon-lockup.png",
      ratio: 642 / 311,
      href: "https://careers.brandontrust.org/care/",
      host: "careers.brandontrust.org",
      shot: "/assets/customers/brandon-live.jpg",
      id: "brandon-trust",
      heading: "Search, apply, done. All on their own site.",
      runs: ["Job search", "Aplify Apply"],
      line: "Search for a role by place, then apply on the same site with no account.",
      /* The approved figure, worded as a drop-off rate. */
      proof: { figure: "30%", label: "application drop-off rate, down from 85% on the ATS form" },
    },
    {
      name: "Cygnet",
      logo: "/assets/case-studies/cygnet.svg",
      ratio: 220 / 88,
      href: "https://join.cygnetgroup.com/care/",
      host: "join.cygnetgroup.com",
      shot: "/assets/customers/cygnet-live.jpg",
      id: "cygnet",
      heading: "From the search to the application, without leaving Cygnet.",
      runs: ["Job search", "Aplify Apply"],
      line: "The job search and the full application, on Cygnet's own careers pages.",
    },
    {
      name: "Caring Homes",
      logo: "/assets/case-studies/caring-homes-careers.png",
      ratio: 1072 / 425,
      href: "https://join.caringhomescareers.co.uk/care/",
      host: "join.caringhomescareers.co.uk",
      shot: "/assets/customers/caring-live.jpg",
      id: "caring-homes",
      heading: "Find a role nearby. Apply where you found it.",
      runs: ["Job search", "Aplify Apply"],
      line: "Find a role near you and apply without leaving the page you found it on.",
    },
    {
      name: "Voyage Care",
      logo: "/assets/case-studies/voyage-care.png",
      ratio: 510 / 122,
      href: "https://careers.voyagecare.com/",
      host: "careers.voyagecare.com",
      shot: "/assets/customers/voyage-live.jpg",
      id: "voyage-care",
      heading: "Every role, nearest first.",
      runs: ["Job search"],
      line: "The job search across the whole careers site, nearest job first.",
    },
  ],
} as const);

/**
 * The same live sites, shown near the foot of the Job search and Aplify
 * Apply pages (`customers/live-on.tsx`, 23 Dec 2026). The Apply page lists
 * only the clients running Aplify Apply, so Voyage Care is not on it.
 */
export const customersLiveOn = unwidow({
  eyebrow: "See it running",
  all: { label: "All customers", href: "/customers" },
  search: {
    heading: "This search is live on real careers sites.",
    copy: "Open one and search from your own postcode. It's the quickest way to see whether it's for you.",
  },
  apply: {
    heading: "Try the application on a live careers site.",
    copy: "Three employers run Aplify Apply today. Start an application and count the taps. Maybe don't send it.",
  },
} as const);

export const customersTry = unwidow({
  id: "what-to-try",
  eyebrow: "While you're there",
  heading: "Four things worth trying on a live site.",
  copy: "Do them on your phone. It's where most of your candidates are.",
  items: [
    { lead: "Search from your own postcode.", text: "The results come back nearest first, with how long each one takes to get to." },
    { lead: "Switch to the map.", text: "The same jobs as pins. Zoom in on where you'd actually travel to." },
    { lead: "Open a job, then go back.", text: "Your search is still there. So is the job you just looked at." },
    { lead: "Start an application.", text: "No account, no password, no second website. Count the taps." },
  ],
} as const);

export const customersClose = unwidow({
  line: "Seen enough of other people's careers sites?",
  muted: "Let's talk about yours.",
  cta: "Book a demo",
} as const);
