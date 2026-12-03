'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { FormPrivacyNotice } from '@/components/FormPrivacyNotice'
import { submitLead } from '@/lib/lead-submit'
import { site } from '@/lib/site'
import styles from './page.module.css'

export function InquiryForm({
  subject = 'Videoüberwachung für Gewerbe',
  formName = 'Landingpage Videoüberwachung Gewerbe',
  defaultMessage = 'Bitte beraten Sie mich zu einer passenden Videoüberwachung.',
  heading = 'Was möchten Sie absichern?',
  intro = 'Unser Team in Mannheim berät Sie persönlich.',
  /* Optional "Worum geht es?" choice for pages that cover several services.
     Links elsewhere on the page with data-topic="…" preselect it. */
  topics = null,
}) {
  const [state, setState] = useState('idle')
  const [topic, setTopic] = useState('')
  const [extraOpen, setExtraOpen] = useState(false)
  const extraId = useId()
  const submitting = useRef(false)
  const resultRef = useRef(null)

  // Links to the form glide there instead of jumping: an ease-in-out scroll
  // that takes longer for longer distances. A touch, wheel or key stops it.
  useEffect(() => {
    let frame = 0
    const stop = () => { cancelAnimationFrame(frame); frame = 0 }
    function glide(event) {
      const link = event.target.closest?.('a[href="#anfrage"]')
      const form = document.getElementById('anfrage')
      if (!link || !form || event.defaultPrevented || event.metaKey || event.ctrlKey) return
      event.preventDefault()
      const offset = parseFloat(getComputedStyle(form).scrollMarginTop) || 0
      const target = Math.max(0, form.getBoundingClientRect().top + window.scrollY - offset)
      const start = window.scrollY
      const distance = target - start
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(distance) < 4) {
        window.scrollTo({ top: target, behavior: 'instant' })
        return
      }
      const duration = Math.min(1400, Math.max(850, Math.abs(distance) * 0.7))
      const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
      let t0 = 0
      stop()
      const step = now => {
        if (!t0) t0 = now
        const progress = Math.min(1, (now - t0) / duration)
        window.scrollTo({ top: start + distance * ease(progress), behavior: 'instant' })
        frame = progress < 1 ? requestAnimationFrame(step) : 0
      }
      frame = requestAnimationFrame(step)
    }
    const interrupt = () => frame && stop()
    document.addEventListener('click', glide)
    window.addEventListener('wheel', interrupt, { passive: true })
    window.addEventListener('touchstart', interrupt, { passive: true })
    window.addEventListener('keydown', interrupt)
    return () => {
      stop()
      document.removeEventListener('click', glide)
      window.removeEventListener('wheel', interrupt)
      window.removeEventListener('touchstart', interrupt)
      window.removeEventListener('keydown', interrupt)
    }
  }, [])

  useEffect(() => {
    if (!topics) return
    function pickTopic(event) {
      const link = event.target.closest?.('a[data-topic]')
      if (link && topics.includes(link.dataset.topic)) setTopic(link.dataset.topic)
    }
    document.addEventListener('click', pickTopic)
    return () => document.removeEventListener('click', pickTopic)
  }, [topics])

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting.current) return
    const data = new FormData(event.currentTarget)
    const required = ['company', 'name', 'email']
    for (const name of required) {
      const field = event.currentTarget.elements.namedItem(name)
      field.setCustomValidity(String(data.get(name) || '').trim() ? '' : 'Bitte füllen Sie dieses Feld aus.')
      if (!field.reportValidity()) return
    }
    submitting.current = true
    setState('sending')
    const chosenTopic = topics ? String(data.get('topic') || '').trim() : ''
    const leadSubject = chosenTopic ? `${subject}: ${chosenTopic}` : subject
    try {
      await submitLead({
        fullName: String(data.get('name')).trim(),
        email: String(data.get('email')).trim(),
        phone: String(data.get('phone') || '').trim(),
        subject: leadSubject,
        customerType: 'Gewerbekunde',
        formName,
        message: [
          `Beratungsanfrage: ${leadSubject}`,
          `Firma: ${String(data.get('company')).trim()}`,
          `Objekt: ${data.get('property') || 'Noch offen'}`,
          `PLZ / Ort: ${String(data.get('location') || '').trim() || 'Noch offen'}`,
          `Anliegen: ${String(data.get('message') || '').trim() || defaultMessage}`,
        ].join('\n'),
      })
      setState('success')
      requestAnimationFrame(() => resultRef.current?.focus())
    } catch {
      setState('error')
    } finally {
      submitting.current = false
    }
  }

  return (
    <section id="anfrage" className={styles.formPanel} aria-labelledby="inquiry-heading" tabIndex={-1}>
      {state === 'success' ? (
        <div ref={resultRef} tabIndex={-1} role="status" className={styles.success}>
          <span className={styles.successMark} aria-hidden="true">✓</span>
          <h2 id="inquiry-heading">Ihre Anfrage ist angekommen.</h2>
          <p>Vielen Dank! Wir melden uns bei Ihnen, um Ihr Objekt und die nächsten Schritte zu besprechen.</p>
          <p>Sie möchten direkt mit uns sprechen?</p>
          <a href={site.phoneHref}>{site.phone}</a>
        </div>
      ) : (
        <>
          <h2 id="inquiry-heading">{heading}</h2>
          <p className={styles.formIntro}>{intro}</p>
          <form onSubmit={handleSubmit} aria-busy={state === 'sending'}>
            <fieldset disabled={state === 'sending'} className={styles.fields}>
              {topics && (
                <label>Worum geht es? <span className={styles.optional}>(optional)</span>
                  <select name="topic" value={topic} onChange={e => setTopic(e.target.value)}>
                    <option value="">Bitte auswählen</option>
                    {topics.map(t => <option key={t}>{t}</option>)}
                  </select>
                </label>
              )}
              <label>Firmenname <span>*</span><input name="company" autoComplete="organization" maxLength={160} required onInput={e => e.target.setCustomValidity('')} /></label>
              <label>Ansprechpartner <span>*</span><input name="name" autoComplete="name" maxLength={160} required onInput={e => e.target.setCustomValidity('')} /></label>
              <label>E-Mail <span>*</span><input name="email" type="email" autoComplete="email" maxLength={254} required onInput={e => e.target.setCustomValidity('')} /></label>
              <label>Telefon <span className={styles.optional}>(optional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={80} /></label>
              {/* A button and an animated panel rather than <details>: Safari cannot
                  animate a details element opening, so it would drop open instantly. */}
              <div className={styles.extraFields} data-open={extraOpen || undefined}>
                <button type="button" className={styles.extraToggle} aria-expanded={extraOpen} aria-controls={extraId} onClick={() => setExtraOpen(open => !open)}>
                  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  Objektdetails ergänzen <span>(optional)</span>
                </button>
                <div id={extraId} className={styles.extraBody} inert={!extraOpen}>
                  <div className={styles.extraInner}>
                    <div className={styles.extraContent}>
                <label>Art des Objekts<select name="property" defaultValue=""><option value="">Bitte auswählen</option><option>Lager / Logistik</option><option>Einzelhandel</option><option>Büro / Praxis</option><option>Industrie / Betriebsgelände</option><option>Anderes Gewerbeobjekt</option></select></label>
                <label>PLZ / Ort<input name="location" autoComplete="address-level2" maxLength={160} /></label>
                <label>Was ist Ihnen wichtig?<textarea name="message" rows={3} maxLength={2500} /></label>
                    </div>
                  </div>
                </div>
              </div>
            </fieldset>
            <FormPrivacyNotice />
            {state === 'error' && <p role="alert" className={styles.error}>Das Senden hat nicht geklappt. Ihre Angaben bleiben erhalten. Bitte versuchen Sie es erneut oder rufen Sie uns unter <a href={site.phoneHref}>{site.phone}</a> an.</p>}
            <button type="submit" className={styles.primary} disabled={state === 'sending'}>{state === 'sending' ? 'Anfrage wird gesendet…' : 'Beratung anfragen'}<span aria-hidden="true">↗</span></button>
            <p className={styles.formNote}>Unverbindliche Anfrage. Kein Kaufabschluss.</p>
          </form>
        </>
      )}
    </section>
  )
}
