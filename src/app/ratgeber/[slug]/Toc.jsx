'use client'

import { useEffect, useState } from 'react'
import styles from './article.module.css'

/* Contents list. Desktop: a sticky list beside the text that marks the
   section in view. Phones and tablets: one button that folds the list open. */

function useActive(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const nodes = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!nodes.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-15% 0px -70% 0px' }
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [ids])
  return active
}

export function TocSide({ items }) {
  const active = useActive(items.map((i) => i.id))
  return (
    <nav aria-label="Inhalt">
      <p className={styles.sideLabel}>Inhalt</p>
      <ol className={styles.tocList}>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined} className={active === item.id ? styles.tocActive : undefined}>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function TocFold({ items }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={styles.fold}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className={styles.foldButton}>
        <span>Inhalt <span className={styles.foldCount}>· {items.length} Abschnitte</span></span>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={open ? styles.foldChevronOpen : styles.foldChevron}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ol className={styles.foldList}>
          {items.map((item, i) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={() => setOpen(false)}>
                <span>{i + 1}</span>{item.label}
              </a>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
