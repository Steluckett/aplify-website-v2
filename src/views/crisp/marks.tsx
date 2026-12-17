import Image from "next/image";

import type { MarkName } from "@/data/content/crisp-found";

/**
 * Other platforms' marks (Google, Bing, ChatGPT, Gemini, Perplexity), shown
 * the way SonicJobs shows them: each in a small white disc with a hairline,
 * overlapping when there are several. They say which platform a section is
 * about and lend it that platform's familiarity (Stephen, 15 Dec 2026:
 * "people love logos for trust"). The files are the platforms' own artwork,
 * in `public/assets/marks/`, so their colours are theirs and not tokens.
 * Only ever beside Aplify's own drawings, never on a copy of their screens.
 */
const NAMES: Record<MarkName, string> = {
  google: "Google",
  bing: "Bing",
  openai: "ChatGPT",
  gemini: "Gemini",
  perplexity: "Perplexity",
};

export const Marks = ({ names }: { names: readonly MarkName[] }) =>
  names.length ? (
    <span className="flex shrink-0 -space-x-2">
      {names.map((n) => (
        <span
          key={n}
          className="flex size-10 items-center justify-center rounded-full border border-crisp-rule bg-crisp-surface"
        >
          <Image src={`/assets/marks/${n}.svg`} alt={NAMES[n]} width={20} height={20} className="size-5 object-contain" />
        </span>
      ))}
    </span>
  ) : null;
