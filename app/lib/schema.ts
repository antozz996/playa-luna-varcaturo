import {
  address,
  amenities,
  eventFacts,
  beachPhoneNumber,
  eventPhoneNumber,
  legalEntity,
  mapsUrl,
  openingHours,
  restaurantPhoneNumber,
  siteUrl,
} from "./site";

/** Stable identifier of the main business entity, referenced by every page. */
export const businessId = `${siteUrl}/#business`;

export const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: address.streetAddress,
  postalCode: address.postalCode,
  addressLocality: address.locality,
  addressRegion: address.region,
  addressCountry: address.country,
};

const everyDay = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function spec(opens: string, closes: string, validFrom: string, validThrough: string) {
  return { "@type": "OpeningHoursSpecification", dayOfWeek: everyDay, opens, closes, validFrom, validThrough };
}

/**
 * Two non-overlapping seasons, always pointing at the current or next one (never a past date):
 * summer 1 May – 30 September (bar 8–19:15, lido 8–19), winter 1 October – 30 April (bar 9–18:30).
 * Pages using this revalidate, so the dates roll over on their own.
 */
export function businessOpeningHours(now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome", year: "numeric", month: "numeric" }).formatToParts(now);
  const year = Number(parts.find((p) => p.type === "year")?.value);
  const month = Number(parts.find((p) => p.type === "month")?.value);
  const summerYear = month >= 10 ? year + 1 : year;
  const winterStart = month <= 4 ? year - 1 : year;
  const { barSummer, barWinter } = openingHours;
  return [
    spec(barSummer.opens, barSummer.closes, `${summerYear}-${barSummer.validFrom}`, `${summerYear}-${barSummer.validThrough}`),
    spec(barWinter.opens, barWinter.closes, `${winterStart}-10-01`, `${winterStart + 1}-04-30`),
  ];
}

export const restaurantOpeningHours = [
  { "@type": "OpeningHoursSpecification", dayOfWeek: everyDay, opens: openingHours.restaurant.opens, closes: openingHours.restaurant.closes },
];

/** The main entity: one business, described once, with @id. */
export function businessSchema(image: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Restaurant"],
    "@id": businessId,
    name: "Playa Luna",
    legalName: legalEntity.name,
    vatID: `IT${legalEntity.vatNumber}`,
    description: "Beach club, ristorante sul mare, piscina ed eventi a Marina di Varcaturo.",
    url: `${siteUrl}/`,
    logo: `${siteUrl}/playaluna-logo.svg`,
    image,
    telephone: beachPhoneNumber,
    priceRange: "€€",
    address: postalAddress,
    hasMap: mapsUrl,
    areaServed: ["Varcaturo", "Giugliano in Campania", "Napoli"],
    servesCuisine: ["Mediterranea", "Pesce"],
    hasMenu: `${siteUrl}/menu-ristorante`,
    acceptsReservations: true,
    openingHoursSpecification: businessOpeningHours(),
    amenityFeature: [
      ["Parcheggio gratuito", amenities.freeParking],
      ["Animali ammessi", amenities.petsAllowed],
      ["Docce e spogliatoi", amenities.showersAndChangingRooms],
      ["Wi-Fi", amenities.wifi],
      ["Accessibile in sedia a rotelle", amenities.wheelchairAccessible],
      ["Servizio di salvataggio", amenities.lifeguard],
    ].map(([name, value]) => ({ "@type": "LocationFeatureSpecification", name, value })),
    contactPoint: [
      { "@type": "ContactPoint", contactType: "Beach Club", telephone: beachPhoneNumber, availableLanguage: "it" },
      { "@type": "ContactPoint", contactType: "Ristorante", telephone: restaurantPhoneNumber, availableLanguage: "it" },
      { "@type": "ContactPoint", contactType: "Eventi", telephone: eventPhoneNumber, availableLanguage: "it" },
    ],
    alternateName: ["Lido Playa Luna", "Complesso Playa Luna", "Playa Luna Beach Club"],
    sameAs: [
      "https://www.instagram.com/lidoplayaluna/",
      "https://www.facebook.com/Complesso.Playa.Luna/",
      mapsUrl,
    ],
  };
}

/** A department page (beach, pool, events…) as part of the main business. */
export function departmentSchema(options: {
  type: string;
  name: string;
  path: string;
  image: string;
  telephone?: string;
  extra?: Record<string, unknown>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": options.type,
    "@id": `${siteUrl}${options.path}#place`,
    name: options.name,
    url: `${siteUrl}${options.path}`,
    image: options.image,
    telephone: options.telephone,
    address: postalAddress,
    parentOrganization: { "@id": businessId },
    ...options.extra,
  };
}

/** One event venue entity shared by /eventi and /wedding (same @id, no duplicates). */
export function eventVenueSchema(image: string) {
  return departmentSchema({
    type: "EventVenue",
    name: "Playa Luna · Eventi e matrimoni sul mare",
    path: "/eventi",
    image,
    telephone: eventPhoneNumber,
    extra: {
      description: "Feste private, diciottesimi, eventi aziendali e ricevimenti di matrimonio sul mare a Marina di Varcaturo.",
      maximumAttendeeCapacity: eventFacts.maxGuestsSeated,
      subjectOf: [`${siteUrl}/eventi`, `${siteUrl}/wedding`],
    },
  });
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path || "/"}`,
    })),
  };
}

/** Serialize JSON-LD safely for a <script> tag (escapes "<" to prevent breaking out). */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
