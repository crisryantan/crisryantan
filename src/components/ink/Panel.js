import React, { useRef } from 'react'
import { useInkReveal, wandLight } from './hooks'

/**
 * A parchment panel in the map's hand: grain, an inked frame, a pool of wand
 * light under the pointer, and a reveal that inks its `.hp-ink` children in
 * once it scrolls into view. Everything in it is visible on the server, with
 * no JavaScript and under "reduce motion".
 */
const Panel = ({
  title,
  subtitle,
  controls,
  className = '',
  amount = 0.2,
  children,
  ...rest
}) => {
  const ref = useRef(null)
  const { state } = useInkReveal(ref, amount)
  return (
    <figure
      ref={ref}
      className={`fm ${className}`}
      data-state={state}
      onPointerMove={wandLight}
      {...rest}
    >
      <span className="fm-glow" aria-hidden="true" />
      {(title || controls) && (
        <figcaption className="fm-head">
          <span className="fm-title">
            <span>
              <strong>{title}</strong>
              {subtitle && <em>{subtitle}</em>}
            </span>
          </span>
          {controls && (
            <span className="fm-controls hp-live-only">{controls}</span>
          )}
        </figcaption>
      )}
      {children}
    </figure>
  )
}

export default Panel
