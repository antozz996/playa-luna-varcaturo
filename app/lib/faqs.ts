// FAQ content, built only from confirmed facts (site.ts). Rendered by <Faq> with FAQPage schema.
import {
  address,
  beachPhoneNumber,
  eventFacts,
  eventPhoneNumber,
  openingHours,
  restaurantPhoneNumber,
} from "./site";

export type FaqItem = { question: string; answer: string };

const h = openingHours;
const fullAddress = `${address.streetAddress}, ${address.postalCode} ${address.locality} (${address.region}), a ${address.area}`;

const hours: FaqItem = {
  question: "Quali sono gli orari di Playa Luna?",
  answer: `Siamo aperti tutti i giorni. Da maggio a settembre il lido è aperto dalle ${h.beachSeason.opens} alle ${h.beachSeason.closes} e il bar dalle ${h.barSummer.opens} alle ${h.barSummer.closes}; da ottobre ad aprile il bar è aperto dalle ${h.barWinter.opens} alle ${h.barWinter.closes}. Il pranzo si serve dalle ${h.restaurant.opens} alle ${h.restaurant.closes} tutto l'anno. La sera la struttura è disponibile solo per eventi privati.`,
};

const where: FaqItem = {
  question: "Dove si trova Playa Luna?",
  answer: `Siamo in ${fullAddress}, sul litorale a nord di Napoli.`,
};

const parking: FaqItem = {
  question: "C'è un parcheggio?",
  answer: "Sì, il parcheggio è gratuito per i clienti.",
};

const pets: FaqItem = {
  question: "Si possono portare animali?",
  answer: "Sì, gli animali domestici sono ammessi.",
};

const accessibility: FaqItem = {
  question: "La struttura è accessibile alle persone con disabilità?",
  answer: "Sì, la struttura è accessibile alle persone con disabilità. Per esigenze particolari scrivici prima dell'arrivo e ci organizziamo.",
};

export const beachFaqs: FaqItem[] = [
  {
    question: "Come si prenota ombrellone e lettini?",
    answer: `Scrivici su WhatsApp o chiama il ${beachPhoneNumber} indicando data e numero di persone: ti confermiamo disponibilità e prezzo.`,
  },
  {
    question: "Quanto costa una giornata in spiaggia?",
    answer: "I prezzi cambiano in base al periodo, al giorno della settimana e alla postazione: chiedili su WhatsApp e ti rispondiamo con la tariffa aggiornata.",
  },
  {
    question: "Quando è aperto il lido?",
    answer: `Il lido è aperto tutti i giorni dalle ${h.beachSeason.opens} alle ${h.beachSeason.closes}, da maggio a settembre.`,
  },
  {
    question: "Quali servizi ci sono in spiaggia?",
    answer: "Ombrelloni e lettini, docce e spogliatoi, Wi-Fi, servizio di salvataggio con bagnino, bar e ristorante sul mare. La struttura è accessibile alle persone con disabilità.",
  },
  parking,
  pets,
];

export const poolFaqs: FaqItem[] = [
  {
    question: "Quando è aperta la piscina?",
    answer: `È una piscina all'aperto, aperta tutti i giorni dalle ${h.beachSeason.opens} alle ${h.beachSeason.closes} insieme al lido, da maggio a settembre.`,
  },
  {
    question: "La piscina è inclusa con l'ombrellone?",
    answer: "No, la piscina ha un ingresso separato. Scrivici su WhatsApp per disponibilità, tariffe e condizioni.",
  },
  {
    question: "A chi è dedicata la piscina?",
    answer: "È uno spazio pensato soprattutto per i bambini e per le famiglie, all'interno della struttura Playa Luna.",
  },
  {
    question: "Quali altri servizi ci sono?",
    answer: "Nella stessa struttura trovi la spiaggia attrezzata, il bar e il ristorante, docce e spogliatoi, Wi-Fi e il parcheggio gratuito.",
  },
  accessibility,
];

export const restaurantFaqs: FaqItem[] = [
  {
    question: "Quando è aperto il ristorante?",
    answer: `Il pranzo si serve tutti i giorni dalle ${h.restaurant.opens} alle ${h.restaurant.closes}, tutto l'anno. Il bar è aperto tutti i giorni dalla colazione all'aperitivo: ${h.barSummer.opens}–${h.barSummer.closes} da maggio a settembre, ${h.barWinter.opens}–${h.barWinter.closes} da ottobre ad aprile. La sera il ristorante apre solo per eventi privati.`,
  },
  {
    question: "Come si prenota un tavolo?",
    answer: `Scrivici su WhatsApp o chiama il ristorante al ${restaurantPhoneNumber}, indicando data, orario e numero di persone.`,
  },
  {
    question: "Dove posso vedere il menu?",
    answer: "Il menu completo con prezzi e allergeni è nella pagina Menu del sito, ed è anche scaricabile in PDF.",
  },
  {
    question: "Ci sono opzioni per chi ha allergie o intolleranze?",
    answer: "Nel menu sono indicati gli allergeni di ogni piatto. In caso di allergie, intolleranze o dieta vegetariana avvisa il personale prima di ordinare.",
  },
  {
    question: "Il servizio è incluso nei prezzi?",
    answer: "No, il servizio del 10% non è incluso.",
  },
  parking,
];

const e = eventFacts;

export const eventFaqs: FaqItem[] = [
  {
    question: "Che tipo di eventi organizzate?",
    answer: "Diciottesimi, compleanni, lauree, feste private, cerimonie, matrimoni ed eventi aziendali, tutto l'anno.",
  },
  {
    question: "Quanti ospiti potete accogliere?",
    answer: `Fino a ${e.maxGuestsSeated} ospiti con cena seduta, tra spiaggia, terrazza con pergola sul mare, sala interna e area piscina.`,
  },
  {
    question: "Organizzate feste anche a pranzo?",
    answer: "Sì: comunioni, battesimi, cresime, compleanni e altre feste si possono fare a pranzo o la sera.",
  },
  {
    question: "Si possono organizzare eventi di sera?",
    answer: `Sì: la sera la struttura è riservata agli eventi privati, uno solo per sera, e la festa può durare fino all'${e.partyUntil.replace(":00", "")}.`,
  },
  {
    question: "E se piove?",
    answer: "C'è sempre un piano B al coperto nella sala interna.",
  },
  {
    question: "Come si richiede un preventivo?",
    answer: `Scriveteci su WhatsApp o chiamate il ${eventPhoneNumber} indicando data, numero di ospiti e tipo di occasione. Se volete vedere la location, il sopralluogo si fa su appuntamento.`,
  },
  parking,
  accessibility,
];

export const weddingFaqs: FaqItem[] = [
  {
    question: "Quanti invitati potete ospitare?",
    answer: `Fino a ${e.maxGuestsSeated} invitati con cena seduta.`,
  },
  {
    question: "Si può celebrare il matrimonio in struttura?",
    answer: "Sì, sia con rito civile sia con rito simbolico, anche in spiaggia.",
  },
  {
    question: "Quali spazi avete?",
    answer: `${e.spaces.join(", ")}: potete usarli per cerimonia, aperitivo, cena e festa.`,
  },
  {
    question: "E se piove?",
    answer: "C'è sempre un piano B al coperto nella sala interna.",
  },
  {
    question: "Fino a che ora può durare la festa?",
    answer: `Fino all'${e.partyUntil.replace(":00", "")}. La sera la location è riservata a un solo evento: è tutta vostra.`,
  },
  {
    question: "Chi si occupa della cucina?",
    answer: "La nostra cucina interna: costruiamo il menu insieme a voi.",
  },
  {
    question: "Musica, fiori e fornitori?",
    answer: `${e.music} sono benvenuti. Allestimenti floreali e mise en place li curiamo noi, e vi mettiamo in contatto con la nostra rete di partner: fotografi, video maker, fioristi, fuochisti e angoli esperienza come profumo, tattoo e bracciale infinito.`,
  },
  {
    question: "In che periodo dell'anno si può sposare da voi?",
    answer: "Tutto l'anno: d'estate tra spiaggia e terrazza, d'inverno nella sala interna.",
  },
  {
    question: "C'è parcheggio per gli invitati?",
    answer: "Sì, il parcheggio è gratuito per tutti gli ospiti.",
  },
  {
    question: "Come si richiede un preventivo?",
    answer: `Scriveteci su WhatsApp o chiamate il ${eventPhoneNumber} con data o periodo, numero di invitati e budget indicativo: vi rispondiamo con una proposta su misura. Il sopralluogo della location si fa su appuntamento.`,
  },
];

export const contactFaqs: FaqItem[] = [hours, where, parking, pets, accessibility];

/* ---- English FAQs (same confirmed facts) ---- */
const fullAddressEn = `${address.streetAddress}, ${address.postalCode} ${address.locality} (${address.region}), in ${address.area}`;

const hoursEn: FaqItem = {
  question: "What are Playa Luna's opening hours?",
  answer: `We are open every day. From May to September the beach is open from ${h.beachSeason.opens} to ${h.beachSeason.closes} and the bar from ${h.barSummer.opens} to ${h.barSummer.closes}; from October to April the bar is open from ${h.barWinter.opens} to ${h.barWinter.closes}. Lunch is served from ${h.restaurant.opens} to ${h.restaurant.closes} all year round. In the evening the venue is open for private events only.`,
};

const whereEn: FaqItem = {
  question: "Where is Playa Luna?",
  answer: `We are at ${fullAddressEn}, on the coast north of Naples.`,
};

const parkingEn: FaqItem = {
  question: "Is there parking?",
  answer: "Yes, parking is free for our guests.",
};

const petsEn: FaqItem = {
  question: "Can I bring my dog?",
  answer: "Yes, pets are welcome.",
};

const accessibilityEn: FaqItem = {
  question: "Is the venue wheelchair accessible?",
  answer: "Yes, the venue is accessible to people with disabilities. If you have specific needs, message us before you arrive and we will get ready for you.",
};

export const beachFaqsEn: FaqItem[] = [
  {
    question: "How do I book an umbrella and sunbeds?",
    answer: `Message us on WhatsApp or call ${beachPhoneNumber} with the date and number of people: we will confirm availability and price.`,
  },
  {
    question: "How much does a beach day cost?",
    answer: "Prices depend on the period, the day of the week and the spot: ask us on WhatsApp and we will send you the current rate.",
  },
  {
    question: "When is the beach open?",
    answer: `The beach is open every day from ${h.beachSeason.opens} to ${h.beachSeason.closes}, from May to September.`,
  },
  {
    question: "What facilities are there on the beach?",
    answer: "Umbrellas and sunbeds, showers and changing rooms, Wi-Fi, lifeguard service, a bar and a seafront restaurant. The venue is accessible to people with disabilities.",
  },
  parkingEn,
  petsEn,
];

export const restaurantFaqsEn: FaqItem[] = [
  {
    question: "When is the restaurant open?",
    answer: `Lunch is served every day from ${h.restaurant.opens} to ${h.restaurant.closes}, all year round. The bar is open every day from breakfast to aperitivo: ${h.barSummer.opens}–${h.barSummer.closes} from May to September, ${h.barWinter.opens}–${h.barWinter.closes} from October to April. In the evening the restaurant opens for private events only.`,
  },
  {
    question: "How do I book a table?",
    answer: `Message us on WhatsApp or call the restaurant on ${restaurantPhoneNumber} with the date, time and number of people.`,
  },
  {
    question: "Where can I see the menu?",
    answer: "The full menu with prices and allergens is on the Menu page, in English. The printable PDF is in Italian.",
  },
  {
    question: "Do you cater for allergies or intolerances?",
    answer: "The menu lists the allergens of every dish. If you have allergies, intolerances or follow a vegetarian diet, please tell our staff before ordering.",
  },
  {
    question: "Is service included in the prices?",
    answer: "No, a 10% service charge is not included.",
  },
  parkingEn,
];

export const contactFaqsEn: FaqItem[] = [hoursEn, whereEn, parkingEn, petsEn, accessibilityEn];
export const poolFaqsEn: FaqItem[] = [
  {
    question: "When is the pool open?",
    answer: `It is an outdoor pool, open every day from ${h.beachSeason.opens} to ${h.beachSeason.closes} together with the beach, from May to September.`,
  },
  {
    question: "Is the pool included with the umbrella?",
    answer: "No, the pool has a separate entrance. Message us on WhatsApp for availability, rates and conditions.",
  },
  {
    question: "Who is the pool for?",
    answer: "It is designed above all for children and families, inside the Playa Luna venue.",
  },
  {
    question: "What other facilities are there?",
    answer: "In the same venue you will find the equipped beach, the bar and restaurant, showers and changing rooms, Wi-Fi and free parking.",
  },
  accessibilityEn,
];

export const eventFaqsEn: FaqItem[] = [
  {
    question: "What kind of events do you host?",
    answer: "18th birthdays, birthdays, graduations, private parties, ceremonies, weddings and corporate events, all year round.",
  },
  {
    question: "How many guests can you host?",
    answer: `Up to ${e.maxGuestsSeated} guests for a seated dinner, across the beach, the pergola terrace by the sea, the indoor hall and the pool area.`,
  },
  {
    question: "Do you host parties at lunchtime too?",
    answer: "Yes: communions, christenings, confirmations, birthdays and other parties can be held at lunch or in the evening.",
  },
  {
    question: "Can events be held in the evening?",
    answer: `Yes: in the evening the venue is reserved for private events, only one per night, and the party can go on until ${e.partyUntil.replace(":00", "")} am.`,
  },
  {
    question: "What if it rains?",
    answer: "There is always an indoor plan B in the hall.",
  },
  {
    question: "How do I ask for a quote?",
    answer: `Message us on WhatsApp or call ${eventPhoneNumber} with the date, number of guests and type of occasion.`,
  },
  parkingEn,
  accessibilityEn,
];

export const weddingFaqsEn: FaqItem[] = [
  {
    question: "How many guests can you host?",
    answer: `Up to ${e.maxGuestsSeated} guests for a seated dinner.`,
  },
  {
    question: "Can we hold the ceremony at the venue?",
    answer: "Yes, both civil and symbolic ceremonies, on the beach too.",
  },
  {
    question: "What spaces do you have?",
    answer: "The beach, the pergola terrace by the sea, the indoor hall and the pool area: you can use them for the ceremony, aperitivo, dinner and party.",
  },
  {
    question: "What if it rains?",
    answer: "There is always an indoor plan B in the hall.",
  },
  {
    question: "How late can the party go on?",
    answer: `Until ${e.partyUntil.replace(":00", "")} am. In the evening the venue hosts only one event: it is all yours.`,
  },
  {
    question: "Who takes care of the food?",
    answer: "Our own kitchen: we build the menu together with you.",
  },
  {
    question: "Music, flowers and suppliers?",
    answer: "DJs and live music are welcome. We take care of floral arrangements and table setting, and we put you in touch with our network of partners: photographers, videographers, florists, fireworks and experience corners such as perfume, tattoo and the infinity bracelet.",
  },
  {
    question: "When in the year can we get married here?",
    answer: "All year round: in summer between the beach and the terrace, in winter in the indoor hall.",
  },
  {
    question: "Is there parking for guests?",
    answer: "Yes, parking is free for all guests.",
  },
  {
    question: "How do we ask for a quote?",
    answer: `Message us on WhatsApp or call ${eventPhoneNumber} with the date or period, number of guests and indicative budget: we will reply with a tailored proposal. Site visits are by appointment.`,
  },
];