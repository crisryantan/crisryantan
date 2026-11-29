import React, { useRef, useState } from 'react'
import { useInkReveal, wandLight } from '../ink/hooks'
import { Replay } from '../ink/Waterfall'

// The post's own numbers: the page took about 2.2s, and with the slow query
// deferred behind a skeleton, readers saw the page at about 700ms.
const SHELL_MS = 700
const QUERY_MS = 2200
const SLOW = 1.6

const pace = (ms) => `${Math.round(ms * SLOW)}ms`
const ROWS = [0, 1, 2, 3]

const Page = ({ name, caption, shellAt, sees }) => (
  <div className="hp-page hp-ink" style={{ '--i': name === 'Await' ? 0 : 1 }}>
    <span className="fm-place">{caption}</span>
    <span className="fm-name">{name}</span>
    <span className="hp-window" aria-hidden="true">
      <span className="hp-window-bar">
        <i />
        <i />
        <i />
      </span>
      <span className="hp-window-wait" style={{ '--at': pace(shellAt) }}>
        waiting for the loader
      </span>
      <span
        className="hp-window-shell hp-timed"
        style={{ '--at': pace(shellAt) }}
      >
        <span className="hp-window-filters">
          <i />
          <i />
          <i />
        </span>
        {ROWS.map((row) => (
          <span className="hp-window-row" key={row}>
            <span className="hp-skeleton" style={{ '--at': pace(QUERY_MS) }} />
            <span
              className="hp-content hp-timed"
              style={{ '--at': pace(QUERY_MS), '--w': `${88 - row * 9}%` }}
            />
          </span>
        ))}
      </span>
    </span>
    <span className="fm-detail">{sees}</span>
  </div>
)

/**
 * Two copies of the same slow page, racing: one awaits everything, the other
 * defers its slow query behind a skeleton. The query takes just as long in
 * both. What changes is when the reader first sees a page.
 */
const DeferRace = () => {
  const ref = useRef(null)
  const { state, reduce } = useInkReveal(ref, 0.3)
  const [lap, setLap] = useState(0)

  return (
    <figure
      ref={ref}
      className="fm hp-race"
      data-state={state}
      onPointerMove={wandLight}
    >
      <span className="fm-glow" aria-hidden="true" />
      <figcaption className="fm-head">
        <span className="fm-title">
          <span>
            <strong>The same slow query, twice</strong>
            <em>What the reader sees while it runs</em>
          </span>
        </span>
        <span className="fm-controls hp-live-only">
          <Replay onClick={() => setLap((n) => n + 1)} disabled={reduce} />
        </span>
      </figcaption>

      <div key={lap} className="hp-race-body">
        <div className="hp-race-pages">
          <Page
            name="Await"
            caption="Everything awaited"
            shellAt={QUERY_MS}
            sees="Nothing until the slow query returns, at about 2.2s."
          />
          <Page
            name="Defer"
            caption="Slow query deferred"
            shellAt={SHELL_MS}
            sees="The page and a skeleton at about 700ms. The rows arrive at the same 2.2s."
          />
        </div>
        <div className="hp-clock" aria-hidden="true">
          <span
            className="hp-clock-hand"
            style={{ '--clock': pace(QUERY_MS) }}
          />
          <span
            className="hp-clock-mark"
            style={{ left: `${(SHELL_MS / QUERY_MS) * 100}%` }}
          >
            ~700ms
          </span>
          <span className="hp-clock-mark" style={{ left: '100%' }}>
            2.2s
          </span>
        </div>
      </div>
    </figure>
  )
}

export default DeferRace
