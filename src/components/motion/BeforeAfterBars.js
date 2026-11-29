import React from 'react'
import CountUp from './CountUp'

/**
 * Before/after reduction chart. A faint full-length "before" bar sits behind a
 * solid "after" bar (both scaled to the largest before-value), so the cut is
 * obvious. The reduction % counts up.
 *
 * The bars are plain elements drawn at full size, so the chart is complete on
 * the server and with no JavaScript. Inside a parchment panel (`.fm`) they grow
 * from the left when the panel inks in, in CSS (see `.hp-pair-*` in ink.css),
 * and "reduce motion" leaves them still.
 */
const BeforeAfterBars = ({ items, unit = 'KB' }) => {
  const max = Math.max(...items.map((i) => i.before))

  return (
    <div className="my-8 space-y-5">
      {items.map((it, i) => (
        <div key={it.label} style={{ '--i': i }}>
          <div className="mb-1 flex items-baseline justify-between text-sm">
            <span className="font-mono text-blitz-primary">{it.label}</span>
            <span className="font-medium text-green-600">
              <CountUp value={it.reduction} suffix="% smaller" />
            </span>
          </div>
          <div className="relative h-7 overflow-hidden rounded bg-blitz-charcoal/5">
            <div
              className="hp-pair-before absolute inset-y-0 left-0 rounded bg-blitz-lavender/25"
              style={{ width: `${(it.before / max) * 100}%` }}
              aria-hidden="true"
            />
            <div
              className="hp-pair-after absolute inset-y-0 left-0 rounded bg-blitz-accent/70"
              style={{ width: `${(it.after / max) * 100}%` }}
            />
          </div>
          <div className="mt-1 text-right font-mono text-xs text-blitz-charcoal/60">
            {it.before} {unit} → {it.after} {unit}
          </div>
        </div>
      ))}
    </div>
  )
}

export default BeforeAfterBars
