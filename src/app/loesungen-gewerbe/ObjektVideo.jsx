'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './page.module.css'

// Phones get the 9:16 cut, tablets and desktops the 16:9 cut.
const CUTS = {
  tall: { src: '/campaigns/gewerbe/objekt-demo-720.mp4', poster: '/campaigns/gewerbe/objekt-demo-poster.jpg' },
  wide: { src: '/campaigns/gewerbe/objekt-demo-1280.mp4', poster: '/campaigns/gewerbe/objekt-demo-poster-16x9-v2.jpg' },
}
const WIDE = '(min-width: 768px)'

/* The 29 s FT object demo. It stays still on its
   poster with a play button until the visitor taps it; only then is the video
   downloaded and started, with sound. A tap on the video pauses it, it pauses
   when scrolled away, and at the end it returns to the play button. */
export function ObjektVideo() {
  const section = useRef(null)
  const video = useRef(null)
  const [shown, setShown] = useState(false)
  const [state, setState] = useState('idle') // idle | playing | paused | ended
  const [muted, setMuted] = useState(false)
  const [cut, setCut] = useState(null) // decided after mount, so only one poster loads

  useEffect(() => {
    const mq = window.matchMedia(WIDE)
    const pick = () => setCut(c => (c && video.current?.getAttribute('src') ? c : mq.matches ? 'wide' : 'tall'))
    pick()
    mq.addEventListener('change', pick)
    return () => mq.removeEventListener('change', pick)
  }, [])

  useEffect(() => {
    const el = section.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setShown(true)
      else video.current?.pause()
    }, { threshold: 0.3 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  function play() {
    const v = video.current
    if (!v) return
    // Attach the source inside the tap, so the browser allows playback with sound.
    if (!v.getAttribute('src')) { v.src = CUTS[cut || 'tall'].src; v.load() }
    if (v.ended) v.currentTime = 0
    v.muted = muted
    v.play().catch(() => {
      // Some browsers still refuse sound: play muted and offer "Ton an".
      v.muted = true
      setMuted(true)
      v.play().catch(() => setState('paused'))
    })
  }

  function toggle() {
    const v = video.current
    if (!v) return
    if (state === 'playing') v.pause()
    else play()
  }

  function toggleSound(event) {
    event.stopPropagation()
    const next = !muted
    setMuted(next)
    if (video.current) video.current.muted = next
  }

  const playing = state === 'playing'
  return (
    <section ref={section} className={styles.demo} data-shown={shown || undefined} aria-labelledby="demo-heading">
      <p className={styles.demoKicker}>In 30 Sekunden erklärt</p>
      <h2 id="demo-heading">So schützen wir Ihr Objekt.</h2>
      <div className={styles.demoFrame} data-hides-contact data-state={state}>
        <video
          ref={video}
          className={styles.demoVideo}
          poster={cut ? CUTS[cut].poster : undefined}
          playsInline
          preload="none"
          onClick={toggle}
          onPlay={() => setState('playing')}
          onPause={e => setState(e.currentTarget.ended ? 'ended' : 'paused')}
          onEnded={() => setState('ended')}
          aria-label="Animation: wie FT Sicherheitstechnik ein Gewerbeobjekt absichert, von Zaun und Tor über Kameras und Sensoren bis zur Alarmierung aufs Handy"
        />
        {!playing && (
          <button type="button" className={styles.demoPlay} onClick={play} aria-label={state === 'ended' ? 'Video noch einmal abspielen' : 'Video abspielen'}>
            <span className={styles.demoPlayIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="30" height="30" focusable="false"><path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z" fill="currentColor" /></svg>
            </span>
            <span className={styles.demoPlayLabel}>{state === 'ended' ? 'Noch einmal ansehen' : state === 'paused' ? 'Weiter ansehen' : 'Video abspielen'} · 0:29</span>
          </button>
        )}
        {state !== 'idle' && (
          <button type="button" className={styles.demoSound} onClick={toggleSound} aria-pressed={!muted}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              {muted ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
            </svg>
            {muted ? 'Ton an' : 'Ton aus'}
          </button>
        )}
      </div>
      <a href="#anfrage" className={styles.demoLink}>Kostenlose Begehung anfragen <span aria-hidden="true">↗</span></a>
    </section>
  )
}
