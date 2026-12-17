import { ArrowRight } from "lucide-react";

import { talentCandidate } from "@/data/content/crisp-talent";

import { ICON_STROKE } from "../primitives";

/**
 * The candidate's own talent pool dashboard, drawn: who they are, the four
 * things they look after (profile, CV, job alerts, stories), the latest
 * jobs for the work they chose, and a story matched to their field. Laid
 * out after the talent pool plugin's dashboard; every word in it is
 * invented.
 */
export const CandidateHome = () => {
  const { scene } = talentCandidate;
  return (
    <div
      role="img"
      aria-label={scene.label}
      className="w-full max-w-md rounded-crisp-card border border-crisp-rule bg-crisp-surface p-5 md:p-6"
    >
      <p className="text-crisp-title leading-crisp-title tracking-crisp-title text-crisp-ink">{scene.hello}</p>
      <p className="mt-1 text-crisp-small text-crisp-muted">{scene.context}</p>

      <dl className="mt-5 grid grid-cols-2 gap-2">
        {scene.tiles.map((t, i) => (
          <div key={t.label} className={`rounded-crisp-panel px-4 py-3 ${i === 3 ? "bg-crisp-outcome-wash" : "bg-crisp-wash"}`}>
            <dd className={`text-crisp-button font-medium ${i === 3 ? "text-crisp-outcome" : "text-crisp-ink"}`}>
              {t.value}
            </dd>
            <dt className="mt-0.5 text-crisp-small text-crisp-muted">{t.label}</dt>
          </div>
        ))}
      </dl>

      <p className="mt-6 text-crisp-small font-medium text-crisp-accent">{scene.jobsLabel}</p>
      <ul className="mt-1">
        {scene.jobs.map((j) => (
          <li
            key={j.title}
            className="flex items-center justify-between gap-4 border-crisp-rule py-3 text-crisp-ui not-first:border-t"
          >
            <span className="font-medium text-crisp-ink">{j.title}</span>
            <span className="flex shrink-0 items-center gap-2 text-crisp-small text-crisp-muted">
              {j.place}
              <ArrowRight aria-hidden strokeWidth={ICON_STROKE} className="size-3.5" />
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-crisp-small font-medium text-crisp-outcome">{scene.storiesLabel}</p>
      <p className="mt-2 flex items-center justify-between gap-4 rounded-crisp-panel bg-crisp-outcome-wash px-4 py-3 text-crisp-ui">
        <span className="font-medium text-crisp-ink">{scene.story.title}</span>
        <span className="shrink-0 text-crisp-small text-crisp-muted">{scene.story.read}</span>
      </p>
    </div>
  );
};
