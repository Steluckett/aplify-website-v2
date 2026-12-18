import OpenAI from "openai";
import { z } from "zod";

import { KNOWLEDGE, PAGES, type PageId, PROOF, type ProofId, RULES } from "@/data/knowledge/aplify-public";
import { getServerEnv } from "@/env";
import { ApiError, handle } from "@/lib/api";

/**
 * "Ask Aplify": one question in, one composed answer out.
 *
 * The browser sends a question to this route; the route asks the model with the
 * public knowledge file as its only source and returns a small, fixed shape
 * the panel lays out (headline, detail, points, one approved proof, links).
 * The key never leaves the server. The model is OpenAI's (Stephen, 15 Dec
 * 2026): Aplify already uses OpenAI, so the site adds no new supplier. Which
 * model is set by `OPENAI_MODEL`, so it can change without a code change.
 *
 * What keeps it honest is here, not only in the prompt: the model chooses a
 * proof and its links BY ID from fixed lists, so it cannot show a figure or
 * an address of its own, and the answer is a validated shape, not free text.
 *
 * Nothing about the visitor is sent to OpenAI except the question they
 * typed, and questions are not stored or logged (whether to keep them is
 * still Stephen's decision; it would need a line in the privacy notice).
 */

const askSchema = z.object({
  question: z.string().trim().min(3).max(300),
});

const proofIds = Object.keys(PROOF) as [ProofId, ...ProofId[]];
const pageIds = Object.keys(PAGES) as [PageId, ...PageId[]];

const answerSchema = z.object({
  covered: z.boolean(),
  headline: z.string(),
  detail: z.string(),
  points: z.array(z.object({ lead: z.string(), text: z.string() })),
  proof: z.enum(["none", ...proofIds]),
  links: z.array(z.enum(pageIds)),
});

type Answer = z.infer<typeof answerSchema>;

/** The same shape as JSON Schema for the model, without the "$schema" line,
 *  which the strict format does not take. */
const answerJsonSchema: Record<string, unknown> = { ...z.toJSONSchema(answerSchema) };
delete answerJsonSchema.$schema;

/** Not a limit on questions (Stephen, 18 Dec 2026: visitors are never to be
 *  told they have asked too many). It is a brake on a script hammering the
 *  route from one address: set far above anything a person typing can reach,
 *  about one question every ten seconds for ten minutes. The spend cap on the
 *  OpenAI project is the real ceiling. It lives in this server's memory, so
 *  it is per server, not a quota across them. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_IN_WINDOW = 60;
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

/** Turn the model's ids into what the panel shows. */
const present = (a: Answer, sample = false) => ({
  covered: a.covered,
  headline: a.headline,
  detail: a.detail,
  points: a.points.slice(0, 3),
  proof: a.proof === "none" ? null : PROOF[a.proof],
  links: [...new Set(a.links)].slice(0, 3).map((id) => PAGES[id]),
  sample,
});

/** Shown in development when no key is set, so the panel can be judged. */
const SAMPLE: Answer = {
  covered: true,
  headline: "We can't quote your cost per hire, but we can change what drives it.",
  detail:
    "Aplify doesn't hold your advertising spend, so it doesn't report cost per application or cost per hire. What it changes is how many people finish the application for the same spend, and it records which channel brought each of them.",
  points: [
    { lead: "More people finish.", text: "A short application on your own site, with no account and no redirect." },
    { lead: "Every applicant carries its channel.", text: "So you can see which adverts bring applicants, and work cost out from the export." },
  ],
  proof: "brandon_dropoff",
  links: ["apply", "platform"],
};

export const POST = handle(async (req) => {
  const { question } = askSchema.parse(await req.json());

  const who = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!allow(who)) {
    throw new ApiError(429, "too_many", "That's a lot of questions. Give it a few minutes, or book a demo and ask us directly.");
  }

  const { OPENAI_API_KEY, OPENAI_MODEL } = getServerEnv();
  if (!OPENAI_API_KEY || !OPENAI_MODEL) {
    if (process.env.NODE_ENV === "production") {
      throw new ApiError(503, "not_configured", "Ask Aplify isn't switched on yet.");
    }
    return present(SAMPLE, true);
  }

  const client = new OpenAI({ apiKey: OPENAI_API_KEY });
  const elsewhere: Answer = {
    covered: false,
    headline: "That's one for a conversation.",
    detail: "I can answer questions about what Aplify does, how it fits with your ATS, and what it has changed for the people who use it.",
    points: [],
    proof: "none",
    links: [],
  };

  try {
    const completion = await client.chat.completions.create({
      model: OPENAI_MODEL,
      // Left at the model's default thinking (Stephen, 18 Dec 2026). "low"
      // roughly halved the wait (about 4s against 8) and was tried the same
      // day; the fuller thinking was preferred for a page speaking as Aplify.
      // The rules and the knowledge never change between questions, so they
      // lead the request; the question is the only thing after them.
      messages: [
        { role: "system", content: `${RULES}\n\nKNOWLEDGE\n${KNOWLEDGE}` },
        { role: "user", content: question },
      ],
      // The answer must match the schema exactly, so proof and links can only
      // be ids from the fixed lists.
      response_format: {
        type: "json_schema",
        json_schema: { name: "answer", strict: true, schema: answerJsonSchema },
      },
    });

    const message = completion.choices[0]?.message;
    if (!message?.content || message.refusal) return present(elsewhere);
    const parsed = answerSchema.safeParse(JSON.parse(message.content));
    return present(parsed.success ? parsed.data : elsewhere);
  } catch (error) {
    if (error instanceof OpenAI.RateLimitError) {
      throw new ApiError(503, "busy", "Ask Aplify is busy. Try again in a moment.");
    }
    if (error instanceof OpenAI.APIError) {
      console.error("[api/ask] OpenAI API error:", error.status, error.message);
      throw new ApiError(502, "upstream_error", "Ask Aplify couldn't answer just now. Try again in a moment.");
    }
    throw error;
  }
});
