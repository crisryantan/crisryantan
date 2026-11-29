import React, { useRef, useState } from 'react'
import { useInkReveal, wandLight } from './hooks'

const Replay = ({ onClick, disabled }) => (
  <button
    type="button"
    className="fm-btn"
    onClick={onClick}
    disabled={disabled}
    aria-label="Play it again"
  >
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M19 12 A7 7 0 1 1 16.5 6.6 M17 3 V7.4 H12.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
)

/**
 * Request timelines that race each other on one clock. `runs` is a list of
 * `{ label, total, note, win, rows }`, each row `{ name, kind, start, ms, text }` in
 * the same unit as `scale`. When the chart scrolls into view the bars draw in
 * at a pace set by `slow` (how many times slower than real time) and a flag
 * drops when each run is ready. The race can be played again. With no
 * JavaScript, or under "reduce motion", the finished chart is simply there.
 */
const Waterfall = ({
  title,
  subtitle,
  runs,
  scale,
  slow = 2.5,
  unit = 'ms',
  legend = [],
  footnote,
}) => {
  const ref = useRef(null)
  const { state, reduce } = useInkReveal(ref, 0.3)
  const [lap, setLap] = useState(0)
  const pace = (value) => `${Math.round(value * slow)}ms`

  return (
    <figure
      ref={ref}
      className="fm hp-waterfall"
      data-state={state}
      onPointerMove={wandLight}
    >
      <span className="fm-glow" aria-hidden="true" />
      <figcaption className="fm-head">
        <span className="fm-title">
          <span>
            <strong>{title}</strong>
            {subtitle && <em>{subtitle}</em>}
          </span>
        </span>
        <span className="fm-controls hp-live-only">
          <Replay onClick={() => setLap((n) => n + 1)} disabled={reduce} />
        </span>
      </figcaption>

      <div key={lap} className="hp-runs">
        {runs.map((run) => (
          <div className="hp-run" key={run.label}>
            <div className="hp-run-head">
              <span className="fm-name">{run.label}</span>
              <span
                className="hp-run-total hp-timed"
                style={{ '--at': pace(run.total) }}
              >
                {run.total.toLocaleString('en-US')}
                {unit}
                {run.note && ` ${run.note}`}
                {run.win && <em> {run.win}</em>}
              </span>
            </div>
            <div className="hp-run-rows">
              <span
                className="hp-run-flag hp-timed"
                style={{ '--x': run.total / scale, '--at': pace(run.total) }}
                aria-hidden="true"
              />
              {run.rows.map((row) => (
                <div className="hp-row" key={row.name}>
                  <span className="hp-row-name">{row.name}</span>
                  <span className="hp-row-track">
                    <span
                      className="hp-row-bar"
                      data-kind={row.kind}
                      style={{
                        left: `${(row.start / scale) * 100}%`,
                        width: `${(row.ms / scale) * 100}%`,
                        '--at': pace(row.start),
                        '--for': pace(Math.max(row.ms, scale / 40)),
                      }}
                    />
                    <span
                      className="hp-row-text hp-timed"
                      data-inside={
                        (row.start + row.ms) / scale > 0.8 || undefined
                      }
                      style={{
                        left: `${((row.start + row.ms) / scale) * 100}%`,
                        '--at': pace(row.start + row.ms),
                      }}
                    >
                      {row.text}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="hp-run-legend">
          <span>
            {legend.map((item) => (
              <span key={item.kind}>
                <i data-kind={item.kind} /> {item.label}
              </span>
            ))}
          </span>
          <span className="hp-run-scale">
            Scale: 0 to {scale.toLocaleString('en-US')}
            {unit}
          </span>
        </div>
      </div>
      {footnote && <p className="hp-tally-note">{footnote}</p>}
    </figure>
  )
}

export { Replay }
export default Waterfall
