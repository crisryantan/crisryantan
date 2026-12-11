import React, { useRef } from 'react'
import { useInkReveal, wandLight } from '../ink/hooks'

/**
 * The exams the factory sits, as six sheets of parchment that ink in one
 * after another.
 */
const EXAMS = [
  {
    name: 'A paper Harry never sees',
    text: 'A plan can give a task a few acceptance checks that its builder never reads. They run before each review, and only the reviewer is told how they went. Exam quills come charmed against cheating for the same reason.',
    icon: 'paper',
  },
  {
    name: 'The boggart comes out first',
    text: 'Before Harry makes a change, he writes a test that fails without it. Nobody gets marks for banishing a boggart that never left the wardrobe.',
    icon: 'wardrobe',
  },
  {
    name: "Moody's eye",
    text: "Moody doesn't only read the code. When he suspects something, he writes a small probe and runs it to see.",
    icon: 'eye',
  },
  {
    name: 'The memory itself',
    text: "Each desk's run keeps its transcript, and I read those and tag what went wrong. Dumbledore wouldn't settle for Slughorn's tidied-up version of a memory either.",
    icon: 'vial',
  },
  {
    name: 'Marks for the examiners',
    text: 'The reviewers get graded too: what became of every blocking finding, whether it was fixed, argued down, or left unanswered, and how often a finding was wrong.',
    icon: 'quill',
  },
  {
    name: 'The Time-Turner',
    text: 'A fixed set of past asks and PRs with known outcomes gets run again whenever a brief, a playbook, or a model changes, so I can tell whether the change made the factory better.',
    icon: 'hourglass',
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
  wardrobe: (
    <>
      <path d="M6 3 H18 V19 H6 Z M12 3 V19" />
      <path d="M10 10.5 V12.5 M14 10.5 V12.5 M8 19 V21 M16 19 V21" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12 C5.5 7.5 8.5 6 12 6 C15.5 6 18.5 7.5 21.5 12 C18.5 16.5 15.5 18 12 18 C8.5 18 5.5 16.5 2.5 12 Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  vial: (
    <>
      <path d="M9.5 3 H14.5 M10.5 3 V9 L6.2 18 A2 2 0 0 0 8 21 H16 A2 2 0 0 0 17.8 18 L13.5 9 V3" />
      <path d="M8.2 14 H15.8" />
    </>
  ),
  quill: (
    <>
      <path d="M20 4 C13 5 8 9 6 15 L5 20 L9 18 C15 16 19 11 20 4 Z M6 15 L11 13 M5 20 L9.5 13.5" />
    </>
  ),
  hourglass: (
    <>
      <path d="M7 3 H17 M7 21 H17" />
      <path d="M8.5 3 V6.5 C8.5 9 12 10.2 12 12 C12 13.8 8.5 15 8.5 17.5 V21 M15.5 3 V6.5 C15.5 9 12 10.2 12 12 C12 13.8 15.5 15 15.5 17.5 V21" />
    </>
  ),
}

const Owls = () => {
  const ref = useRef(null)
  const { state } = useInkReveal(ref, 0.15)
  return (
    <figure
      ref={ref}
      className="fm hp-owls"
      data-state={state}
      onPointerMove={wandLight}
      aria-label="The O.W.L.s"
    >
      <span className="fm-glow" aria-hidden="true" />
      <ul className="hp-layers-list hp-owls-list">
        {EXAMS.map((exam, i) => (
          <li key={exam.name} className="hp-layer hp-ink" style={{ '--i': i }}>
            <svg
              className="hp-layer-icon"
              data-icon={exam.icon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {ICONS[exam.icon]}
            </svg>
            <span className="fm-name">{exam.name}</span>
            <span className="fm-detail">{exam.text}</span>
          </li>
        ))}
      </ul>
    </figure>
  )
}

export default Owls
