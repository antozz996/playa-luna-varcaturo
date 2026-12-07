import type { Metadata } from "next";
import { languageAlternates } from "@/app/lib/i18n";
import Link from "next/link";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { address, hasLegalEntity, legalEntity, newsletter, pageOpenGraph } from "@/app/lib/site";

const description = "Informativa sul trattamento dei dati personali del sito Playa Luna (art. 13 Regolamento UE 2016/679).";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: languageAlternates("it", "/privacy"),
  robots: { index: false, follow: true },
  openGraph: pageOpenGraph({ path: "/privacy", title: "Privacy Policy | Playa Luna", description }),
};

export default function PrivacyPage() {
  const email = legalEntity.email;
  return (
    <div className="page-shell">
      <div className="legal-header"><SiteHeader path="/privacy" /></div>
      <main id="main">
      <article className="legal-page shell">
        <p className="eyebrow">Informativa ai sensi dell’art. 13 GDPR</p>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Ultimo aggiornamento: 7 dicembre 2026</p>

        <h2>1. Titolare del trattamento</h2>
        {hasLegalEntity ? (
          <p>
            Il titolare del trattamento è {legalEntity.name}, P.IVA {legalEntity.vatNumber}, con sede legale in{" "}
            {legalEntity.registeredOffice}. Contatti: <a href={`mailto:${email}`}>{email}</a>
            {legalEntity.pec ? (
              <> · PEC <a href={`mailto:${legalEntity.pec}`}>{legalEntity.pec}</a></>
            ) : null}
            .
          </p>
        ) : (
          <p>
            Il titolare del trattamento è il gestore di Playa Luna, {address.streetAddress}, {address.postalCode}{" "}
            {address.locality} ({address.region}). Per qualsiasi richiesta relativa ai dati personali puoi scrivere a{" "}
            <a href={`mailto:${email}`}>{email}</a>.
          </p>
        )}

        <h2>2. Quali dati trattiamo</h2>
        <p>
          <strong>Dati di navigazione:</strong> per mostrare le pagine, i server che ospitano il sito registrano dati
          tecnici come indirizzo IP, tipo di browser, pagina richiesta, data e ora.{" "}
          <strong>Preferenza sui cookie:</strong> la scelta fatta nel banner viene salvata sul tuo dispositivo.{" "}
          <strong>Statistiche di utilizzo:</strong> solo se acconsenti, Google Analytics e Microsoft Clarity raccolgono
          dati sull’uso del sito (pagine visitate, clic, dispositivo, posizione approssimativa); Clarity crea anche
          mappe di calore e registrazioni delle sessioni (movimenti, clic e scorrimento nella pagina, con i testi
          mascherati).{" "}
          <strong>Dati per la pubblicità:</strong> solo se acconsenti, il Pixel di Meta comunica a Meta le pagine visitate,
          i clic su WhatsApp e telefono e identificativi tecnici del browser (cookie, indirizzo IP, dispositivo).{" "}
          <strong>Dati che ci invii tu:</strong> quando ci contatti per telefono, WhatsApp o email trattiamo i dati che
          scegli di comunicarci (nome, numero, data e dettagli della prenotazione o dell’evento). L’unico modulo del sito
          è l’iscrizione alla newsletter, descritta al punto 8.
        </p>

        <h2>3. Finalità e basi giuridiche</h2>
        <ul>
          <li><strong>Rispondere alle richieste e gestire prenotazioni ed eventi</strong> — misure precontrattuali e contrattuali richieste da te (art. 6.1.b GDPR).</li>
          <li><strong>Far funzionare il sito e proteggerlo da abusi</strong> — legittimo interesse del titolare (art. 6.1.f GDPR).</li>
          <li><strong>Statistiche e miglioramento del sito</strong> con Google Analytics e Microsoft Clarity — solo con il tuo consenso (art. 6.1.a GDPR), revocabile in qualsiasi momento.</li>
          <li><strong>Misurare e mostrare le nostre inserzioni</strong> su Facebook e Instagram con il Pixel di Meta — solo con il tuo consenso (art. 6.1.a GDPR), revocabile in qualsiasi momento.</li>
          <li><strong>Adempiere a obblighi di legge</strong> (ad esempio fiscali e contabili) — art. 6.1.c GDPR.</li>
        </ul>
        <p>Il conferimento dei dati è facoltativo, ma senza i dati di contatto non possiamo rispondere alle richieste o gestire le prenotazioni. Non effettuiamo decisioni automatizzate. Solo con il tuo consenso Meta può usare i dati raccolti dal Pixel per mostrarti le nostre inserzioni (pubblicità personalizzata).</p>

        <h2>4. Destinatari e responsabili</h2>
        <p>I dati possono essere trattati, per conto del titolare e nei limiti delle rispettive funzioni, da:</p>
        <ul>
          <li><strong>Vercel Inc.</strong> — hosting del sito;</li>
          <li><strong>Google Ireland Ltd / Google LLC</strong> — Google Analytics (solo con consenso);</li>
          <li><strong>Microsoft Ireland Operations Ltd / Microsoft Corporation</strong> — Microsoft Clarity (solo con consenso);</li>
          <li>consulenti e fornitori che supportano la gestione amministrativa e contabile.</li>
        </ul>
        <p>
          Per il Pixel di Meta, <strong>Meta Platforms Ireland Ltd</strong> (Merrion Road, Dublino 4, Irlanda) è
          contitolare con noi della raccolta e della trasmissione dei dati (art. 26 GDPR); i trattamenti successivi sono
          svolti da Meta come titolare autonomo secondo la propria{" "}
          <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noreferrer">informativa</a>. Puoi
          esercitare i tuoi diritti anche direttamente nei confronti di Meta.
        </p>
        <p>Quando usi i link a WhatsApp, Google Maps, Instagram o Facebook passi ai servizi di Meta e Google, che trattano i tuoi dati come titolari autonomi secondo le proprie informative.</p>

        <h2>5. Trasferimenti fuori dall’Unione europea</h2>
        <p>Alcuni fornitori (Vercel, Google, Microsoft, Meta) possono trattare dati negli Stati Uniti. I trasferimenti avvengono sulla base dell’EU-U.S. Data Privacy Framework, a cui questi fornitori aderiscono, e/o delle clausole contrattuali standard approvate dalla Commissione europea.</p>

        <h2>6. Per quanto tempo conserviamo i dati</h2>
        <ul>
          <li>Richieste e prenotazioni: per il tempo necessario a gestirle; i dati fiscali per i tempi previsti dalla legge (10 anni).</li>
          <li>Dati di navigazione tecnici: per il periodo strettamente necessario alla sicurezza del servizio.</li>
          <li>Google Analytics: fino a 14 mesi. Microsoft Clarity: fino a 13 mesi. Cookie del Pixel di Meta: 3 mesi.</li>
          <li>Preferenza sui cookie: 6 mesi, poi ti verrà chiesta di nuovo.</li>
        </ul>

        <h2>7. I tuoi diritti</h2>
        <p>
          Puoi chiedere in qualsiasi momento accesso, rettifica, cancellazione, limitazione del trattamento, portabilità
          dei dati e opporti al trattamento basato sul legittimo interesse (artt. 15–22 GDPR), scrivendo a{" "}
          <a href={`mailto:${email}`}>{email}</a>. Puoi revocare il consenso a statistiche e pubblicità dalla{" "}
          <Link href="/cookie">pagina cookie</Link>, senza conseguenze sui trattamenti già effettuati. Hai inoltre diritto
          di proporre reclamo al Garante per la protezione dei dati personali (
          <a href="https://www.garanteprivacy.it" target="_blank" rel="noreferrer">www.garanteprivacy.it</a>).
        </p>

        <h2 id="newsletter">8. Newsletter del gruppo Aura Network</h2>
        <p>
          Il modulo newsletter del sito (in fondo alle pagine e nel riquadro che può comparire durante la navigazione)
          iscrive alla newsletter comune di tutte le strutture del gruppo Aura Network ({newsletter.structures.join(", ")}).
          Per la newsletter il titolare del trattamento non è {hasLegalEntity ? legalEntity.name : "Playa Luna"} ma{" "}
          <strong>{newsletter.controller}</strong>, che la gestisce per tutto il gruppo: i dati inseriti nel modulo vanno
          direttamente al suo servizio di iscrizione e questo sito non li conserva.
        </p>
        <p>
          Ti iscrivi solo premendo il pulsante di iscrizione e confermando con il link che ricevi via email; puoi
          disiscriverti in qualsiasi momento, da tutte le strutture o solo da alcune, con il link in fondo a ogni email.
          Dati trattati, fornitori, tempi di conservazione e diritti sono descritti nell’
          <a href={newsletter.privacyUrl} target="_blank" rel="noopener">informativa privacy della newsletter</a>.
        </p>
      </article>
      </main>
      <SiteFooter />
    </div>
  );
}
