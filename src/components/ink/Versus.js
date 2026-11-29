import React from 'react'
import Panel from './Panel'

const Side = ({ side, index, kind }) => (
  <div
    className="hp-versus-side hp-ink"
    data-kind={kind}
    style={{ '--i': index }}
  >
    <p className="hp-versus-title">
      <span className="hp-versus-stamp" aria-hidden="true">
        {kind === 'good' ? '✓' : '✗'}
      </span>
      {side.title}
    </p>
    <div className="hp-versus-body">{side.body}</div>
    {side.note && <p className="hp-versus-note">{side.note}</p>}
  </div>
)

/**
 * Two versions of the same thing, side by side: the one to avoid and the one
 * to copy. Each side is `{ title, body, note }`.
 */
const Versus = ({ bad, good }) => (
  <Panel className="hp-versus" amount={0.25}>
    <div className="hp-versus-grid">
      <Side side={bad} index={0} kind="bad" />
      <Side side={good} index={1} kind="good" />
    </div>
  </Panel>
)

export default Versus
