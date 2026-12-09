import Link from 'next/link'
import styles from './ServiceGuide.module.css'

/* Text block for the business service pages: names the service and the city
   in plain text (the pages are otherwise mostly pictures) and links the
   Ratgeber posts on the same topic, so Google treats the service page as the
   page for "<Leistung> Mannheim" and the posts as supporting it. */
export function ServiceGuide({ id, eyebrow, heading, items, guides, guidesLabel, className = '' }) {
  return (
    <section className={`${styles.guide} ${className}`} aria-labelledby={id}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 id={id}>{heading}</h2>
      <div className={styles.layout}>
        <dl className={styles.items}>
          {items.map((item) => (
            <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>
          ))}
        </dl>
        <nav className={styles.links} aria-label={guidesLabel}>
          <p>Mehr im Ratgeber</p>
          <ul>
            {guides.map((g) => (
              <li key={g.href}><Link href={g.href}>{g.label} <span aria-hidden="true">→</span></Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
