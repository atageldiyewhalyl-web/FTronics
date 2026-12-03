'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { site, legalLinks } from '@/lib/site'
import { campaignRoutes } from '@/lib/campaigns'
import { PrivacySettingsButton } from './PrivacySettingsButton'
import styles from './campaign-footer.module.css'

/* Slim footer for the ad landing pages: brand, direct contact and the legal
   links, without the main site's navigation. */
export function CampaignFooter({ children }) {
  const pathname = usePathname()
  if (!campaignRoutes.includes(pathname)) return children
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link href="/" aria-label="FT Sicherheitstechnik: zur Startseite">
            <Image quality={90} src="/logo-black.webp" alt="FT Sicherheitstechnik" width={800} height={164} sizes="170px" className={styles.logo} />
          </Link>
          <p>Sicherheitstechnik für Betriebe in Mannheim und Rhein-Neckar. Seit 2013.</p>
        </div>
        <div className={styles.contact}>
          <h2 className={styles.heading}>Kontakt</h2>
          <address>{site.street}<br />{site.postalCode} {site.city}</address>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <nav aria-label="Rechtliches" className={styles.legal}>
          <h2 className={styles.heading}>Rechtliches</h2>
          <div className={styles.legalLinks}>
            {legalLinks.map(link => <Link href={link.href} key={link.href}>{link.label}</Link>)}
            <PrivacySettingsButton />
          </div>
        </nav>
        <p className={styles.copy}>© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  )
}
