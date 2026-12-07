// Estratti di recensioni Google reali (scheda "Lido Playa Luna"), copiati il 7 dicembre 2026.
// Solo recensioni degli ultimi 6 mesi (da giugno 2026): aggiornare la selezione a ogni stagione.
// Testo invariato, tagli segnati con […]; nome abbreviato. Non inventare né modificare il senso.
// Niente aggregateRating nei dati strutturati: Google non mostra le stelle per recensioni pubblicate dall'attività stessa.

export const googleReviews = {
  rating: "4,3",
  ratingEn: "4.3",
  count: 282,
  checkedOn: { it: "dicembre 2026", en: "December 2026" },
  readUrl: "https://www.google.com/search?q=Lido+Playa+Luna#lrd=0x133b1121a6a05d8f:0x5993be11b786c38c,1",
  writeUrl: "https://www.google.com/search?q=Lido+Playa+Luna#lrd=0x133b1121a6a05d8f:0x5993be11b786c38c,3",
};

export type ReviewKey =
  | "tonia"
  | "giaccio"
  | "luigi"
  | "lucky"
  | "lucia"
  | "vincenza"
  | "enza"
  | "melania"
  | "genny"
  | "luca"
  | "pasquale";

export type Review = { author: string; occasion: string; occasionEn: string; text: string };

export const reviews: Record<ReviewKey, Review> = {
  tonia: {
    author: "Tonia S.",
    occasion: "Matrimonio",
    occasionEn: "Wedding",
    text: "Location meravigliosa e curata nei minimi dettagli. […] Il cibo era ottimo, dall'inizio alla fine, e il servizio si è rivelato impeccabile, professionale e sempre attento a ogni esigenza.",
  },
  giaccio: {
    author: "Francesco G.",
    occasion: "Spiaggia",
    occasionEn: "Beach",
    text: "Pulizia impeccabile, personale gentilissimo e disponibile, e soprattutto un’offerta di servizi pensata per tutti: dalle postazioni relax per le famiglie, ai lettini comodi per le coppie, fino agli spazi per i gruppi di amici.",
  },
  luigi: {
    author: "Luigi C.",
    occasion: "Spiaggia",
    occasionEn: "Beach",
    text: "Lo stabilimento è ben curato, pulito e organizzato, con un'atmosfera rilassante ideale sia per famiglie che per chi desidera trascorrere qualche ora di tranquillità al mare.",
  },
  lucky: {
    author: "Local Guide su Google",
    occasion: "Spiaggia",
    occasionEn: "Beach",
    text: "L'arenile è ampio e presenta un'ordinata disposizione di ombrelloni e lettini, con buona spaziatura per garantire privacy.",
  },
  lucia: {
    author: "Lucia D.",
    occasion: "Diciottesimo",
    occasionEn: "18th birthday",
    text: "Abbiamo festeggiato il 18esimo di mia figlia, location impeccabile. […] Cibo di alta qualità e cucinato benissimo. Dj, speaker e fotografo sempre presenti. Abbiamo ricevuto tantissimi complimenti da amici e parenti.",
  },
  vincenza: {
    author: "Vincenza D.",
    occasion: "Festa dei 40 anni",
    occasionEn: "40th birthday",
    text: "Tutto formidabile, staff eccezionale […] tutto organizzato nei minimi dettagli. Ci ritorneremo sicuramente, grazie di tutto.",
  },
  enza: {
    author: "Enza D.",
    occasion: "Comunione",
    occasionEn: "First Communion",
    text: "Le aspettative sono state di gran lunga superate […] è stata una serata spettacolare sia per i bambini che per gli adulti. Cibo, servizio in sala, intrattenimento, allestimenti, tutto curato nei minimi particolari.",
  },
  melania: {
    author: "Melania P.",
    occasion: "Comunione",
    occasionEn: "First Communion",
    text: "La cucina è stata straordinaria: piatti freschi, curati nei dettagli e ricchi di sapore. Anche le proposte senza glutine sono state eccellenti, realizzate con tale maestria da risultare indistinguibili dalle altre portate.",
  },
  genny: {
    author: "Genny G.",
    occasion: "Comunione",
    occasionEn: "First Communion",
    text: "Location eccellente, sala top tutta in vetro con affaccio su spiaggia. […] Lo consiglio.",
  },
  luca: {
    author: "Luca R.",
    occasion: "Pranzo",
    occasionEn: "Lunch",
    text: "Ottimo servizio ma soprattutto la cucina... ho chiesto dello chef e si è presentato un ragazzo giovane ma di grande talento.",
  },
  pasquale: {
    author: "Pasquale D.",
    occasion: "Ristorante",
    occasionEn: "Restaurant",
    text: "Ottima ristorazione, buon servizio. Complimenti al Direttore Giovanni per la gestione del ristorante.",
  },
};