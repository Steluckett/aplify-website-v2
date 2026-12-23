/**
 * The three legal pages: privacy notice, cookies, website terms.
 *
 * Written 18 Dec 2026 from an audit of what this site actually does, so
 * every statement here is checkable against the code:
 *
 * - No cookies are set and nothing is kept in the browser. The starter's
 *   cookie banner was taken off the site the same day: it offered analytics
 *   and marketing choices for cookies that do not exist.
 * - No analytics, advertising or tracking scripts. Fonts are self-hosted.
 * - Book a demo (`app/api/demo`) emails the answers through SendGrid and
 *   stores nothing. Ask Aplify (`app/api/ask`) sends the question to OpenAI
 *   and stores nothing.
 * - Hosting is Vercel.
 *
 * If any of that changes (analytics added, enquiries stored, a new
 * supplier), these pages change with it.
 *
 * PLANNED (Stephen, 18 Dec 2026): Google Tag Manager, deploying Meta and
 * other pixels. Before those tags fire for anyone: the cookies page lists
 * each cookie, the privacy notice names the new suppliers and purposes, the
 * consent banner goes back (`<LazyCookie />` in `app/layout.tsx`, restyled
 * to the CRISP site) and Tag Manager only fires non-essential tags after a
 * yes. The pages and the banner ship in the same release as the tags, not
 * after it.
 *
 * NOT YET CONFIRMED BY STEPHEN, and written so the page is still true
 * without them:
 * - its ICO registration number (`company` below: add it and it appears).
 *   The registered name, number and address were added from Companies
 *   House on 19 Dec 2026.
 * - a fixed retention period for demo enquiries (the notice gives the test
 *   we apply, not a number)
 * - `accounts@aplify.io` as the privacy contact (the one inbox known to be
 *   read)
 * - England and Wales as the governing law
 *
 * These are plain-English notices, not a lawyer's draft. Have them reviewed
 * before launch.
 */

/** A run of text, or a link inside a paragraph. */
export type LegalPart = string | { label: string; href: string };
/** A paragraph is a string, or parts when it carries a link. */
export type LegalPara = string | LegalPart[];

export interface LegalSection {
  id: string;
  heading: string;
  /** Paragraphs, in order. */
  body?: LegalPara[];
  /** A short list after the paragraphs: a lead in ink, then the rest. */
  points?: { lead: string; text: LegalPara }[];
  /** Paragraphs after the list. */
  after?: LegalPara[];
}

export interface LegalDoc {
  path: string;
  /** Browser title and search description. */
  meta: { title: string; description: string };
  title: string;
  /** The first thing read: the whole page in a sentence or two. */
  summary: string;
  sections: LegalSection[];
}

export const legalCommon = {
  eyebrow: "Legal",
  updatedLabel: "Last updated",
  /** ISO for the <time> element, and as written. */
  updated: { iso: "2026-12-18", text: "18 December 2026" },
  contentsLabel: "On this page",
  othersLabel: "Also",
} as const;

/**
 * Who runs the site. Lines left undefined are not printed, so nothing here
 * is guessed: fill them in and the "Who we are" sections show them.
 */
export const company: {
  name: string;
  email: string;
  legalName?: string;
  number?: string;
  address?: string;
  ico?: string;
} = {
  name: "Aplify",
  email: "accounts@aplify.io",
  /* From the Companies House register, read 19 Dec 2026 (company 17185716,
     active, incorporated 28 April 2026; Stephen is a director). */
  legalName: "Aplify Ltd",
  number: "17185716",
  address: "113 Station Road, Delamere, Northwich, CW8 2HZ",
};

/** The line a UK company's website must carry: its name, where it is
 *  registered, its number and its registered office. For the footer. */
export const companyLine = `${company.legalName} is registered in England and Wales, company number ${company.number}. Registered office: ${company.address}.`;

const mail = { label: company.email, href: `mailto:${company.email}` };

/** "Who we are", shared by the notice and the terms. */
const whoWeAre = (): LegalPara[] => {
  const lines: LegalPara[] = [];
  if (company.legalName) {
    lines.push(
      `Aplify is ${company.legalName}${company.number ? `, a company registered in England and Wales (company number ${company.number})` : ""}${company.address ? `, with its registered office at ${company.address}` : ""}.`,
    );
  }
  if (company.ico) {
    lines.push(`We are registered with the Information Commissioner's Office, registration number ${company.ico}.`);
  }
  lines.push(["You can reach us at ", mail, "."]);
  return lines;
};

export const privacy: LegalDoc = {
  path: "/privacy",
  meta: {
    title: "Privacy notice",
    description:
      "What the Aplify website collects, why, who it is shared with and your rights. No cookies, no analytics, and nothing stored on the site.",
  },
  title: "Privacy notice",
  summary:
    "This website collects very little. It sets no cookies and runs no analytics. We only receive personal details when you send them to us through the Book a demo form.",
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      body: [
        "This is the website of Aplify. For the personal details described in this notice, Aplify is the data controller: we decide how and why they are used.",
        ...whoWeAre(),
      ],
    },
    {
      id: "what-this-covers",
      heading: "What this notice covers",
      body: [
        "This notice covers this website, aplify.io, and what happens when you use it.",
        "It does not cover job applications. If you searched or applied for a job on an employer's careers site that uses Aplify, that employer decides how your details are used, and Aplify handles them on the employer's instructions. Their privacy notice is the one to read, and they are the people to contact about your application.",
      ],
    },
    {
      id: "what-we-collect",
      heading: "What we collect, and why",
      points: [
        {
          lead: "When you book a demo.",
          text: "Your name, work email address and organisation, roughly how many people you hire and how big your team is, what you would like to see, the applicant tracking system you use if you choose to tell us, and anything else you add. The form sends these to our team by email so we can reply and arrange the demo, and we send you one email to confirm we have your request. We use them for nothing else, and we do not add you to a mailing list. We keep a copy of the request in a private list that only our team can open, with a note of whether we have replied and when your demo is. The button in the confirmation email tells us it was followed, so we know the email reached you; the email carries no other tracking.",
        },
        {
          lead: "When you use Ask Aplify.",
          text: "The question you type is sent to OpenAI, which writes the answer for us. We keep a copy of the question and of the answer it was given, for up to 180 days, so we can see what people ask and make the site answer it better. We do not ask who you are, and nothing is kept with the question that says who asked it: no name, no IP address, no account and no cookie. Email addresses and phone numbers are removed from a question before it is saved. Please do not type personal details into it.",
        },
        {
          lead: "When you visit any page.",
          text: "Like every website, ours receives your IP address and basic details of your browser so the page can be sent to you. Our hosting provider keeps short-lived technical logs of these to keep the site running and secure. We do not use them to identify you or follow what you do.",
        },
      ],
      after: [
        "We rely on our legitimate interests for all three: answering a request you made to us, giving you the answer you asked for, and keeping the website working and safe. You can use the rest of the site without giving us any personal details at all.",
        "We do not buy data about you, build a profile of you, or make automated decisions about you.",
      ],
    },
    {
      id: "who-we-share-with",
      heading: "Who we share it with",
      body: [
        "We do not sell personal details, and we do not share them for anyone else's marketing. We use a small number of suppliers to run the site, and they only handle your details to do that job for us:",
      ],
      points: [
        { lead: "Vercel", text: "hosts the website." },
        { lead: "Twilio SendGrid", text: "delivers the Book a demo email to our team, and the confirmation to you." },
        { lead: "OpenAI", text: "answers Ask Aplify questions." },
        { lead: "Our email provider", text: "holds the mailbox the demo requests arrive in." },
        { lead: "Upstash", text: "stores our private list of demo requests and the Ask Aplify questions." },
      ],
      after: [
        "Some of these suppliers are based outside the UK, including in the United States. Where your details are handled outside the UK, it is under safeguards that UK data protection law recognises, such as approved contract terms.",
        "We would also share details if the law required us to.",
      ],
    },
    {
      id: "how-long",
      heading: "How long we keep it",
      body: [
        "Demo requests stay in our mailbox while we are in touch with you about Aplify. If nothing comes of the conversation, we delete them once they are no longer needed. If you become a customer, they become part of our records of working with you. The copy in our private list is deleted automatically after 12 months, or sooner if you ask.",
        "Ask Aplify questions are kept for up to 180 days, with nothing that says who asked them. OpenAI may also hold a question for a short period to check for misuse before deleting it.",
        "You can ask us to delete your details at any time.",
      ],
    },
    {
      id: "your-rights",
      heading: "Your rights",
      body: ["Under UK data protection law you can ask us to:"],
      points: [
        { lead: "Show you", text: "the personal details we hold about you." },
        { lead: "Correct", text: "anything that is wrong or out of date." },
        { lead: "Delete", text: "your details, or stop using them." },
        { lead: "Send you a copy", text: "in a form you can pass to someone else." },
      ],
      after: [
        ["To do any of these, or to object to how we use your details, email ", mail, ". We will reply within one month, and there is no charge."],
        [
          "If you are not happy with our answer, you can complain to the Information Commissioner's Office at ",
          { label: "ico.org.uk", href: "https://ico.org.uk/make-a-complaint/" },
          " or on 0303 123 1113.",
        ],
      ],
    },
    {
      id: "cookies",
      heading: "Cookies",
      body: [["This website does not set any cookies. The ", { label: "cookies page", href: "/cookies" }, " explains this in full."]],
    },
    {
      id: "changes",
      heading: "Changes to this notice",
      body: [
        "If we change what the website collects, or who we share it with, we will update this page and the date at the top before the change takes effect.",
      ],
    },
  ],
};

export const cookies: LegalDoc = {
  path: "/cookies",
  meta: {
    title: "Cookies",
    description: "The Aplify website sets no cookies, runs no analytics and shows no adverts. This page explains what that means.",
  },
  title: "Cookies",
  summary:
    "This website does not set any cookies. There is nothing to accept or decline, which is why you were not shown a cookie banner.",
  sections: [
    {
      id: "what-we-use",
      heading: "What we use",
      points: [
        { lead: "Cookies we set:", text: "none." },
        { lead: "Analytics:", text: "none. We do not track which pages you visit or how you move around the site." },
        { lead: "Advertising:", text: "none. There are no advertising or social media trackers on the site." },
        { lead: "Stored in your browser:", text: "nothing. The site does not keep anything on your device between visits." },
      ],
    },
    {
      id: "forms",
      heading: "Book a demo and Ask Aplify",
      body: [
        [
          "Neither uses cookies. Book a demo sends what you type to our team by email, and Ask Aplify sends your question away to be answered. The ",
          { label: "privacy notice", href: "/privacy" },
          " covers both.",
        ],
      ],
    },
    {
      id: "what-cookies-are",
      heading: "What cookies are",
      body: [
        "A cookie is a small file a website asks your browser to keep, usually so the site can recognise you next time or count visits. Some are needed for a site to work, such as keeping you signed in. Others are used for measuring or advertising, and a website must ask before setting those.",
        "You can see and delete cookies from any website in your browser's privacy settings.",
      ],
    },
    {
      id: "if-this-changes",
      heading: "If this changes",
      body: [
        "If we ever add cookies that are not strictly needed for the site to work, such as visitor statistics, we will ask for your permission first, and list each one here with what it does and how long it lasts.",
      ],
    },
    {
      id: "contact",
      heading: "Questions",
      body: [["Email ", mail, "."]],
    },
  ],
};

export const terms: LegalDoc = {
  path: "/terms",
  meta: {
    title: "Website terms",
    description: "The terms for using the Aplify website: what the site is for, what you can rely on, and who to contact.",
  },
  title: "Website terms",
  summary:
    "These are the terms for using this website. They are short. Using the Aplify product itself is covered by a separate agreement with each customer.",
  sections: [
    {
      id: "about",
      heading: "About these terms",
      body: [
        "These terms apply to aplify.io. By using the site you agree to them. If you do not agree, please do not use it.",
        "They do not cover the Aplify product. Customers use Aplify under their own agreement with us, and where that agreement says something different, it takes priority.",
      ],
    },
    {
      id: "who-we-are",
      heading: "Who we are",
      body: ["This website is run by Aplify.", ...whoWeAre()],
    },
    {
      id: "what-the-site-is",
      heading: "What the site is for",
      body: [
        "The site explains what Aplify does so you can decide whether to talk to us. It is general information, not an offer or a quote. What we provide to a customer, and at what price, is set out in that customer's agreement.",
        "We work to keep the site accurate and up to date, but we do not promise it is free of mistakes, and we may change it at any time.",
      ],
      points: [
        {
          lead: "Customer results.",
          text: "Figures attributed to a named customer are what that customer saw. They are not a promise of the same result for you.",
        },
        {
          lead: "Examples.",
          text: "The people, jobs, messages and figures shown inside drawings of the product are made up to show how it works. They are not real people or real data.",
        },
        {
          lead: "Ask Aplify.",
          text: "Its answers are written automatically from what we have published about Aplify. They can be wrong or incomplete, and they are not advice or a commitment from us. If something matters to your decision, ask us on a demo.",
        },
      ],
    },
    {
      id: "using-the-site",
      heading: "Using the site",
      body: ["You are welcome to read, share and link to the site. Please do not:"],
      points: [
        { lead: "Break it.", text: "Do not try to disrupt the site, overload it, or get into parts of it you have not been given access to." },
        { lead: "Misuse the forms.", text: "Do not send false enquiries, other people's details without their knowledge, or automated submissions." },
        { lead: "Use it unlawfully.", text: "Do not use the site for anything illegal or to harm anyone else." },
      ],
    },
    {
      id: "ownership",
      heading: "Who owns what",
      body: [
        "The Aplify name and logo, the design of this site, its text and its drawings belong to us or to those who license them to us. You may quote from the site if you say where it came from. Please ask before reusing more than that.",
        "Customer names and logos belong to those customers.",
      ],
    },
    {
      id: "links",
      heading: "Links to other sites",
      body: ["Where we link to another website, we are not responsible for what it says or how it handles your details."],
    },
    {
      id: "liability",
      heading: "Our responsibility to you",
      body: [
        "The site is provided for information, free of charge, for businesses considering Aplify. To the extent the law allows, we are not responsible for loss that comes from relying on the site, from it being unavailable, or from anything on a site we link to.",
        "Nothing in these terms limits responsibility that cannot be limited by law, such as for fraud, or for death or personal injury caused by negligence.",
      ],
    },
    {
      id: "privacy",
      heading: "Your details",
      body: [
        [
          "The ",
          { label: "privacy notice", href: "/privacy" },
          " explains what the site collects, and the ",
          { label: "cookies page", href: "/cookies" },
          " explains why it sets none.",
        ],
      ],
    },
    {
      id: "law",
      heading: "Law and changes",
      body: [
        "These terms are governed by the law of England and Wales, and its courts deal with any dispute about them.",
        "We may update these terms. The date at the top shows when they last changed, and the version on this page is the one that applies.",
        ["Questions about them can go to ", mail, "."],
      ],
    },
  ],
};

export const legalDocs = [privacy, cookies, terms] as const;
