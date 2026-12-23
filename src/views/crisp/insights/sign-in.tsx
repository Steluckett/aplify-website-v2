"use client";

import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

import { ICON_STROKE } from "../primitives";

/**
 * The two controls on the insights page that need the browser: the password
 * form, and the way out. Both talk to `/api/insights/session` and then ask
 * the page to load again, so the server decides what is shown.
 */

const ring =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";

export const SignIn = ({
  copy,
}: {
  copy: {
    label: string;
    button: string;
    busy: string;
    failed: string;
    show: string;
    hide: string;
  };
}) => {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const [shown, setShown] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const password = new FormData(e.currentTarget).get("password");
    if (typeof password !== "string" || !password || busy) return;
    setBusy(true);
    setProblem("");
    try {
      const res = await fetch("/api/insights/session", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.refresh();
        return;
      }
      const body: { error?: { message?: string } } = await res.json();
      setProblem(body.error?.message ?? copy.failed);
    } catch {
      setProblem(copy.failed);
    }
    setBusy(false);
  };

  return (
    <form onSubmit={submit} className="mt-8 flex flex-col gap-3">
      <label
        htmlFor="insights-password"
        className="text-crisp-small font-medium text-crisp-ink"
      >
        {copy.label}
      </label>
      {/* The field and its eye share one outline, so the pair reads as one
          control; the eye is a real button and says what it will do. */}
      <div
        className={`flex h-12 items-center rounded-crisp-panel border border-crisp-rule bg-crisp-surface focus-within:border-crisp-ink ${tint}`}
      >
        <input
          id="insights-password"
          name="password"
          type={shown ? "text" : "password"}
          autoComplete="current-password"
          autoCapitalize="none"
          spellCheck={false}
          required
          className="h-full min-w-0 flex-1 rounded-l-crisp-panel bg-transparent px-4 text-crisp-body text-crisp-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-crisp-action"
        />
        <button
          type="button"
          aria-pressed={shown}
          aria-label={shown ? copy.hide : copy.show}
          onClick={() => setShown((v) => !v)}
          className={`mr-1 flex size-10 shrink-0 items-center justify-center rounded-full text-crisp-muted hover:bg-crisp-band hover:text-crisp-ink ${tint} ${ring}`}
        >
          {shown ? (
            <EyeOff aria-hidden strokeWidth={ICON_STROKE} className="size-4.5" />
          ) : (
            <Eye aria-hidden strokeWidth={ICON_STROKE} className="size-4.5" />
          )}
        </button>
      </div>
      <button
        type="submit"
        disabled={busy}
        className={`mt-2 inline-flex h-12 items-center justify-center rounded-full bg-crisp-action px-5 text-crisp-button font-medium text-crisp-action-ink hover:bg-crisp-action-hover disabled:opacity-60 ${tint} ${ring}`}
      >
        {busy ? copy.busy : copy.button}
      </button>
      {/* Takes no room until there is something to say, and says it in ink:
          the blue read as a link. */}
      <p role="alert" className="text-crisp-small font-medium text-crisp-ink empty:hidden">
        {problem}
      </p>
    </form>
  );
};

export const SignOut = ({ label }: { label: string }) => {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await fetch("/api/insights/session", { method: "DELETE" });
        router.refresh();
      }}
      className={`inline-flex h-9 items-center rounded-full border border-crisp-rule px-4 text-crisp-small font-medium text-crisp-ink hover:border-crisp-ink ${tint} ${ring}`}
    >
      {label}
    </button>
  );
};
