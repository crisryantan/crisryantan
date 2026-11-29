import React, { useRef, useState } from 'react'
import { useInkReveal, wandLight } from '../ink/hooks'

const KNOWN = [
  'Removing feature flags',
  'Adding unit tests',
  'Fixing diagnosed bugs',
  'Implementing specs',
]
const UNKNOWN = [
  'Diagnosing race conditions',
  'Architectural design',
  'New feature discovery',
  'Performance optimization',
]

const VERDICTS = {
  delegate: {
    name: 'Delegate',
    text: 'You know exactly what needs to happen. Write a clear spec, hand it over, and walk away. Cap it at two review loops.',
  },
  test: {
    name: 'Run the quick test',
    text: "Delegate only when you know exactly what needs to be done, can point at examples, and can define success. If it still needs diagnosis, exploration, or an architectural decision, that's a leveraging session.",
  },
  leverage: {
    name: 'Leverage',
    text: "You're still figuring the problem out. Sit with the AI as your pair, steer, and interrupt early.",
  },
}

const zone = (value) =>
  value < 40 ? 'delegate' : value > 60 ? 'leverage' : 'test'

/**
 * The task spectrum as something to play with: slide the wand from tasks you
 * know to tasks you don't, and the way to work with AI changes with it.
 */
const TaskSpectrum = () => {
  const ref = useRef(null)
  const { state } = useInkReveal(ref, 0.25)
  const [value, setValue] = useState(22)
  const at = zone(value)
  const verdict = VERDICTS[at]

  return (
    <figure
      ref={ref}
      className="fm hp-spectrum"
      data-state={state}
      data-zone={at}
      onPointerMove={wandLight}
    >
      <span className="fm-glow" aria-hidden="true" />
      <figcaption className="fm-head">
        <span className="fm-title">
          <span>
            <strong>Task Knowledge Spectrum</strong>
            <em className="hp-live-only">
              Slide the wand to where your task sits
            </em>
          </span>
        </span>
      </figcaption>

      <div className="hp-spectrum-body">
        <div className="hp-spectrum-track hp-ink" style={{ '--i': 0 }}>
          <span className="hp-spectrum-end">Known Tasks</span>
          <span className="hp-spectrum-end">Unknown Tasks</span>
          <input
            type="range"
            className="hp-live-only"
            min="0"
            max="100"
            value={value}
            onChange={(event) => setValue(Number(event.target.value))}
            aria-label="How well you know what the task needs, from known to unknown"
            aria-valuetext={verdict.name}
          />
        </div>

        <div className="hp-spectrum-lists">
          <div
            className="hp-spectrum-list hp-ink"
            data-on={at !== 'leverage' || undefined}
            style={{ '--i': 1 }}
          >
            <span className="fm-name">Known Tasks (Delegate)</span>
            <ul>
              {KNOWN.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </div>
          <div
            className="hp-spectrum-list hp-ink"
            data-on={at !== 'delegate' || undefined}
            style={{ '--i': 2 }}
          >
            <span className="fm-name">Unknown Tasks (Leverage)</span>
            <ul>
              {UNKNOWN.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </div>
        </div>

        <p
          className="hp-verdict hp-ink hp-live-only"
          style={{ '--i': 3 }}
          aria-live="polite"
        >
          <span key={at}>
            <strong>{verdict.name}.</strong> {verdict.text}
          </span>
        </p>
      </div>
    </figure>
  )
}

export default TaskSpectrum
