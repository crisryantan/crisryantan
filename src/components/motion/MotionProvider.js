import React from 'react'
import { LazyMotion, domAnimation, MotionConfig } from 'motion/react'
import { usePrefersReducedMotion } from '../ink/hooks'

/**
 * App-wide motion context (mounted once via wrapRootElement).
 *
 * - LazyMotion + `domAnimation` lazy-loads only the animation/gesture/exit feature
 *   set (~18kb) instead of the full bundle — every component must use `m.*`, never
 *   `motion.*`. `strict` turns an accidental `motion.*` into a loud dev error.
 * - "Reduce motion" is followed live: while the reader asks for less motion,
 *   every animation the library runs is skipped, for entrances, route changes
 *   and springs alike (see usePrefersReducedMotion, which also flips the
 *   library's global switch so animations started outside a component follow).
 */
const MotionProvider = ({ children }) => {
  const reduce = usePrefersReducedMotion()
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" skipAnimations={reduce}>
        {children}
      </MotionConfig>
    </LazyMotion>
  )
}

export default MotionProvider
