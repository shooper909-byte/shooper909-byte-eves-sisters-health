"use client";
import { useState } from "react";
import Link from "next/link";
import { trackSignupSuccess } from "@/lib/analyticsEvents";

type State = "idle" | "submitting" | "done" | "error";

export function NewsletterForm({ source, light = false, cta = "Join" }: { source: string; light?: boolean; cta?: string }) {
  const [state, setState] = useState<State>("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("submitting");
    setMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: fd.get("email"), company: fd.get("company"), source }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      trackSignupSuccess(source);
      setState("done");
      setMsg(
        data.pending
          ? "Almost there. Check your inbox and tap the link to confirm your subscription."
          : "You’re on the list. Watch your inbox for our next letter.",
      );
      e.currentTarget?.reset();
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <div>
      <form className={`signup${light ? " light" : ""}`} onSubmit={onSubmit} aria-busy={state === "submitting"}>
        <label className="hp" aria-hidden="true">
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
        <label htmlFor={`email-${source}`} className="hp">Email address</label>
        <input id={`email-${source}`} type="email" name="email" required placeholder="Email address" autoComplete="email" />
        <button className="btn btn-gold" type="submit" disabled={state === "submitting"}>
          {state === "submitting" ? "Joining…" : cta}
        </button>
      </form>
      <p className="form-msg" role="status" aria-live="polite">{msg}</p>
      <p className="consent">
        One considered email. Unsubscribe any time. See our <Link href="/privacy-policy" style={{ color: "inherit" }}>Privacy Policy</Link>.
      </p>
    </div>
  );
}
