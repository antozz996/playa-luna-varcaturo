"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { Locale } from "../lib/i18n";
import { newsletter } from "../lib/site";

const copy = {
  it: {
    label: "Newsletter",
    title: "Eventi, serate e aperture in anteprima",
    intro: "Le novità di Playa Luna e delle altre strutture del gruppo Aura Network. Poche email, solo quando c'è qualcosa da dire.",
    email: "La tua email",
    submit: "Iscriviti",
    sending: "Invio…",
    consent: `Voglio ricevere via email novità, eventi e offerte di tutte le strutture del gruppo Aura Network (${newsletter.structures.join(", ")}). Posso disiscrivermi da tutte o solo da alcune in qualsiasi momento dal link in fondo a ogni email. Ho letto l'`,
    privacyLink: "informativa privacy",
    privacyHref: "/privacy#newsletter",
    error: "Connessione non riuscita. Riprova tra poco.",
  },
  en: {
    label: "Newsletter",
    title: "Events, nights and openings first",
    intro: "News from Playa Luna and the other venues of the Aura Network group. Few emails, only when there is something to say.",
    email: "Your email",
    submit: "Subscribe",
    sending: "Sending…",
    consent: `I want to receive news, events and offers by email from all venues of the Aura Network group (${newsletter.structures.join(", ")}). I can unsubscribe from all or some of them at any time using the link at the bottom of every email. I have read the `,
    privacyLink: "privacy notice",
    privacyHref: "/en/privacy#newsletter",
    error: "Connection failed. Please try again shortly.",
  },
} as const;

type State = { kind: "idle" | "sending" } | { kind: "done" | "error"; message: string };

export function NewsletterSignup({ locale = "it" }: { locale?: Locale }) {
  const t = copy[locale];
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setState({ kind: "sending" });
    try {
      const res = await fetch(newsletter.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: fd.get("email"),
          privacy: fd.get("privacy") === "on",
          strutture: ["tutte"],
          fonte: `playaluna-${locale}`,
          website: fd.get("website") ?? "",
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (data.ok) {
        form.reset();
        setState({ kind: "done", message: data.message ?? "" });
      } else {
        setState({ kind: "error", message: data.message ?? t.error });
      }
    } catch {
      setState({ kind: "error", message: t.error });
    }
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
          <label className="newsletter-consent">
            <input type="checkbox" name="privacy" required />
            <span>
              {t.consent}
              <Link href={t.privacyHref}>{t.privacyLink}</Link>.
            </span>
          </label>
          {state.kind === "error" && <p className="newsletter-error" role="alert">{state.message}</p>}
        </form>
      )}
    </section>
  );
}
