import React from 'react'
import Panel from './Panel'

const MARKS = {
  // A quill, for a note in the margin.
  note: (
    <path d="M20 4 C13 5 8 9 6 15 L5 20 L9 18 C15 16 19 11 20 4 Z M6 15 L11 13 M5 20 L9.5 13.5" />
  ),
  // A warning: a triangle with a mark in it.
  warn: <path d="M12 4 L21 19 H3 Z M12 10 V14 M12 16.6 V16.7" />,
}

/**
 * A note pinned in the margin: a callout in the map's hand. `tone="warn"` is
 * for a warning.
 */
const Note = ({ title, tone = 'note', children }) => (
  <Panel className="hp-note" data-tone={tone} amount={0.35}>
    <div className="hp-note-body hp-ink" style={{ '--i': 0 }}>
      <svg
        className="hp-note-mark"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {MARKS[tone] || MARKS.note}
      </svg>
      <div className="hp-note-text">
        {title && <p className="hp-note-title">{title}</p>}
        {children}
      </div>
    </div>
  </Panel>
)

export default Note
