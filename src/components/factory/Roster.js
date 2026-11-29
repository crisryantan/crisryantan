import React, { useRef, useState } from 'react'
import { useInkReveal, wandLight } from '../ink/hooks'

/**
 * The staff table: a wall of portraits, and the desk of whichever one was
 * picked standing in front of it. The chips light up one circle of desks.
 *
 * Every desk's text is in the page from the server. Only the picked one shows,
 * and with no JavaScript the post's <noscript> style shows them all in a list.
 */
const Arrow = ({ d }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path d={d} fill="currentColor" />
  </svg>
)

const Roster = ({ desks, avatars, circles, short = {} }) => {
  const ref = useRef(null)
  const { state } = useInkReveal(ref, 0.2)
  const [pick, setPick] = useState(0)
  const [circle, setCircle] = useState('all')

  const members = circles.find((c) => c.id === circle)?.names
  const inCircle = (name) => !members || members.includes(name)
  const circleOf = (name) =>
    circles.find((c) => c.names && c.names.includes(name))?.label
  const shown = desks
    .map(([name], index) => (inCircle(name) ? index : -1))
    .filter((index) => index >= 0)

  const chooseCircle = (id) => {
    setCircle(id)
    const names = circles.find((c) => c.id === id)?.names
    if (names && !names.includes(desks[pick][0]))
      setPick(desks.findIndex(([name]) => names.includes(name)))
  }

  // Picking a dimmed portrait lights everyone up again.
  const choose = (index) => {
    setPick(index)
    if (!inCircle(desks[index][0])) setCircle('all')
  }

  // Previous and next walk the lit portraits, and wrap round.
  const walk = (by) => {
    const at = shown.indexOf(pick)
    setPick(shown[(at + by + shown.length) % shown.length])
  }

  return (
    <figure
      ref={ref}
      className="fm hp-roster"
      data-state={state}
      onPointerMove={wandLight}
    >
      <span className="fm-glow" aria-hidden="true" />
      <figcaption className="fm-head">
        <span className="fm-title">
          <span>
            <strong>The staff table</strong>
            <em>
              {desks.length} desks
              <span className="hp-live-only">
                . Pick a portrait to meet one.
              </span>
            </em>
          </span>
        </span>
        <span className="fm-controls hp-live-only">
          <span
            className="fm-toggle"
            role="group"
            aria-label="Light up one circle of desks"
          >
            {circles.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={circle === c.id}
                onClick={() => chooseCircle(c.id)}
              >
                {c.label}
              </button>
            ))}
          </span>
        </span>
      </figcaption>

      <div className="hp-wall hp-live-only">
        {desks.map(([name, role], index) => (
          <button
            key={name}
            type="button"
            className="hp-portrait hp-ink"
            style={{ '--i': index }}
            aria-pressed={pick === index}
            aria-label={`${name}, ${role}`}
            data-dim={!inCircle(name) || undefined}
            onClick={() => choose(index)}
          >
            <span className="hp-frame">
              <img
                src={avatars[name]}
                alt=""
                width="64"
                height="64"
                loading="lazy"
              />
            </span>
            <span className="hp-portrait-name" aria-hidden="true">
              {short[name] || name}
            </span>
          </button>
        ))}
      </div>

      <div className="hp-pager hp-live-only">
        <button
          type="button"
          className="fm-btn"
          onClick={() => walk(-1)}
          aria-label="Previous desk"
        >
          <Arrow d="M15 5l-7 7 7 7z" />
        </button>
        <span>
          Desk {shown.indexOf(pick) + 1} of {shown.length}
        </span>
        <button
          type="button"
          className="fm-btn"
          onClick={() => walk(1)}
          aria-label="Next desk"
        >
          <Arrow d="M9 5l7 7-7 7z" />
        </button>
      </div>

      <div className="hp-stage hp-ink" style={{ '--i': desks.length + 1 }}>
        <div aria-live="polite">
          {desks.map(([name, role, job], index) => (
            <div
              key={name}
              className="hp-desk"
              data-on={pick === index || undefined}
            >
              <span className="hp-desk-portrait">
                <img
                  src={avatars[name]}
                  alt=""
                  width="112"
                  height="112"
                  loading="lazy"
                />
              </span>
              <span className="hp-desk-text">
                <span className="fm-place">
                  {role}
                  {circleOf(name) && ` · ${circleOf(name)}`}
                </span>
                <strong className="hp-desk-name">{name}</strong>
                <span className="hp-desk-job">{job}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </figure>
  )
}

export default Roster
