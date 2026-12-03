import Image from 'next/image'
import Link from 'next/link'
import { jsonLd, breadcrumbJsonLd, site } from '@/lib/site'
import { GoogleLogo } from '@/components/GoogleLogo'
import { getAllPosts } from '@/lib/ratgeber-posts'
import styles from './page.module.css'
import { PostCard, tagFor, fmtStamp } from './PostCard'
import { RatgeberContact, PhoneIcon } from './RatgeberContact'
// The dark advice panel is the same one the Gewerbe landing pages close with.
import landing from '../loesungen-gewerbe/page.module.css'
import shared from '../videoueberwachung-gewerbe/page.module.css'

export const metadata = {
  title: 'Ratgeber Sicherheitstechnik',
  description:
    'Fachartikel zu Alarmanlagen, Videoüberwachung, Zutrittskontrolle, Brandschutz und Sicherheitstechnik im Rhein-Neckar-Raum.',
  alternates: { canonical: '/ratgeber' },
}

/* The Ratgeber overview, built like the nüll. blog overview: a centred
   intro, one curated article as a wide card, then every other article in a
   three-column grid, newest first. A consultation panel sits after the first
   six articles, so readers meet it before they scroll the whole archive. */

const FEATURED_SLUG = 'sicherheitskonzept-unternehmen-checkliste'
const FIRST_ROWS = 6

// Most recently published or updated first, so fresh work leads the page.
const byLatest = (a, b) => (b.updated || b.date).localeCompare(a.updated || a.date) || b.date.localeCompare(a.date)

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function PostGrid({ posts, priorityCount = 0 }) {
  return (
    <div className={styles.grid} data-rev-group>
      {posts.map((post, i) => (
        <div key={post.slug} data-rev>
          <PostCard post={post} priority={i < priorityCount} />
        </div>
      ))}
    </div>
  )
}

export default function Ratgeber() {
  const all = [...getAllPosts()].sort(byLatest)
  // The featured card is curated (the security-concept checklist); the rest run by latest publish or update.
  const featured = all.find((p) => p.slug === FEATURED_SLUG) || all[0]
  const rest = all.filter((p) => p !== featured)

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          breadcrumbJsonLd([
            { name: 'Startseite', href: '/' },
            { name: 'Ratgeber', href: '/ratgeber' },
          ])
        )}
      />

      <section className={styles.top}>
        <div className={styles.shell}>
          <header className={styles.intro}>
            <p className={styles.eyebrow}>Ratgeber</p>
            <h1 className={styles.title}>Sicherheit beginnt mit Wissen<span>.</span></h1>
            <p className={styles.lead}>
              Was wir über Einbruchschutz, Videoüberwachung, Zutrittskontrolle und Brandschutz wissen. Für Betriebe rund um Mannheim, verständlich erklärt.
            </p>
            <p className={styles.proof}>
              <span>{all.length} Fachartikel</span>
              <span className={styles.proofDot} aria-hidden="true" />
              <span className={styles.proofGoogle}><GoogleLogo size={16} />{site.rating.value.replace('.', ',')} bei Google</span>
              <span className={styles.proofDot} aria-hidden="true" />
              <span>Seit 2013 in Mannheim</span>
            </p>
          </header>

          {featured && (
            <Link href={featured.path} className={styles.featured}>
              <span className={styles.featuredImg}>
                <Image src={featured.image.src} alt="" width={featured.image.width} height={featured.image.height} sizes="(max-width: 1024px) 100vw, 720px" quality={90} priority />
              </span>
              <span className={styles.featuredBody}>
                <span className={styles.tag}>Empfohlen · {tagFor[featured.category] || featured.category}</span>
                <span className={styles.featuredTitle}>{featured.title}</span>
                <span className={styles.featuredText}>{featured.excerpt}</span>
                <span className={styles.cardMeta}>{fmtStamp(featured)} · {featured.readingMinutes} Min. Lesezeit</span>
                <span className={styles.featuredButton}>Artikel lesen <ArrowRight /></span>
              </span>
            </Link>
          )}

          <PostGrid posts={rest.slice(0, FIRST_ROWS)} priorityCount={3} />
        </div>
      </section>

      {/* Consultation after the first articles, before the archive. */}
      <section className={`${landing.page} ${styles.advice}`} aria-labelledby="advice-heading">
        <div className={styles.shell}>
          <div className={landing.ctaPanel}>
            <div className={`${landing.ctaVisual} ${styles.adviceVisual}`} aria-hidden="true">
              <Image src="/campaigns/gewerbe/hero-begehung.webp" alt="" width={1536} height={1024} quality={90} sizes="(max-width: 767px) 100vw, 760px" />
            </div>
            <div className={landing.ctaCopy}>
              <p className={landing.ctaKicker}>Kostenlose Begehung</p>
              <h2 id="advice-heading">Lieber gleich vor Ort klären?</h2>
              <ul className={landing.ctaList}>
                <li>Wir sehen uns Ihre Zugänge und Räume an</li>
                <li>Rückmeldung innerhalb von 24 Stunden</li>
                <li>Eigene Techniker aus Mannheim</li>
              </ul>
              <div className={landing.ctaActions}>
                <Link href="/kontakt" className={`${shared.primary} ${landing.ctaPrimary}`}>Beratung anfragen <span aria-hidden="true">↗</span></Link>
                <a href={site.phoneHref} className={landing.ctaCall}><PhoneIcon />{site.phone}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {rest.length > FIRST_ROWS && (
        <section className={styles.archive} aria-label="Weitere Artikel">
          <div className={styles.shell}>
            <PostGrid posts={rest.slice(FIRST_ROWS)} />
          </div>
        </section>
      )}

      <RatgeberContact />
    </div>
  )
}
