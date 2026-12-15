import React, { useRef } from 'react'
import { useInkReveal, wandLight } from '../ink/hooks'

/**
 * How the factory itself is tested: six cards that ink in one after another.
 */
const EVALS = [
  {
    name: 'Held-out checks',
    text: "A plan can give a task a few acceptance checks that its builder never reads. They run before each review, and only the reviewer is told how they went, so a change can't be written just to pass them.",
    icon: 'paper',
  },
  {
    name: 'A failing test first',
    text: 'Before the builder makes a change, it writes a test that fails without it. That way the test proves the change did something, not just that the code runs.',
    icon: 'fail',
  },
  {
    name: 'Reviews that run code',
    text: "The security reviewer doesn't only read the code. When it suspects something, it writes a small probe and runs it to see.",
    icon: 'probe',
  },
  {
    name: 'Transcripts over summaries',
    text: "Each desk's run keeps its full transcript. I read those and tag what went wrong, instead of trusting a run's own summary of itself.",
    icon: 'transcript',
  },
  {
    name: 'Grading the reviewers',
    text: 'The reviewers get graded too: what became of every blocking finding, whether it was fixed, argued down, or left unanswered, and how often a finding was wrong.',
    icon: 'grades',
  },
  {
    name: 'A replay set',
    text: 'A fixed set of past asks and PRs with known outcomes gets run again whenever a brief, a playbook, or a model changes, so I can tell whether the change made the factory better.',
    icon: 'replay',
  },
]

const ICONS = {
  paper: (
    <>
      <path d="M7 3 H14 L18 7 V21 H7 Z M14 3 V7 H18" />
      <path d="M10 11 H15 M10 14.5 H12.5" />
      <circle cx="14.6" cy="17.4" r="1.5" />
    </>
  ),
  fail: (
    <>
      <path d="M5 5 H19 V19 H5 Z" />
      <path d="M9.2 9.2 L14.8 14.8 M14.8 9.2 L9.2 14.8" />
    </>
  ),
  probe: (
    <>
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="M14.6 14.6 L20 20" />
    </>
  ),
  transcript: (
    <>
      <path d="M6 3 H18 V21 H6 Z" />
      <path d="M9 8 H15 M9 12 H15 M9 16 H13" />
    </>
  ),
  grades: (
    <>
      <path d="M4 6.5 L5.5 8 L8 5 M4 12.5 L5.5 14 L8 11 M4 18.5 L5.5 20 L8 17" />
      <path d="M11 6.5 H20 M11 12.5 H20 M11 18.5 H17" />
    </>
  ),
  replay: (
    <>
      <path d="M19.5 12 A7.5 7.5 0 1 1 16.6 6" />
      <path d="M16.9 2.6 L16.6 6 L13.2 6.1" />
    </>
  ),
}

const Evals = () => {
  const ref = useRef(null)
  const { state } = useInkReveal(ref, 0.15)
  return (
    <figure
      ref={ref}
      className="fm hp-evals"
      data-state={state}
      onPointerMove={wandLight}
      aria-label="Evals and harnesses"
    >
      <span className="fm-glow" aria-hidden="true" />
      <ul className="hp-layers-list hp-evals-list">
        {EVALS.map((item, i) => (
          <li key={item.name} className="hp-layer hp-ink" style={{ '--i': i }}>
            <svg
              className="hp-layer-icon"
              data-icon={item.icon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {ICONS[item.icon]}
            </svg>
            <span className="fm-name">{item.name}</span>
            <span className="fm-detail">{item.text}</span>
          </li>
        ))}
      </ul>
    </figure>
  )
}

export default Evals
