import React, { useRef } from 'react'
import CountUp from '../motion/CountUp'
import { useInkReveal, wandLight } from '../ink/hooks'

/**
 * The before and after of the factory as a ledger: two inked bars that grow as
 * their numbers count up, sealed with how many times over. The contribution
 * graph the numbers come from sits under them. With "reduce motion" on, even
 * when it is switched on after the page loaded, the numbers are plain text.
 */
const WeeklyJump = ({ before, after, graphLight, graphDark, caption }) => {
  const ref = useRef(null)
  const { state, reduce } = useInkReveal(ref, 0.3)
  const times = Math.round(after.value / before.value)
  return (
    <figure
      ref={ref}
      className="fm hp-jump"
      data-state={state}
      onPointerMove={wandLight}
    >
      <span className="fm-glow" aria-hidden="true" />
      <figcaption className="fm-head">
        <span className="fm-title">
          <span>
            <strong>The weekly tally</strong>
            <em>My GitHub contributions, before and after the factory</em>
          </span>
        </span>
      </figcaption>
      <div className="hp-jump-body">
        <div className="hp-jump-rows">
          {[before, after].map((row, i) => (
            <div className="hp-jump-row" key={row.label}>
              <span className="fm-place">{row.label}</span>
              <span className="hp-jump-line">
                <span
                  className="hp-bar"
                  style={{ '--i': i, '--share': row.value / after.value }}
                />
                <span className="hp-jump-number">
                  about{' '}
                  {reduce ? (
                    row.value.toLocaleString('en-US')
                  ) : (
                    <CountUp value={row.value} duration={1.6 + i * 0.6} />
                  )}
                </span>
              </span>
            </div>
          ))}
        </div>
        <span
          className="hp-seal"
          role="img"
          aria-label={`About ${times} times as many`}
        >
          <span aria-hidden="true">
            <i>about</i>
            <b>
              {times}
              <small>×</small>
            </b>
          </span>
        </span>
      </div>
      <div className="hp-jump-graph">
        <img
          src={graphLight.src}
          alt={graphLight.alt}
          width="763"
          height="202"
          loading="lazy"
          className="dark:hidden"
        />
        <img
          src={graphDark.src}
          alt={graphDark.alt}
          width="763"
          height="202"
          loading="lazy"
          className="hidden dark:block"
        />
        <span className="hp-caption">{caption}</span>
      </div>
    </figure>
  )
}

export default WeeklyJump
