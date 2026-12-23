import type { AskEntry } from "@/lib/api/ask-log";

/**
 * Turns the list of questions into what the insights page shows. Pure: it
 * takes entries (newest first) and the time now, and returns figures.
 */

const DAY_MS = 24 * 60 * 60 * 1000;

/** Two wordings of the same question should count as one: case, punctuation and spacing are ignored. */
const key = (q: string) =>
  q
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .replace(/\s+/g, " ")
    .trim();

export interface Sitting {
  /** When its first question was asked. */
  start: number;
  /** Its questions, in the order asked. */
  asked: { q: string; c: boolean }[];
}

export const summarise = (entries: readonly AskEntry[], now: number) => {
  const within = (days: number) =>
    entries.filter((e) => now - e.t < days * DAY_MS);
  const month = within(30);

  /* Sittings: questions that share the panel's random id. One with no id is a sitting of its own. */
  const groups = new Map<string, AskEntry[]>();
  entries.forEach((e, i) => {
    const id = e.s || `single-${i}`;
    groups.set(id, [...(groups.get(id) ?? []), e]);
  });
  const sittings: Sitting[] = [...groups.values()]
    .map((g) => {
      const inOrder = [...g].sort((a, b) => a.t - b.t);
      return {
        start: inOrder[0].t,
        asked: inOrder.map((e) => ({ q: e.q, c: e.c })),
      };
    })
    .sort((a, b) => b.start - a.start);
  const followed = sittings.filter((s) => s.asked.length > 1);

  /* The most asked, by meaning-insensitive wording; shown in the wording used most recently. */
  const counts = new Map<
    string,
    { q: string; n: number; missed: number; last: number }
  >();
  for (const e of entries) {
    const k = key(e.q);
    if (!k) continue;
    const hit = counts.get(k);
    if (hit) {
      hit.n += 1;
      hit.missed += e.c ? 0 : 1;
    } else {
      counts.set(k, { q: e.q, n: 1, missed: e.c ? 0 : 1, last: e.t });
    }
  }
  const top = [...counts.values()]
    .sort((a, b) => b.n - a.n || b.last - a.last)
    .slice(0, 20);

  const pages = new Map<string, number>();
  for (const e of entries)
    for (const l of e.l) pages.set(l, (pages.get(l) ?? 0) + 1);

  /* The last 30 days, oldest first, for the small bar chart. */
  const days = Array.from({ length: 30 }, (_, i) => {
    const start = new Date(now - (29 - i) * DAY_MS);
    const label = start.toISOString().slice(0, 10);
    return {
      label,
      n: entries.filter(
        (e) => new Date(e.t).toISOString().slice(0, 10) === label,
      ).length,
    };
  });

  return {
    total: entries.length,
    week: within(7).length,
    month: month.length,
    sittings: sittings.length,
    perSitting: sittings.length ? entries.length / sittings.length : 0,
    followedShare: sittings.length ? followed.length / sittings.length : 0,
    missed: entries.filter((e) => !e.c).length,
    missedShare: entries.length
      ? entries.filter((e) => !e.c).length / entries.length
      : 0,
    top,
    unanswered: entries.filter((e) => !e.c).slice(0, 30),
    pages: [...pages.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10),
    threads: followed.slice(0, 25),
    recent: entries.slice(0, 60),
    days,
    busiest: Math.max(1, ...days.map((d) => d.n)),
  };
};

export type Summary = ReturnType<typeof summarise>;
