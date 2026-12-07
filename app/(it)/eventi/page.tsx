import type { Metadata } from "next";
import { languageAlternates } from "@/app/lib/i18n";
import Link from "next/link";
import { PageMedia } from "@/app/components/page-media";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { Faq } from "@/app/components/faq";
import { GoogleReviews } from "@/app/components/google-reviews";
import { KeyFacts } from "@/app/components/key-facts";
import { eventFaqs } from "@/app/lib/faqs";
import { breadcrumbSchema, eventVenueSchema, jsonLd } from "@/app/lib/schema";
import { FloatAfterHero } from "@/app/components/float-after-hero";
import { eventFacts, eventWhatsapp, pageOpenGraph, siteUrl, visitWhatsapp } from "@/app/lib/site";

const title = "Eventi e feste private sul mare a Varcaturo";
const description =
  "Diciottesimi, compleanni, feste private ed eventi aziendali sul mare al Playa Luna di Marina di Varcaturo. La sera la struttura è riservata agli eventi privati.";

export const metadata: Metadata = {
  title,
  description,
  alternates: languageAlternates("it", "/eventi"),
  openGraph: pageOpenGraph({ path: "/eventi", title: `${title} | Playa Luna`, description, image: "/images/playa-luna/events/hero.webp" }),
};

const eventTypes = [
  { number: "01", title: "Diciottesimi", text: "Musica, luci e una regia capace di trasformare una festa in un ricordo condiviso." },
  { number: "02", title: "Feste private", text: "Compleanni, lauree e ricorrenze costruite intorno al vostro modo di stare insieme." },
  { number: "03", title: "Comunioni, battesimi e cresime", text: "A pranzo o la sera: tavole curate, cucina e accoglienza in una cornice mediterranea, davanti al mare." },
  { number: "04", title: "Corporate", text: "Pranzi, cene e appuntamenti aziendali per gruppi fino a 250 persone, con menu su misura." },
];

type GalleryItem = { src?: string; video?: string; alt: string; caption: string; wide?: boolean };

const eventGallery: GalleryItem[] = [
  { src: "/images/playa-luna/events/gathering.webp", alt: "Ospiti durante un evento negli spazi del Playa Luna", caption: "Persone, atmosfera, mare", wide: true },
  { src: "/images/playa-luna/events/night-01.webp", alt: "La sala e la pista illuminate durante una festa serale al Playa Luna", caption: "Quando la notte prende vita" },
  { src: "/images/playa-luna/events/night-05.webp", alt: "Bottiglia celebrativa con luci da festa", caption: "Il brindisi" },
  { src: "/images/playa-luna/events/gallery-07-2f8a1650.webp", alt: "Buffet preparato per un evento al Playa Luna", caption: "La cucina entra in scena", wide: true },
  { video: "/videos/playa-luna/events-gallery-08.mp4", alt: "Torta con scintille durante una festa al Playa Luna", caption: "Il momento più atteso" },
  { src: "/images/playa-luna/events/corporate.webp", alt: "Dettaglio di un’esperienza organizzata durante un evento", caption: "Dettagli che danno carattere", wide: true },
];

const schema = [
  eventVenueSchema(`${siteUrl}/images/playa-luna/events/hero.webp`),
  breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Eventi", path: "/eventi" }]),
];

export default function EventsPage() {
  return (
    <div className="page-shell events-editorial-v2">
      <SiteHeader path="/eventi" />
      <main id="main">

      <section className="events-hero-v2">
        <PageMedia
          video="/videos/playa-luna/pvt-playa.mp4"
          alt="Tavola allestita per un evento serale al Playa Luna"
          sizes="100vw"
          fill
          priority
          className="events-hero-image-v2"
        />
        <div className="events-hero-shade-v2" />
        <div className="shell events-hero-copy-v2">
          <h1 className="eyebrow">Eventi e feste private sul mare a Varcaturo</h1>
          <p className="display-title">La tua storia<br /><em>prende vita.</em></p>
          <p className="events-hero-lead-v2">Spazi sul mare, cucina di casa e una sola festa per sera: la vostra.</p>
          <a className="pill-button light" href={eventWhatsapp} target="_blank" rel="noreferrer" data-event="whatsapp_events">
            Raccontateci il vostro evento <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <nav className="shell breadcrumbs events-breadcrumbs-v2" aria-label="Percorso">
        <Link href="/">Home</Link><span>/</span><span>Eventi</span>
      </nav>

      <section className="shell events-intro-v2">
        <p className="eyebrow">Un luogo, molte possibilità</p>
        <h2>Il mare è solo<br /><em>l’inizio.</em></h2>
        <div className="events-intro-copy-v2">
          <p>Ogni evento parte da una sensazione: quella che volete lasciare alle persone. Playa Luna unisce spazi aperti, cucina interna, allestimenti e atmosfera in un’unica esperienza.</p>
          <p>Dal primo brindisi all’ultima canzone, costruiamo un ritmo coerente con l’occasione e con chi la vive.</p>
        </div>
      </section>

      <KeyFacts
        id="eventi-in-breve"
        title="Eventi in breve"
        facts={[
          { label: "Ospiti", value: `Fino a ${eventFacts.maxGuestsSeated} con cena seduta` },
          { label: "Spazi", value: eventFacts.spaces.join(" · ") },
          { label: "Quando", value: `${eventFacts.when}, la sera fino all'1:00 · ${eventFacts.exclusive}` },
          { label: "Se piove", value: eventFacts.rainPlan },
          { label: "Cucina e musica", value: `${eventFacts.catering} · ${eventFacts.music}` },
          { label: "Periodo e parcheggio", value: `${eventFacts.period} · ${eventFacts.parking}` },
        ]}
      />

      <section className="shell events-gallery-v2" aria-label="Atmosfere degli eventi Playa Luna">
        {eventGallery.map((item) => (
          <figure
            className={item.wide ? "events-gallery-wide-v2" : undefined}
            key={item.caption}
            style={{ position: "relative", overflow: "hidden" }}
          >
            <PageMedia
              src={item.src}
              video={item.video}
              alt={item.alt}
              fill
              sizes={item.wide ? "(max-width: 800px) 100vw, 66vw" : "(max-width: 800px) 100vw, 33vw"}
            />
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </section>

      <section className="events-formats-v2">
        <div className="shell">
          <div className="events-formats-heading-v2">
            <p className="eyebrow">Il tuo formato</p>
            <h2>Una serata che{" "}<br /><em>parla di voi.</em></h2>
          </div>
          <div className="events-format-grid-v2">
            {eventTypes.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GoogleReviews items={["lucia", "vincenza", "enza"]} />

      <Faq items={eventFaqs} />

      <section className="shell events-brief-v2">
        <p className="eyebrow">Il prossimo evento</p>
        <h2>Partiamo dalla<br /><em>vostra idea.</em></h2>
        <p>Data, numero di ospiti, tipo di occasione e atmosfera desiderata: raccontateci da qui.</p>
        <div className="cta-pair">
          <a className="pill-button" href={eventWhatsapp} target="_blank" rel="noreferrer" data-event="whatsapp_events_bottom">
            Richiedi informazioni <span aria-hidden="true">↗</span>
          </a>
          <a className="pill-button outline" href={visitWhatsapp} target="_blank" rel="noreferrer" data-event="whatsapp_events_visit">
            Prenota un sopralluogo <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="related-link"><Link className="text-link" href="/wedding">State organizzando un matrimonio? Scoprite il wedding <span aria-hidden="true">→</span></Link></p>
      </section>

      </main>
      <SiteFooter />
      <FloatAfterHero>
        <a className="whatsapp-float" href={eventWhatsapp} target="_blank" rel="noreferrer" data-event="whatsapp_events_float"><span aria-hidden="true">✦</span> WhatsApp</a>
      </FloatAfterHero>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    </div>
  );
}
