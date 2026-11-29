import React, { useRef } from 'react'
import { m, useInView } from 'motion/react'
import { usePrefersReducedMotion } from '../ink/hooks'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Staggered container. Wrap a list/grid in <Stagger> and each child in
 * <StaggerItem> to get a cascade as the group scrolls into view. Items animate a
 * full `transform` string so Motion runs them on the compositor (see Reveal).
 * Under "reduce motion" the whole group is shown at once.
 */
const Stagger = ({
  children,
  as = 'div',
  stagger = 0.1,
  delayChildren = 0,
  once = true,
  amount = 0.15,
  className,
  ...rest
}) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once, amount })
  const reduce = usePrefersReducedMotion()
  const MotionTag = m[as] || m.div

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView || reduce ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren } },
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

export const StaggerItem = ({
  children,
  as = 'div',
  distance = 24,
  className,
  ...rest
}) => {
  const MotionTag = m[as] || m.div
  return (
    <MotionTag
      className={className}
      variants={{
        hidden: { opacity: 0, transform: `translateY(${distance}px)` },
        visible: {
          opacity: 1,
          transform: 'translateY(0px)',
          transitionEnd: { transform: 'none' },
          transition: { duration: 0.5, ease: EASE },
        },
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

export default Stagger
