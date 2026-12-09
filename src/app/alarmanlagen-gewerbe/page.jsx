import Image from 'next/image'
import { site, jsonLd, breadcrumbJsonLd } from '@/lib/site'
import { GoogleLogo } from '@/components/GoogleLogo'
import { StoryScene } from '@/components/StoryScene'
import { ObjektVideo } from '../loesungen-gewerbe/ObjektVideo'
import { InquiryForm } from '../videoueberwachung-gewerbe/InquiryForm'
import { MobileContact } from '../videoueberwachung-gewerbe/MobileContact'
import shared from '../videoueberwachung-gewerbe/page.module.css'
import styles from './page.module.css'
// Hero, strip, steps, proof and CTA share their layout with the Gewerbe page.
import hero from '../loesungen-gewerbe/page.module.css'

const route = '/alarmanlagen-gewerbe'
const title = 'Alarmanlage für Gewerbe in Mannheim'
const description = 'Alarmanlage für Gewerbe in Mannheim und Rhein-Neckar. Einbruchschutz für Büro, Geschäft, Praxis und Lager, geplant, montiert und gewartet vom Fachbetrieb seit 2013.'

/* Ratgeber posts on business alarms. Linked from the guide section so this
   page, not the posts, is the one Google sees as the Mannheim service page. */
const guides = [
  { href: '/ratgeber/alarmanlage-kosten-gewerbe', label: 'Was kostet eine Alarmanlage für Gewerbe?' },
  { href: '/ratgeber/funk-oder-kabel-alarmanlage-gewerbe', label: 'Funk oder Kabel: welche Alarmanlage für Betriebe?' },
  { href: '/ratgeber/alarmanlage-buero-praxis-kanzlei', label: 'Alarmanlage für Büro, Praxis und Kanzlei' },
  { href: '/ratgeber/einbruchmeldeanlage-vds-grad-2-3', label: 'VdS-Klassen und Grad 2 oder 3 nach DIN EN 50131' },
  { href: '/ratgeber/alarmanlage-aufschaltung-notrufleitstelle', label: 'Aufschaltung auf eine Notrufleitstelle' },
  { href: '/ratgeber/alarmanlage-wartung-gewerbe', label: 'Wartung der gewerblichen Alarmanlage' },
]
const imageRoot = '/campaigns/alarm-gewerbe'

export const metadata = {
  title,
  description,
  alternates: { canonical: route },
  openGraph: {
    title, description, url: route, type: 'website', locale: 'de_DE', siteName: site.name,
    images: [{ url: `${imageRoot}/business.webp`, width: 1536, height: 1024, alt: 'Gewerbeobjekt mit Büro und Lager als Architekturmodell' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [`${imageRoot}/business.webp`] },
}

/* Sliding strip: generated cutouts (hub, app, contact, keypad) and the
   Mannheim water tower. */
const promises = [
  { src: `${imageRoot}/a-hub.webp`, w: 560, h: 422, title: 'Funk & Hybrid', text: 'Ajax-Systeme, passend zu Ihrem Objekt.' },
  { src: `${imageRoot}/a-app.webp`, w: 700, h: 675, title: 'Alarm per App', text: 'Meldung an die richtigen Personen.' },
  { src: `${imageRoot}/a-contact.webp`, w: 700, h: 575, title: 'Türen & Fenster', text: 'Öffnungsmelder an jedem Zugang.' },
  { src: `${imageRoot}/a-keypad.webp`, w: 700, h: 632, title: 'Getrennte Bereiche', text: 'Lager scharf, Büro noch offen.' },
  { src: '/campaigns/gewerbe/wasserturm.webp', w: 700, h: 693, title: 'Betreuung aus Mannheim', text: 'Service und Wartung aus der Hafenbahnstraße.' },
]

/* 2D stories over the page images (image pixels, 1536 x 1024). */
const warehouseStory = {
  src: `${imageRoot}/warehouse.webp`, alt: 'Offenes Architekturmodell einer Lagerhalle mit Warenregalen, Werkbank und Alarmmeldern', width: 1536, height: 1024, loop: 14,
  camera: [[0, 768, 512, 1], [1.5, 768, 512, 1], [3.0, 1060, 470, 2.2], [5.0, 1060, 470, 2.25], [6.4, 980, 470, 1.6], [9.4, 970, 480, 1.65], [10.8, 768, 512, 1], [14, 768, 512, 1]],
  cones: [{ points: '1128,370 560,880 1190,880', origin: [1128, 370], fade: [[5.6, 0], [6.3, 1], [9.4, 1], [10.2, 0]], sweep: 4 }],
  pulses: [[3.1, [1068, 462], 'red'], [3.9, [1068, 462], 'red'], [6.4, [1128, 350], 'red'], [11.4, [1068, 462], 'red'], [11.7, [1128, 350], 'red']],
  labels: [[3.0, 5.6, 'Tür', 'Öffnungsmelder an der Nebentür'], [6.4, 9.6, 'Halle', 'Bewegungsmelder im scharfen Bereich'], [11.2, 13.6, 'FT Sicherheitstechnik', 'Geplant für Ihr Lager']],
}
const retailStory = {
  src: `${imageRoot}/retail.webp`, alt: 'Architekturmodell eines Geschäfts mit Glasfront, Büro und Meldern am Eingang', width: 1536, height: 1024, loop: 14,
  camera: [[0, 768, 512, 1], [1.5, 768, 512, 1], [3.0, 570, 460, 2.2], [5.0, 570, 465, 2.25], [6.4, 860, 420, 1.6], [9.4, 860, 430, 1.65], [10.8, 768, 512, 1], [14, 768, 512, 1]],
  night: [[5.2, 0], [6.2, 1], [9.6, 1], [10.6, 0]],
  cones: [{ points: '1012,298 620,800 1060,800', origin: [1012, 298], fade: [[6.0, 0], [6.7, 1], [9.4, 1], [10.2, 0]], sweep: 4 }],
  pulses: [[3.1, [573, 437], 'red'], [3.9, [573, 437], 'red'], [6.8, [1012, 282], 'red'], [11.4, [573, 437], 'red'], [11.7, [1012, 282], 'red']],
  labels: [[3.0, 5.6, 'Eingang', 'Öffnungsmelder an der Tür'], [6.4, 9.6, 'Nachts', 'Laden scharf nach Geschäftsschluss'], [11.2, 13.6, 'FT Sicherheitstechnik', 'Geplant für Ihr Geschäft']],
}
const alarmStory = {
  src: `${imageRoot}/after-hours.webp`, alt: 'Geschlossenes Gewerbegebäude am Abend mit Außensirene neben dem Eingang', width: 1536, height: 1024, loop: 13,
  camera: [[0, 768, 512, 1], [1.4, 768, 512, 1], [2.8, 650, 690, 1.9], [4.8, 655, 690, 1.95], [6.2, 1013, 500, 2.4], [8.8, 1010, 505, 2.45], [10.2, 768, 512, 1], [13, 768, 512, 1]],
  pulses: [[3.0, [660, 700], 'red'], [3.7, [660, 700], 'red'], [6.4, [1013, 497], 'red'], [7.0, [1013, 497], 'red'], [7.6, [1013, 497], 'red'], [10.6, [1013, 497], 'red']],
  labels: [[2.9, 5.4, 'Erkannt', 'Tür geöffnet, Anlage scharf'], [6.3, 9.0, 'Gemeldet', 'Sirene und Meldung aufs Handy'], [10.4, 12.6, 'Reagiert', 'Die festgelegten Personen handeln']],
}
const contactStory = {
  src: `${imageRoot}/door-contact.webp`, alt: 'Zweiteiliger Öffnungsmelder an einer geschlossenen gewerblichen Eingangstür', width: 1536, height: 1024, loop: 9,
  camera: [[0, 768, 512, 1], [1.2, 768, 512, 1], [2.6, 765, 360, 1.6], [6.4, 765, 365, 1.65], [7.8, 768, 512, 1], [9, 768, 512, 1]],
  pulses: [[2.9, [765, 345], 'red'], [3.6, [765, 345], 'red'], [4.3, [765, 345], 'red']],
  labels: [[2.8, 6.6, 'Öffnungsmelder', 'Meldet jedes Öffnen der Tür']],
}

// "So einfach geht's": one cutout per step.
const processSteps = [
  { src: '/campaigns/gewerbe/step-begehung.webp', w: 640, h2: 588, h: 'Objekt & Bedarf klären', p: 'Zugänge, Arbeitszeiten und Wünsche besprechen. Die passende Lösung planen.' },
  { src: '/campaigns/gewerbe/step-montage.webp', w: 640, h2: 571, h: 'Montieren & einweisen', p: 'Anlage installieren, gemeinsam testen und Ihrem Team die Bedienung zeigen.' },
  { src: '/campaigns/gewerbe/mannheim.webp', w: 700, h2: 547, h: 'Persönlich betreuen', p: 'Wartung und Erweiterungen nach Vereinbarung. Mit einem Ansprechpartner vor Ort.' },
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

function AdviceLink() {
  return <a href="#anfrage" className={shared.primary}>Beratung anfragen <span aria-hidden="true">↗</span></a>
}

export default function CommercialAlarmPage() {
  return (
    <div className={`${shared.page} ${styles.page} ${hero.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbJsonLd([{ name: 'Startseite', href: '/' }, { name: 'Alarmanlagen für Gewerbe', href: route }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ '@context': 'https://schema.org', '@type': 'Service', name: title, serviceType: 'Planung und Installation gewerblicher Alarmanlagen', url: `${site.url}${route}`, provider: { '@id': `${site.url}/#organization` }, areaServed: { '@type': 'Place', name: 'Mannheim und die Metropolregion Rhein-Neckar' }, description })} />

      <section className={`${shared.hero} ${shared.shell} ${hero.hero}`} aria-labelledby="page-title">
        <div className={`${shared.heroCopy} ${hero.heroCopy}`}>
          <p className={hero.place}><span className={hero.placeTag}>Gewerbe</span><span className={hero.placeArea}><PinIcon />Mannheim + 50 km Umkreis</span></p>
          <h1 id="page-title" tabIndex={-1} className={hero.title}>Alarmanlagen für Gewerbe in Mannheim.</h1>
          <p className={hero.lead}>Einbruchschutz für Büro, Geschäft, Praxis und Lager in Mannheim und Umgebung. Individuell geplant, fachgerecht montiert und persönlich betreut.</p>
          <div id="hero-actions" className={hero.actions}>
            <a href="#anfrage" className={`${shared.primary} ${hero.cta}`}>Beratung anfragen <span aria-hidden="true">↗</span></a>
            <a href={site.phoneHref} className={hero.call} aria-label={`Anrufen: ${site.phone}`}><PhoneIcon /><span className={hero.callLabel}>Anrufen</span></a>
          </div>
          <dl className={hero.facts}>
            <div><dt>Seit 2013</dt><dd>in Mannheim</dd></div>
            <div><dt>24 h</dt><dd>Rückmeldung</dd></div>
            <div><dt>Ajax</dt><dd>Funk & Hybrid</dd></div>
          </dl>
        </div>
        <InquiryForm subject="Alarmanlagen für Gewerbe" formName="Landingpage Alarmanlagen Gewerbe" defaultMessage="Bitte beraten Sie mich zu einer passenden Alarmanlage für meinen Betrieb." />
        <figure className={`${shared.heroVisual} ${hero.visual}`}>
          <Image src={`${imageRoot}/business.webp`} alt="Architekturmodell eines Gewerbeobjekts mit Büro, Lager und Alarmmeldern an den Zugängen" width={1536} height={1024} quality={90} style={{ objectPosition: '50% 45%' }} sizes="(max-width: 767px) 100vw, (max-width: 1100px) 55vw, 1240px" loading="eager" fetchPriority="high" />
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

      <section id="schutz" className={`${shared.section} ${shared.shell} ${shared.propertySection}`} aria-labelledby="property-heading">
        <h2 id="property-heading">Ihr Betrieb. Ihre Anforderungen.</h2>
        <p className={shared.sectionLead}>Wir sichern die Zugänge und Räume, auf die es bei Ihnen ankommt.</p>
        <div className={shared.properties}>
          <article className={shared.property}>
            <StoryScene {...warehouseStory} sizes="(max-width: 767px) 100vw, 50vw" className={shared.propertyStory} />
            <div><h3>Lager & Werkstatt</h3><p>Tore, Nebeneingänge und Warenbereiche gezielt absichern.</p></div>
          </article>
          <article className={shared.property}>
            <StoryScene {...retailStory} sizes="(max-width: 767px) 100vw, 50vw" className={shared.propertyStory} />
            <div><h3>Geschäft, Büro & Praxis</h3><p>Eingänge überwachen. Räume nach Geschäftsschluss scharf schalten.</p></div>
          </article>
        </div>
      </section>

      <section className={shared.tinted} aria-labelledby="alarm-heading">
        <div className={`${shared.section} ${shared.shell} ${styles.alarmSection}`}>
          <h2 id="alarm-heading">Was passiert bei einem Alarm?</h2>
          <p className={shared.sectionLead}>Erkennen, melden, reagieren. Mit einem klaren Ablauf für Ihren Betrieb.</p>
          <div className={styles.alarmLayout}>
          <StoryScene {...alarmStory} sizes="(max-width: 767px) 100vw, 680px" className={styles.alarmStory} />
          <ol className={styles.alarmSteps}>
            <li><h3>Ein Ereignis wird erkannt.</h3><p>Melder erfassen das Öffnen eines gesicherten Zugangs oder Bewegung im scharf geschalteten Bereich.</p></li>
            <li><h3>Die Meldung erreicht Sie.</h3><p>Die Zentrale löst die eingerichtete Alarmierung aus und informiert die festgelegten Personen.</p></li>
            <li><h3>Der Ablauf steht fest.</h3><p>Sie wissen, wer reagiert. Auf Wunsch planen wir eine gesonderte Leitstellenaufschaltung ein.</p></li>
          </ol>
          </div>
        </div>
      </section>

      <section id="technik" className={`${shared.section} ${shared.shell} ${styles.techSection}`} aria-labelledby="technology-heading">
        <p className={shared.eyebrow}>Ajax-Alarmanlagen für Ihr Gewerbe</p>
        <h2 id="technology-heading">Schutz, der zu Ihrem Alltag passt.</h2>
        <p className={shared.sectionLead}>Funk oder Hybrid. Gemeinsam wählen wir die passende Ausstattung.</p>
        <div className={styles.technology}>
          <StoryScene {...contactStory} sizes="(max-width: 767px) 100vw, 55vw" className={styles.detailStory} />
          <dl className={styles.components}>
            <div><dt>Türen & Fenster</dt><dd>Öffnungsmelder erfassen, wenn ein gesicherter Zugang geöffnet wird.</dd></div>
            <div><dt>Räume & Warenbereiche</dt><dd>Bewegungsmelder überwachen die festgelegten Innenbereiche.</dd></div>
            <div><dt>Getrennte Bereiche</dt><dd>Das Lager bleibt scharf, während im Büro noch gearbeitet wird.</dd></div>
            <div><dt>Bedienung für Ihr Team</dt><dd>App oder Bedienteil, mit passenden Berechtigungen und persönlicher Einweisung.</dd></div>
          </dl>
        </div>
      </section>

      <section className={`${shared.section} ${shared.shell} ${styles.guide}`} aria-labelledby="guide-heading">
        <p className={shared.eyebrow}>Alarmanlage für Gewerbe in Mannheim</p>
        <h2 id="guide-heading">Worauf es bei Ihrer Anlage ankommt.</h2>
        <div className={styles.guideLayout}>
          <dl className={styles.components}>
            <div><dt>Planung nach Ihrem Objekt</dt><dd>Wir zählen Türen, Tore und Fenster, legen Zonen nach Ihren Arbeitszeiten fest und planen Funk, Kabel oder Hybrid. Für Betriebe in Mannheim, Heidelberg, Ludwigshafen und im Umkreis von 50 km.</dd></div>
            <div><dt>Normklasse und Versicherung</dt><dd>Verlangt Ihr Versicherer eine bestimmte Anlage, planen wir nach DIN EN 50131 in Grad 2 oder 3 und dokumentieren alles für den Nachweis.</dd></div>
            <div><dt>Alarmweg und Aufschaltung</dt><dd>Sirene, Meldung aufs Handy oder Aufschaltung auf eine Notrufleitstelle. Sie legen fest, wer reagiert.</dd></div>
            <div><dt>Wartung und Service</dt><dd>Regelmäßige Wartung, Erweiterungen und ein fester Ansprechpartner aus der Hafenbahnstraße in Mannheim.</dd></div>
          </dl>
          <nav className={styles.guideLinks} aria-label="Ratgeber zu Alarmanlagen für Gewerbe">
            <p>Mehr im Ratgeber</p>
            <ul>
              {guides.map((g) => <li key={g.href}><a href={g.href}>{g.label} <span aria-hidden="true">→</span></a></li>)}
            </ul>
          </nav>
        </div>
      </section>

      <section className={`${shared.shell} ${styles.costSection} ${shared.desktopOnly}`} aria-labelledby="cost-heading">
        <div className={styles.costPanel}>
          <h2 id="cost-heading">Was kostet Ihre Alarmanlage?</h2>
          <p>Zugänge, Raumaufteilung und Meldewege bestimmen den Umfang. Sie erhalten ein individuelles Angebot mit Technik, Montage und optionalen Folgekosten. Die sieben Kostentreiber erklärt unser Ratgeber <a href="/ratgeber/alarmanlage-kosten-gewerbe">Was kostet eine Alarmanlage für Gewerbe?</a></p>
          <AdviceLink />
        </div>
      </section>

      <section className={`${shared.section} ${shared.shell} ${hero.process}`} aria-labelledby="process-heading">
        <div className={hero.processHead}>
          <h2 id="process-heading">So einfach geht’s.</h2>
          <p>Drei Schritte bis zur fertigen Anlage. Ein Ansprechpartner von der Planung bis zur Wartung.</p>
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
              <p>Sicherheitstechnik für Betriebe in Mannheim und im Umkreis von 50 km.</p>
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
          <div className={`${hero.ctaVisual} ${shared.ctaZoom}`} aria-hidden="true">
            <Image quality={90} src={`${imageRoot}/after-hours.webp`} alt="" width={1536} height={1024} style={{ objectPosition: '70% center' }} sizes="(max-width: 767px) 100vw, 640px" />
          </div>
          <div className={hero.ctaCopy}>
            <p className={hero.ctaKicker}>Persönliche Beratung</p>
            <h2 id="final-heading">Einbruchschutz für Ihren Betrieb. Geplant vor Ort.</h2>
            <ul className={hero.ctaList}>
              <li>Zugänge und Bereiche gemeinsam vor Ort geplant</li>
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
