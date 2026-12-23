import { z } from "zod";

import { demoEmail } from "@/data/content/crisp-demo-email";
import { crispDemoForm } from "@/data/content/crisp-demo-form";
import { company } from "@/data/content/crisp-legal";
import { getServerEnv } from "@/env";
import { ApiError, handle } from "@/lib/api";
import { ARRIVAL_MAX, type Arrival, sourceName } from "@/lib/arrival";
import { confirmation } from "@/lib/api/demo-email";
import { type NewEnquiry, newEnquiryIds, saveEnquiry } from "@/lib/api/enquiries";

/**
 * "Book a demo": the form's answers in, two emails out: the request to the
 * team, then a confirmation to the person who sent it (23 Dec 2026).
 *
 * The browser posts the answers here; this route checks them and sends a
 * plain email through SendGrid to `DEMO_TO_EMAIL`, from `DEMO_FROM_EMAIL`
 * (an address on the domain SendGrid is authenticated for), with the
 * enquirer as Reply-To so answering the email answers them.
 *
 * The enquiry is also kept for the team's list on `/insights`
 * (`lib/api/enquiries`, 23 Dec 2026), for a year. The key is server-only.
 * Without the three settings the route logs the enquiry in development and
 * is off in production, so a missing key can never look like a sent form.
 */

const bands = (list: readonly string[]) => z.number().int().min(0).max(list.length - 1);

/** One line of plain text, no longer than the browser was allowed to keep. */
const tag = z
  .string()
  .max(ARRIVAL_MAX)
  .transform((v) => v.replace(/[\u0000-\u001f\u007f]+/g, " ").trim())
  .default("");

const demoSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.email().max(200),
  organisation: z.string().trim().min(1).max(150),
  hiresBand: bands(crispDemoForm.volume.bands),
  teamBand: bands(crispDemoForm.team.bands),
  // Only the topics the form offers, so nothing else can be put in the email.
  topics: z.array(z.enum(crispDemoForm.agenda.topics)).max(crispDemoForm.agenda.topics.length),
  ats: z.string().trim().max(150),
  /** The form's one free line. Optional, so an older page still posts. */
  note: z.string().trim().max(500).optional(),
  /** Where they came from (`lib/arrival`). Every part optional and short:
   *  it comes from the browser, so it is treated as any other typed text. */
  arrival: z
    .object({
      referrer: tag,
      landing: tag,
      source: tag,
      medium: tag,
      campaign: tag,
      term: tag,
      content: tag,
    })
    .optional(),
  /** A field people never see. A script that fills every field fills it. */
  website: z.string().max(200).optional(),
});

/** A brake on one address posting the form over and over, not a quota. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_IN_WINDOW = 10;
const seen = new Map<string, number[]>();

const allow = (who: string) => {
  const now = Date.now();
  const recent = (seen.get(who) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_IN_WINDOW) {
    seen.set(who, recent);
    return false;
  }
  seen.set(who, [...recent, now]);
  return true;
};

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** A header value on one line: a name with a line break in it must not be
 *  able to add headers of its own. */
const oneLine = (text: string) => text.replace(/[\r\n]+/g, " ").trim();

/** The source in a line, for the team's email. */
const cameFrom = (a: Arrival | undefined) => {
  const name = sourceName(a, { direct: "Direct", paid: "paid" });
  if (!a || !name) return "Not recorded";
  const more = [
    a.campaign && `campaign ${a.campaign}`,
    a.landing && `landed on ${a.landing}`,
  ].filter(Boolean);
  return more.length ? `${name} (${more.join(", ")})` : name;
};

const FAILED = "We couldn't send that just now. Try again in a moment, or email us and we'll book it by hand.";

export const POST = handle(async (req) => {
  const input = demoSchema.parse(await req.json());

  // The hidden field was filled: say thanks and send nothing.
  if (input.website) return { sent: true };

  const who = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!allow(who)) throw new ApiError(429, "too_many", FAILED);

  const rows: [string, string][] = [
    ["Name", input.name],
    ["Email", input.email],
    ["Organisation", input.organisation],
    ["Hires", crispDemoForm.volume.bands[input.hiresBand]],
    ["Recruitment team", crispDemoForm.team.bands[input.teamBand]],
    ["Wants to see", input.topics.length ? input.topics.join(", ") : "Everything (none picked)"],
    ["ATS", input.ats || "Not given"],
    ["Anything else", input.note || "Nothing added"],
    ["Came from", cameFrom(input.arrival)],
  ];

  /* What is kept for the team's enquiry list (`lib/api/enquiries`). Saved
     last, once it is known what became of the confirmation. Saving never
     fails the form: the email to the team is still the request. */
  const ids = newEnquiryIds();
  const record: NewEnquiry = {
    name: input.name,
    email: input.email,
    organisation: input.organisation,
    hires: crispDemoForm.volume.bands[input.hiresBand],
    team: crispDemoForm.team.bands[input.teamBand],
    topics: [...input.topics],
    ats: input.ats,
    note: input.note ?? "",
    arrival: input.arrival,
  };
  const keep = (confirm: "sent" | "failed" | "off") =>
    saveEnquiry(ids, confirm, record).catch((error: unknown) => {
      console.error("[api/demo] enquiry not saved:", error instanceof Error ? error.message : "unknown");
    });

  const { SENDGRID_API_KEY, DEMO_TO_EMAIL, DEMO_FROM_EMAIL } = getServerEnv();
  if (!SENDGRID_API_KEY || !DEMO_TO_EMAIL || !DEMO_FROM_EMAIL) {
    if (process.env.NODE_ENV === "production") {
      throw new ApiError(503, "not_configured", FAILED);
    }
    console.log("[api/demo] not sent (no SendGrid settings):", Object.fromEntries(rows));
    // Development only: the link the confirmation would have carried, so
    // the "followed the link" sign can be tried without sending an email.
    console.log(`[api/demo] confirmation link: /r/${ids.token}`);
    await keep("off");
    return { sent: false };
  }

  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
    .map(([label, value]) => `<tr><td style="color:#5e6a7a">${label}</td><td>${escapeHtml(value)}</td></tr>`)
    .join("")}</table>`;

  const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: { authorization: `Bearer ${SENDGRID_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: DEMO_TO_EMAIL }] }],
      from: { email: DEMO_FROM_EMAIL, name: "Aplify website" },
      reply_to: { email: input.email, name: oneLine(input.name) },
      subject: oneLine(`Demo request: ${input.organisation} (${input.name})`),
      content: [
        { type: "text/plain", value: `${text}\n\nReply to this email to answer them directly.` },
        { type: "text/html", value: `${html}<p style="font-family:sans-serif;font-size:13px;color:#5e6a7a">Reply to this email to answer them directly.</p>` },
      ],
      // An internal note: no rewritten links or tracking pixel.
      tracking_settings: { click_tracking: { enable: false }, open_tracking: { enable: false } },
    }),
  });

  if (!res.ok) {
    // SendGrid's reason and the from-address it was given, for the server
    // log only. Never the key.
    console.error("[api/demo] SendGrid refused:", res.status, `from=${DEMO_FROM_EMAIL}`, (await res.text()).slice(0, 300));
    throw new ApiError(502, "upstream_error", FAILED);
  }

  // The team has the request. Now tell the person who sent it. If this one
  // fails the form has still worked, so it is logged and not thrown.
  let confirmed: "sent" | "failed" = "failed";
  try {
    const confirm = confirmation(input.name, undefined, ids.token);
    const sent = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: { authorization: `Bearer ${SENDGRID_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: input.email }] }],
        from: { email: DEMO_FROM_EMAIL, name: "Aplify" },
        reply_to: { email: company.email, name: "Aplify" },
        subject: demoEmail.subject,
        content: [
          { type: "text/plain", value: confirm.text },
          { type: "text/html", value: confirm.html },
        ],
        tracking_settings: { click_tracking: { enable: false }, open_tracking: { enable: false } },
      }),
    });
    if (sent.ok) confirmed = "sent";
    else console.error("[api/demo] confirmation refused:", sent.status, (await sent.text()).slice(0, 300));
  } catch (error) {
    console.error("[api/demo] confirmation failed:", error instanceof Error ? error.message : "unknown");
  }
  await keep(confirmed);

  return { sent: true };
});
