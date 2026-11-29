import React from 'react'
import Panel from './Panel'

/**
 * A row of headline numbers on parchment. Each stat is `{ value, label }`,
 * where `value` is whatever should be shown large: a <CountUp>, or plain text.
 */
const Tally = ({ title, subtitle, stats, footnote }) => (
  <Panel title={title} subtitle={subtitle} className="hp-tally" amount={0.3}>
    <dl className="hp-tally-grid" data-count={stats.length}>
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className="hp-stat hp-ink"
          style={{ '--i': index }}
        >
          <dt className="hp-stat-label">{stat.label}</dt>
          <dd className="hp-stat-value" data-long={stat.long || undefined}>
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
    {footnote && <p className="hp-tally-note">{footnote}</p>}
  </Panel>
)

export default Tally
