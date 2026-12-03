import { CtaFlatlay } from '@/components/ui'
import { site } from '@/lib/site'
import { CtaAnfrageForm } from '../CtaAnfrageForm'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import styles from './ratgeber-contact.module.css'

/* "Lieber direkt sprechen?": the closing contact block of the Ratgeber
   overview and every article, with the two-step enquiry form beside it. */

export function PhoneIcon({ size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  )
}

export function RatgeberContact() {
  return (
    <section id="kontakt" className={styles.direct} aria-labelledby="direct-heading">
      <div className={styles.grid}>
        <div>
          <p className={styles.eyebrow}>Lieber direkt sprechen?</p>
          <h2 id="direct-heading" className={styles.title}>Schreiben Sie uns, was Ihr Betrieb braucht<span>.</span></h2>
          <p className={styles.text}>Kostenlos und unverbindlich. Sie bekommen eine ehrliche Einschätzung, welche Technik zu Ihrem Objekt passt, und eine Antwort innerhalb von 24 Stunden.</p>
          <div className={styles.actions}>
            <a href={site.phoneHref} className={styles.call}><PhoneIcon />{site.phone}</a>
            <WhatsAppButton />
          </div>
        </div>
        <CtaAnfrageForm />
      </div>
      <CtaFlatlay />
    </section>
  )
}
