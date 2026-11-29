import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'

/**
 * Shared behaviour for the software factory post's parchment pieces (the map,
 * the roster, the Pensieve and the rest): the reveal that inks a panel in once
 * it scrolls into view, the reader's "reduce motion" setting followed live, and
 * the pool of wand light under the pointer.
 */

// useLayoutEffect on the client, useEffect on the server (avoids the SSR warning).
export const useIsoLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)'

export const wantsLessMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(REDUCE_QUERY).matches

// The reader's "reduce motion" setting, followed live.
export const usePrefersReducedMotion = () => {
  const [reduce, setReduce] = useState(false)
  useIsoLayoutEffect(() => {
    const query = window.matchMedia(REDUCE_QUERY)
    const update = () => setReduce(query.matches)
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
