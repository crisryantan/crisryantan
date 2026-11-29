import React, { useRef } from 'react'
import { useInkReveal } from './hooks'

/**
 * A short trail of footprints between two sections of the post, walking in
 * when it scrolls into view. Decoration only.
 */
const Footsteps = ({ count = 9, className = '' }) => {
  const ref = useRef(null)
  const { state } = useInkReveal(ref, 0.6)
  const prints = Array.from({ length: count }, (_, n) => n)
  return (
    <div
      ref={ref}
      className={`hp-steps ${className}`}
      data-state={state}
      aria-hidden="true"
    >
      <svg viewBox={`0 0 ${count * 24 + 12} 28`} width={count * 24 + 12}>
        {prints.map((n) => (
          <g
            key={n}
            transform={`translate(${n * 24 + 16} ${n % 2 ? 19 : 9}) rotate(${
              n % 2 ? 98 : 82
            })`}
          >
            <g className="hp-step" style={{ '--n': n }}>
              <ellipse cx="0" cy="-3.1" rx="3" ry="4.4" />
              <ellipse cx="0" cy="4.7" rx="2.2" ry="2.5" />
            </g>
          </g>
        ))}
      </svg>
    </div>
  )
}

export default Footsteps
