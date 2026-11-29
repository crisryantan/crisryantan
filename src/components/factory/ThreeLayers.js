import React, { useRef } from 'react'
import { useInkReveal, wandLight } from '../ink/hooks'

/**
 * The three layers the factory is built in, as three sheets of parchment that
 * ink in one after another.
 */
const LAYERS = [
  {
    label: 'Layer one',
    name: 'Written down',
    text: "Every desk's job is written down in a plain file: how to do it and what done looks like.",
    icon: 'scroll',
  },
  {
    label: 'Layer two',
    name: 'Loops that start on their own',
    text: "Those jobs run in loops that start on their own, so building, review, and fixes don't wait for me to move them along.",
    icon: 'loop',
  },
  {
    label: 'Layer three',
    name: 'And the loops learn',
    text: "What a reviewer catches becomes a lesson the next build reads, so the same mistake shouldn't cost me twice.",
    icon: 'spark',
  },
]

const ICONS = {
  scroll: (
    <>
      <path d="M8 4 H19 V17 A3 3 0 0 1 16 20 H6 A3 3 0 0 1 3 17 V16 H13 V17 A3 3 0 0 0 16 20" />
      <path d="M8 4 V16 M11.5 8.5 H16 M11.5 12 H16" />
    </>
  ),
  loop: (
    <>
      <path d="M19 12 A7 7 0 0 1 7 17" />
      <path d="M5 12 A7 7 0 0 1 17 7" />
      <path d="M17 3 V7 H13 M7 21 V17 H11" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3 L13.8 10.2 L21 12 L13.8 13.8 L12 21 L10.2 13.8 L3 12 L10.2 10.2 Z" />
    </>
  ),
}

const ThreeLayers = () => {
  const ref = useRef(null)
  const { state } = useInkReveal(ref, 0.3)
  return (
    <figure
      ref={ref}
      className="fm hp-layers"
      data-state={state}
      onPointerMove={wandLight}
      aria-label="The three layers of the factory"
    >
      <span className="fm-glow" aria-hidden="true" />
      <ol className="hp-layers-list">
        {LAYERS.map((layer, i) => (
          <li key={layer.name} className="hp-layer hp-ink" style={{ '--i': i }}>
            <svg
              className="hp-layer-icon"
              data-icon={layer.icon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {ICONS[layer.icon]}
            </svg>
            <span className="fm-place">{layer.label}</span>
            <span className="fm-name">{layer.name}</span>
            <span className="fm-detail">{layer.text}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}

export default ThreeLayers
