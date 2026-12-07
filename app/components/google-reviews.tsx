import { googleReviews, reviews, type ReviewKey } from "@/app/lib/reviews";

type Props = { items: ReviewKey[]; locale?: "it" | "en"; title?: string };

export function GoogleReviews({ items, locale = "it", title }: Props) {
  const en = locale === "en";
  const heading = title ?? (en ? "What our guests say" : "Dicono di noi");
  const rating = en ? googleReviews.ratingEn : googleReviews.rating;
  return (
    <section className="shell google-reviews" aria-labelledby="google-reviews-title">
      <div className="google-reviews-head">
        <h2 id="google-reviews-title" className="eyebrow">{heading}</h2>
        <p className="google-reviews-score">
          <strong>{rating}</strong>/5 · {googleReviews.count} {en ? "reviews on Google" : "recensioni su Google"}
          <span> ({en ? googleReviews.checkedOn.en : googleReviews.checkedOn.it})</span>
        </p>
      </div>
      <ul className="google-reviews-list">
        {items.map((key) => {
          const review = reviews[key];
          return (
            <li key={key}>
              <figure>
                <blockquote lang="it">
                  <p>“{review.text}”</p>
                </blockquote>
                <figcaption>
                  <b>{review.author}</b> · {en ? review.occasionEn : review.occasion}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
      {en ? <p className="google-reviews-note">Reviews quoted in Italian, as written on Google.</p> : null}
      <p className="google-reviews-links">
        <a className="text-link" href={googleReviews.readUrl} target="_blank" rel="noreferrer" data-event="google_reviews_read">
          {en ? "Read all reviews" : "Leggi tutte le recensioni"} <span aria-hidden="true">↗</span>
        </a>
        <a className="text-link" href={googleReviews.writeUrl} target="_blank" rel="noreferrer" data-event="google_review_write">
          {en ? "Leave a review" : "Lascia una recensione"} <span aria-hidden="true">↗</span>
        </a>
      </p>
    </section>
  );
}
