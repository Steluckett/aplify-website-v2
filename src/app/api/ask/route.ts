import OpenAI from "openai";
import { z } from "zod";

import { KNOWLEDGE, OVERVIEW, PAGES, type PageId, PROOF, type ProofId, RULES } from "@/data/knowledge/aplify-public";
import { getServerEnv } from "@/env";
import { ApiError, handle } from "@/lib/api";
import { checkAskLimit } from "@/lib/api/ask-limit";
import { logAsk } from "@/lib/api/ask-log";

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
 * typed. From 22 Dec 2026 (Stephen) each question is kept for the
 * `/insights` page, with nothing that identifies who asked it: see
 * `lib/api/ask-log` and the privacy notice.
 */

const askSchema = z.object({
  question: z.string().trim().min(3).max(300),
  /** A random id the panel makes up on each page load, so questions asked
   *  in one sitting can be read together. It identifies nobody. */
  session: z
    .string()
    .max(64)
    .regex(/^[a-z0-9-]+$/i)
    .optional(),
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

/**
 * What a visitor reads when a limit stops their question (`lib/api/ask-limit`).
 * Tongue in cheek, never a telling-off, and each says when they can ask
 * again (Stephen, 22 Dec 2026). This replaces his earlier rule that
 * visitors are never told they have asked too many: Mike found that a bot
 * in a loop could run up the model bill, so there are real limits now, set
 * far above what a person typing reaches.
 */
const LIMIT_MESSAGE = {
  minute: "We love an inquisitive mind. Give us a minute to catch up, then ask away.",
  day: "We love an inquisitive mind, but this many questions calls for a proper conversation. Book a demo and we'll answer the lot. Ask Aplify will take more from you tomorrow.",
  site: "Ask Aplify has answered a lot of questions today and is having a lie down. It's back tomorrow. In the meantime, book a demo and ask us directly.",
} as const;

/**
 * The most the model may write for one question, thinking included. An
 * answer is a few hundred tokens, and the model thinks before it writes, so
 * this leaves room for both and stops a single request buying a long reply.
 */
const MAX_ANSWER_TOKENS = 4000;

/** Whether two questions are the same but for case, punctuation and spacing. */
const same = (a: string, b: string) => {
  const plain = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  return plain(a) === plain(b);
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
  const { question, session } = askSchema.parse(await req.json());

  /* Every answered question is kept, with nothing that identifies who asked
     it, for the `/insights` page (`lib/api/ask-log`). */
  const answered = async (a: Answer, sample = false) => {
    await logAsk({ q: question, s: session ?? "", c: a.covered, h: a.headline, l: a.links.map((id) => PAGES[id].label) });
    return present(a, sample);
  };

  const who = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const limit = await checkAskLimit(who);
  if (limit !== "ok") throw new ApiError(429, "too_many", LIMIT_MESSAGE[limit]);

  /* Home's "in a nutshell" question has a written answer: no model, no wait.
     It is NOT kept for `/insights` (Stephen, 23 Dec 2026): a button asks it
     for the visitor, so in the list it would read as something people type,
     and would bury what they really ask. */
  if (same(question, OVERVIEW.question)) {
    return present({ ...OVERVIEW.answer, points: [...OVERVIEW.answer.points], links: [...OVERVIEW.answer.links] });
  }

  const { OPENAI_API_KEY, OPENAI_MODEL } = getServerEnv();
  if (!OPENAI_API_KEY || !OPENAI_MODEL) {
    if (process.env.NODE_ENV === "production") {
      throw new ApiError(503, "not_configured", "Ask Aplify isn't switched on yet.");
    }
    return answered(SAMPLE, true);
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
      max_completion_tokens: MAX_ANSWER_TOKENS,
    });

    const message = completion.choices[0]?.message;
    if (!message?.content || message.refusal) return answered(elsewhere);
    /* An answer cut off at the token cap is not whole JSON: treat it as no answer. */
    let json: unknown;
    try {
      json = JSON.parse(message.content);
    } catch {
      return answered(elsewhere);
    }
    const parsed = answerSchema.safeParse(json);
    return answered(parsed.success ? parsed.data : elsewhere);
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
