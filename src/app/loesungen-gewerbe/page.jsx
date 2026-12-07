import Image from 'next/image'
import { site, jsonLd, breadcrumbJsonLd, servicesJsonLd } from '@/lib/site'
import { GoogleLogo } from '@/components/GoogleLogo'
import { InquiryForm } from '../videoueberwachung-gewerbe/InquiryForm'
import { MobileContact } from '../videoueberwachung-gewerbe/MobileContact'
import { ObjektVideo } from './ObjektVideo'
import { ObjektStory } from './ObjektStory'
import shared from '../videoueberwachung-gewerbe/page.module.css'
import styles from './page.module.css'

/* Landing page of the Google Ads ad group "Sicherheitstechnik Mannheim"
   (ad 832496625019). The hero repeats what that ad promises: free on-site
   visit, reply within 24 hours, since 2013, 5.0 on Google, own technicians.
   Keep the two in step when either changes. */
const route = '/loesungen-gewerbe'
const title = 'Sicherheitstechnik für Gewerbe in Mannheim'
const description = 'Alarmanlagen, Videoüberwachung, Zutrittskontrolle und Brandwarnung für Betriebe in Mannheim und 50 km Umkreis. Kostenlose Begehung vor Ort, eigene Techniker, seit 2013. Jetzt anfragen.'

export const metadata = {
  /* `absolute` because the root layout's title template would otherwise
     append a second " | FT Sicherheitstechnik". */
  title: { absolute: title },
  description,
  alternates: { canonical: route },
  openGraph: {
    title, description, url: route, type: 'website', locale: 'de_DE', siteName: site.name,
    images: [{ url: '/campaigns/gewerbe/hero-begehung.webp', width: 1536, height: 1024, alt: 'Kostenlose Begehung: Techniker und Betriebsinhaber vor einem Gewerbeobjekt' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/campaigns/gewerbe/hero-begehung.webp'] },
}

const topics = ['Alarmanlage', 'Videoüberwachung', 'Zutrittskontrolle', 'Brandwarnanlage', 'Zeiterfassung', 'NSL-Aufschaltung', 'Mehrere Themen / Sicherheitskonzept']

const services = [
  {
    topic: 'Alarmanlage',
    img: 'bg-alarm',
    h: 'Alarmanlagen',
    p: 'Einbruchschutz für Büro, Geschäft und Lager.',
    li: ['Hybride Ajax-Systeme, Funk oder verkabelt', 'Getrennte Bereiche, z. B. Lager scharf, Büro offen', 'Alarm per App an die richtigen Personen'],
    href: '/alarmanlagen-gewerbe',
  },
  {
    topic: 'Videoüberwachung',
    img: 'bg-video',
    h: 'Videoüberwachung',
    p: 'Gelände, Eingänge und Warenbereiche im Blick.',
    li: ['4K-Kameras mit Personen- und Fahrzeugerkennung', 'Zugriff per App, auch für mehrere Standorte', 'Datenschutzgerecht geplant und dokumentiert'],
    href: '/videoueberwachung-gewerbe',
  },
  {
    topic: 'Zutrittskontrolle',
    img: 'bg-zutritt',
    h: 'Zutrittskontrolle',
    p: 'Wer darf wann wohin. Ohne Schlüsselchaos.',
    li: ['Chip, PIN, Fingerprint oder App', 'Berechtigungen nach Zeit und Bereich', 'Kombinierbar mit der Zeiterfassung'],
    href: '/zutrittskontrolle-gewerbe',
  },
  {
    topic: 'Brandwarnanlage',
    // Anchor target of the Brandschutz articles' service link (/loesungen-gewerbe#brandwarnung).
    id: 'brandwarnung',
    img: 'bg-feuer',
    h: 'Brandwarnung',
    p: 'Frühe Warnung für Büro und Betrieb.',
    li: ['Brandwarnanlagen nach DIN VDE', 'Regelmäßige Wartung und Prüfung', 'Dokumentation für Ihre Versicherung'],
  },
  {
    topic: 'Zeiterfassung',
    img: 'bg-zeit',
    h: 'Zeiterfassung',
    p: 'Arbeitszeit digital und nachvollziehbar erfassen.',
    li: ['Terminal oder App', 'Export für die Lohnbuchhaltung', 'Zusammen mit der Zutrittskontrolle nutzbar'],
  },
  {
    topic: 'NSL-Aufschaltung',
    img: 'bg-nsl',
    h: 'Leitstellen-Aufschaltung',
    p: 'Wenn nachts jemand reagieren muss.',
    li: ['Vermittlung an eine Notruf- und Serviceleitstelle', 'Technische Anbindung Ihrer Anlage', 'Optional mit Video-Fernüberwachung'],
  },
]

/* The four promises under the hero. Each has a photographed cutout object
   (generated, keyed out of a magenta background): public/campaigns/gewerbe. */
const promises = [
  { img: 'begehung', w: 700, h2: 679, h: 'Kostenlose Begehung', p: 'Wir sehen uns Ihr Objekt vor Ort an. Unverbindlich.' },
  { img: 'techniker', w: 700, h2: 671, h: 'Eigene Techniker', p: 'Montage, Test und Einweisung durch unser Team.' },
  { img: 'systeme', w: 700, h2: 601, h: 'Alles aus einer Hand', p: 'Alarm, Video, Zutritt und Brandwarnung. Ein Ansprechpartner.' },
  { img: 'mannheim', w: 700, h2: 547, h: 'Betreuung aus Mannheim', p: 'Service und Wartung aus der Hafenbahnstraße.' },
]

const industries = [
  ['Büro & Verwaltung', 'Eingänge, Serverraum, Archiv'],
  ['Lager & Logistik', 'Tore, Rampen, Außengelände'],
  ['Juwelier & Uhren', 'Vitrinen, Tresor, Schaufenster'],
  ['Praxis & Kanzlei', 'Empfang, Akten, Medikamente'],
  ['Gastronomie & Hotel', 'Eingänge, Lager, Kasse'],
  ['Produktion & Werkstatt', 'Maschinen, Material, Gelände'],
]

/* "So einfach geht's": one photographed cutout per step (generated, keyed
   out of a magenta background). */
const processSteps = [
  { img: 'step-anfrage', ih: 607, h: 'Anfrage senden', p: 'Formular oder Anruf. Wir melden uns innerhalb von 24 Stunden.' },
  { img: 'step-begehung', ih: 588, h: 'Kostenlose Begehung', p: 'Wir sehen uns Ihr Objekt an und besprechen, was Sie schützen möchten.' },
  { img: 'step-montage', ih: 571, h: 'Angebot und Montage', p: 'Sie erhalten ein klares Angebot. Unsere Techniker montieren, testen und weisen Ihr Team ein.' },
]

function AdviceLink({ label = 'Kostenlose Begehung anfragen' }) {
  return <a href="#anfrage" className={shared.primary}>{label} <span aria-hidden="true">↗</span></a>
}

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

function Scene({ src, alt, sizes = '(max-width: 767px) 100vw, 50vw', eager = false, className }) {
  return <Image quality={90} src={src} alt={alt} width={1536} height={1024} sizes={sizes} className={className} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />
}

export default function CommercialSolutionsPage() {
  return (
    <div className={`${shared.page} ${styles.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbJsonLd([{ name: 'Startseite', href: '/' }, { name: 'Gewerbekunden', href: route }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(servicesJsonLd(services.map(s => ({ name: `${s.h} für Gewerbe`, description: s.p, href: s.href }))))} />

      <section className={`${shared.hero} ${shared.shell} ${styles.hero}`} aria-labelledby="page-title">
        <div className={`${shared.heroCopy} ${styles.heroCopy}`}>
          <p className={styles.place}><span className={styles.placeTag}>Gewerbe</span><span className={styles.placeArea}><PinIcon />Mannheim + 50 km Umkreis</span></p>
          <h1 id="page-title" tabIndex={-1} className={styles.title}>Sicherheitstechnik für Ihren Betrieb in Mannheim.</h1>
          <p className={styles.lead}>Alarm, Video, Zutritt und Brandwarnung aus einer Hand. Mit kostenloser Begehung vor Ort und eigenen Technikern.</p>
          <div id="hero-actions" className={styles.actions}>
            <a href="#anfrage" className={`${shared.primary} ${styles.cta}`}>Kostenlose Begehung <span aria-hidden="true">↗</span></a>
            <a href={site.phoneHref} className={styles.call} aria-label={`Anrufen: ${site.phone}`}><PhoneIcon /><span className={styles.callLabel}>Anrufen</span></a>
          </div>
          <dl className={styles.facts}>
            <div><dt>Seit 2013</dt><dd>in Mannheim</dd></div>
            <div><dt>24 h</dt><dd>Rückmeldung</dd></div>
            <div><dt>Eigene</dt><dd>Techniker</dd></div>
          </dl>
        </div>
        <InquiryForm
          subject="Sicherheitstechnik für Gewerbe"
          formName="Landingpage Sicherheitstechnik Gewerbe"
          defaultMessage="Bitte melden Sie sich für eine kostenlose Begehung vor Ort."
          heading="Kostenlose Begehung anfragen"
          intro="Wir melden uns innerhalb von 24 Stunden bei Ihnen."
          topics={topics}
        />
        <figure className={`${shared.heroVisual} ${styles.visual}`}>
          <Scene src="/campaigns/gewerbe/hero-begehung.webp" alt="Techniker mit Tablet und Betriebsinhaber prüfen bei einer Begehung die Kamera an einer Lagerhalle, daneben der gesicherte Büroeingang" sizes="(max-width: 767px) 100vw, (max-width: 1100px) 55vw, 720px" eager />
          <figcaption className={styles.rating}>
            <GoogleLogo size={22} />
            <span><span className={styles.stars} aria-hidden="true">★★★★★</span><strong>{site.rating.value.replace('.', ',')}</strong> bei Google</span>
            <small>{site.rating.count} Bewertungen</small>
          </figcaption>
          <p className={styles.award}>Plus X Award 2026<strong>Top 100</strong></p>
        </figure>
      </section>

      {/* Moving strip: the promises loop sideways. Two identical halves, each
          holding the list twice, so the loop is seamless on wide screens too.
          The second half is hidden from screen readers. */}
      <section className={styles.ticker} aria-label="Unsere Zusagen">
        <div className={styles.tickerTrack}>
          {[0, 1].map(half => (
            <ul key={half} className={styles.tickerList} aria-hidden={half === 1 || undefined}>
              {[...promises, ...promises].map((p, i) => (
                <li key={`${p.img}-${i}`} className={styles.tickerItem}>
                  <Image quality={90} src={`/campaigns/gewerbe/${p.img}.webp`} alt="" width={p.w} height={p.h2} sizes="80px" />
                  <span><strong>{p.h}</strong>{p.p}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <ObjektVideo />

      <section id="leistungen" className={`${shared.section} ${shared.shell}`} aria-labelledby="services-heading">
        <div className={styles.servicesHead}>
          <h2 id="services-heading">Was möchten Sie absichern?</h2>
          <p>Tippen Sie auf ein Thema. Wir tragen es im Formular für Sie ein und planen auch mehrere Systeme zusammen.</p>
        </div>
        <ul className={styles.services}>
          {services.map(s => (
            <li key={s.h} id={s.id} className={styles.service}>
              <Image quality={90} src={`/campaigns/gewerbe/${s.img}.webp`} alt="" fill className={styles.serviceBg} sizes="(max-width: 767px) 50vw, (max-width: 1100px) 50vw, 380px" />
              <h3>{s.h}</h3>
              <p>{s.p}</p>
              <div className={styles.serviceActions}>
                <a href="#anfrage" data-topic={s.topic} className={styles.serviceCta} aria-label={`${s.h} anfragen`}>Anfragen <span aria-hidden="true">↗</span></a>
                {s.href && <a href={s.href} className={styles.serviceMore}>Details</a>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={shared.tinted} aria-labelledby="industries-heading">
        <div className={`${shared.section} ${shared.shell} ${styles.industries}`}>
          <figure className={styles.industriesVisual}>
            <ObjektStory />
          </figure>
          <div>
            <h2 id="industries-heading">Für Betriebe jeder Größe.</h2>
            <ul className={styles.industryList}>
              {industries.map(([name, detail]) => <li key={name}>{name}<span>{detail}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className={`${shared.section} ${shared.shell} ${styles.process}`} aria-labelledby="process-heading">
        <div className={styles.processHead}>
          <h2 id="process-heading">So einfach geht’s.</h2>
          <p>Drei Schritte bis zur fertigen Anlage. Ein Ansprechpartner von der Anfrage bis zur Einweisung.</p>
        </div>
        <ol className={styles.processSteps}>
          {processSteps.map((step, i) => (
            <li key={step.h} className={styles.processStep}>
              <div className={styles.processArt}>
                <Image quality={90} src={`/campaigns/gewerbe/${step.img}.webp`} alt="" width={640} height={step.ih} sizes="(max-width: 767px) 110px, 260px" />
              </div>
              <div className={styles.processText}>
                <span className={styles.processNo}>Schritt {i + 1}</span>
                <h3>{step.h}</h3>
                <p>{step.p}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className={styles.processCta}><AdviceLink /></div>
      </section>

      <section className={shared.tinted} aria-labelledby="trust-heading">
        <div className={`${shared.section} ${shared.shell}`}>
          <div className={styles.trustHead}>
            <h2 id="trust-heading">Ein Fachbetrieb aus der Region.</h2>
            <p>Gut bewertet, unabhängig ausgezeichnet und seit 2013 für Betriebe in Mannheim und Rhein-Neckar im Einsatz.</p>
          </div>
          <div className={styles.trustGrid}>
            <article className={`${styles.tCard} ${styles.tGoogle}`}>
              <span className={styles.tGoogleMark} aria-hidden="true"><GoogleLogo size={340} /></span>
              <p className={styles.tSource}><GoogleLogo size={26} /><span>Google Bewertungen</span></p>
              <div className={styles.tScoreRow}>
                <strong className={styles.tScore}>{site.rating.value.replace('.', ',')}</strong>
                <span className={styles.tStars} role="img" aria-label={`${site.rating.value.replace('.', ',')} von 5 Sternen`}>★★★★★</span>
              </div>
              <h3>Aus {site.rating.count} Bewertungen</h3>
              <p>Kunden aus Mannheim und der Region bewerten unsere Beratung, Montage und den Service.</p>
            </article>
            <article className={`${styles.tCard} ${styles.tSeal}`}>
              <div className={styles.tSealArt}><Image quality={90} src="/plus-x-award-2026.webp" alt="Siegel Plus X Award: Top 100 Sicherheitstechnikfirmen Deutschlands, ausgezeichnet 2026" width={680} height={1080} sizes="(max-width: 767px) 30vw, 150px" /></div>
              <h3>Plus X Award 2026</h3>
              <p>Eine der Top 100 Sicherheitstechnikfirmen Deutschlands.</p>
            </article>
            <article className={`${styles.tCard} ${styles.tSeal}`}>
              <div className={styles.tSealArt}><Image quality={90} src="/campaigns/gewerbe/dipmb-2024.webp" alt="Siegel des Deutschen Instituts für Produkt und Marktbewertung: Hohe Kundenzufriedenheit 2024, Handwerksbetriebe Deutschlands" width={778} height={1080} sizes="(max-width: 767px) 30vw, 150px" /></div>
              <h3>Hohe Kundenzufriedenheit 2024</h3>
              <p>Ausgezeichnet vom Deutschen Institut für Produkt und Marktbewertung.</p>
            </article>
            <article className={`${styles.tCard} ${styles.tSince}`}>
              <Image quality={90} className={styles.tBg} src="/campaigns/gewerbe/wasserturm.webp" alt="" width={700} height={693} sizes="260px" />
              <strong className={styles.tBig}>Seit 2013</strong>
              <p>Sicherheitstechnik für Betriebe in Mannheim und im Umkreis von 50 km.</p>
            </article>
            <article className={`${styles.tCard} ${styles.tBrand}`}>
              <span className={styles.tBgPair} aria-hidden="true">
                <Image quality={90} src="/fb-8a-pro-main.webp" alt="" width={600} height={600} sizes="200px" />
                <Image quality={90} src="/fc-6z-mini-main.webp" alt="" width={2000} height={2000} sizes="160px" />
              </span>
              <strong className={styles.tBig}>FTronics</strong>
              <p>Eigene Kameramarke. Planung, Montage und Service aus einer Hand.</p>
            </article>
          </div>
        </div>
      </section>

      <section className={`${shared.shell} ${styles.ctaSection}`} aria-labelledby="final-heading">
        <div className={styles.ctaPanel}>
          <div className={styles.ctaVisual} aria-hidden="true">
            <Image quality={90} src="/campaigns/gewerbe/hero.webp" alt="" width={1536} height={1024} sizes="(max-width: 767px) 100vw, 640px" />
          </div>
          <div className={styles.ctaCopy}>
            <p className={styles.ctaKicker}>Kostenlose Begehung</p>
            <h2 id="final-heading">Sicherheit für Ihren Betrieb beginnt mit einer Begehung.</h2>
            <ul className={styles.ctaList}>
              <li>Unverbindlich und kostenlos vor Ort</li>
              <li>Rückmeldung innerhalb von 24 Stunden</li>
              <li>Eigene Techniker aus Mannheim</li>
            </ul>
            <div id="final-actions" className={styles.ctaActions}>
              <a href="#anfrage" className={`${shared.primary} ${styles.ctaPrimary}`}>Begehung anfragen <span aria-hidden="true">↗</span></a>
              <a href={site.phoneHref} className={styles.ctaCall}><PhoneIcon />{site.phone}</a>
            </div>
            <div className={styles.ctaMeta}>
              <span className={styles.ctaRating}><GoogleLogo size={18} /><b>{site.rating.value.replace('.', ',')}</b><span className={styles.ctaStars} aria-hidden="true">★★★★★</span>{site.rating.count} Bewertungen</span>
              <address>{site.street}, {site.postalCode} {site.city}</address>
            </div>
          </div>
        </div>
      </section>
      <MobileContact primaryLabel="Kostenlose Begehung" />
    </div>
  )
}
