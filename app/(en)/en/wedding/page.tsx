import type { Metadata } from "next";
import { ServicePage } from "@/app/components/service-page";
import { weddingFaqsEn } from "@/app/lib/faqs";
import { languageAlternates, whatsappLinks } from "@/app/lib/i18n";
import { eventFacts, eventPhoneNumber, pageOpenGraph } from "@/app/lib/site";

const title = "Beach wedding venue near Naples";
const description =
  "Wedding receptions and ceremonies by the sea at Playa Luna, Marina di Varcaturo, near Naples: civil or symbolic rites, up to 250 guests, one wedding per night.";

export const metadata: Metadata = {
  title,
  description,
  alternates: languageAlternates("en", "/en/wedding"),
  openGraph: pageOpenGraph({ path: "/en/wedding", title: `${title} | Playa Luna`, description, locale: "en", image: "/images/playa-luna/wedding/hero.webp" }),
};

export default function WeddingPageEn() {
  return (
    <ServicePage
      locale="en"
      slug="wedding"
      facts={[
        { label: "Guests", value: `Up to ${eventFacts.maxGuestsSeated} for a seated dinner` },
        { label: "Ceremony", value: "Civil and symbolic rites at the venue, on the beach too" },
        { label: "Spaces", value: "Beach · Pergola terrace by the sea · Indoor hall · Pool area" },
        { label: "If it rains", value: "Indoor plan B in the hall" },
        { label: "Party", value: "Until 1 am · One event per night: the venue is all yours" },
        { label: "Food", value: "Our own kitchen, menus built with you" },
        { label: "Music and styling", value: "DJ and live music · Flowers and table setting by us" },
        { label: "Period and parking", value: "All year round · Free parking for guests" },
      ]}
      eyebrow="Weddings"
      heading="Beach weddings and receptions in Marina di Varcaturo, near Naples"
      title="Your yes,"
      emphasis="with the sea in front."
      intro="A Mediterranean reception, intimate and personal, built around you."
      body="Light, the sea, flowers and the table: every choice finds its place without losing spontaneity, for a reception that is elegant but never distant. Ceremony on the beach, aperitivo on the terrace, dinner and party until 1 am, with our own kitchen and a network of trusted partners. Write to us with the date or period, number of guests and an indicative budget."
      infoHeading={["Not a format.", "Your atmosphere."]}
      ctaHeading={["Tell us about", "your day."]}
      image="/images/playa-luna/wedding/hero.webp"
      imageAlt="White and blue wedding table set at Playa Luna"
      detailImage="/images/playa-luna/wedding/table-by-sea.webp"
      detailAlt="Guests at a beach reception at Playa Luna, with sofas and sunbeds by the sea"
      features={[
        "Civil or symbolic ceremony, also on the beach",
        "Reception for up to 250 guests",
        "In-house kitchen and tailored menus",
        "Photographers, florists, fireworks and partners on request",
      ]}
      reviews={["tonia", "genny"]}
      faqs={weddingFaqsEn}
      ctaLabel="Tell us about your wedding"
      floatLabel="WhatsApp"
      ctaHref={whatsappLinks.en.wedding}
      ctaEvent="whatsapp_wedding"
      secondaryCta={{ href: whatsappLinks.en.visit, label: "Book a site visit", event: "whatsapp_wedding_visit" }}
      related={{ href: "/en/events", label: "Parties, communions and 18th birthdays: see events" }}
      telephone={eventPhoneNumber}
      schemaType="EventVenue"
      schemaExtra={{ maximumAttendeeCapacity: eventFacts.maxGuestsSeated }}
    />
  );
}
