'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { site } from '@/lib/site'
import styles from './page.module.css'

/* Floating call/enquiry bar for phones. It is pinned with CSS (position:
   fixed) and only its visibility is decided here, so nothing moves it while
   the page scrolls. An earlier version repositioned it from scroll events to
   follow Safari's toolbar, which made it jitter on iPhone. */
export function MobileContact({ primaryLabel = 'Beratung anfragen' }) {
  const [portalRoot, setPortalRoot] = useState(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => setPortalRoot(document.body), [])

  useEffect(() => {
    const form = document.getElementById('anfrage')
    const hero = document.getElementById('hero-actions')
    const final = document.getElementById('final-actions')
    const footer = document.querySelector('footer')
    if (!portalRoot || !form || !hero || !final) return
    const viewport = window.visualViewport
    const mobile = window.matchMedia('(max-width: 767px)')
    let heroPassed = false
    let formVisible = false
    let finalVisible = false
    let footerVisible = false
    // Sections that need the whole screen (e.g. a video) carry data-hides-contact.
    const hiders = [...document.querySelectorAll('[data-hides-contact]')]
    const hidersVisible = new Set()

    // Hidden while the hero buttons, the form or the closing buttons are on
    // screen, while a field is being edited (keyboard open) and while zoomed in.
    const sync = () => {
      const editing = document.activeElement?.matches('input, textarea, select, [contenteditable="true"]')
      setVisible(mobile.matches && heroPassed && !formVisible && !finalVisible && !footerVisible && hidersVisible.size === 0 && !editing && (!viewport || viewport.scale <= 1.05))
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === hero) heroPassed = !entry.isIntersecting && entry.boundingClientRect.bottom <= 68
        if (entry.target === form) formVisible = entry.isIntersecting
        if (entry.target === final) finalVisible = entry.isIntersecting
        if (entry.target === footer) footerVisible = entry.isIntersecting
        if (hiders.includes(entry.target)) entry.isIntersecting ? hidersVisible.add(entry.target) : hidersVisible.delete(entry.target)
      }
      sync()
    }, { rootMargin: '-68px 0px 0px' })
    observer.observe(hero)
    observer.observe(form)
    observer.observe(final)
    if (footer) observer.observe(footer)
    hiders.forEach(el => observer.observe(el))
    viewport?.addEventListener('resize', sync)
    document.addEventListener('focusin', sync)
    document.addEventListener('focusout', sync)
    mobile.addEventListener('change', sync)
    sync()

    return () => {
      observer.disconnect()
      viewport?.removeEventListener('resize', sync)
      document.removeEventListener('focusin', sync)
      document.removeEventListener('focusout', sync)
      mobile.removeEventListener('change', sync)
    }
  }, [portalRoot])

  if (!portalRoot) return null
  return createPortal(
    <nav className={`${styles.page} ${styles.mobileContact}`} aria-label="Direkter Kontakt" data-visible={visible || undefined} inert={!visible}>
      <a href={site.phoneHref} className={styles.mobileCall}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
        </svg>
        Anrufen
      </a>
      <a className={`${styles.primary} ${styles.mobilePrimary}`} href="#anfrage">{primaryLabel} <span aria-hidden="true">↗</span></a>
    </nav>,
    portalRoot,
  )
}
