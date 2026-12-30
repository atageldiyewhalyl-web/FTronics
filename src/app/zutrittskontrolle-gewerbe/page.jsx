import Image from 'next/image'
import { site, jsonLd, breadcrumbJsonLd } from '@/lib/site'
import { GoogleLogo } from '@/components/GoogleLogo'
import { StoryScene } from '@/components/StoryScene'
import { ServiceGuide } from '@/components/ServiceGuide'
import { ObjektVideo } from '../loesungen-gewerbe/ObjektVideo'
import { InquiryForm } from '../videoueberwachung-gewerbe/InquiryForm'
import { MobileContact } from '../videoueberwachung-gewerbe/MobileContact'
import shared from '../videoueberwachung-gewerbe/page.module.css'
import styles from './page.module.css'
// Hero, strip, steps, proof and CTA share their layout with the Gewerbe page.
import hero from '../loesungen-gewerbe/page.module.css'

const route = '/zutrittskontrolle-gewerbe'
const title = 'Zutrittskontrolle für Firmen in Mannheim'
const description = 'Zutrittskontrollsysteme für Firmen in Mannheim und Rhein-Neckar. Transponder, RFID-Karte, PIN oder App für Büro, Praxis, Lager und Tore, mit Planung, Montage und Einweisung.'

/* Ratgeber posts on business access control, linked from the guide section
   so this page is the one Google sees as the Mannheim service page. */
const guides = [
  { href: '/ratgeber/zutrittskontrolle-kosten-unternehmen', label: 'Was kostet eine Zutrittskontrolle?' },
  { href: '/ratgeber/zutrittskontrolle-unternehmen-systeme-vergleich', label: 'Zutrittskontrollsysteme im Vergleich' },
  { href: '/ratgeber/elektronische-schliessanlage-firma', label: 'Elektronische Schließanlage für Firmen' },
  { href: '/ratgeber/zutrittskontrolle-betriebsrat-dsgvo', label: 'Zutrittskontrolle, Betriebsrat und DSGVO' },
  { href: '/ratgeber/fluchttuerterminal-gewerbe', label: 'Fluchttürterminal für Unternehmen' },
  { href: '/ratgeber/kennzeichenerkennung-zufahrt-firmengelaende', label: 'Kennzeichenerkennung für die Zufahrt' },
  { href: '/ratgeber/videosprechanlage-firma', label: 'Videosprechanlage für Firmen' },
]
const imageRoot = '/campaigns/access-gewerbe'

export const metadata = {
  title,
  description,
  alternates: { canonical: route },
  openGraph: {
    title, description, url: route, type: 'website', locale: 'de_DE', siteName: site.name,
    images: [{ url: `${imageRoot}/business.webp`, width: 1536, height: 1024, alt: 'Gewerbeobjekt mit geregelten Zugängen als Architekturmodell' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [`${imageRoot}/business.webp`] },
}

/* Sliding strip: generated cutouts (reader, fob and card, app, door fitting)
   and the Mannheim water tower. */
const promises = [
  { src: `${imageRoot}/z-reader.webp`, w: 700, h: 589, title: 'Kartenleser & PIN', text: 'Für Türen, Tore und Schranken.' },
  { src: `${imageRoot}/z-fob.webp`, w: 700, h: 529, title: 'Karte & Transponder', text: 'Verlorene Medien einfach sperren.' },
  { src: `${imageRoot}/z-app.webp`, w: 700, h: 676, title: 'Zutritt per App', text: 'Bei geeigneten Systemen möglich.' },
  { src: `${imageRoot}/z-handle.webp`, w: 700, h: 629, title: 'Bestehende Türen', text: 'Oft technisch nachrüstbar.' },
  { src: '/campaigns/gewerbe/wasserturm.webp', w: 700, h: 693, title: 'Betreuung aus Mannheim', text: 'Service und Wartung aus der Hafenbahnstraße.' },
]

/* 2D stories over the page images (image pixels, 1536 x 1024). */
const R = {
  officeEntrance: [666, 506], officeStaff: [1361, 420],
  gate: [954, 730], staffDoor: [1256, 609],
  cardLed: [682, 292],
  office: [509, 498], server: [968, 498], workshop: [1446, 498],
}
const officeStory = {
  src: `${imageRoot}/office.webp`, alt: 'Offenes Architekturmodell eines Büroempfangs mit Kartenlesern am Eingang und an der Personaltür', width: 1536, height: 1024, loop: 15,
  camera: [[0, 768, 512, 1], [1.5, 768, 512, 1], [3.0, 640, 480, 2.1], [5.4, 645, 485, 2.15], [6.8, 1300, 440, 2.1], [9.4, 1300, 445, 2.15], [10.8, 768, 512, 1.04], [13.6, 768, 512, 1.04], [15, 768, 512, 1]],
  night: [[10.4, 0], [11.4, 1], [13.4, 1], [14.2, 0]],
  pulses: [[3.2, R.officeEntrance, 'go'], [3.9, R.officeEntrance, 'go'], [7.0, R.officeStaff, 'red'], [8.0, R.officeStaff, 'go'], [8.6, R.officeStaff, 'go'], [11.6, R.officeEntrance, 'red'], [11.9, R.officeStaff, 'red']],
  labels: [[3.0, 5.8, 'Eingang', 'Der Chip öffnet die Tür für Ihr Team'], [6.8, 9.6, 'Personal', 'Nur mit Berechtigung'], [11.2, 13.8, 'Feierabend', 'Alle Türen automatisch gesperrt']],
}
const warehouseStory = {
  src: `${imageRoot}/warehouse.webp`, alt: 'Architekturmodell einer Lagerhalle mit Kartenleser an der Mitarbeitertür und am Zufahrtstor', width: 1536, height: 1024, loop: 14,
  camera: [[0, 768, 512, 1], [1.5, 768, 512, 1], [3.0, 930, 640, 2.1], [5.4, 935, 645, 2.15], [6.8, 1200, 580, 2.1], [9.4, 1205, 585, 2.15], [10.8, 768, 512, 1], [14, 768, 512, 1]],
  pulses: [[3.2, R.gate, 'go'], [3.9, R.gate, 'go'], [7.0, R.staffDoor, 'go'], [7.7, R.staffDoor, 'go'], [11.2, R.gate, 'go'], [11.5, R.staffDoor, 'go']],
  labels: [[3.0, 5.8, 'Zufahrt', 'Das Tor öffnet im Lieferfenster'], [6.8, 9.6, 'Mitarbeitertür', 'Chip statt Schlüssel'], [11.0, 13.4, 'FT Sicherheitstechnik', 'Geplant für Ihr Gelände']],
}
const credentialStory = {
  src: `${imageRoot}/credential.webp`, alt: 'Hand hält eine Zutrittskarte vor einen Kartenleser an einer gewerblichen Eingangstür', width: 1536, height: 1024, loop: 11,
  camera: [[0, 768, 512, 1], [1.2, 768, 512, 1], [2.6, 700, 420, 1.7], [8.6, 705, 425, 1.75], [10, 768, 512, 1], [11, 768, 512, 1]],
  pulses: [[3.0, R.cardLed, 'go'], [5.2, R.cardLed, 'go'], [7.1, R.cardLed, 'go'], [7.7, R.cardLed, 'go']],
  labels: [[2.8, 4.8, 'Identität', 'Karte an den Leser halten'], [4.9, 6.8, 'Prüfung', 'Ist dieser Zugang jetzt frei?'], [6.9, 9.2, 'Freigabe', 'Die Tür öffnet']],
}
const zonesStory = {
  src: `${imageRoot}/zones.webp`, alt: 'Büroflur mit getrennt geregelten Türen zu Büro, Serverraum und Werkstatt', width: 1536, height: 1024, loop: 15,
  camera: [[0, 768, 512, 1], [1.4, 768, 512, 1], [2.8, 420, 470, 2.0], [5.0, 425, 475, 2.05], [6.4, 900, 470, 2.0], [8.6, 905, 475, 2.05], [10.0, 1250, 470, 2.0], [12.2, 1255, 475, 2.05], [13.6, 768, 512, 1], [15, 768, 512, 1]],
  pulses: [[3.0, R.office, 'go'], [3.6, R.office, 'go'], [6.6, R.server, 'red'], [7.2, R.server, 'red'], [10.2, R.workshop, 'go'], [10.8, R.workshop, 'go'], [13.8, R.office, 'go'], [14.0, R.server, 'red'], [14.2, R.workshop, 'go']],
  labels: [[2.8, 5.2, 'Büro', 'Alle Mitarbeitenden'], [6.4, 8.8, 'Serverraum', 'Nur IT und Geschäftsführung'], [10.0, 12.4, 'Werkstatt', 'Werkstatt-Team, 6 bis 18 Uhr']],
}

// "So einfach geht's": one cutout per step.
const processSteps = [
  { src: '/campaigns/gewerbe/step-begehung.webp', w: 640, h2: 588, h: 'Zugänge & Abläufe klären', p: 'Türen, Nutzergruppen, Zeitfenster und vorhandene Gebäudetechnik gemeinsam erfassen.' },
  { src: '/campaigns/gewerbe/step-montage.webp', w: 640, h2: 571, h: 'Montieren & einrichten', p: 'Komponenten installieren, Berechtigungen konfigurieren und alle Zugänge testen.' },
  { src: '/campaigns/gewerbe/mannheim.webp', w: 700, h2: 547, h: 'Team einweisen & betreuen', p: 'Medien ausgeben, Rechte anpassen, Verluste sperren. Mit einem Ansprechpartner vor Ort.' },
]

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false" fill="currentColor">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><rect x="9" y="10.5" width="6" height="5" rx="1" /><path d="M10.2 10.5V9a1.8 1.8 0 0 1 3.6 0v1.5" />
    </svg>
  )
}

function AdviceLink() {
  return <a href="#anfrage" className={shared.primary}>Beratung anfragen <span aria-hidden="true">↗</span></a>
}

export default function CommercialAccessControlPage() {
  return (
    <div className={`${shared.page} ${styles.page} ${hero.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbJsonLd([{ name: 'Startseite', href: '/' }, { name: 'Zutrittskontrolle für Gewerbe', href: route }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ '@context': 'https://schema.org', '@type': 'Service', name: title, serviceType: 'Planung und Installation gewerblicher Zutrittskontrollsysteme', url: `${site.url}${route}`, provider: { '@id': `${site.url}/#organization` }, areaServed: { '@type': 'Place', name: 'Mannheim und die Metropolregion Rhein-Neckar' }, description })} />

      <section className={`${shared.hero} ${shared.shell} ${hero.hero}`} aria-labelledby="page-title">
        <div className={`${shared.heroCopy} ${hero.heroCopy}`}>
          <p className={hero.place}><span className={hero.placeTag}>Gewerbe</span><span className={hero.placeArea}><PinIcon />Mannheim + 50 km Umkreis</span></p>
          <h1 id="page-title" tabIndex={-1} className={hero.title}>Zutrittskontrolle für Gewerbe in Mannheim.</h1>
          <p className={hero.lead}>Bestimmen Sie, wer wann wohin darf. Mit Transponder, Karte, PIN oder App für Büro, Praxis, Lager und Betriebsgelände in Mannheim und Umgebung.</p>
          <div id="hero-actions" className={hero.actions}>
            <a href="#anfrage" className={`${shared.primary} ${hero.cta}`}>Beratung anfragen <span aria-hidden="true">↗</span></a>
            <a href={site.phoneHref} className={hero.call} aria-label={`Anrufen: ${site.phone}`}><PhoneIcon /><span className={hero.callLabel}>Anrufen</span></a>
          </div>
          <dl className={hero.facts}>
            <div><dt>Seit 2013</dt><dd>in Mannheim</dd></div>
            <div><dt>24 h</dt><dd>Rückmeldung</dd></div>
            <div><dt>RFID</dt><dd>PIN & App</dd></div>
          </dl>
        </div>
        <InquiryForm
          subject="Zutrittskontrolle für Gewerbe"
          formName="Landingpage Zutrittskontrolle Gewerbe"
          defaultMessage="Bitte beraten Sie mich zu einer passenden Zutrittskontrolle für meinen Betrieb."
          heading="Welche Zugänge möchten Sie regeln?"
          intro="Unser Team in Mannheim berät Sie persönlich."
        />
        <figure className={`${shared.heroVisual} ${hero.visual}`}>
          <Image src={`${imageRoot}/business.webp`} alt="Architekturmodell eines Gewerbeobjekts mit Kartenlesern an Eingang, Mitarbeitertür und Zufahrt" width={1536} height={1024} quality={90} style={{ objectPosition: '50% 55%' }} sizes="(max-width: 767px) 100vw, (max-width: 1100px) 55vw, 1240px" loading="eager" fetchPriority="high" />
          <figcaption className={hero.rating}>
            <GoogleLogo size={22} />
            <span><span className={hero.stars} aria-hidden="true">★★★★★</span><strong>{site.rating.value.replace('.', ',')}</strong> bei Google</span>
            <small>{site.rating.count} Bewertungen</small>
          </figcaption>
          <p className={hero.award}>Plus X Award 2026<strong>Top 100</strong></p>
        </figure>
      </section>

      <section className={hero.ticker} aria-label="Unsere Zusagen">
        <div className={hero.tickerTrack}>
          {[0, 1].map(half => (
            <ul key={half} className={hero.tickerList} aria-hidden={half === 1 || undefined}>
              {[...promises, ...promises].map((p, i) => (
                <li key={`${p.title}-${i}`} className={hero.tickerItem}>
                  <Image quality={90} src={p.src} alt="" width={p.w} height={p.h} sizes="80px" />
                  <span><strong>{p.title}</strong>{p.text}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <ObjektVideo />

      <section id="zugaenge" className={`${shared.section} ${shared.shell} ${shared.propertySection}`} aria-labelledby="property-heading">
        <h2 id="property-heading">Jeder Zugang bekommt die passende Regel.</h2>
        <p className={shared.sectionLead}>Vom Empfang bis zum Betriebshof. Wir planen die Berechtigungen passend zu Menschen, Bereichen und Arbeitszeiten.</p>
        <div className={shared.properties}>
          <article className={shared.property}>
            <StoryScene {...officeStory} sizes="(max-width: 767px) 100vw, 50vw" className={shared.propertyStory} />
            <div><h3>Büro, Praxis & Empfang</h3><p>Haupteingang, Personalräume und sensible Innenbereiche getrennt freigeben.</p></div>
          </article>
          <article className={shared.property}>
            <StoryScene {...warehouseStory} sizes="(max-width: 767px) 100vw, 50vw" className={shared.propertyStory} />
            <div><h3>Lager, Werkstatt & Zufahrt</h3><p>Mitarbeitertüren, Tore und Außenbereiche in ein klares Berechtigungskonzept einbinden.</p></div>
          </article>
        </div>
      </section>

      <section className={shared.tinted} aria-labelledby="access-heading">
        <div className={`${shared.section} ${shared.shell} ${styles.accessSection}`}>
          <h2 id="access-heading">So wird aus einer Tür ein geregelter Zugang.</h2>
          <p className={shared.sectionLead}>Ein einfacher Ablauf für Mitarbeitende. Klare Kontrolle für die zuständigen Personen.</p>
          <div className={styles.accessLayout}>
            <StoryScene {...credentialStory} sizes="(max-width: 767px) 100vw, 680px" className={styles.accessStory} />
            <ol className={styles.accessSteps}>
              <li><h3>Identität zeigen.</h3><p>Karte, Transponder, PIN, App oder ein anderes vorgesehenes Medium wird am Zugang verwendet.</p></li>
              <li><h3>Berechtigung prüfen.</h3><p>Das System prüft, ob dieser Zugang zu diesem Zeitpunkt freigegeben ist.</p></li>
              <li><h3>Zugang freigeben.</h3><p>Die Tür oder das Tor öffnet. Ereignisse können je nach Einrichtung protokolliert werden.</p></li>
            </ol>
          </div>
        </div>
      </section>

      <section id="technik" className={`${shared.section} ${shared.shell} ${styles.techSection}`} aria-labelledby="technology-heading">
        <p className={shared.eyebrow}>Berechtigungen für Ihren Betriebsalltag</p>
        <h2 id="technology-heading">Nicht jeder braucht überall Zugang.</h2>
        <p className={shared.sectionLead}>Wir bilden Rollen, Bereiche und Zeiten so ab, dass die Lösung im Alltag verständlich bleibt.</p>
        <div className={styles.technology}>
          <StoryScene {...zonesStory} sizes="(max-width: 767px) 100vw, 55vw" className={styles.zoneStory} />
          <dl className={styles.permissions}>
            <div><dt>Bereiche trennen</dt><dd>Büro, Lager, Technikraum und Außenbereich erhalten eigene Berechtigungen.</dd></div>
            <div><dt>Zeiten festlegen</dt><dd>Zutritt nur während der vereinbarten Arbeitszeit oder in einem definierten Zeitfenster.</dd></div>
            <div><dt>Änderungen verwalten</dt><dd>Neue Mitarbeitende anlegen. Verlorene Karten sperren. Rechte gezielt anpassen.</dd></div>
            <div><dt>Besucher einplanen</dt><dd>Temporäre Zugänge sind bei geeigneten Systemen ohne dauerhafte Berechtigung möglich.</dd></div>
          </dl>
        </div>
        <aside className={styles.privacyNote} aria-labelledby="privacy-heading">
          <span className={styles.privacyIcon}><ShieldIcon /></span>
          <div>
            <h3 id="privacy-heading">Datenschutz von Anfang an mitdenken.</h3>
            <p>Zutrittsdaten können personenbezogen sein. Zweck, Zugriffsrechte und Speicherdauer sollten deshalb vor der Einrichtung feststehen. Bei Bedarf beziehen Sie Datenschutzbeauftragte und Betriebsrat ein.</p>
          </div>
        </aside>
      </section>

      <ServiceGuide
        id="guide-heading"
        className={`${shared.section} ${shared.shell}`}
        eyebrow="Zutrittskontrolle für Firmen in Mannheim"
        heading="Worauf es bei Ihrem System ankommt."
        guidesLabel="Ratgeber zur Zutrittskontrolle für Firmen"
        guides={guides}
        items={[
          { title: 'Planung an Ihren Türen', text: 'Wir sehen uns jede Tür, jedes Tor und die Abläufe vor Ort an und planen Leser, Türtechnik und Berechtigungen dazu. In Mannheim, Heidelberg, Ludwigshafen und im Umkreis von 50 km.' },
          { title: 'Das passende Medium', text: 'Transponder, RFID-Karte, PIN oder App. Je nach Tür und Nutzergruppe auch kombiniert, zum Beispiel als elektronische Schließanlage für Innentüren.' },
          { title: 'Datenschutz und Betriebsrat', text: 'Zweck, Zugriffsrechte und Speicherdauer legen wir vor der Einrichtung fest, damit Datenschutzbeauftragte und Betriebsrat früh mitreden können.' },
          { title: 'Montage und Einweisung', text: 'Installation durch eigene Techniker, Einweisung der zuständigen Personen und ein fester Ansprechpartner für Änderungen.' },
        ]}
      />

      <section className={`${shared.shell} ${styles.costSection} ${shared.desktopOnly}`} aria-labelledby="cost-heading">
        <div className={styles.costPanel}>
          <h2 id="cost-heading">Was kostet Ihre Zutrittskontrolle?</h2>
          <p>Türen, Tore, Nutzergruppen und Identifikationsarten bestimmen den Umfang. Sie erhalten ein individuelles Angebot mit Technik, Montage und Einweisung. Die Kostentreiber erklärt der Ratgeber <a href="/ratgeber/zutrittskontrolle-kosten-unternehmen">Was kostet eine Zutrittskontrolle?</a></p>
          <AdviceLink />
        </div>
      </section>

      <section className={`${shared.section} ${shared.shell} ${hero.process}`} aria-labelledby="process-heading">
        <div className={hero.processHead}>
          <h2 id="process-heading">So einfach geht’s.</h2>
          <p>Drei Schritte bis zur fertigen Zutrittskontrolle. Ein Ansprechpartner von der Planung bis zur Betreuung.</p>
        </div>
        <ol className={hero.processSteps}>
          {processSteps.map((step, i) => (
            <li key={step.h} className={hero.processStep}>
              <div className={hero.processArt}>
                <Image quality={90} src={step.src} alt="" width={step.w} height={step.h2} sizes="(max-width: 767px) 110px, 260px" />
              </div>
              <div className={hero.processText}>
                <span className={hero.processNo}>Schritt {i + 1}</span>
                <h3>{step.h}</h3>
                <p>{step.p}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className={hero.processCta}><AdviceLink /></div>
      </section>

      {/* Same proof section as on the Gewerbe page. */}
      <section className={shared.tinted} aria-labelledby="trust-heading">
        <div className={`${shared.section} ${shared.shell}`}>
          <div className={hero.trustHead}>
            <h2 id="trust-heading">Ein Fachbetrieb aus der Region.</h2>
            <p>Gut bewertet, unabhängig ausgezeichnet und seit 2013 für Betriebe in Mannheim und Rhein-Neckar im Einsatz.</p>
          </div>
          <div className={hero.trustGrid}>
            <article className={`${hero.tCard} ${hero.tGoogle}`}>
              <span className={hero.tGoogleMark} aria-hidden="true"><GoogleLogo size={340} /></span>
              <p className={hero.tSource}><GoogleLogo size={26} /><span>Google Bewertungen</span></p>
              <div className={hero.tScoreRow}>
                <strong className={hero.tScore}>{site.rating.value.replace('.', ',')}</strong>
                <span className={hero.tStars} role="img" aria-label={`${site.rating.value.replace('.', ',')} von 5 Sternen`}>★★★★★</span>
              </div>
              <h3>Aus {site.rating.count} Bewertungen</h3>
              <p>Kunden aus Mannheim und der Region bewerten unsere Beratung, Montage und den Service.</p>
            </article>
            <article className={`${hero.tCard} ${hero.tSeal}`}>
              <div className={hero.tSealArt}><Image quality={90} src="/plus-x-award-2026.webp" alt="Siegel Plus X Award: Top 100 Sicherheitstechnikfirmen Deutschlands, ausgezeichnet 2026" width={680} height={1080} sizes="(max-width: 767px) 30vw, 150px" /></div>
              <h3>Plus X Award 2026</h3>
              <p>Eine der Top 100 Sicherheitstechnikfirmen Deutschlands.</p>
            </article>
            <article className={`${hero.tCard} ${hero.tSeal}`}>
              <div className={hero.tSealArt}><Image quality={90} src="/campaigns/gewerbe/dipmb-2024.webp" alt="Siegel des Deutschen Instituts für Produkt und Marktbewertung: Hohe Kundenzufriedenheit 2024, Handwerksbetriebe Deutschlands" width={778} height={1080} sizes="(max-width: 767px) 30vw, 150px" /></div>
              <h3>Hohe Kundenzufriedenheit 2024</h3>
              <p>Ausgezeichnet vom Deutschen Institut für Produkt und Marktbewertung.</p>
            </article>
            <article className={`${hero.tCard} ${hero.tSince}`}>
              <Image quality={90} className={hero.tBg} src="/campaigns/gewerbe/wasserturm.webp" alt="" width={700} height={693} sizes="260px" />
              <strong className={hero.tBig}>Seit 2013</strong>
              <p>Sicherheitstechnik für Betriebe in Mannheim und im Umkreis von 50 km.</p>
            </article>
            <article className={`${hero.tCard} ${hero.tBrand}`}>
              <span className={hero.tBgPair} aria-hidden="true">
                <Image quality={90} src="/fb-8a-pro-main.webp" alt="" width={600} height={600} sizes="200px" />
                <Image quality={90} src="/fc-6z-mini-main.webp" alt="" width={2000} height={2000} sizes="160px" />
              </span>
              <strong className={hero.tBig}>FTronics</strong>
              <p>Eigene Kameramarke. Planung, Montage und Service aus einer Hand.</p>
            </article>
          </div>
        </div>
      </section>

      <section className={`${shared.shell} ${hero.ctaSection}`} aria-labelledby="final-heading">
        <div className={hero.ctaPanel}>
          <div className={`${hero.ctaVisual} ${shared.ctaZoom} ${styles.ctaReader}`} aria-hidden="true">
            <Image quality={90} src={`${imageRoot}/credential.webp`} alt="" width={1536} height={1024} style={{ objectPosition: '45% center' }} sizes="(max-width: 767px) 100vw, 640px" />
          </div>
          <div className={hero.ctaCopy}>
            <p className={hero.ctaKicker}>Persönliche Beratung</p>
            <h2 id="final-heading">Klare Zutrittsrechte für Ihren Betrieb. Geplant vor Ort.</h2>
            <ul className={hero.ctaList}>
              <li>Türen, Tore und Nutzergruppen gemeinsam erfasst</li>
              <li>Rückmeldung innerhalb von 24 Stunden</li>
              <li>Eigene Techniker aus Mannheim</li>
            </ul>
            <div id="final-actions" className={hero.ctaActions}>
              <a href="#anfrage" className={`${shared.primary} ${hero.ctaPrimary}`}>Beratung anfragen <span aria-hidden="true">↗</span></a>
              <a href={site.phoneHref} className={hero.ctaCall}><PhoneIcon />{site.phone}</a>
            </div>
            <div className={hero.ctaMeta}>
              <span className={hero.ctaRating}><GoogleLogo size={18} /><b>{site.rating.value.replace('.', ',')}</b><span className={hero.ctaStars} aria-hidden="true">★★★★★</span>{site.rating.count} Bewertungen</span>
              <address>{site.street}, {site.postalCode} {site.city}</address>
            </div>
          </div>
        </div>
      </section>
      <MobileContact />
    </div>
  )
}
