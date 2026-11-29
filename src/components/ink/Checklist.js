import React from 'react'
import Panel from './Panel'

/**
 * A list of checks, each ticked off in ink as the panel comes into view. Each
 * item is `{ title, text }`.
 */
const Checklist = ({ title, subtitle, items }) => (
  <Panel
    title={title}
    subtitle={subtitle}
    className="hp-checklist"
    amount={0.25}
  >
    <ul className="hp-checks">
      {items.map((item, index) => (
        <li key={index} className="hp-check hp-ink" style={{ '--i': index }}>
          <svg
            className="hp-check-mark"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="4" />
            <path d="M7.5 12.5 L10.8 15.8 L16.8 8.6" pathLength="1" />
          </svg>
          <span>
            <strong>{item.title}</strong> {item.text}
          </span>
        </li>
      ))}
    </ul>
  </Panel>
)

export default Checklist
