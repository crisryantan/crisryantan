import React, { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { usePrefersReducedMotion } from '../ink/hooks'

const clamp = (value) => Math.min(100, Math.max(0, value))

/**
 * One screenshot, by day and by night: drag across it to move between the
 * light and the dark version. Dragging is pointer events on the picture (a
 * touch has to move sideways first, so scrolling past it never grabs it), and a
 * range input beside it gives the same control to the keyboard and to a screen
 * reader. With no JavaScript it rests half and half.
 */
const HallCompare = ({ light, dark, alt, caption }) => {
  const figureRef = useRef(null)
  const boxRef = useRef(null)
  const drag = useRef(null)
  const touched = useRef(false)
  const swept = useRef(false)
  const reduce = usePrefersReducedMotion()
  const seen = useInView(figureRef, { once: true, amount: 0.5 })
  const [cut, setCut] = useState(50)

  // A first sweep across, so it is plain the picture can be dragged. Once: cut
  // short (the reader asked for less motion), it rests at the middle.
  useEffect(() => {
    if (!seen || reduce || touched.current || swept.current) return undefined
    let frame
    let done = false
    const start = performance.now()
    const tick = (now) => {
      if (touched.current) return
      const t = Math.min((now - start) / 1500, 1)
      setCut(86 - 36 * (1 - (1 - t) ** 3))
      if (t < 1) {
        frame = requestAnimationFrame(tick)
        return
      }
      done = true
      swept.current = true
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      if (!done && !touched.current) setCut(50)
    }
  }, [seen, reduce])

  const place = (event) => {
    const bounds = boxRef.current.getBoundingClientRect()
    setCut(clamp(((event.clientX - bounds.left) / bounds.width) * 100))
  }

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const mouse = event.pointerType === 'mouse'
    drag.current = { x: event.clientX, on: mouse }
    if (!mouse) return
    touched.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    place(event)
  }

  const onPointerMove = (event) => {
    const held = drag.current
    if (!held) return
    if (!held.on) {
      if (Math.abs(event.clientX - held.x) < 8) return
      held.on = true
      touched.current = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    place(event)
  }

  const release = () => {
    drag.current = null
  }

  return (
    <figure className="hp-compare-figure" ref={figureRef}>
      <div
        ref={boxRef}
        className="hp-compare"
        style={{ '--cut': `${cut.toFixed(2)}%` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
      >
        <input
          type="range"
          className="hp-live-only"
          min="0"
          max="100"
          step="5"
          value={Math.round(cut / 5) * 5}
          onChange={(event) => {
            touched.current = true
            setCut(Number(event.target.value))
          }}
          aria-label="How much of the hall is shown by day"
        />
        <img src={light} alt={alt} width="1600" height="1125" loading="lazy" />
        <img
          src={dark}
          alt=""
          width="1600"
          height="1125"
          loading="lazy"
          className="hp-compare-top"
        />
        <span
          className="hp-compare-tag"
          data-side="day"
          data-off={cut < 16 || undefined}
          aria-hidden="true"
        >
          Lumos
        </span>
        <span
          className="hp-compare-tag"
          data-side="night"
          data-off={cut > 84 || undefined}
          aria-hidden="true"
        >
          Nox
        </span>
        <span className="hp-compare-line" aria-hidden="true">
          <span className="hp-compare-knob hp-live-only">
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path d="M9 6 L3 12 L9 18 M15 6 L21 12 L15 18" />
            </svg>
          </span>
        </span>
      </div>
      <figcaption className="hp-caption">{caption}</figcaption>
    </figure>
  )
}

export default HallCompare
