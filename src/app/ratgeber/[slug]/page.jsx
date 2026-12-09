import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { site, jsonLd } from '@/lib/site'
import { blogJsonLd, getPostBySlug, getPostSlugs, getRelatedPosts, headingId } from '@/lib/ratgeber-posts'
import { ReadingProgress } from '../ReadingProgress'
import { PostCard, tagFor, fmtStamp } from '../PostCard'
import { RatgeberContact, PhoneIcon } from '../RatgeberContact'
import { TocSide, TocFold } from './Toc'
import styles from './article.module.css'

/* One Ratgeber article, laid out like a nüll. blog article: back link, tag,
   large title, lead and meta line; a wide cover; then a 700px text column with
   the contents list and contact cards sticky beside it. After the text: a
   contact band, the FAQ as an accordion, a closing band with the matching
   service, three more articles and the enquiry form. */

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    /* The content packages ship a `title_tag` already written to fit a SERP
       (≤60 chars). Appending the brand on top of it only truncates it, so
       the value is used exactly as authored. */
    title: { absolute: post.titleTag },
    description: post.description,
    alternates: { canonical: post.path },
    openGraph: {
      title: post.titleTag,
      description: post.description,
      url: post.url,
      type: 'article',
      images: [{ url: post.image.src, alt: post.image.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.titleTag,
      description: post.description,
      images: [post.image.src],
    },
  }
}

function inline(text) {
  const parts = []
  const re = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g
  let last = 0
  let match
  while ((match = re.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    const token = match[0]
    if (token.startsWith('**')) {
      parts.push(<strong key={parts.length}>{token.slice(2, -2)}</strong>)
    } else if (token.startsWith('*')) {
      parts.push(<em key={parts.length}>{token.slice(1, -1)}</em>)
    } else if (token.startsWith('`')) {
      parts.push(<code key={parts.length}>{token.slice(1, -1)}</code>)
    } else {
      const [, label, href] = token.match(/\[([^\]]+)\]\(([^)]+)\)/)
      const external = href.startsWith('http')
      parts.push(
        <Link key={parts.length} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
          {label}
        </Link>
      )
    }
    last = re.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

const plain = (text) => inline(text.replace(/\*\*/g, ''))

/* Tables: a ringed table on wider screens. On phones, tables with three or
   more columns become one card per row, because a sideways-scrolling table
   hides whole columns without saying so. */
function Table({ lines }) {
  const rows = lines
    .filter((line) => !/^\|\s*-/.test(line))
    .map((line) => line.split('|').slice(1, -1).map((cell) => cell.trim()))
  const [head, ...body] = rows
  const cards = head.length >= 3
  return (
    <>
      {cards && (
        <div className={styles.tableCards}>
          {body.map((row, i) => (
            <div key={i} className={styles.tableCard}>
              <p>{plain(row[0] || '')}</p>
              <dl>
                {row.slice(1).map((cell, j) => (
                  <div key={j}>
                    <dt>{plain(head[j + 1] || '')}</dt>
                    <dd>{plain(cell)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      )}
      <div className={`${styles.tableWrap} ${cards ? styles.tableWide : ''}`}>
        <table>
          <thead>
            <tr>{head.map((cell, i) => <th key={i}>{inline(cell)}</th>)}</tr>
          </thead>
          <tbody>
            {body.map((row, i) => (
              <tr key={i}>{row.map((cell, j) => <td key={j}>{inline(cell)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

function renderBlocks(markdown, service) {
  const lines = markdown.split('\n')
  const blocks = []
  let firstParagraph = true
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i += 1
      continue
    }

    if (line.trim() === '[[cta]]') {
      blocks.push(<InlineCta key={blocks.length} service={service} />)
      i += 1
      continue
    }

    if (line.startsWith('[SCENE:')) {
      const [img, tone, kicker, title, text] = line.replace(/^\[SCENE:\s*/, '').replace(/\]\s*$/, '').split('|').map((x) => x.trim())
      blocks.push(<Scene key={blocks.length} img={img} dark={tone === 'dunkel'} kicker={kicker} title={title} text={text} />)
      i += 1
      continue
    }

    if (line.startsWith('## ')) {
      blocks.push(<h2 key={blocks.length} id={headingId(line.slice(3))}>{inline(line.slice(3))}</h2>)
      i += 1
      continue
    }

    if (line.startsWith('### ')) {
      blocks.push(<h3 key={blocks.length}>{inline(line.slice(4))}</h3>)
      i += 1
      continue
    }

    if (line.startsWith('> ')) {
      const quote = []
      while (lines[i]?.startsWith('> ')) {
        quote.push(lines[i].slice(2))
        i += 1
      }
      blocks.push(<blockquote key={blocks.length}>{quote.map((q) => <p key={q}>{inline(q)}</p>)}</blockquote>)
      continue
    }

    if (line.startsWith('|')) {
      const table = []
      while (lines[i]?.startsWith('|')) {
        table.push(lines[i])
        i += 1
      }
      blocks.push(<Table key={blocks.length} lines={table} />)
      continue
    }

    if (/^- \[[ x]\] /.test(line)) {
      const items = []
      while (/^- \[[ x]\] /.test(lines[i] || '')) {
        items.push(lines[i].replace(/^- \[[ x]\] /, ''))
        i += 1
      }
      blocks.push(<ul key={blocks.length} className={styles.checklist}>{items.map((item) => <li key={item}>{inline(item)}</li>)}</ul>)
      continue
    }

    if (/^- /.test(line)) {
      const items = []
      while (/^- /.test(lines[i] || '')) {
        items.push(lines[i].replace(/^- /, ''))
        i += 1
      }
      blocks.push(<ul key={blocks.length} className={styles.bullets}>{items.map((item) => <li key={item}>{inline(item)}</li>)}</ul>)
      continue
    }

    if (/^\d+\. /.test(line)) {
      const items = []
      while (/^\d+\. /.test(lines[i] || '')) {
        items.push(lines[i].replace(/^\d+\. /, ''))
        i += 1
      }
      blocks.push(
        <ol key={blocks.length} className={styles.steps}>
          {items.map((item, n) => <li key={item}><span aria-hidden="true">{n + 1}</span><div>{inline(item)}</div></li>)}
        </ol>
      )
      continue
    }

    const para = []
    while (
      lines[i] &&
      !lines[i].startsWith('## ') &&
      !lines[i].startsWith('### ') &&
      !lines[i].startsWith('> ') &&
      !lines[i].startsWith('|') &&
      lines[i].trim() !== '[[cta]]' &&
      !lines[i].startsWith('[SCENE:') &&
      !/^- /.test(lines[i]) &&
      !/^\d+\. /.test(lines[i])
    ) {
      para.push(lines[i])
      i += 1
    }
    blocks.push(<p key={blocks.length} className={firstParagraph ? styles.firstP : undefined}>{inline(para.join(' '))}</p>)
    firstParagraph = false
  }

  return blocks
}

/* Where each topic's reader should go next: the matching service page. */
const ctaByCategory = {
  'Alarmanlagen & Einbruchschutz': {
    title: 'Alarmanlage für Ihren Betrieb planen lassen',
    text: 'Wir sehen uns Ihr Objekt an, legen Meldergruppen und Alarmweg fest und nennen Ihnen danach einen verbindlichen Preis.',
    href: '/alarmanlagen-gewerbe',
    label: 'Alarmanlagen für Gewerbe in Mannheim',
    kicker: 'Alarmanlagen',
  },
  'Videoüberwachung': {
    title: 'Kamerapunkte für Ihr Gelände planen lassen',
    text: 'Wir prüfen Blickwinkel, Licht und Speicherung vor Ort und planen nur die Kameras, die Ihr Objekt wirklich braucht.',
    href: '/videoueberwachung-gewerbe',
    label: 'Videoüberwachung für Firmen in Mannheim',
    kicker: 'Videoüberwachung',
  },
  'Zutrittskontrolle': {
    title: 'Zutritt und Zeiterfassung sauber lösen',
    text: 'Wir planen Türen, Berechtigungen und Terminals so, dass sie zu Ihren Abläufen und zum Datenschutz passen.',
    href: '/zutrittskontrolle-gewerbe',
    label: 'Zutrittskontrolle für Firmen in Mannheim',
    kicker: 'Zutrittskontrolle',
  },
  /* No dedicated fire page exists yet, so the link lands on the Brandwarnung
     card of the Gewerbe page (id set in loesungen-gewerbe/page.jsx). The copy
     stays within what the site states: Brandwarnanlagen nach DIN VDE, regular
     maintenance and documentation for the insurer. */
  'Brandschutz': {
    title: 'Brandwarnanlage planen, warten und prüfen lassen',
    text: 'Wir klären, welche Technik Ihr Objekt braucht, warten Ihre Brandwarnanlage regelmäßig und dokumentieren die Ergebnisse für Ihre Versicherung.',
    href: '/loesungen-gewerbe#brandwarnung',
    label: 'Brandwarnung für Gewerbe',
    kicker: 'Brandschutz',
  },
}
const defaultCta = {
  title: 'Sicherheitskonzept für Ihren Betrieb',
  text: 'Eine Begehung zeigt, wo Ihr Objekt wirklich verwundbar ist und welche Technik sich lohnt.',
  href: '/loesungen-gewerbe',
  label: 'Lösungen für Gewerbe',
  kicker: 'Sicherheitstechnik',
}

function ArrowRight({ size = 15 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function ArrowLeft() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M11 18l-6-6 6-6" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false" fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.89.9-2.99-.2-.31a8.2 8.2 0 1 1 6.85 3.74Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31 2.77 2.77 0 0 0-.86 2.06 4.8 4.8 0 0 0 1 2.56 11 11 0 0 0 4.2 3.71c1.56.67 2.17.73 2.95.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  )
}

function ContactButtons({ dark = false }) {
  return (
    <div className={styles.buttons}>
      <a href="#kontakt" className={`${styles.btn} ${styles.btnRed}`}>Anfrage starten <ArrowRight /></a>
      <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnWa}`}><WhatsAppIcon /> WhatsApp</a>
      <a href={site.phoneHref} className={`${styles.btn} ${dark ? styles.btnLight : styles.btnDark}`}><PhoneIcon size={15} /> Anrufen</a>
    </div>
  )
}

/* Editorial panel, as on the nüll. blog: a textured light or dark ground, a
   cut-out object breaking out of the frame and the section's point in one
   line. Written in the package as
   [SCENE: /ratgeber/scenes/x.webp | hell|dunkel | Kicker | Takeaway. | One or two sentences.] */
function Scene({ img, dark, kicker, title, text }) {
  return (
    <figure className={`${styles.scene} ${dark ? styles.sceneDark : styles.sceneLight}`}>
      <div className={styles.sceneGrid}>
        <figcaption className={styles.sceneCopy}>
          <span className={styles.sceneKicker}>{kicker}</span>
          <span className={styles.sceneTitle}>{title}</span>
          {text && <span className={styles.sceneText}>{inline(text)}</span>}
        </figcaption>
        <div className={styles.sceneArt}>
          <Image src={img} alt="" width={700} height={700} sizes="(max-width: 639px) 58vw, 280px" quality={90} />
        </div>
      </div>
    </figure>
  )
}

function InlineCta({ service }) {
  return (
    <aside className={styles.inlineCta} aria-label="Beratung">
      <p className={styles.inlineKicker}>{service.kicker} · Kostenlose Begehung</p>
      <p className={styles.inlineTitle}>{service.title}</p>
      <p className={styles.inlineText}>{service.text}</p>
      <div className={styles.inlineActions}>
        <a href="#kontakt" className={styles.inlineButton}>Beratung anfragen <ArrowRight /></a>
        <Link href={service.href} className={styles.inlineLink}>{service.label} ansehen</Link>
      </div>
      <p className={styles.inlineMeta}>
        <a href={site.phoneHref}>{site.phone}</a>
        <span>Mo–Fr 8–17 Uhr · Umkreis 50 km um Mannheim</span>
      </p>
    </aside>
  )
}

/* The FAQ renders as an accordion after the body, so its markdown section
   (from "## Häufige Fragen" to the next H2 or the end) is cut out here. */
function withoutFaq(markdown) {
  return markdown.replace(/\n## Häufige Fragen[^\n]*\n[\s\S]*?(?=\n## |$)/, '\n')
}

// Cut-outs around the closing band (desktop) and in a row above it (phones).
const bandArt = [
  { src: '/campaigns/alarm-gewerbe/a-hub.webp', w: 560, h: 422, cls: 'artA' },
  { src: '/campaigns/video-gewerbe/v-app.webp', w: 700, h: 660, cls: 'artB' },
  { src: '/campaigns/access-gewerbe/z-reader.webp', w: 700, h: 589, cls: 'artC' },
  { src: '/campaigns/gewerbe/wasserturm.webp', w: 700, h: 693, cls: 'artD' },
]

export default async function RatgeberPost({ params }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()
  const related = getRelatedPosts(post)
  const bodyMarkdown = withoutFaq(post.markdown)
  const service = ctaByCategory[post.category] || defaultCta
  const toc = [...post.toc, ...(post.faqs.length ? [{ id: 'faq', label: 'Häufige Fragen' }] : [])]

  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(blogJsonLd(post))} />
      <ReadingProgress />

      <article>
        <header className={styles.header}>
          <Link href="/ratgeber" className={styles.back}><ArrowLeft /> Alle Artikel</Link>
          <p className={styles.tag}>{tagFor[post.category] || post.category}</p>
          <h1 className={styles.title}>{post.title}</h1>
          {post.description && <p className={styles.lead}>{post.description}</p>}
          <p className={styles.meta}>
            <span>Von <b>{post.author}</b></span>
            <span className={styles.dot} aria-hidden="true" />
            <span>{fmtStamp(post)}</span>
            <span className={styles.dot} aria-hidden="true" />
            <span>{post.readingMinutes} Min. Lesezeit</span>
          </p>
        </header>

        {/* The LCP element on every article: preloaded, with intrinsic
            width/height so the box is reserved before the file lands. */}
        <div className={styles.cover}>
          <Image src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} sizes="(max-width: 1100px) 100vw, 1036px" quality={90} priority />
        </div>

        <div className={styles.layout}>
          <div className={styles.main}>
            {toc.length > 2 && <TocFold items={toc} />}

            {post.summary && (
              <div className={styles.summary}>
                <p className={styles.summaryLabel}>Kurz gesagt</p>
                <p className={styles.summaryText}>{inline(post.summary)}</p>
              </div>
            )}

            <div className={styles.body}>{renderBlocks(bodyMarkdown, service)}</div>

            <aside className={styles.band} aria-label="Direkt Kontakt aufnehmen">
              <p className={styles.kicker}>Lieber direkt sprechen?</p>
              <p className={styles.bandTitle}>Schreiben Sie uns, was Ihr Betrieb braucht.</p>
              <p className={styles.bandText}>Kostenlos und unverbindlich. Sie bekommen eine ehrliche Einschätzung und eine Antwort innerhalb von 24 Stunden.</p>
              <ContactButtons />
            </aside>

            {post.faqs.length > 0 && (
              <section className={styles.faq} id="faq" aria-labelledby="faq-title">
                <h2 id="faq-title">Häufige Fragen</h2>
                <div className={styles.faqList}>
                  {post.faqs.map((faq, i) => (
                    <details key={faq.q} open={i === 0}>
                      <summary>
                        <span>{faq.q}</span>
                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                      </summary>
                      <p>{faq.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <section className={styles.about} aria-label="Über FT Sicherheitstechnik">
              <p className={styles.kicker}>Über den Autor</p>
              <p className={styles.aboutTitle}>FT Sicherheitstechnik, Mannheim</p>
              <p className={styles.aboutText}>
                Gegründet 2013 von {site.founder}, der seine erste Kamerainstallation schon 2008 umgesetzt hat. Wir planen, installieren und warten
                Alarmanlagen, Videoüberwachung, Zutrittskontrolle und Brandwarntechnik für Betriebe im Umkreis von 50 km um Mannheim. Unsere Kameras
                und Rekorder entwickeln wir seit 2015 unter der eigenen Marke FTronics.
              </p>
              <Link href="/ueber-uns" className={styles.aboutLink}>Mehr über uns</Link>
            </section>
          </div>

          {/* Desktop: contents and the contact cards stay in view. */}
          <aside className={styles.side}>
            <div className={styles.sticky}>
              {toc.length > 0 && <TocSide items={toc} />}
              <div className={styles.sideRed}>
                <p className={styles.sideRedLabel}>Kostenlos</p>
                <p className={styles.sideRedTitle}>Begehung vor Ort im Umkreis von 50 km.</p>
                <a href="#kontakt" className={styles.sideRedButton}>Beratung anfragen <ArrowRight /></a>
              </div>
              <div className={styles.sideGrey}>
                <p className={styles.kicker}>{service.kicker}</p>
                <p className={styles.sideGreyText}>{service.text}</p>
                <p className={styles.sideLinks}>
                  <a href="#kontakt" className={styles.sideLinkRed}>Anfrage starten</a>
                  <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                  <a href={site.phoneHref}>{site.phone}</a>
                </p>
                <Link href={service.href} className={styles.sideService}>{service.label} ansehen</Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* End of article: an open band with the FT logo as a faint watermark and
          the strip cut-outs around it. */}
      <section className={styles.end} aria-label={`${service.label} mit FT Sicherheitstechnik`}>
        <span className={styles.watermark} aria-hidden="true"><Image src="/logo-black.webp" alt="" width={800} height={164} sizes="(max-width: 767px) 92vw, 1100px" quality={90} /></span>
        {bandArt.map((a) => (
          <Image key={a.src} src={a.src} alt="" width={a.w} height={a.h} sizes="240px" quality={90} className={`${styles.art} ${styles[a.cls]}`} aria-hidden="true" />
        ))}
        <div className={styles.endInner}>
          <div className={styles.artRow} aria-hidden="true">
            {bandArt.slice(0, 3).map((a) => <Image key={a.src} src={a.src} alt="" width={a.w} height={a.h} sizes="96px" quality={90} />)}
          </div>
          <p className={styles.kicker}>{service.kicker} mit FT Sicherheitstechnik</p>
          <p className={styles.endTitle}>Wollen Sie das für Ihren Betrieb<span>?</span></p>
          <p className={styles.endText}>{service.text}</p>
          <div className={styles.endButtons}><ContactButtons /></div>
          <Link href={service.href} className={styles.endLink}>Mehr zu {service.label}</Link>
        </div>
      </section>

      {related.length > 0 && (
        <section className={styles.related} aria-labelledby="related-title">
          <div className={styles.relatedInner}>
            <div className={styles.relatedHead}>
              <h2 id="related-title">Weiterlesen<span>.</span></h2>
              <Link href="/ratgeber" className={styles.relatedAll}>Alle Artikel</Link>
            </div>
            <div className={styles.relatedGrid}>
              {related.map((r) => <div key={r.slug}><PostCard post={r} /></div>)}
            </div>
          </div>
        </section>
      )}

      <RatgeberContact />

      <div className="ft-article-mobilebar" aria-label="Schnellkontakt">
        <a href={site.phoneHref}>Anrufen</a>
        <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href="#kontakt">Anfrage</a>
      </div>
    </div>
  )
}
