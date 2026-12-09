import Image from 'next/image'
import { ScrollGallery } from '@/components/scroll'
import { site, jsonLd, breadcrumbJsonLd } from '@/lib/site'
import { GoogleLogo } from '@/components/GoogleLogo'
import { StoryScene } from '@/components/StoryScene'
import { ServiceGuide } from '@/components/ServiceGuide'
import { ObjektVideo } from '../loesungen-gewerbe/ObjektVideo'
import { InquiryForm } from './InquiryForm'
import { MobileContact } from './MobileContact'
import styles from './page.module.css'
// The hero shares its layout with the Gewerbe page (copy left, form card right,
// photo band underneath on desktop).
import hero from '../loesungen-gewerbe/page.module.css'

const route = '/videoueberwachung-gewerbe'
const title = 'Videoüberwachung für Firmen in Mannheim'
const description = 'Überwachungskameras für Firmen in Mannheim installieren lassen. Lager, Einzelhandel und Betriebsgelände, mit eigener Kameramarke FTronics und lokaler Aufzeichnung.'

/* Ratgeber posts on business video surveillance, linked from the guide
   section so this page is the one Google sees as the Mannheim service page. */
const guides = [
  { href: '/ratgeber/ueberwachungskamera-installieren-lassen-firma', label: 'Überwachungskamera installieren lassen: Ablauf' },
  { href: '/ratgeber/videoueberwachung-kosten-unternehmen', label: 'Was kostet Videoüberwachung im Unternehmen?' },
  { href: '/ratgeber/videoueberwachung-unternehmen-dsgvo', label: 'Videoüberwachung im Gewerbe und die DSGVO' },
  { href: '/ratgeber/videoueberwachung-lagerhalle-logistik', label: 'Videoüberwachung für Lager und Logistik' },
  { href: '/ratgeber/videoueberwachung-baustelle', label: 'Videoüberwachung auf der Baustelle' },
  { href: '/ratgeber/kameratypen-dome-bullet-turret-ptz-vergleich', label: 'Kameratypen im Vergleich' },
]

export const metadata = {
  title,
  description,
  alternates: { canonical: route },
  openGraph: { title, description, url: route, type: 'website', locale: 'de_DE', siteName: site.name, images: [{ url: '/campaigns/video-gewerbe/site.webp', width: 1536, height: 1024, alt: 'Illustration eines Gewerbeobjekts mit Videoüberwachung' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/campaigns/video-gewerbe/site.webp'] },
}

// The full FTronics camera range plus the common recorders. Models, image
// sizes and specs come from the product catalogue (src/app/produkte).
const products = [
  { name: 'FC-8D', slug: 'fc-8d', purpose: 'Für Flure & Lagerbereiche', kind: 'Dome-Kamera', features: '4K-Auflösung · IP67 · PoE', width: 600, height: 600 },
  { name: 'FC-8D Zoom', slug: 'fc-8d-zoom', purpose: 'Für Kasse & Empfang', kind: 'Dome-Kamera mit Motorzoom', features: '4K · Motorzoom · Gesichtserkennung', width: 600, height: 600 },
  { name: 'FC-6Z Mini', slug: 'fc-6z-mini', purpose: 'Für Verkaufsräume', kind: 'Mini-PTZ-Dome', features: '6 MP · 3-fach-Zoom · IP67', width: 2000, height: 2000 },
  { name: 'FB-8A Pro', slug: 'fb-8a-pro', purpose: 'Für Fassade & Zufahrt', kind: 'Bullet-Kamera', features: '4K-Auflösung · IP67', width: 600, height: 600 },
  { name: 'FB-8A Max', slug: 'fb-8a-max', purpose: 'Für Hof & Außenlager', kind: 'Bullet-Kamera mit Abschreckung', features: '4K · Rot/Blau-LEDs · Dual-Light', width: 500, height: 500 },
  { name: 'FB-8B', slug: 'fb-8b', purpose: 'Für Parkplätze & Einfahrten', kind: 'Bullet-Kamera', features: '4K mit 30 fps · IP67', width: 600, height: 600 },
  { name: 'FT-8C Pro', slug: 'ft-8c-pro', purpose: 'Für dunkle Bereiche', kind: 'Turret-Kamera', features: '4K · Farbbild rund um die Uhr · F1.0', width: 2283, height: 1714 },
  { name: 'FT-8P Dual', slug: 'ft-8p-dual', purpose: 'Für breite Sichtbereiche', kind: 'Panorama-Kamera', features: '16 MP (2 × 8 MP) · 180°', width: 1293, height: 1284 },
  { name: 'FP-8T 20X', slug: 'fp-8t-20x', purpose: 'Für große Außenflächen', kind: 'Schwenkbare PTZ-Kamera', features: '20-fach-Zoom · Auto-Tracking', width: 500, height: 500 },
  { name: 'FP-8S 25X', slug: 'fp-8s-25x', purpose: 'Für weitläufige Gelände', kind: 'Schwenkbare PTZ-Kamera', features: '25-fach-Zoom · IR bis 100 m', width: 1080, height: 1080 },
  { name: 'FE-6L', slug: 'fe-6l', purpose: 'Für Aufzüge & enge Räume', kind: 'Aufzugkamera', features: '6 MP · KI-Erkennung · PoE', width: 392, height: 377 },
  { name: 'Kennzeichenkamera', slug: 'kennzeichenkamera', purpose: 'Für Zufahrten & Schranken', kind: 'Kennzeichen-IP-Kamera', features: '4 MP · 8–32 mm Motorzoom · IP67', width: 606, height: 386 },
  { name: 'Fisheye-Kamera', slug: 'fisheye-kamera', purpose: 'Für ganze Räume aus einem Punkt', kind: '360°-Fisheye-Kamera', features: '4K · 360° · IP65', width: 924, height: 918 },
  { name: '4-Kanal-PoE-NVR', slug: 'poe-nvr-4-kanal', purpose: 'Für bis zu vier Kameras', kind: 'Netzwerk-Videorekorder mit PoE', features: '4 Kanäle · PoE · bis 12 MP', width: 1344, height: 764 },
  { name: 'FN-8', slug: 'fn-8', purpose: 'Für kleinere Anlagen', kind: 'Netzwerk-Videorekorder', features: '8 Kanäle · 4K', width: 2283, height: 1714 },
  { name: 'FN-16', slug: 'fn-16', purpose: 'Für Ihre lokale Aufzeichnung', kind: 'Netzwerk-Videorekorder', features: '16 Kanäle · 4K', width: 2283, height: 1714 },
  { name: 'FN-32', slug: 'fn-32', purpose: 'Für große Anlagen', kind: 'Netzwerk-Videorekorder', features: '32 Kanäle · 4K', width: 2283, height: 1714 },
]

/* The sliding strip under the hero: two generated cutouts (montage, app) and
   the real FTronics product photos for the camera and the recorder (the
   recorder cut out of its white studio background). */
const promises = [
  { src: '/campaigns/video-gewerbe/v-montage.webp', w: 700, h: 561, title: 'Planung & Montage', text: 'Kamerapositionen geplant, sauber montiert.' },
  { src: '/fb-8a-pro-main.webp', w: 600, h: 600, title: '4K mit KI-Erkennung', text: 'Unterscheidet Mensch, Fahrzeug und Tier.' },
  { src: '/campaigns/video-gewerbe/v-app.webp', w: 700, h: 660, title: 'Persönliche Einweisung', text: 'Wir zeigen Ihrem Team App und Aufzeichnung.' },
  { src: '/campaigns/video-gewerbe/fn-16-cut.webp', w: 700, h: 235, wide: true, title: 'Lokale Speicherung möglich', text: 'Aufzeichnung im eigenen Rekorder, ohne Cloud-Abo.' },
  { src: '/campaigns/gewerbe/wasserturm.webp', w: 700, h: 693, title: 'Betreuung aus Mannheim', text: 'Service und Wartung aus der Hafenbahnstraße.' },
]

/* Animated stories for "Wo brauchen Sie den Überblick?" (image pixels, 1200 x 800). */
const warehouseStory = {
  src: '/campaigns/video-gewerbe/warehouse.webp', alt: 'Lager mit Kamera am Wareneingang', width: 1200, height: 800, loop: 14,
  camera: [[0, 600, 400, 1], [1.5, 600, 400, 1], [3.0, 1000, 215, 2.2], [5.0, 990, 220, 2.25], [6.4, 860, 330, 1.7], [9.4, 850, 330, 1.75], [10.8, 600, 400, 1], [14, 600, 400, 1]],
  cones: [{ points: '1012,200 690,430 975,440', origin: [1012, 200], fade: [[5.4, 0], [6.1, 1], [9.4, 1], [10.2, 0]], sweep: 4 }],
  pulses: [[3.1, [1025, 190], 'red'], [3.9, [1025, 190], 'red'], [11.4, [1025, 190], 'red']],
  labels: [[3.0, 5.6, 'Kamera', 'Am Wareneingang montiert'], [6.4, 9.6, 'Lager', 'Rolltor und Rampe im Blick'], [11.2, 13.6, 'FT Sicherheitstechnik', 'Geplant für Ihr Lager']],
}
const shopStory = {
  src: '/campaigns/video-gewerbe/shop.webp', alt: 'Gewerberaum mit Kamera am Eingang', width: 1200, height: 800, loop: 15,
  camera: [[0, 600, 400, 1], [1.5, 600, 400, 1], [3.0, 560, 120, 2.3], [4.8, 560, 125, 2.35], [6.2, 380, 440, 1.6], [8.6, 390, 440, 1.65], [10.0, 660, 260, 1.8], [12.2, 660, 260, 1.85], [13.6, 600, 400, 1], [15, 600, 400, 1]],
  cones: [
    { points: '551,74 225,560 480,615', origin: [551, 74], fade: [[5.4, 0], [6.1, 1], [8.6, 1], [9.3, 0]], sweep: 3 },
    { points: '551,74 585,330 840,270', origin: [551, 74], fade: [[9.3, 0], [10.0, 1], [12.2, 1], [12.9, 0]], sweep: 3 },
  ],
  pulses: [[3.1, [551, 64], 'red'], [3.9, [551, 64], 'red'], [10.3, [612, 234], 'red'], [13.9, [551, 64], 'red']],
  labels: [[2.9, 5.4, 'Kamera', 'Dome-Kamera mit Blick in den Raum'], [6.1, 8.8, 'Eingang', 'Wer kommt und geht, ist im Bild'], [10.0, 12.5, 'Kasse', 'Kassenbereich im Blick'], [12.9, 14.7, 'FT Sicherheitstechnik', 'Geplant für Ihr Geschäft']],
}

// "So einfach geht's": one cutout per step (planning clipboard, drill with
// reader, the service van).
const processSteps = [
  { src: '/campaigns/gewerbe/step-begehung.webp', w: 640, h2: 588, h: 'Gemeinsam planen', p: 'Objekt ansehen. Bedarf klären. Angebot erhalten.' },
  { src: '/campaigns/gewerbe/step-montage.webp', w: 640, h2: 571, h: 'Fachgerecht installieren', p: 'Montage, Einrichtung und Einweisung durch FT.' },
  { src: '/campaigns/gewerbe/mannheim.webp', w: 700, h2: 547, h: 'Persönlich betreuen', p: 'Wartung und Erweiterungen nach Vereinbarung.' },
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

function AdviceLink({ children = 'Beratung anfragen' }) {
  return <a href="#anfrage" className={styles.primary}>{children}<span aria-hidden="true">↗</span></a>
}

export default function CommercialVideoPage() {
  return (
    <div className={`${styles.page} ${hero.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbJsonLd([{ name: 'Startseite', href: '/' }, { name: 'Videoüberwachung für Gewerbe', href: route }]))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ '@context': 'https://schema.org', '@type': 'Service', name: title, serviceType: 'Planung und Installation gewerblicher Videoüberwachung', url: `${site.url}${route}`, provider: { '@id': `${site.url}/#organization` }, areaServed: { '@type': 'Place', name: 'Mannheim und die Metropolregion Rhein-Neckar' }, description })} />

      <section className={`${styles.hero} ${styles.shell} ${hero.hero}`} aria-labelledby="page-title">
        <div className={`${styles.heroCopy} ${hero.heroCopy}`}>
          <p className={hero.place}><span className={hero.placeTag}>Gewerbe</span><span className={hero.placeArea}><PinIcon />Mannheim + 50 km Umkreis</span></p>
          <h1 id="page-title" tabIndex={-1} className={hero.title}>Videoüberwachung für Gewerbe in Mannheim.</h1>
          <p className={hero.lead}>Überwachungskameras für Lager, Geschäft und Betriebsgelände in Mannheim und Umgebung. Persönlich vor Ort geplant, installiert und betreut, mit unserer eigenen Kameramarke FTronics.</p>
          <div id="hero-actions" className={hero.actions}>
            <a href="#anfrage" className={`${styles.primary} ${hero.cta}`}>Beratung anfragen <span aria-hidden="true">↗</span></a>
            <a href={site.phoneHref} className={hero.call} aria-label={`Anrufen: ${site.phone}`}><PhoneIcon /><span className={hero.callLabel}>Anrufen</span></a>
          </div>
          <dl className={hero.facts}>
            <div><dt>Seit 2013</dt><dd>in Mannheim</dd></div>
            <div><dt>24 h</dt><dd>Rückmeldung</dd></div>
            <div><dt>FTronics</dt><dd>Eigene Kameras</dd></div>
          </dl>
        </div>
        <InquiryForm />
        <figure className={`${styles.heroVisual} ${hero.visual}`}>
          <Image src="/campaigns/video-gewerbe/site.webp" alt="Gewerbeobjekt mit Kameras an Lagerhalle, Büro und Zufahrt" width={1536} height={1024} quality={90} style={{ objectPosition: '50% 55%' }} sizes="(max-width: 767px) 100vw, (max-width: 1100px) 55vw, 1240px" loading="eager" fetchPriority="high" />
          <figcaption className={hero.rating}>
            <GoogleLogo size={22} />
            <span><span className={hero.stars} aria-hidden="true">★★★★★</span><strong>{site.rating.value.replace('.', ',')}</strong> bei Google</span>
            <small>{site.rating.count} Bewertungen</small>
          </figcaption>
          <p className={hero.award}>Plus X Award 2026<strong>Top 100</strong></p>
        </figure>
      </section>

      {/* Moving strip, same as on the Gewerbe page: two identical halves, each
          holding the list twice, so the loop is seamless on wide screens. */}
      <section className={hero.ticker} aria-label="Unsere Zusagen">
        <div className={hero.tickerTrack}>
          {[0, 1].map(half => (
            <ul key={half} className={hero.tickerList} aria-hidden={half === 1 || undefined}>
              {[...promises, ...promises].map((p, i) => (
                <li key={`${p.title}-${i}`} className={hero.tickerItem}>
                  <Image quality={90} src={p.src} alt="" width={p.w} height={p.h} sizes={p.wide ? '120px' : '80px'} style={p.wide ? { maxWidth: 104 } : undefined} />
                  <span><strong>{p.title}</strong>{p.text}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* The same 3D object demo as on the Gewerbe page (9:16 on phones, 16:9 above). */}
      <ObjektVideo />

      <section id="loesung" className={`${styles.section} ${styles.shell} ${styles.propertySection}`} aria-labelledby="property-heading">
        <h2 id="property-heading">Wo brauchen Sie den Überblick?</h2>
        <p className={styles.sectionLead}>Die richtigen Kameras. An den entscheidenden Stellen.</p>
        <div className={styles.properties}>
          <article className={styles.property}>
            <StoryScene {...warehouseStory} sizes="(max-width: 767px) 100vw, 50vw" className={styles.propertyStory} />
            <div><h3>Lager & Betriebsgelände</h3><p>Zufahrten kontrollieren. Warenbereiche im Blick behalten.</p></div>
          </article>
          <article className={styles.property}>
            <StoryScene {...shopStory} sizes="(max-width: 767px) 100vw, 50vw" className={styles.propertyStory} />
            <div><h3>Einzelhandel & Büro</h3><p>Eingänge absichern. Ereignisse nachvollziehen.</p></div>
          </article>
        </div>
      </section>

      <section className={styles.tinted} aria-labelledby="system-heading">
        <div className={`${styles.section} ${styles.shell} ${styles.systemSection}`}>
          <h2 id="system-heading">Was kann Ihre Anlage im Alltag?</h2>
          <p className={styles.sectionLead}>Erkennen. Nachsehen. Lokal aufzeichnen.</p>
          <div className={styles.benefitGrid}>
            <article className={styles.nightVisual}>
              <Image className={styles.nightPicture} src="/campaigns/video-gewerbe/after-hours.webp" alt="Überwachte Lagerzufahrt nach Geschäftsschluss" width={1536} height={1024} sizes="(max-width: 767px) 100vw, 65vw" />
              <div><h3>Feierabend.<br />Ihr Gelände bleibt im Blick.</h3><p>Ereignisse prüfen und bei Bedarf aus der Ferne nachsehen.</p></div>
            </article>
            <article className={styles.benefitCard}>
              <Image src="/ft-8p-dual-main.webp" alt="FTronics FT-8P Dual Panoramakamera" width={600} height={600} sizes="(max-width: 767px) 65vw, 270px" />
              <div><h3>Mehr Fläche im Bild.</h3><p>Passende Kameras für Eingänge, Höfe und weite Sichtbereiche.</p></div>
            </article>
            <article className={`${styles.benefitCard} ${styles.recorderCard}`}>
              <Image src="/fn-16-main.webp" alt="FTronics FN-16 Netzwerk-Videorekorder" width={2283} height={1714} sizes="(max-width: 767px) 65vw, 270px" />
              <div><h3>Ihre Aufnahmen. Vor Ort.</h3><p>Lokale Speicherung ohne Cloud-Speicher möglich.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section id="technik" className={`${styles.section} ${styles.productSection}`} aria-labelledby="products-heading">
        <div className={`${styles.shell} ${styles.productHead}`}><p className={styles.eyebrow}>FTronics. Unsere Marke für Videotechnik.</p><h2 id="products-heading">Die Technik hinter Ihrem Überblick.</h2><p className={styles.sectionLead}>Vom einzelnen Eingang bis zum gesamten Betriebsgelände.</p></div>
        <div className={`ft-rail-bleed ${styles.productRail}`}>
          <ScrollGallery itemWidth={320} label="FTronics Kameras und Rekorder" actions={<a href="#anfrage" className={styles.textLink}>Beratung anfragen <span aria-hidden="true">↗</span></a>}>
            {products.map(product => <a className={styles.productCard} key={product.slug} href={`/produkte/${product.slug}`}>
              <p className={styles.productPurpose}>{product.purpose}</p>
              <div className={styles.productImage}><Image src={`/${product.slug}-main.webp`} alt="" width={product.width} height={product.height} sizes="(max-width: 767px) 78vw, 330px" /></div>
              <div className={styles.productInfo}><span>{product.kind}</span><h3>{product.name}</h3><p>{product.features}</p><span className={styles.productDetails}>Produkt ansehen <span aria-hidden="true">↗</span></span></div>
            </a>)}
          </ScrollGallery>
        </div>
      </section>

      {/* Steps as illustrated cards, same design as on the Gewerbe page. */}
      <section className={`${styles.section} ${styles.shell} ${hero.process}`} aria-labelledby="process-heading">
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

      <ServiceGuide
        id="guide-heading"
        className={`${styles.section} ${styles.shell}`}
        eyebrow="Videoüberwachung für Firmen in Mannheim"
        heading="Worauf es bei Ihrer Anlage ankommt."
        guidesLabel="Ratgeber zur Videoüberwachung für Firmen"
        guides={guides}
        items={[
          { title: 'Kamerapunkte vor Ort geplant', text: 'Wir legen bei einer Begehung fest, welche Bereiche jede Kamera zeigen soll, prüfen Licht, Montagehöhe und Kabelwege und planen nur die Kameras, die Ihr Objekt braucht. In Mannheim, Heidelberg, Ludwigshafen und im Umkreis von 50 km.' },
          { title: 'Eigene Kameras von FTronics', text: 'Dome-, Bullet- und Panoramakameras bis 4K sowie Netzwerk-Videorekorder aus unserer eigenen Marke, passend für Eingänge, Höfe, Kassen und weite Flächen.' },
          { title: 'Aufzeichnung vor Ort', text: 'Ihre Aufnahmen können lokal auf einem Rekorder in Ihrem Betrieb gespeichert werden, ohne Cloud-Speicher. Bei Bedarf sehen Sie aus der Ferne nach.' },
          { title: 'Datenschutz mitgedacht', text: 'Blickwinkel, Hinweisschilder und Speicherdauer planen wir so, dass die Anlage zu den Regeln für Videoüberwachung im Betrieb passt.' },
        ]}
      />

      {/* Desktop only: on phones the closing CTA below covers it. */}
      <section className={`${styles.quoteSection} ${styles.shell} ${styles.desktopOnly}`} aria-labelledby="cost-heading">
        <div className={styles.quoteVisual}>
          <Image src="/campaigns/video-gewerbe/planning-background.webp" alt="Kameraplanung mit Grundriss und Netzwerktechnik" fill sizes="(max-width: 767px) 100vw, 1200px" />
          <div className={styles.quoteCopy}><h2 id="cost-heading">Was kostet Ihr System?</h2><p>Fläche, Kameras und Montage bestimmen den Preis. Sie erhalten ein Angebot passend zu Ihrem Objekt. Die Kostentreiber erklärt der Ratgeber <a href="/ratgeber/videoueberwachung-kosten-unternehmen">Was kostet Videoüberwachung im Unternehmen?</a></p><AdviceLink /></div>
        </div>
      </section>

      {/* Same proof section as on the Gewerbe page. */}
      <section className={styles.tinted} aria-labelledby="trust-heading">
        <div className={`${styles.section} ${styles.shell}`}>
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

      <section className={`${styles.shell} ${hero.ctaSection}`} aria-labelledby="final-heading">
        <div className={hero.ctaPanel}>
          <div className={`${hero.ctaVisual} ${styles.ctaZoom}`} aria-hidden="true">
            <Image quality={90} src="/campaigns/video-gewerbe/contact-background.webp" alt="" width={1440} height={960} style={{ objectPosition: '78% center' }} sizes="(max-width: 767px) 100vw, 640px" />
          </div>
          <div className={hero.ctaCopy}>
            <p className={hero.ctaKicker}>Persönliche Beratung</p>
            <h2 id="final-heading">Videoüberwachung für Ihren Betrieb. Geplant vor Ort.</h2>
            <ul className={hero.ctaList}>
              <li>Kamerapositionen gemeinsam vor Ort geplant</li>
              <li>Rückmeldung innerhalb von 24 Stunden</li>
              <li>Eigene Techniker aus Mannheim</li>
            </ul>
            <div id="final-actions" className={hero.ctaActions}>
              <a href="#anfrage" className={`${styles.primary} ${hero.ctaPrimary}`}>Beratung anfragen <span aria-hidden="true">↗</span></a>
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
