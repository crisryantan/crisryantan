import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useInView } from 'motion/react'

/**
 * The Marauder's Map for the software factory post: a parchment map of the
 * castle that inks itself in when it scrolls into view, then walks a pair of
 * footprints from my ask to a watched merge.
 *
 * - Rooms are real buttons in a CSS grid (two columns, four from `lg`), laid out
 *   as one winding trail, so the text wraps and scales like the rest of the post.
 * - The corridors and footprints are an SVG drawn over the grid from the rooms'
 *   measured positions, and redrawn when the grid resizes.
 * - Nothing is hidden until the client has mounted, so the map reads in full with
 *   no JavaScript, and "reduce motion" skips the reveal and the tour.
 */

const avatars = {
  mcgonagall: require('../assets/images/avatars/mcgonagall.png').default,
  voldemort: require('../assets/images/avatars/voldemort.png').default,
  harry: require('../assets/images/avatars/harry.png').default,
  hermione: require('../assets/images/avatars/hermione.png').default,
  moody: require('../assets/images/avatars/moody.png').default,
  ron: require('../assets/images/avatars/ron.png').default,
  snape: require('../assets/images/avatars/snape.png').default,
  portrait: require('../assets/images/avatars/portrait.png').default,
  ollivander: require('../assets/images/avatars/ollivander.png').default,
  elves: require('../assets/images/avatars/elves.png').default,
  owlpost: require('../assets/images/avatars/owlpost.png').default,
  map: require('../assets/images/avatars/map.png').default,
}

const names = {
  mcgonagall: 'McGonagall',
  voldemort: 'Voldemort',
  harry: 'Harry',
  hermione: 'Hermione',
  moody: 'Moody',
  ron: 'Ron',
  snape: 'Snape',
  portrait: "Dumbledore's portrait",
  ollivander: 'Ollivander',
  elves: 'The house-elves',
  owlpost: 'The Owl Post',
  map: "The Marauder's Map",
  me: 'Me, the Headmaster',
  script: 'A script',
}

// The trail, in walking order. `pos` places each room on the winding grid: two
// columns by default, four from `lg`. Tailwind needs the class names spelled out.
const ROOMS = [
  {
    id: 'ask',
    place: "Headmaster's office",
    name: 'I ask',
    detail: 'in my own words',
    who: ['me'],
    pos: 'col-start-1 row-start-1 lg:col-start-1 lg:row-start-1',
    story:
      "Every job starts as plain words: mine, or a teammate's labelled issue that waits for my go. There is no ticket template to fill in.",
  },
  {
    id: 'mcg',
    place: "Deputy's office",
    name: 'McGonagall',
    detail: 'a task, or a project',
    who: ['mcgonagall'],
    pos: 'col-start-2 row-start-1 lg:col-start-2 lg:row-start-1',
    story:
      'McGonagall sizes the work to the ask. A clear change becomes one task with its checks written down. A big one becomes a project.',
  },
  {
    id: 'design',
    place: 'The Chamber',
    name: 'The design',
    detail: "hers, or Voldemort's",
    who: ['mcgonagall', 'voldemort'],
    pos: 'col-start-2 row-start-2 lg:col-start-3 lg:row-start-1',
    story:
      'A project gets a written system design first. McGonagall writes most of them, and the biggest go to Voldemort, who designs and never touches the code.',
  },
  {
    id: 'designReview',
    place: 'Staff room',
    name: 'Design review',
    detail: 'Hermione, Moody, then me',
    who: ['hermione', 'moody'],
    pos: 'col-start-1 row-start-2 lg:col-start-4 lg:row-start-1',
    story:
      'Both reviewers read the design before I do, one from each model family. I approve it last.',
  },
  {
    id: 'plan',
    place: "Headmaster's office",
    name: 'Plan approved',
    detail: 'one milestone at a time',
    who: ['me'],
    pos: 'col-start-1 row-start-3 lg:col-start-4 lg:row-start-2',
    story:
      'The project is cut into milestones, and only the next one is planned into tasks. I approve each plan before it starts.',
  },
  {
    id: 'express',
    place: 'Platform 9¾',
    name: 'The Express',
    detail: 'starts each ready step',
    who: ['script'],
    pos: 'col-start-2 row-start-3 lg:col-start-3 lg:row-start-2',
    story:
      'A script, not a model. It starts each step as soon as the steps it depends on have landed.',
  },
  {
    id: 'build',
    place: 'The pitch',
    name: 'Harry builds',
    detail: 'Snape reads, checks poll',
    who: ['harry'],
    pos: 'col-start-2 row-start-4 lg:col-start-2 lg:row-start-2',
    echo: 'dungeons',
    story:
      "Harry builds up to three tasks at once, each in its own checkout, and builds ahead on a change that's reviewed but not merged yet. A step that needs data goes down to Snape instead.",
  },
  {
    id: 'review',
    place: 'The library',
    name: 'Review',
    detail: 'Hermione or Moody',
    who: ['hermione', 'moody'],
    pos: 'col-start-1 row-start-4 lg:col-start-1 lg:row-start-2',
    story:
      'The other model family reviews every change, fresh each time, and runs the tests in a sandbox. Findings go back to Harry until it passes.',
  },
  {
    id: 'lane',
    place: 'The Sorting Hat',
    name: 'Lane set',
    detail: 'low risk can merge itself',
    who: ['script'],
    pos: 'col-start-1 row-start-5 lg:col-start-1 lg:row-start-3',
    story:
      'Each change is sorted by risk, by rules my team can read and change in the repo. The lowest-risk lane can merge on its own once it has earned that, and anything riskier stays mine.',
  },
  {
    id: 'merge',
    place: "Headmaster's office",
    name: 'Merged if clean',
    detail: 'me, an AI agent or the line',
    who: ['me'],
    pos: 'col-start-2 row-start-5 lg:col-start-2 lg:row-start-3',
    story:
      'Harry keeps his PR green until then. A clean, reviewed change gets merged: by me, by an agent, or by the line itself for the lowest-risk lane.',
  },
  {
    id: 'watch',
    place: 'The hoops',
    name: 'Ron watches',
    detail: '24 hours after the merge',
    who: ['ron'],
    pos: 'col-start-2 row-start-6 lg:col-start-3 lg:row-start-3',
    echo: 'corridors',
    story:
      'Ron watches each merge for a day. A red check pauses the project and opens a draft revert.',
  },
  {
    id: 'check',
    place: 'Clock tower',
    name: 'Milestone check',
    detail: 'next plan, or done',
    who: ['script'],
    pos: 'col-start-1 row-start-6 lg:col-start-4 lg:row-start-3',
    story:
      "When a milestone's tasks have landed, its end-to-end check has to pass. Then the next milestone gets planned, or the project is done.",
  },
]

// The rooms off the trail: the supporting cast, at work whatever the task.
const SIDE = [
  {
    id: 'corridors',
    when: 'Everywhere',
    place: 'The corridors',
    name: "The Marauder's Map",
    detail: 'watches every PR and check',
    who: ['map'],
    story:
      'A script, not a model. It watches PRs and CI, wakes Ron when something changes, and closes a task once it can prove the merge landed.',
  },
  {
    id: 'dungeons',
    when: 'On call',
    place: 'The dungeons',
    name: 'Snape',
    detail: 'reads the data, answers the alerts',
    who: ['snape'],
    story:
      'Snape reads data with a query behind every number, and any step that needs a data read comes down here. When an alert pages the team he investigates it first, remembers how that monitor has behaved before, and brings back a fix PR when someone on call asks.',
  },
  {
    id: 'owlery',
    when: 'Always',
    place: 'The Owlery',
    name: 'The Owl Post',
    detail: 'stamps every sender',
    who: ['owlpost'],
    story:
      'Desks post only to their own outbox, and the Owl Post stamps every sender, so no agent can speak as another.',
  },
  {
    id: 'pensieve',
    when: 'Overnight',
    place: 'The Pensieve',
    name: "Dumbledore's portrait",
    detail: "the factory's memory",
    who: ['portrait'],
    story:
      "Each weeknight Dumbledore's portrait reviews the day and keeps the memory current: what every desk knows, and why each rule exists.",
  },
  {
    id: 'shop',
    when: 'Alongside',
    place: 'The model shop',
    name: 'Ollivander',
    detail: 'a model for each desk',
    who: ['ollivander'],
    story:
      'A script that fits each desk with a model from its family, and moves desks along when a model is down. Costlier moves wait for me.',
  },
  {
    id: 'kitchens',
    when: 'Nightly',
    place: 'The kitchens',
    name: 'The house-elves',
    detail: "clear what's gone stale",
    who: ['elves'],
    story:
      "Every night the elves clear out what's gone stale: old owls, logs and drafts nobody started. It all goes into a bin first.",
  },
]

const ROUTES = {
  big: ROOMS.map((room) => room.id),
  small: ['ask', 'mcg', 'build', 'review', 'lane', 'merge', 'watch'],
}
const ROUTE_LABELS = { big: 'A big project', small: 'A small task' }
const BY_ID = Object.fromEntries([...ROOMS, ...SIDE].map((r) => [r.id, r]))

const pairs = (ids) => ids.slice(1).map((id, i) => `${ids[i]}>${id}`)
const MAIN_PAIRS = pairs(ROUTES.big)
const SHORT_WAY = 'mcg>build'
const NEXT_MILESTONE = 'check>plan'
const ALL_PAIRS = [
  ...new Set([...MAIN_PAIRS, ...pairs(ROUTES.small), NEXT_MILESTONE]),
]

const DWELL_MS = 1700
const END_DWELL_MS = 3200
const STEP_MS = 110
const round = (n) => Math.round(n * 10) / 10

// Footprints along a polyline: left, right, left, each turned to face the way
// it walks.
const footprints = (points, spacing = 14) => {
  const prints = []
  let carry = spacing * 0.55
  let left = true
  for (let i = 0; i < points.length - 1; i += 1) {
    const [x1, y1] = points[i]
    const [x2, y2] = points[i + 1]
    const length = Math.hypot(x2 - x1, y2 - y1)
    if (length === 0) continue
    const ux = (x2 - x1) / length
    const uy = (y2 - y1) / length
    const heading = (Math.atan2(uy, ux) * 180) / Math.PI + 90
    let d = carry
    while (d < length - 3) {
      const side = left ? -1 : 1
      prints.push({
        x: round(x1 + ux * d + uy * 4 * side),
        y: round(y1 + uy * d - ux * 4 * side),
        rot: round(heading - side * 9),
      })
      left = !left
      d += spacing
    }
    carry = d - length
  }
  return prints
}

const toPath = (points) =>
  points.map(([x, y], i) => `${i ? 'L' : 'M'}${round(x)},${round(y)}`).join(' ')

// Every corridor, passage and footprint, from where the rooms actually sit.
const buildGeometry = (boxes, width, height) => {
  const box = (id) => {
    const b = boxes[id]
    return {
      ...b,
      r: b.x + b.w,
      b: b.y + b.h,
      cx: b.x + b.w / 2,
      cy: b.y + b.h / 2,
    }
  }
  const all = ROOMS.map((room) => box(room.id))
  const minX = Math.min(...all.map((b) => b.x))
  const maxR = Math.max(...all.map((b) => b.r))
  const pad = 6

  const link = (fromId, toId) => {
    const a = box(fromId)
    const b = box(toId)
    if (Math.abs(a.cy - b.cy) < Math.min(a.h, b.h) / 2) {
      const y = (a.cy + b.cy) / 2
      return b.x > a.x
        ? [
            [a.r + pad, y],
            [b.x - pad, y],
          ]
        : [
            [a.x - pad, y],
            [b.r + pad, y],
          ]
    }
    const down = b.y > a.y
    const gap = down ? b.y - a.b : a.y - b.b
    if (Math.abs(a.cx - b.cx) < 8 && gap < a.h) {
      return down
        ? [
            [a.cx, a.b + pad],
            [b.cx, b.y - pad],
          ]
        : [
            [a.cx, a.y - pad],
            [b.cx, b.b + pad],
          ]
    }
    // Same column but rooms in between: go round by the outer margin.
    const right = a.r >= maxR - 8
    const margin = right ? maxR + 12 : minX - 12
    const nudge = down ? 12 : -12
    const edge = (room) => (right ? room.r + 2 : room.x - 2)
    return [
      [edge(a), a.cy + nudge],
      [margin, a.cy + nudge],
      [margin, b.cy - nudge],
      [edge(b), b.cy - nudge],
    ]
  }

  const links = {}
  ALL_PAIRS.forEach((key) => {
    const [from, to] = key.split('>')
    const points = link(from, to)
    const prints = footprints(points)
    links[key] = {
      d: toPath(points),
      points,
      prints,
      ms: prints.length * STEP_MS + 420,
    }
  })

  // "Changes? Back to Harry": an arc under the corridor from the library to the pitch.
  const review = box('review')
  const build = box('build')
  const below = Math.min(
    ...all.filter((b) => b.y > review.b + 4).map((b) => b.y - review.b)
  )
  const dip = Math.min((Number.isFinite(below) ? below : 40) * 0.6, 30)
  const leftward = review.x > build.x
  const sx = leftward ? review.x + 30 : review.r - 30
  const ex = leftward ? build.r - 30 : build.x + 30
  const y0 = review.b + 4
  const back = {
    d: `M${round(sx)},${round(y0)} Q${round((sx + ex) / 2)},${round(
      y0 + dip
    )} ${round(ex)},${round(y0)}`,
  }

  const chips = []
  const middle = (key) => {
    const { points } = links[key]
    if (points.length !== 2) return null
    return [
      (points[0][0] + points[1][0]) / 2,
      (points[0][1] + points[1][1]) / 2,
    ]
  }
  const shortWay = middle(SHORT_WAY)
  if (shortWay)
    chips.push({
      id: 'short',
      text: 'the short way',
      x: shortWay[0] + 10,
      y: shortWay[1],
      side: true,
    })
  const next = middle(NEXT_MILESTONE)
  if (next)
    chips.push({
      id: 'next',
      text: 'next milestone',
      x: next[0] - 10,
      y: next[1],
      side: true,
      flip: true,
    })
  chips.push({
    id: 'back',
    text: 'changes? back to Harry',
    x: (sx + ex) / 2,
    y: y0 + dip / 2 - 9,
  })

  return { width, height, links, back, chips }
}

const useIsoLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)'
const wantsLessMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(REDUCE_QUERY).matches

// The reader's "reduce motion" setting, followed live: turning it on mid-tour
// stops the tour.
const usePrefersReducedMotion = () => {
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

// Two small line drawings for rooms with no portrait: my hat, and a scroll for a
// script.
const Glyph = ({ kind }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {kind === 'me' ? (
      <>
        <path d="M12 3 L16 15 H8 Z" />
        <ellipse cx="12" cy="17.5" rx="8.5" ry="2.6" />
      </>
    ) : (
      <>
        <path d="M8 4 H19 V17 A3 3 0 0 1 16 20 H6 A3 3 0 0 1 3 17 V16 H13 V17 A3 3 0 0 0 16 20" />
        <path d="M8 4 V16 M11.5 8.5 H16 M11.5 12 H16" />
      </>
    )}
  </svg>
)

const Who = ({ who, offset = 0 }) => (
  <span className="fm-who" aria-hidden="true">
    {who.map((key, i) => (
      <span key={key} style={{ '--i': offset + i }}>
        {avatars[key] ? (
          <img src={avatars[key]} alt="" width="60" height="60" />
        ) : (
          <Glyph kind={key} />
        )}
      </span>
    ))}
  </span>
)

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path d={d} fill="currentColor" />
  </svg>
)

const FleetMap = () => {
  const reduce = usePrefersReducedMotion()
  const figureRef = useRef(null)
  const gridRef = useRef(null)
  const roomEls = useRef({})
  const autoStart = useRef(null)
  const revealed = useRef(false)
  const seen = useInView(figureRef, { once: true, amount: 0.15 })
  const onScreen = useInView(figureRef, { amount: 0.05 })

  const [state, setState] = useState('plain') // plain | armed | shown
  const [routeKey, setRouteKey] = useState('big')
  const [step, setStep] = useState(0)
  const [walking, setWalking] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [picked, setPicked] = useState(null)
  const [lap, setLap] = useState(0)
  const [geo, setGeo] = useState(null)

  const route = ROUTES[routeKey]
  const routePairs = useMemo(() => pairs(route), [route])
  const last = route.length - 1
  const activeId = route[Math.min(step, last)]
  const shown = BY_ID[picked || activeId]
  const echo = !picked && BY_ID[activeId].echo

  // Hide the ink only once the client is here to draw it back in.
  useIsoLayoutEffect(() => {
    if (!wantsLessMotion()) setState((s) => (s === 'plain' ? 'armed' : s))
  }, [])

  // Less motion: everything stays inked in, and nothing plays by itself.
  useEffect(() => {
    if (!reduce) return
    setState('plain')
    setPlaying(false)
  }, [reduce])

  const cancelAutoStart = () => {
    clearTimeout(autoStart.current)
    autoStart.current = null
  }

  // The reveal, then the tour starts by itself unless the reader got there
  // first. Once only: a setting switched off and on again replays neither.
  useEffect(() => {
    if (!seen || reduce || revealed.current) return undefined
    revealed.current = true
    setState('shown')
    autoStart.current = setTimeout(() => {
      autoStart.current = null
      setPlaying(true)
    }, 1900)
    return () => {
      // Cut short before the tour began: let the reveal run again next time.
      if (autoStart.current) revealed.current = false
      cancelAutoStart()
    }
  }, [seen, reduce])

  // A walk only lasts while the tour is playing in view: paused or scrolled
  // away mid-corridor, it arrives at once, so the footprints and the timer
  // never drift apart.
  useEffect(() => {
    if (!walking || (playing && onScreen)) return
    setWalking(false)
    setStep((s) => Math.min(last, s + 1))
  }, [walking, playing, onScreen, last])

  const measure = useCallback(() => {
    const grid = gridRef.current
    if (!grid) return
    const boxes = {}
    for (const room of ROOMS) {
      const el = roomEls.current[room.id]
      if (!el) return
      boxes[room.id] = {
        x: el.offsetLeft,
        y: el.offsetTop,
        w: el.offsetWidth,
        h: el.offsetHeight,
      }
    }
    setGeo(buildGeometry(boxes, grid.clientWidth, grid.clientHeight))
  }, [])

  useIsoLayoutEffect(() => {
    measure()
    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(gridRef.current)
    return () => observer.disconnect()
  }, [measure])

  // The tour: dwell in a room, walk the corridor, arrive in the next.
  useEffect(() => {
    if (!playing || !onScreen || !geo) return undefined
    const atEnd = step >= last
    const wait = walking
      ? geo.links[routePairs[step]].ms
      : atEnd
        ? END_DWELL_MS
        : DWELL_MS
    const timer = setTimeout(() => {
      if (walking) {
        setWalking(false)
        setStep((s) => s + 1)
      } else if (atEnd) {
        setStep(0)
        setLap((n) => n + 1)
      } else {
        setWalking(true)
      }
    }, wait)
    return () => clearTimeout(timer)
  }, [playing, onScreen, geo, step, walking, last, routePairs])

  const choose = (id) => {
    cancelAutoStart()
    setPlaying(false)
    setWalking(false)
    const index = route.indexOf(id)
    if (index >= 0) {
      setStep(index)
      setPicked(null)
    } else {
      setPicked(id)
    }
  }

  const go = (delta) => {
    cancelAutoStart()
    setPlaying(false)
    setWalking(false)
    setPicked(null)
    setStep((s) => Math.max(0, Math.min(last, s + delta)))
  }

  const follow = (key) => {
    cancelAutoStart()
    setRouteKey(key)
    setStep(0)
    setWalking(false)
    setPicked(null)
    setLap((n) => n + 1)
    setPlaying(!reduce)
  }

  const togglePlay = () => {
    cancelAutoStart()
    setPicked(null)
    if (!playing && step >= last) setStep(0)
    setPlaying((p) => !p)
  }

  const glow = (event) => {
    const figure = figureRef.current
    if (!figure) return
    const bounds = figure.getBoundingClientRect()
    figure.style.setProperty('--mx', `${event.clientX - bounds.left}px`)
    figure.style.setProperty('--my', `${event.clientY - bounds.top}px`)
  }

  return (
    <figure
      ref={figureRef}
      className="fm"
      data-state={state}
      data-route={routeKey}
      onPointerMove={glow}
      aria-label="The Marauder's Map: how work moves through the factory"
    >
      <span className="fm-glow" aria-hidden="true" />
      <span className="fm-owl" key={lap} aria-hidden="true">
        <img src={avatars.owlpost} alt="" width="60" height="60" />
      </span>

      <figcaption className="fm-head">
        <span className="fm-title">
          <img src={avatars.map} alt="" width="72" height="72" />
          <span>
            <strong>The Marauder's Map</strong>
            <em>From my ask to a watched merge</em>
          </span>
        </span>
        <span className="fm-controls">
          <span
            className="fm-toggle"
            role="group"
            aria-label="Which trail to follow"
          >
            {Object.keys(ROUTES).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={routeKey === key}
                onClick={() => follow(key)}
              >
                {ROUTE_LABELS[key]}
              </button>
            ))}
          </span>
          <button
            type="button"
            className="fm-btn"
            onClick={togglePlay}
            aria-label={playing ? 'Pause the tour' : 'Play the tour'}
          >
            <Icon
              d={playing ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5v14l11-7z'}
            />
          </button>
        </span>
      </figcaption>

      <div className="fm-grid" ref={gridRef}>
        {geo && (
          <svg
            className="fm-ink"
            width={geo.width}
            height={geo.height}
            viewBox={`0 0 ${geo.width} ${geo.height}`}
            aria-hidden="true"
          >
            <defs>
              <marker
                id="fm-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M0,0 L10,5 L0,10 z" className="fm-arrowhead" />
              </marker>
            </defs>
            {MAIN_PAIRS.map((key) => (
              <path
                key={key}
                className="fm-corridor"
                d={geo.links[key].d}
                data-dim={!routePairs.includes(key)}
              />
            ))}
            <path
              className="fm-passage"
              d={geo.links[SHORT_WAY].d}
              data-on={routeKey === 'small'}
              markerEnd="url(#fm-arrow)"
            />
            <path
              className="fm-passage"
              d={geo.links[NEXT_MILESTONE].d}
              data-dim={routeKey === 'small'}
              markerEnd="url(#fm-arrow)"
            />
            <path
              className="fm-passage"
              d={geo.back.d}
              markerEnd="url(#fm-arrow)"
            />
            {routePairs.map((key, index) => {
              const mode =
                index < step
                  ? 'done'
                  : index === step && walking
                    ? 'walk'
                    : 'off'
              return (
                <g key={`${routeKey}-${lap}-${key}`}>
                  {geo.links[key].prints.map((print, n) => (
                    <g
                      key={n}
                      transform={`translate(${print.x} ${print.y}) rotate(${print.rot})`}
                    >
                      <g
                        className="fm-print"
                        data-mode={mode}
                        style={{ '--n': n }}
                      >
                        <ellipse cx="0" cy="-3.1" rx="3" ry="4.4" />
                        <ellipse cx="0" cy="4.7" rx="2.2" ry="2.5" />
                      </g>
                    </g>
                  ))}
                </g>
              )
            })}
          </svg>
        )}

        {ROOMS.map((room, index) => (
          <button
            key={room.id}
            ref={(el) => {
              roomEls.current[room.id] = el
            }}
            type="button"
            className={`fm-room ${room.pos}`}
            style={{ '--i': index }}
            data-active={!picked && activeId === room.id}
            data-dim={!route.includes(room.id)}
            aria-pressed={shown.id === room.id}
            onClick={() => choose(room.id)}
          >
            <Who who={room.who} offset={index} />
            <span className="fm-place">{room.place}</span>
            <span className="fm-name">{room.name}</span>
            <span className="fm-detail">{room.detail}</span>
          </button>
        ))}

        {geo &&
          geo.chips.map((chip) => (
            <span
              key={chip.id}
              className="fm-chip"
              data-side={chip.side || undefined}
              data-flip={chip.flip || undefined}
              data-dim={
                (chip.id === 'short' && routeKey !== 'small') ||
                (chip.id === 'next' && routeKey === 'small') ||
                undefined
              }
              style={{ left: round(chip.x), top: round(chip.y) }}
              aria-hidden="true"
            >
              {chip.text}
            </span>
          ))}
      </div>

      <div className="fm-aside">
        <span className="fm-aside-title">Alongside, at all hours</span>
        <div className="fm-side-grid">
          {SIDE.map((room, index) => (
            <button
              key={room.id}
              type="button"
              className="fm-side"
              style={{ '--i': ROOMS.length + index }}
              data-echo={echo === room.id}
              aria-pressed={shown.id === room.id}
              onClick={() => choose(room.id)}
            >
              <Who who={room.who} offset={index} />
              <span className="fm-place">
                <span className="fm-when">{room.when} · </span>
                {room.place}
              </span>
              <span className="fm-name">{room.name}</span>
              <span className="fm-detail">{room.detail}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="fm-note" aria-live={playing ? 'off' : 'polite'}>
        <span
          className="fm-progress"
          style={{
            '--p': picked ? 0 : (step + (walking ? 0.5 : 0)) / last,
          }}
          aria-hidden="true"
        />
        <Who who={shown.who} key={`who-${shown.id}`} />
        <span className="fm-note-text" key={shown.id}>
          <span className="fm-note-step">
            {picked ? (
              <span className="fm-when">{shown.when} · </span>
            ) : (
              <>
                Step {step + 1} of {route.length}
                <span className="fm-when"> · {ROUTE_LABELS[routeKey]}</span>
                {' · '}
              </>
            )}
            {shown.place}
          </span>
          <span className="fm-note-title">
            {shown.name}
            <span className="fm-note-names">
              {shown.who.map((key) => names[key]).join(' and ')}
            </span>
          </span>
          <span className="fm-note-story">{shown.story}</span>
        </span>
        <span className="fm-note-nav">
          <button
            type="button"
            className="fm-btn"
            onClick={() => go(-1)}
            disabled={!picked && step === 0}
            aria-label="Previous room"
          >
            <Icon d="M15 5l-7 7 7 7z" />
          </button>
          <button
            type="button"
            className="fm-btn"
            onClick={() => go(1)}
            disabled={!picked && step >= last}
            aria-label="Next room"
          >
            <Icon d="M9 5l7 7-7 7z" />
          </button>
        </span>
      </div>
    </figure>
  )
}

export default FleetMap
