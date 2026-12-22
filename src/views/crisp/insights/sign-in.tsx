"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

/**
 * The two controls on the insights page that need the browser: the password
 * form, and the way out. Both talk to `/api/insights/session` and then ask
 * the page to load again, so the server decides what is shown.
 */

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp-action";
const tint = "transition-colors duration-[var(--duration-fast)] ease-entrance";

export const SignIn = ({ copy }: { copy: { label: string; button: string; busy: string; failed: string } }) => {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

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
    <form onSubmit={submit} className="mt-8 flex max-w-sm flex-col gap-3">
      <label htmlFor="insights-password" className="text-crisp-small font-medium text-crisp-ink">
        {copy.label}
      </label>
      <input
        id="insights-password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        className={`h-12 rounded-crisp-panel border border-crisp-rule bg-crisp-surface px-4 text-crisp-body text-crisp-ink ${ring}`}
      />
      <button
        type="submit"
        disabled={busy}
        className={`inline-flex h-11 items-center justify-center rounded-full bg-crisp-action px-5 text-crisp-button font-medium text-crisp-action-ink hover:bg-crisp-action-hover disabled:opacity-60 ${tint} ${ring}`}
      >
        {busy ? copy.busy : copy.button}
      </button>
      <p role="alert" className="min-h-6 text-crisp-small text-crisp-ink">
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
