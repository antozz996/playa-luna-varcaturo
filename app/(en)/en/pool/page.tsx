import type { Metadata } from "next";
import { ServicePage } from "@/app/components/service-page";
import { poolFaqsEn } from "@/app/lib/faqs";
import { languageAlternates, whatsappLinks } from "@/app/lib/i18n";
import { beachPhoneNumber, hoursLabel, openingHours, pageOpenGraph, seasonState } from "@/app/lib/site";

// Rebuild daily so the seasonal notice switches on its own.
export const revalidate = 86400;

const title = "Children's pool by the sea near Naples";
const description =
  `Outdoor children's pool at Playa Luna in Marina di Varcaturo, near Naples: open every day ${hoursLabel.lido} from May to September, next to the beach and restaurant.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: languageAlternates("en", "/en/pool"),
  openGraph: pageOpenGraph({ path: "/en/pool", title: `${title} | Playa Luna`, description, locale: "en" }),
};

export default function PoolPageEn() {
  const season = seasonState(new Date(), "en");
  const beach = openingHours.beachSeason;
  return (
    <ServicePage
      locale="en"
      slug="pool"
      notice={season.lidoOpen ? undefined : season.summer ? "The pool opens on 1 May, with the beach" : "The pool reopens in May, with the beach"}
      facts={[
        { label: "What it is", value: "Outdoor pool for children" },
        { label: "Season", value: "1 May – 30 September" },
        { label: "Hours", value: `Every day ${Number(beach.opens.slice(0, 2))}–${Number(beach.closes.slice(0, 2))}, with the beach` },
        { label: "Entrance", value: "Separate from the beach" },
        { label: "Prices and availability", value: "Ask us on WhatsApp" },
        { label: "Facilities", value: "Showers, changing rooms, free parking" },
      ]}
      eyebrow="Pool"
      heading="Children's pool for families in Marina di Varcaturo"
      title="A splash"
      emphasis="of summer."
      intro="Playa Luna's outdoor pool rounds off a day at the sea with a space just for children and families."
      body="A pool for the little ones, a few steps from the beach and the restaurant: they play in the water while you relax on your sunbed without losing sight of them. It is outdoors, open with the beach from May to September, with a separate entrance: ask us about availability and rates on WhatsApp."
      infoHeading={["Shallow water,", "long games."]}
      ctaHeading={["A day", "for the little ones."]}
      image="/images/playa-luna/pool-family.webp"
      imageAlt="Children and families in the outdoor pool at Playa Luna"
      heroObjectPosition="50% 55%"
      detailImage="/images/playa-luna/pool-detail-2f8a1100.webp"
      detailAlt="Sunbed by the Playa Luna pool with the venue's logo"
      features={[
        "Outdoor pool inside the Playa Luna venue",
        "Designed for children and families",
        "Separate entrance from the beach",
        "Showers, changing rooms and free parking",
      ]}
      faqs={poolFaqsEn}
      ctaLabel="Ask about the pool"
      ctaHref={whatsappLinks.en.pool}
      ctaEvent="whatsapp_pool"
      telephone={beachPhoneNumber}
      schemaType="PublicSwimmingPool"
    />
  );
}
