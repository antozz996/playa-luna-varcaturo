import { eventFacts, islandOnHorizon } from "../lib/site";

// Home: four confirmed facts that set Playa Luna apart (data from site.ts).
const copy = {
  it: {
    label: "Perché Playa Luna",
    items: [
      { value: "1 evento a sera", text: "La sera la struttura è tutta per la vostra festa." },
      { value: `${eventFacts.maxGuestsSeated} ospiti`, text: "Con cena seduta, tra spiaggia, terrazza, sala e piscina." },
      { value: islandOnHorizon, text: "Di fronte, dalla spiaggia e dalla sala del ristorante." },
      { value: "Tutto l'anno", text: "Il ristorante è aperto a pranzo ogni giorno, anche d'inverno." },
    ],
  },
  en: {
    label: "Why Playa Luna",
    items: [
      { value: "1 event per night", text: "In the evening the whole venue is yours." },
      { value: `${eventFacts.maxGuestsSeated} guests`, text: "Seated dinner across beach, terrace, hall and pool area." },
      { value: "Ischia and Procida", text: "Across the water, from the beach and the restaurant." },
      { value: "All year round", text: "The restaurant is open for lunch every day, in winter too." },
    ],
  },
};

export function Highlights({ locale = "it" }: { locale?: "it" | "en" }) {
  const t = copy[locale];
  return (
    <section className="shell highlights" aria-label={t.label}>
      <ul>
        {t.items.map((item) => (
          <li key={item.value}>
            <strong>{item.value}</strong>
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
