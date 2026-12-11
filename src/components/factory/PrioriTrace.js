import React, { useRef } from 'react'
import { useInkReveal, wandLight } from '../ink/hooks'

/**
 * One rule traced back and forward, as three sheets of parchment in a row.
 * The example is invented.
 */
const STEPS = [
  {
    label: 'The mistake',
    text: 'A date change shipped with no timezone case',
  },
  {
    label: 'What changed in the factory',
    text: "A line in the reviewer's brief: date changes need a timezone case",
  },
  {
    label: 'Did it come back',
    text: 'Not once in nine weeks',
  },
]

const PrioriTrace = () => {
  const ref = useRef(null)
  const { state } = useInkReveal(ref, 0.3)
  return (
    <figure
      ref={ref}
      className="fm hp-trace"
      data-state={state}
      onPointerMove={wandLight}
    >
      <span className="fm-glow" aria-hidden="true" />
      <ol className="hp-layers-list hp-trace-list">
        {STEPS.map((step, i) => (
          <li
            key={step.label}
            className="hp-layer hp-trace-step hp-ink"
            style={{ '--i': i }}
          >
            <span className="fm-place">{step.label}</span>
            <span className="fm-name">{step.text}</span>
          </li>
        ))}
      </ol>
      <figcaption className="hp-caption hp-ink" style={{ '--i': STEPS.length }}>
        An invented example of one trace.
      </figcaption>
    </figure>
  )
}

export default PrioriTrace
