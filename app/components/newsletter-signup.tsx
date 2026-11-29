"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "../lib/i18n";
import { newsletter } from "../lib/site";
import { newsletterCopy, submitNewsletter } from "../lib/newsletter";

const copy = {
  it: {
    label: "Newsletter",
    title: "Eventi, serate e aperture in anteprima",
    intro: "Le novità di Playa Luna e delle altre strutture del gruppo Aura Network. Poche email, solo quando c'è qualcosa da dire.",
    submit: "Iscriviti",
  },
  en: {
    label: "Newsletter",
    title: "Events, nights and openings first",
    intro: "News from Playa Luna and the other venues of the Aura Network group. Few emails, only when there is something to say.",
    submit: "Subscribe",
  },
} as const;

type State = { kind: "idle" | "sending" } | { kind: "done" | "error"; message: string };

export function NewsletterSignup({ locale = "it" }: { locale?: Locale }) {
  const t = { ...copy[locale], ...newsletterCopy[locale] };
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ kind: "sending" });
    const r = await submitNewsletter(form, locale, "footer");
    if (r.ok) form.reset();
    setState({ kind: r.ok ? "done" : "error", message: r.message });
  }

  return (
    <section className="shell newsletter" aria-labelledby="newsletter-title" id="newsletter">
      <div className="newsletter-text">
        <p className="footer-label">{t.label}</p>
        <h2 id="newsletter-title">{t.title}</h2>
        <p>{t.intro}</p>
      </div>
      {state.kind === "done" ? (
        <p className="newsletter-done" role="status">{state.message}</p>
      ) : (
        <form className="newsletter-form" onSubmit={onSubmit}>
          <div className="newsletter-trap" aria-hidden="true">
            <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className="newsletter-row">
            <label className="sr-only" htmlFor="newsletter-email">{t.email}</label>
            <input id="newsletter-email" name="email" type="email" required autoComplete="email" inputMode="email" placeholder={t.email} />
            <button type="submit" disabled={state.kind === "sending"}>{state.kind === "sending" ? t.sending : t.submit}</button>
          </div>
          <p className="newsletter-consent">
            {t.consent}{" "}
            <a href={newsletter.privacyUrl} target="_blank" rel="noopener">{t.privacy}</a>.
          </p>
          {state.kind === "error" && <p className="newsletter-error" role="alert">{state.message}</p>}
        </form>
      )}
    </section>
  );
}
