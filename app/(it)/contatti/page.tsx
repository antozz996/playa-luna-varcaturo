import type { Metadata } from "next";
import { googleReviews } from "@/app/lib/reviews";
import { languageAlternates } from "@/app/lib/i18n";
import Image from "next/image";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { Faq } from "@/app/components/faq";
import { contactFaqs } from "@/app/lib/faqs";
import { breadcrumbSchema, businessSchema, jsonLd } from "@/app/lib/schema";
import {
  address,
  beachPhoneHref,
  beachPhoneNumber,
  beachWhatsapp,
  eventPhoneHref,
  eventPhoneNumber,
  eventWhatsapp,
  hoursLabel,
  mapsUrl,
  openingHours,
  pageOpenGraph,
  restaurantPhoneHref,
  restaurantPhoneNumber,
  restaurantWhatsapp,
  seasonState,
  siteUrl,
} from "@/app/lib/site";

// Rebuild weekly so the seasonal opening-hours dates in structured data stay current.
export const revalidate = 604800;

const title = "Contatti, orari e come arrivare";
const description =
  `Orari, telefoni e indicazioni per Playa Luna a Marina di Varcaturo: lido ${hoursLabel.lido} da maggio a settembre, bar ${hoursLabel.barWinter} d'inverno, pranzo ${hoursLabel.lunch} tutto l'anno.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: languageAlternates("it", "/contatti"),
  openGraph: pageOpenGraph({ path: "/contatti", title: `${title} | Playa Luna`, description }),
};

export default function ContactsPage() {
  const h = openingHours;
  const summer = { label: h.barSummer.label, opens: h.barSummer.opens, closes: h.barSummer.closes, months: h.barSummer.months };
  const winter = { label: h.barWinter.label, opens: h.barWinter.opens, closes: h.barWinter.closes, months: h.barWinter.months };
  const beach = { label: h.beachSeason.label, opens: h.beachSeason.opens, closes: h.beachSeason.closes, months: h.beachSeason.months };
  const lunch = { label: h.restaurant.label, opens: h.restaurant.opens, closes: h.restaurant.closes, months: h.restaurant.months };
  // Current season first.
  const hours = seasonState().lidoOpen ? [beach, summer, lunch, winter] : [lunch, winter, beach, summer];
  return (
    <div className="page-shell">
      <SiteHeader path="/contatti" />
      <main id="main">
      <section className="contact-hero">
        <Image src="/images/playa-luna/sunset-view.webp" alt="Vista del mare da Playa Luna a Marina di Varcaturo" width={960} height={1200} priority sizes="100vw" />
        <div className="service-hero-shade" />
        <div className="shell service-hero-copy">
          <h1 className="eyebrow light">Contatti e orari · Playa Luna Marina di Varcaturo</h1>
          <p className="display-title">Parliamo della tua<br /><em>giornata al mare.</em></p>
          <p>Scegli il contatto più adatto: prenotazioni beach, tavoli, eventi o indicazioni stradali.</p>
        </div>
      </section>
      <section className="contact-options shell section-space" aria-label="Contatti Playa Luna">
        <a href={beachWhatsapp} target="_blank" rel="noreferrer" data-event="whatsapp_beach"><span>01</span><h2>Beach Club</h2><p>{beachPhoneNumber} · Prenota o chiedi disponibilità su WhatsApp.</p><b>Apri WhatsApp <span aria-hidden="true">↗</span></b></a>
        <a href={restaurantWhatsapp} target="_blank" rel="noreferrer" data-event="whatsapp_restaurant"><span>02</span><h2>Ristorante</h2><p>{restaurantPhoneNumber} · Prenota un tavolo su WhatsApp o chiamaci.</p><b>Apri WhatsApp <span aria-hidden="true">↗</span></b></a>
        <a href={eventWhatsapp} target="_blank" rel="noreferrer" data-event="whatsapp_events"><span>03</span><h2>Eventi</h2><p>{eventPhoneNumber} · Raccontaci che tipo di occasione vuoi organizzare.</p><b>Richiedi informazioni <span aria-hidden="true">↗</span></b></a>
        <a href={mapsUrl} target="_blank" rel="noreferrer" data-event="directions_click"><span>04</span><h2>Come arrivare</h2><p>{address.streetAddress} · {address.postalCode} {address.locality} ({address.region}), {address.area}.</p><b>Apri la mappa <span aria-hidden="true">↗</span></b></a>
        <p className="contact-card-actions" style={{ gridColumn: "1 / -1" }}>
          <span>Preferisci chiamare?</span>
          <a href={beachPhoneHref} data-event="phone_beach">Spiaggia · {beachPhoneNumber}</a>
          <a href={restaurantPhoneHref} data-event="phone_restaurant">Ristorante · {restaurantPhoneNumber}</a>
          <a href={eventPhoneHref} data-event="phone_events">Eventi · {eventPhoneNumber}</a>
        </p>
      </section>
      <section className="contact-hours shell" aria-labelledby="hours-title">
        <p className="eyebrow">Tutti i giorni</p>
        <h2 id="hours-title">Orari di <em>apertura.</em></h2>
        <dl>
          {hours.map((row) => (
            <div key={row.label}><dt>{row.label}</dt><dd>{row.opens} – {row.closes}<span>{row.months}</span></dd></div>
          ))}
        </dl>
        <p>{openingHours.evening}</p>
        <p><a className="text-link" href={googleReviews.writeUrl} target="_blank" rel="noreferrer" data-event="google_review_write">Sei stato da noi? Lascia una recensione su Google <span aria-hidden="true">↗</span></a></p>
      </section>
      <Faq items={contactFaqs} />
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd([businessSchema(`${siteUrl}/images/playa-luna/sunset-view.webp`), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contatti", path: "/contatti" }])])} />
    </div>
  );
}
