"use client";

import { useReducedMotion } from "@react-spring/web";
import { useEffect, useState } from "react";

/**
 * The hero's typed word, after SonicJobs' "on ChatGPT|" cycle: the word is
 * deleted a letter at a time, the next is typed, then it holds. A text swap
 * and a caret toggle are discrete state changes, not motion, so there is no
 * spring here; the caret's on/off is a state flip, never a CSS keyframe.
 *
 * The visible word is aria-hidden: the heading carries the full sentence for
 * screen readers (see `hero.tsx`). Reduced motion holds the first word, still.
 */
const TYPE_MS = 70;
const DELETE_MS = 40;
const HOLD_MS = 2600;
const CARET_MS = 530;

export const TypedWord = ({
  words,
  prefix,
}: {
  words: readonly string[];
  /** A word that travels with the typed one ("at"), so the pair never splits. */
  prefix?: string;
}) => {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(words[0]?.length ?? 0);
  const [phase, setPhase] = useState<"hold" | "delete" | "type">("hold");
  const [caret, setCaret] = useState(true);

  useEffect(() => {
    if (reduced) return;
    const word = words[index] ?? "";
    let t: number;
    if (phase === "hold") {
      t = window.setTimeout(() => setPhase("delete"), HOLD_MS);
    } else if (phase === "delete") {
      t = window.setTimeout(() => {
        if (shown > 0) setShown(shown - 1);
        else {
          setIndex((index + 1) % words.length);
          setPhase("type");
        }
      }, DELETE_MS);
    } else {
      t = window.setTimeout(() => {
        if (shown < word.length) setShown(shown + 1);
        else setPhase("hold");
      }, TYPE_MS);
    }
    return () => window.clearTimeout(t);
  }, [reduced, phase, shown, index, words]);

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setCaret((c) => !c), CARET_MS);
    return () => window.clearInterval(t);
  }, [reduced]);

  const word = reduced ? words[0] : (words[index] ?? "").slice(0, shown);

  /* The words hold the space, invisibly, and the typed word is laid over
     them. So the line never reflows as the word grows and shrinks: the
     phrase sits where its longest version would, and nothing around it
     moves. */
  const caretBox = "ml-[0.04em] inline-block h-[0.78em] w-[0.05em] translate-y-[0.06em]";

  return (
    <span aria-hidden className="inline-grid whitespace-nowrap">
      {/* Every word, stacked in the one cell: the cell takes the width of
          whichever is widest in this face, not the one with most letters. */}
      {words.map((w) => (
        <span key={w} className="invisible col-start-1 row-start-1">
          {prefix ? `${prefix} ` : null}
          {w}
          <span className={caretBox} />.
        </span>
      ))}
      <span className="col-start-1 row-start-1">
        {prefix ? `${prefix} ` : null}
        <span className="text-crisp-accent">{word}</span>
        <span
          className={`${caretBox} bg-crisp-highlight ${caret && !reduced ? "opacity-100" : "opacity-0"}`}
        />
        .
      </span>
    </span>
  );
};
