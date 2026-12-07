import type { Metadata } from "next";
import { ServicePage } from "@/app/components/service-page";
import { eventFaqsEn } from "@/app/lib/faqs";
import { languageAlternates, whatsappLinks } from "@/app/lib/i18n";
import { eventFacts, eventPhoneNumber, pageOpenGraph } from "@/app/lib/site";

const title = "Private events and parties by the sea near Naples";
const description =
  "18th birthdays, private parties, ceremonies and corporate events by the sea at Playa Luna, Marina di Varcaturo, near Naples. Up to 250 guests, one event per night.";

export const metadata: Metadata = {
  title,
  description,
  alternates: languageAlternates("en", "/en/events"),
  openGraph: pageOpenGraph({ path: "/en/events", title: `${title} | Playa Luna`, description, locale: "en", image: "/images/playa-luna/events/hero.webp" }),
};

export default function EventsPageEn() {
  return (
    <ServicePage
      locale="en"
      slug="events"
      facts={[
        { label: "Guests", value: `Up to ${eventFacts.maxGuestsSeated} for a seated dinner` },
        { label: "Spaces", value: "Beach · Pergola terrace by the sea · Indoor hall · Pool area" },
        { label: "When", value: "At lunch or in the evening, until 1 am · One event per night: the venue is all yours" },
        { label: "If it rains", value: "Indoor plan B in the hall" },
        { label: "Food and music", value: "Our own kitchen, menus built with you · DJ and live music" },
        { label: "Period and parking", value: "All year round · Free parking for guests" },
      ]}
      eyebrow="Events"
      heading="Private events and parties by the sea in Marina di Varcaturo"
      title="Your story"
      emphasis="comes to life."
      intro="Spaces by the sea, our own kitchen and only one party per night: yours."
      body="18th birthdays, birthdays, graduations, ceremonies and corporate lunches or dinners for up to 250 guests. Playa Luna brings together open-air spaces, an in-house kitchen, styling and atmosphere in a single experience, from the first toast to the last song. Tell us the date, the number of guests and the kind of occasion."
      infoHeading={["The sea is only", "the beginning."]}
      ctaHeading={["Let's start from", "your idea."]}
      image="/images/playa-luna/events/hero.webp"
      imageAlt="Table set for an evening event at Playa Luna"
      detailImage="/images/playa-luna/events/gathering.webp"
      detailAlt="Guests during an event at Playa Luna"
      features={[
        "18th birthdays, birthdays and graduations",
        "Communions, christenings and confirmations, at lunch or in the evening",
        "Corporate lunches, dinners and meetings",
        "Styling, DJ, photographers and partners on request",
      ]}
      reviews={["lucia", "vincenza", "enza"]}
      faqs={eventFaqsEn}
      ctaLabel="Tell us about your event"
      floatLabel="WhatsApp"
      ctaHref={whatsappLinks.en.events}
      ctaEvent="whatsapp_events"
      secondaryCta={{ href: whatsappLinks.en.visit, label: "Book a site visit", event: "whatsapp_events_visit" }}
      related={{ href: "/en/wedding", label: "Planning a wedding? See weddings" }}
      telephone={eventPhoneNumber}
      schemaType="EventVenue"
      schemaExtra={{ maximumAttendeeCapacity: eventFacts.maxGuestsSeated }}
    />
  );
}
