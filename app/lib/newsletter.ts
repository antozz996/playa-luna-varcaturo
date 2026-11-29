// Newsletter del gruppo Aura Network: testi e invio condivisi da footer e popup.
// Consenso: il form serve solo alla newsletter, quindi il clic sul pulsante con il testo accanto è un'azione positiva
// e specifica (art. 4.11 e 7 GDPR); la doppia conferma via email lo documenta. Nessuna casella preselezionata,
// nessun consenso ricavato dallo scorrimento o dalla chiusura del popup.

import { newsletter } from "./site";
import type { Locale } from "./i18n";

const names = newsletter.structures.join(", ");

/** Stesso testo della versione di consenso 2026-11-v3 registrata dal servizio newsletter. */
export const newsletterCopy = {
  it: {
    consent: `Iscrivendoti ricevi via email novità, eventi e offerte di tutte le strutture del gruppo Aura Network (${names}). Titolare del trattamento è ${newsletter.controller}, puoi disiscriverti da tutte o solo da alcune in qualsiasi momento dal link in ogni email.`,
    privacy: "Informativa privacy",
    email: "La tua email",
    sending: "Invio…",
    error: "Connessione non riuscita. Riprova tra poco.",
  },
  en: {
    consent: `By subscribing you receive news, events and offers by email from all venues of the Aura Network group (${names}). The data controller is ${newsletter.controller}; you can unsubscribe from all or some of them at any time using the link in every email.`,
    privacy: "Privacy notice",
    email: "Your email",
    sending: "Sending…",
    error: "Connection failed. Please try again shortly.",
  },
} as const;

const SUBSCRIBED_KEY = "playaluna-newsletter-subscribed";

export function markSubscribed() {
  try {
    window.localStorage.setItem(SUBSCRIBED_KEY, String(Date.now()));
  } catch {
    // storage non disponibile: il popup potrebbe ricomparire, nessun altro effetto
  }
  window.dispatchEvent(new Event("playaluna-newsletter-subscribed"));
}

export function isSubscribed() {
  try {
    return Boolean(window.localStorage.getItem(SUBSCRIBED_KEY));
  } catch {
    return false;
  }
}

export type SubmitResult = { ok: boolean; message: string };

export async function submitNewsletter(form: HTMLFormElement, locale: Locale, place: "footer" | "popup"): Promise<SubmitResult> {
  const fd = new FormData(form);
  try {
    const res = await fetch(newsletter.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: fd.get("email"),
        privacy: true, // il clic su «Iscriviti» è il consenso, vedi sopra
        strutture: ["tutte"],
        fonte: `playaluna-${place}-${locale}`,
        website: fd.get("website") ?? "",
      }),
    });
    const data = (await res.json()) as { ok?: boolean; message?: string };
    if (data.ok) markSubscribed();
    return { ok: Boolean(data.ok), message: data.message ?? newsletterCopy[locale].error };
  } catch {
    return { ok: false, message: newsletterCopy[locale].error };
  }
}
