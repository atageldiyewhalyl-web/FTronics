'use client'

import { useEffect, useId, useRef } from 'react'
import Image from 'next/image'
import styles from './story-scene.module.css'

/* A silent, looping motion-graphics story over one image: the camera zooms to
   devices, highlights them with pulse rings and field-of-view cones, and pulls
   back out. It runs in the page (no video file): one requestAnimationFrame
   loop moves the camera and fades the overlays, only while the scene is on
   screen, and not at all for visitors who prefer reduced motion.

   All positions are in the image's own pixels, so overlays zoom with it.
   - camera: [time, focusX, focusY, zoom] keyframes, eased between
   - cones:  { points, origin: [x, y], fade: [[time, opacity]...], sweep: degrees }
   - night:  optional [[time, amount]...] that darkens the scene
   - pulses: [time, [x, y], 'red' | 'go']
   - labels: [start, end, kicker, text] */

const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

function track(keys, t) {
  if (t <= keys[0][0]) return keys[0].slice(1)
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const a = keys[i - 1], b = keys[i]
      const k = ease((t - a[0]) / (b[0] - a[0]))
      return a.slice(1).map((v, j) => v + (b[j + 1] - v) * k)
    }
  }
  return keys[keys.length - 1].slice(1)
}

export function StoryScene({ src, alt, width, height, loop, camera, cones = [], night, pulses = [], labels = [], sizes, quality = 90, className = '' }) {
  const stage = useRef(null)
  // Unique gradient id per scene; several scenes can share a page.
  const gid = 'cone' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cam = useRef(null)
  const shade = useRef(null)
  const coneRefs = useRef([])
  const rings = useRef([])
  const labelRefs = useRef([])

  useEffect(() => {
    const el = stage.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0, visible = false, clock = 0, last = 0

    const frame = now => {
      clock = (clock + Math.min(now - (last || now), 100) / 1000) % loop
      last = now
      const t = clock
      const [fx, fy, z] = track(camera, t)
      const tx = clamp(50 - (fx / width) * 100 * z, 100 - 100 * z, 0)
      const ty = clamp(50 - (fy / height) * 100 * z, 100 - 100 * z, 0)
      cam.current.style.transform = `translate3d(${tx}%, ${ty}%, 0) scale(${z})`
      if (night && shade.current) shade.current.style.opacity = track(night, t)[0] * 0.62
      cones.forEach((c, i) => {
        const node = coneRefs.current[i]
        node.style.opacity = track(c.fade, t)[0]
        if (c.sweep) node.setAttribute('transform', `rotate(${Math.sin(t * 1.7 + i) * c.sweep} ${c.origin[0]} ${c.origin[1]})`)
      })
      pulses.forEach(([t0], i) => {
        const ring = rings.current[i]
        const p = (t - t0) / 1.3
        if (p < 0 || p > 1) { ring.style.opacity = 0; return }
        ring.setAttribute('r', 8 + 58 * (1 - (1 - p) ** 3))
        ring.style.opacity = (1 - p) * 0.95
      })
      labels.forEach(([t0, t1], i) => {
        const node = labelRefs.current[i]
        const o = Math.min(ease(clamp((t - t0) / 0.45, 0, 1)), ease(clamp((t1 - t) / 0.35, 0, 1)))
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
    return () => { cancelAnimationFrame(raf); observer.disconnect(); document.removeEventListener('visibilitychange', run) }
  }, [loop, camera, cones, night, pulses, labels, width, height])

  return (
    <div ref={stage} className={`${styles.story} ${className}`} style={{ aspectRatio: `${width} / ${height}` }} data-story>
      <div ref={cam} className={styles.cam}>
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} quality={quality} />
        {night && <div ref={shade} className={styles.night} />}
        <svg className={styles.fx} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#eb0a16" stopOpacity=".55" />
              <stop offset="1" stopColor="#eb0a16" stopOpacity="0" />
            </linearGradient>
          </defs>
          {cones.map((c, i) => (
            <polygon key={i} ref={n => { coneRefs.current[i] = n }} points={c.points} fill={`url(#${gid})`} style={{ opacity: 0 }} />
          ))}
          {pulses.map(([, [x, y], colour], i) => (
            <circle key={i} ref={n => { rings.current[i] = n }} cx={x} cy={y} r="8" className={colour === 'go' ? styles.ringGo : styles.ring} style={{ opacity: 0 }} />
          ))}
        </svg>
      </div>
      <div className={styles.labels} aria-hidden="true">
        {labels.map(([, , kicker, text], i) => (
          <p key={kicker + i} ref={n => { labelRefs.current[i] = n }} className={styles.label} style={{ opacity: 0 }}>
            <span>{kicker}</span>{text}
          </p>
        ))}
      </div>
    </div>
  )
}
