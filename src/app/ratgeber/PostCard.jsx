import Image from 'next/image'
import Link from 'next/link'
import styles from './post-card.module.css'

/* One Ratgeber article as a card, as on the nüll. blog: photo, category tag,
   title with an arrow, three lines of summary, date and reading time.
   Used on the overview and under each article. */

// Short category labels for the card tag.
export const tagFor = {
  'Alarmanlagen & Einbruchschutz': 'Alarmanlagen',
  'Videoüberwachung': 'Videoüberwachung',
  'Zutrittskontrolle': 'Zutrittskontrolle',
  'Brandschutz': 'Brandschutz',
  'Recht & Datenschutz': 'Recht & Datenschutz',
  'Sicherheitstechnik': 'Sicherheitstechnik',
}

const dateFormat = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })
export const fmtDate = (iso) => (iso ? dateFormat.format(new Date(`${iso}T12:00:00`)) : '')
// Updated articles say so; new ones show their publish date.
export const fmtStamp = (post) =>
  post.updated && post.updated !== post.date ? `Aktualisiert ${fmtDate(post.updated)}` : fmtDate(post.date)

export function ArrowUpRight({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export function PostCard({ post, priority = false }) {
  return (
    <Link href={post.path} className={styles.card}>
      <span className={styles.img}>
        <Image src={post.image.src} alt="" width={post.image.width} height={post.image.height} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px" quality={90} priority={priority} />
      </span>
      <span className={styles.tag}>{tagFor[post.category] || post.category}</span>
      <span className={styles.head}>
        <span className={styles.title}>{post.title}</span>
        <span className={styles.arrow}><ArrowUpRight /></span>
      </span>
      <span className={styles.text}>{post.excerpt}</span>
      <span className={styles.meta}>{fmtStamp(post)} · {post.readingMinutes} Min. Lesezeit</span>
    </Link>
  )
}
