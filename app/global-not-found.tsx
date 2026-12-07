// Global 404 for unmatched URLs (the app has two root layouts: (it) and (en)).
// It bypasses every layout, so it imports the global styles and the site chrome itself.
// No robots metadata here: Next.js already adds noindex to 404 responses.
import "./globals.css";
import { fontClasses } from "./lib/fonts";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { restaurantWhatsapp } from "./lib/site";

export const metadata: Metadata = {
  title: "Pagina non trovata · Page not found | Playa Luna",
};

export default function GlobalNotFound() {
  return (
    <html lang="it" className={fontClasses}>
      <body>
        <a className="skip-link" href="#main">Vai al contenuto</a>
        <div className="legal-header"><SiteHeader /></div>
        <main id="main" className="legal-page shell">
          <p className="eyebrow">Errore 404</p>
          <h1>Pagina non trovata</h1>
          <p style={{ marginTop: 24 }}>La pagina che cerchi non esiste o è stata spostata.</p>
          <p style={{ marginTop: 16 }}>
            <Link href="/">Torna alla home</Link> · <Link href="/contatti">Contatti e orari</Link> ·{" "}
            <Link href="/menu-ristorante">Menu del ristorante</Link>
          </p>
          <p style={{ marginTop: 32 }}>
            <a className="pill-button" href={restaurantWhatsapp} target="_blank" rel="noreferrer" data-event="whatsapp_restaurant_404">
              Prenota un tavolo su WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </p>
          <p lang="en" style={{ marginTop: 40 }}>
            Page not found. <Link href="/en">Go to the English home page</Link>.
          </p>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
