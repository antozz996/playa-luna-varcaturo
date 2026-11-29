"use client";

// Popup newsletter. Leve usate (tutte lecite):
// - momento giusto: compare solo quando l'interesse è dimostrato (metà pagina letta, 35 s sul sito o, su desktop,
//   il mouse che va verso la chiusura della scheda), mai nei primi 10 s, mai sopra il banner cookie, mai sulle pagine legali;
// - un solo campo e un pulsante in prima persona («Sì, avvisami»): richiesta minima, impegno piccolo;
// - beneficio concreto e appartenenza («Entra nella lista»), promessa di poche email (riduce il rischio percepito);
// - su mobile è un pannello in basso che lascia vedere la pagina (niente interstitial a tutto schermo).
// Limiti legali rispettati: il consenso è solo il clic sul pulsante con il testo accanto; chiudere, scorrere o ignorare
// non iscrive nessuno; «No, grazie» è neutro (niente confirmshaming); nessuna scarsità o numero inventato;
// chiusura sempre visibile e con Esc; dopo una chiusura non ricompare per 21 giorni, dopo l'iscrizione mai più.

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { readConsent } from "../lib/consent";
import type { Locale } from "../lib/i18n";
import { isSubscribed, newsletterCopy, submitNewsletter } from "../lib/newsletter";
import { newsletter } from "../lib/site";

const DISMISS_KEY = "playaluna-newsletter-popup";
const DISMISS_DAYS = 21;
const MIN_DELAY_MS = 10_000;
const TIME_TRIGGER_MS = 35_000;
const SCROLL_TRIGGER = 0.5;
const LEGAL_PATHS = ["/privacy", "/cookie", "/en/privacy", "/en/cookie"];

const copy = {
  it: {
    eyebrow: "Entra nella lista",
    title: "Le serate di Playa Luna, prima degli altri",
    body: "Eventi, aperture di stagione e novità di Playa Luna e del gruppo Aura Network, direttamente nella tua email.",
    perks: ["Date ed eventi in anteprima", "Poche email, solo quando c'è qualcosa da dire", "Esci quando vuoi, con un clic"],
    submit: "Sì, avvisami",
    decline: "No, grazie",
    close: "Chiudi",
  },
  en: {
    eyebrow: "Join the list",
    title: "Playa Luna nights, before everyone else",
    body: "Events, season openings and news from Playa Luna and the Aura Network group, straight to your inbox.",
    perks: ["Dates and events first", "Few emails, only when there is something to say", "Leave whenever you want, in one click"],
    submit: "Yes, keep me posted",
    decline: "No, thanks",
    close: "Close",
  },
} as const;

function dismissedRecently() {
  try {
    const ts = Number(window.localStorage.getItem(DISMISS_KEY));
    return Boolean(ts) && Date.now() - ts < DISMISS_DAYS * 86_400_000;
  } catch {
    return false;
  }
}

export function NewsletterPopup({ locale = "it" }: { locale?: Locale }) {
  const t = { ...copy[locale], ...newsletterCopy[locale] };
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<{ kind: "idle" | "sending" } | { kind: "done" | "error"; message: string }>({ kind: "idle" });
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    try {
      window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // ignore
    }
    lastFocus.current?.focus?.();
  }, []);

  // Trigger: solo quando l'interesse è dimostrato e il banner cookie è già stato chiuso.
  useEffect(() => {
    if (LEGAL_PATHS.includes(pathname) || isSubscribed() || dismissedRecently()) return;
    const start = Date.now();
    let fired = false;
    const fire = () => {
      if (fired || Date.now() - start < MIN_DELAY_MS) return;
      if (readConsent() === null || isSubscribed()) return; // banner cookie ancora aperto: riprova al prossimo segnale
      fired = true;
      lastFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
      cleanup();
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= SCROLL_TRIGGER) fire();
    };
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) fire();
    };
    const timer = window.setInterval(() => {
      if (Date.now() - start >= TIME_TRIGGER_MS) fire();
    }, 2_000);
    const onSubscribed = () => cleanup();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    window.addEventListener("playaluna-newsletter-subscribed", onSubscribed);
    function cleanup() {
      window.clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
      window.removeEventListener("playaluna-newsletter-subscribed", onSubscribed);
    }
    return cleanup;
  }, [pathname]);

  // Accessibilità: focus sul campo, Esc chiude, Tab resta nel popup.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll<HTMLElement>("button, input:not([tabindex='-1']), a[href]");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ kind: "sending" });
    const r = await submitNewsletter(e.currentTarget, locale, "popup");
    setState({ kind: r.ok ? "done" : "error", message: r.message });
  }

  if (!open) return null;

  return (
    <div className="nl-popup-backdrop" onClick={(e) => e.target === e.currentTarget && close()}>
      <div ref={dialogRef} className="nl-popup" role="dialog" aria-modal="true" aria-labelledby="nl-popup-title">
        <button type="button" className="nl-popup-close" onClick={close} aria-label={t.close}>
          ×
        </button>
        <div className="nl-popup-media" aria-hidden="true">
          <Image src="/images/playa-luna/sunset-view.webp" alt="" fill sizes="(max-width: 800px) 0px, 340px" />
        </div>
        <div className="nl-popup-body">
          <p className="nl-popup-eyebrow">{t.eyebrow}</p>
          <h2 id="nl-popup-title">{t.title}</h2>
          {state.kind === "done" ? (
            <>
              <p className="nl-popup-done" role="status">{state.message}</p>
              <button type="button" className="nl-popup-submit" onClick={() => setOpen(false)}>OK</button>
            </>
          ) : (
            <>
              <p className="nl-popup-text">{t.body}</p>
              <ul className="nl-popup-perks">
                {t.perks.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <form onSubmit={onSubmit}>
                <div className="newsletter-trap" aria-hidden="true">
                  <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
                </div>
                <label className="sr-only" htmlFor="nl-popup-email">{t.email}</label>
                <input ref={inputRef} id="nl-popup-email" name="email" type="email" required autoComplete="email" inputMode="email" placeholder={t.email} />
                <button type="submit" className="nl-popup-submit" disabled={state.kind === "sending"}>
                  {state.kind === "sending" ? t.sending : t.submit}
                </button>
                {state.kind === "error" && <p className="nl-popup-error" role="alert">{state.message}</p>}
                <p className="nl-popup-consent">
                  {t.consent}{" "}
                  <a href={newsletter.privacyUrl} target="_blank" rel="noopener">{t.privacy}</a>.
                </p>
              </form>
              <button type="button" className="nl-popup-decline" onClick={close}>{t.decline}</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
