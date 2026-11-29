import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MotionGlobalConfig, useInView } from 'motion/react'

/**
 * Shared behaviour for the site's parchment pieces (the panels in the posts and
 * on the home page): the reveal that inks a panel in once it scrolls into view,
 * the reader's "reduce motion" setting followed live, and the pool of wand
 * light under the pointer.
 */

// useLayoutEffect on the client, useEffect on the server (avoids the SSR warning).
export const useIsoLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)'

export const wantsLessMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(REDUCE_QUERY).matches

/**
 * The reader's "reduce motion" setting, followed live.
 *
 * It also flips the motion library's global switch, so that while the reader
 * asks for less motion every animation the library starts is skipped and its
 * values jump to where they would have ended. The library's own
 * reducedMotion="user" covers neither opacity nor the full `transform` strings
 * this site animates, and reads the setting once. The switch is set here,
 * before the state update, because React re-renders inside this very event:
 * the entrances that the change triggers must already find it set.
 */
export const usePrefersReducedMotion = () => {
  const [reduce, setReduce] = useState(false)
  useIsoLayoutEffect(() => {
    const query = window.matchMedia(REDUCE_QUERY)
    const update = () => {
      MotionGlobalConfig.skipAnimations = query.matches
      setReduce(query.matches)
    }
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduce
}

/**
 * The state of a panel's ink: `plain` on the server, with no JavaScript and for
 * anyone who asked for less motion (everything visible, nothing animated);
 * `armed` once the client is here to draw it in (hidden); `shown` from the
 * first time it scrolls into view. It inks in once.
 */
export const useInkReveal = (ref, amount = 0.15) => {
  const reduce = usePrefersReducedMotion()
  const seen = useInView(ref, { once: true, amount })
  const [state, setState] = useState('plain')
  const done = useRef(false)

  useIsoLayoutEffect(() => {
    if (!wantsLessMotion()) setState((s) => (s === 'plain' ? 'armed' : s))
  }, [])

  useEffect(() => {
    if (reduce) setState('plain')
  }, [reduce])

  useEffect(() => {
    if (!seen || reduce || done.current) return
    done.current = true
    setState('shown')
  }, [seen, reduce])

  return { state, reduce, seen }
}

// onPointerMove for a panel holding a `.fm-glow`: the light follows the pointer.
export const wandLight = (event) => {
  const panel = event.currentTarget
  const bounds = panel.getBoundingClientRect()
  panel.style.setProperty('--mx', `${event.clientX - bounds.left}px`)
  panel.style.setProperty('--my', `${event.clientY - bounds.top}px`)
}
