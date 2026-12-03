'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import styles from './page.module.css'

/* A silent, looping motion-graphics story over the office cutaway: the camera
   zooms to each security device, highlights it and pulls back out, with a short
   night sequence for the alarm. Everything runs in the page (no video file):
   one requestAnimationFrame loop moves the camera and fades the overlays, and
   it only runs while the scene is on screen. Overlay positions are in the
   image's own pixels (1536 x 1024), so they zoom with the photo. */

const W = 1536
const H = 1024
const LOOP = 23

// Device positions in the image.
const P = {
  reader: [667, 498],
  dome: [969, 182],
  pir: [465, 150],
  keypad: [1152, 418],
  staff: [1362, 415],
}

// Camera: [time s, focus x, focus y, zoom].
const CAMERA = [
  [0, 768, 512, 1],
  [1.6, 768, 512, 1],
  [3.0, 640, 520, 2.05],
  [5.6, 680, 500, 2.15],
  [7.0, 800, 430, 1.5],
  [9.8, 810, 420, 1.55],
  [11.2, 768, 512, 1.04],
  [12.0, 768, 512, 1.04],
  [13.2, 430, 420, 1.55],
  [15.4, 450, 410, 1.6],
  [16.8, 1270, 440, 1.95],
  [19.2, 1250, 440, 2.0],
  [20.6, 768, 512, 1],
  [LOOP, 768, 512, 1],
]

// Fades: [time, value] pairs.
const FADES = {
  cone: [[6.4, 0], [7.2, 1], [9.8, 1], [10.6, 0]],
  night: [[10.4, 0], [11.6, 1], [15.6, 1], [16.8, 0]],
  fan: [[12.8, 0], [13.6, 1], [15.4, 1], [16.0, 0]],
}

// Pulses: [time, device, colour].
const PULSES = [
  [3.3, 'reader', 'go'], [4.1, 'reader', 'go'],
  [7.2, 'dome', 'red'], [8.2, 'dome', 'red'],
  [11.8, 'keypad', 'red'],
  [13.8, 'pir', 'red'], [14.6, 'pir', 'red'],
  [17.4, 'staff', 'go'], [18.2, 'staff', 'go'],
  [21.0, 'reader', 'red'], [21.25, 'dome', 'red'], [21.5, 'pir', 'red'], [21.75, 'keypad', 'red'], [22.0, 'staff', 'red'],
]

const LABELS = [
  [3.1, 5.8, 'Zutritt', 'Tür öffnet nur mit Chip'],
  [7.0, 10.0, 'Video', 'Die Kamera sieht den Eingang'],
  [11.6, 15.6, 'Nachts', 'Alarm scharf, Bewegung erkannt'],
  [17.0, 19.6, 'Personal', 'Nur mit Berechtigung'],
  [20.8, 22.7, 'FT Sicherheitstechnik', 'Alles aus einer Hand'],
]

const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

function track(keys, t) {
  if (t <= keys[0][0]) return keys[0].slice(1)
  for (let i = 1; i < keys.length; i++) {
    const [t1] = keys[i]
    if (t <= t1) {
      const a = keys[i - 1], b = keys[i]
      const k = ease((t - a[0]) / (t1 - a[0]))
      return a.slice(1).map((v, j) => v + (b[j + 1] - v) * k)
    }
  }
  return keys[keys.length - 1].slice(1)
}

function camera(t) {
  const [fx, fy, z] = track(CAMERA, t)
  const tx = clamp(50 - (fx / W) * 100 * z, 100 - 100 * z, 0)
  const ty = clamp(50 - (fy / H) * 100 * z, 100 - 100 * z, 0)
  return `translate3d(${tx}%, ${ty}%, 0) scale(${z})`
}

export function ObjektStory() {
  const stage = useRef(null)
  const cam = useRef(null)
  const night = useRef(null)
  const cone = useRef(null)
  const fan = useRef(null)
  const rings = useRef([])
  const labels = useRef([])

  useEffect(() => {
    const el = stage.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let visible = false
    let clock = 0
    let last = 0

    const frame = now => {
      clock = (clock + Math.min(now - (last || now), 100) / 1000) % LOOP
      last = now
      const t = clock
      cam.current.style.transform = camera(t)
      night.current.style.opacity = track(FADES.night, t)[0] * 0.62
      const c = track(FADES.cone, t)[0]
      cone.current.style.opacity = c
      cone.current.setAttribute('transform', `rotate(${Math.sin(t * 1.6) * 5} ${P.dome[0]} ${P.dome[1]})`)
      const f = track(FADES.fan, t)[0]
      fan.current.style.opacity = f
      fan.current.setAttribute('transform', `rotate(${Math.sin(t * 2.1) * 6} ${P.pir[0]} ${P.pir[1]})`)
      PULSES.forEach(([t0], i) => {
        const ring = rings.current[i]
        const p = (t - t0) / 1.3
        if (p < 0 || p > 1) { ring.style.opacity = 0; return }
        ring.setAttribute('r', 8 + 58 * (1 - (1 - p) ** 3))
        ring.style.opacity = (1 - p) * 0.95
      })
      LABELS.forEach(([t0, t1], i) => {
        const node = labels.current[i]
        const inP = clamp((t - t0) / 0.45, 0, 1)
        const outP = clamp((t1 - t) / 0.35, 0, 1)
        const o = Math.min(ease(inP), ease(outP))
        node.style.opacity = o
        node.style.transform = `translate3d(0, ${(1 - o) * 12}px, 0)`
      })
      raf = requestAnimationFrame(frame)
    }
    const run = () => {
      cancelAnimationFrame(raf)
      if (visible && !document.hidden) { last = 0; raf = requestAnimationFrame(frame) }
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run() }, { threshold: 0.15 })
    observer.observe(el)
    document.addEventListener('visibilitychange', run)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      document.removeEventListener('visibilitychange', run)
    }
  }, [])

  return (
    <div ref={stage} className={styles.story} data-story>
      <div ref={cam} className={styles.storyCam}>
        <Image
          quality={90}
          src="/campaigns/gewerbe/objekt.webp"
          alt="Offenes Modell eines Büros mit Zutrittskontrolle an Eingang und Personaltür, Kamera über dem Empfang, Bewegungsmelder und Alarm-Bedienteil"
          width={W}
          height={H}
          sizes="(max-width: 767px) 200vw, 1200px"
        />
        <div ref={night} className={styles.storyNight} />
        <svg className={styles.storyFx} viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="story-cone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#eb0a16" stopOpacity=".55" />
              <stop offset="1" stopColor="#eb0a16" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="story-fan" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff2a36" stopOpacity=".7" />
              <stop offset="1" stopColor="#ff2a36" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon ref={cone} points={`${P.dome[0]},${P.dome[1] + 8} 470,800 905,775`} fill="url(#story-cone)" style={{ opacity: 0 }} />
          <polygon ref={fan} points={`${P.pir[0]},${P.pir[1] + 8} 150,640 610,660`} fill="url(#story-fan)" style={{ opacity: 0 }} />
          {PULSES.map(([, device, colour], i) => (
            <circle
              key={i}
              ref={n => { rings.current[i] = n }}
              cx={P[device][0]}
              cy={P[device][1]}
              r="8"
              className={colour === 'go' ? styles.storyRingGo : styles.storyRing}
              style={{ opacity: 0 }}
            />
          ))}
        </svg>
      </div>
      <div className={styles.storyLabels} aria-hidden="true">
        {LABELS.map(([, , kicker, text], i) => (
          <p key={kicker + i} ref={n => { labels.current[i] = n }} className={styles.storyLabel} style={{ opacity: 0 }}>
            <span>{kicker}</span>{text}
          </p>
        ))}
      </div>
    </div>
  )
}
