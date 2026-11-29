import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { languageAlternates } from "@/app/lib/i18n";
import { address, hasLegalEntity, legalEntity, newsletter, pageOpenGraph } from "@/app/lib/site";

const description = "How the Playa Luna website processes personal data (art. 13 of EU Regulation 2016/679, GDPR).";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: languageAlternates("en", "/en/privacy"),
  robots: { index: false, follow: true },
  openGraph: pageOpenGraph({ path: "/en/privacy", title: "Privacy Policy | Playa Luna", description, locale: "en" }),
};

export default function PrivacyPageEn() {
  const email = legalEntity.email;
  return (
    <div className="page-shell">
      <div className="legal-header"><SiteHeader locale="en" path="/en/privacy" /></div>
      <main id="main">
      <article className="legal-page shell">
        <p className="eyebrow">Notice under art. 13 GDPR</p>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Last updated: 29 November 2026</p>
        <p>
          This is an English translation for convenience. In case of discrepancy, the{" "}
          <Link href="/privacy" hrefLang="it">Italian version</Link> prevails.
        </p>

        <h2>1. Data controller</h2>
        {hasLegalEntity ? (
          <p>
            The data controller is {legalEntity.name}, VAT no. {legalEntity.vatNumber}, registered office at{" "}
            {legalEntity.registeredOffice}, Italy. Contact: <a href={`mailto:${email}`}>{email}</a>
            {legalEntity.pec ? (
              <> · certified email (PEC) <a href={`mailto:${legalEntity.pec}`}>{legalEntity.pec}</a></>
            ) : null}
            .
          </p>
        ) : (
          <p>
            The data controller is the operator of Playa Luna, {address.streetAddress}, {address.postalCode}{" "}
            {address.locality} ({address.region}), Italy. For any request about personal data write to{" "}
            <a href={`mailto:${email}`}>{email}</a>.
          </p>
        )}

        <h2>2. What data we process</h2>
        <p>
          <strong>Browsing data:</strong> to serve the pages, the servers hosting the site log technical data such as IP
          address, browser type, requested page, date and time.{" "}
          <strong>Cookie preference:</strong> the choice you make in the banner is stored on your device.{" "}
          <strong>Usage statistics:</strong> only if you consent, Google Analytics and Microsoft Clarity collect data on
          how the site is used (pages visited, clicks, device, approximate location).{" "}
          <strong>Advertising data:</strong> only if you consent, the Meta Pixel tells Meta the pages visited, the clicks on
          WhatsApp and phone and technical browser identifiers (cookies, IP address, device).{" "}
          <strong>Data you send us:</strong> when you contact us by phone, WhatsApp or email we process the data you
          choose to share (name, number, date and details of the booking or event). The only form on the site is the
          newsletter signup, described in section 8.
        </p>

        <h2>3. Purposes and legal bases</h2>
        <ul>
          <li><strong>Answering your requests and managing bookings and events</strong> — pre-contractual and contractual measures you request (art. 6.1.b GDPR).</li>
          <li><strong>Running the site and protecting it from abuse</strong> — legitimate interest of the controller (art. 6.1.f GDPR).</li>
          <li><strong>Statistics and site improvement</strong> with Google Analytics and Microsoft Clarity — only with your consent (art. 6.1.a GDPR), which you can withdraw at any time.</li>
          <li><strong>Measuring and showing our ads</strong> on Facebook and Instagram with the Meta Pixel — only with your consent (art. 6.1.a GDPR), which you can withdraw at any time.</li>
          <li><strong>Legal obligations</strong> (for example tax and accounting) — art. 6.1.c GDPR.</li>
        </ul>
        <p>Providing data is optional, but without contact details we cannot answer requests or manage bookings. We do not carry out automated decision-making. Only with your consent may Meta use the data collected by the Pixel to show you our ads (personalised advertising).</p>

        <h2>4. Recipients and processors</h2>
        <p>Data may be processed on behalf of the controller, within the limits of their roles, by:</p>
        <ul>
          <li><strong>Vercel Inc.</strong> — website hosting;</li>
          <li><strong>Google Ireland Ltd / Google LLC</strong> — Google Analytics (only with consent);</li>
          <li><strong>Microsoft Ireland Operations Ltd / Microsoft Corporation</strong> — Microsoft Clarity (only with consent);</li>
          <li>advisers and suppliers supporting administration and accounting.</li>
        </ul>
        <p>
          For the Meta Pixel, <strong>Meta Platforms Ireland Ltd</strong> (Merrion Road, Dublin 4, Ireland) is joint
          controller with us for the collection and transmission of the data (art. 26 GDPR); further processing is carried
          out by Meta as an independent controller under its own{" "}
          <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noreferrer">privacy policy</a>. You can
          also exercise your rights directly with Meta.
        </p>
        <p>When you use the links to WhatsApp, Google Maps, Instagram or Facebook you move to services of Meta and Google, which process your data as independent controllers under their own policies.</p>

        <h2>5. Transfers outside the European Union</h2>
        <p>Some providers (Vercel, Google, Microsoft, Meta) may process data in the United States. Transfers are based on the EU-U.S. Data Privacy Framework, which these providers have joined, and/or on the standard contractual clauses approved by the European Commission.</p>

        <h2>6. How long we keep data</h2>
        <ul>
          <li>Requests and bookings: as long as needed to handle them; tax data for the period required by law (10 years).</li>
          <li>Technical browsing data: for the period strictly necessary for the security of the service.</li>
          <li>Google Analytics: up to 14 months. Microsoft Clarity: up to 13 months. Meta Pixel cookies: 3 months.</li>
          <li>Cookie preference: 6 months, after which you will be asked again.</li>
        </ul>

        <h2>7. Your rights</h2>
        <p>
          You can ask at any time for access, rectification, erasure, restriction of processing and data portability,
          and object to processing based on legitimate interest (arts. 15–22 GDPR), by writing to{" "}
          <a href={`mailto:${email}`}>{email}</a>. You can withdraw consent to statistics and advertising from the{" "}
          <Link href="/en/cookie">cookie page</Link>, without affecting processing already carried out. You also have the
          right to lodge a complaint with the Italian data protection authority, Garante per la protezione dei dati
          personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noreferrer">www.garanteprivacy.it</a>).
        </p>

        <h2 id="newsletter">8. Aura Network group newsletter</h2>
        <p>
          The newsletter is shared by all venues of the Aura Network group ({newsletter.structures.join(", ")}): by
          subscribing you receive news, events and offers from all of them. Subscription data is shared with the companies
          that run these venues and is used only to send you the newsletter.
        </p>
        <ul>
          <li><strong>Data:</strong> email (and name, if you give it), the site or QR code you subscribed from, date, IP address and the consent text you accepted, confirmation of the subscription and, for each email, delivery, opens and clicks.</li>
          <li><strong>Legal basis:</strong> your consent (art. 6.1.a GDPR), confirmed by clicking the link we send you by email (double opt-in).</li>
          <li><strong>Providers:</strong> Resend Inc. (email delivery), Neon Inc. and Vercel Inc. (storage and signup service), which may process data in the United States with the safeguards described in section 5.</li>
          <li><strong>Retention:</strong> until you unsubscribe; proof of consent and of unsubscription is kept for as long as needed to demonstrate them.</li>
          <li><strong>Unsubscribe:</strong> at any time, from all venues or only some, using the link at the bottom of every email, or by writing to <a href={`mailto:${email}`}>{email}</a>.</li>
        </ul>
      </article>
      </main>
      <SiteFooter locale="en" />
    </div>
  );
}
