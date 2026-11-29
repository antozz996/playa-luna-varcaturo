// Newsletter del gruppo Aura Network: testi e invio condivisi da footer e popup.
// Consenso: il form serve solo alla newsletter, quindi il clic sul pulsante con il testo accanto è un'azione positiva
// e specifica (art. 4.11 e 7 GDPR); la doppia conferma via email lo documenta. Nessuna casella preselezionata,
// nessun consenso ricavato dallo scorrimento o dalla chiusura del popup.

import { newsletter } from "./site";
import type { Locale } from "./i18n";

/** Stesso testo della versione di consenso 2026-11-v4 registrata dal servizio newsletter (fonte = playaluna-*).
 *  Informativa a strati: l'elenco delle strutture e il resto sono nell'informativa linkata accanto. */
export const newsletterCopy = {
  it: {
    consent: `Iscrivendoti ti scriviamo solo quando ne vale la pena: serate, eventi e offerte di Playa Luna e delle altre strutture Aura Network. Esci quando vuoi, con un clic.`,
    // Il titolare (Hotel Jonathan S.r.l.) è dichiarato nell'informativa: il link lo annuncia nel testo.
    privacy: "Privacy e titolare",
    email: "La tua email",
    sending: "Invio…",
    error: "Connessione non riuscita. Riprova tra poco.",
  },
  en: {
    consent: `Subscribe and we'll only write when it's worth it: nights, events and offers from Playa Luna and the other Aura Network venues. Leave anytime, in one click.`,
    privacy: "Privacy & data controller",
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
