import React, { useRef, useState } from 'react'
import { useInkReveal, wandLight } from '../ink/hooks'

// Three small drawings, one per comparison. Decoration: the words carry it.
const Split = () => (
  <svg viewBox="0 0 220 120" className="hp-sketch" aria-hidden="true">
    <path className="hp-sketch-flow" d="M10 60 H80" />
    <path className="hp-sketch-flow" d="M80 60 C110 60 110 28 140 28" />
    <path className="hp-sketch-flow" d="M80 60 C110 60 110 92 140 92" />
    <rect
      className="hp-sketch-box"
      x="140"
      y="12"
      width="70"
      height="32"
      rx="6"
    />
    <rect
      className="hp-sketch-box"
      x="140"
      y="76"
      width="70"
      height="32"
      rx="6"
    />
    <text x="175" y="33" textAnchor="middle">
      existing
    </text>
    <text x="175" y="97" textAnchor="middle">
      new
    </text>
    <circle className="hp-sketch-dot" cx="80" cy="60" r="5" />
  </svg>
)

const Staged = () => (
  <svg viewBox="0 0 220 120" className="hp-sketch" aria-hidden="true">
    <rect
      className="hp-sketch-box"
      x="14"
      y="46"
      width="192"
      height="26"
      rx="6"
    />
    <rect
      className="hp-sketch-fill"
      x="16"
      y="48"
      width="188"
      height="22"
      rx="4"
    />
    <path className="hp-sketch-tick" d="M33 40 V78 M110 40 V78 M204 40 V78" />
    <text x="33" y="32" textAnchor="middle">
      10%
    </text>
    <text x="110" y="32" textAnchor="middle">
      50%
    </text>
    <text x="198" y="32" textAnchor="middle">
      100%
    </text>
    <text x="110" y="100" textAnchor="middle">
      revenue checked at each step
    </text>
  </svg>
)

const Matched = () => (
  <svg viewBox="0 0 220 120" className="hp-sketch" aria-hidden="true">
    <text x="14" y="30">
      existing build
    </text>
    <rect
      className="hp-sketch-box"
      x="14"
      y="36"
      width="192"
      height="16"
      rx="4"
    />
    <text x="14" y="76">
      canary
    </text>
    <rect
      className="hp-sketch-box hp-sketch-box-on"
      x="14"
      y="82"
      width="192"
      height="16"
      rx="4"
    />
    <path className="hp-sketch-sweep" d="M14 30 V104" />
    <text x="110" y="116" textAnchor="middle">
      the same hours
    </text>
  </svg>
)

const WAYS = [
  {
    id: 'split',
    name: 'A random split',
    Sketch: Split,
    rows: [
      [
        'What we did',
        'Tested related improvements with random splits, then brought them together on a shared split to measure the combined result.',
      ],
      [
        'What it showed',
        'Median SDK time to interactive fell 11%, with a 12% reduction at p95.',
      ],
      [
        'What it supports',
        "What the combined version achieves. It doesn't tell you how much of that result belongs to each change.",
      ],
    ],
  },
  {
    id: 'staged',
    name: 'A staged rollout',
    Sketch: Staged,
    rows: [
      [
        'What we did',
        'Increased exposure per partner through 10%, 50%, and 100%, with revenue included in the criteria for progressing.',
      ],
      [
        'What it showed',
        'For the three partners that completed the rollout, an average 46% reduction in median time to interactive and a 4.8% revenue increase.',
      ],
      [
        'What it supports',
        "Those averages describe these three partners. They aren't a fleet-wide result.",
      ],
    ],
  },
  {
    id: 'matched',
    name: 'No split',
    Sketch: Matched,
    rows: [
      [
        'What we did',
        'Compared the canary with the existing build over the same hours, matching partners and checking the variation on a build without code changes.',
      ],
      [
        'What it supports',
        'Useful evidence of an improvement, with more uncertainty about attribution than our randomized tests.',
      ],
    ],
  },
]

/**
 * The post's three ways of comparing, side by side: what was done, what it
 * showed, and the claim it can carry. Every way's text is in the page from the
 * server. Only the picked one shows, and with no JavaScript all three do.
 */
const Comparisons = () => {
  const ref = useRef(null)
  const { state } = useInkReveal(ref, 0.25)
  const [pick, setPick] = useState('split')

  return (
    <figure
      ref={ref}
      className="fm hp-compare-ways"
      data-state={state}
      onPointerMove={wandLight}
    >
      <span className="fm-glow" aria-hidden="true" />
      <figcaption className="fm-head">
        <span className="fm-title">
          <span>
            <strong>Three comparisons</strong>
            <em>Each one supports a different claim</em>
          </span>
        </span>
        <span className="fm-controls hp-live-only">
          <span
            className="fm-toggle"
            role="group"
            aria-label="Pick a way of comparing"
          >
            {WAYS.map((way) => (
              <button
                key={way.id}
                type="button"
                aria-pressed={pick === way.id}
                onClick={() => setPick(way.id)}
              >
                {way.name}
              </button>
            ))}
          </span>
        </span>
      </figcaption>

      <div className="hp-ways hp-ink" style={{ '--i': 0 }} aria-live="polite">
        {WAYS.map(({ id, name, Sketch, rows }) => (
          <div
            key={id}
            className="hp-tab hp-way"
            data-on={pick === id || undefined}
          >
            <Sketch />
            <div className="hp-way-text">
              <span className="fm-name">{name}</span>
              <dl>
                {rows.map(([label, text]) => (
                  <div key={label}>
                    <dt className="fm-place">{label}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        ))}
      </div>
    </figure>
  )
}

export default Comparisons
