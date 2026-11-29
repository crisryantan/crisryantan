import React, { useRef, useState } from 'react'
import { useInkReveal, wandLight } from '../ink/hooks'

/**
 * The Pensieve as a basin: what is poured in on the left, the pool in the
 * middle, and who gets to look on the right. The switch shows what changes for
 * a public repo. The two keepers who tend the pool sit underneath.
 */
const FEEDS = [
  {
    name: 'The knowledge folder',
    text: 'People write it.',
  },
  {
    name: 'The table of facts',
    text: 'Scripts and accepted lessons write it.',
  },
  {
    name: 'Session extracts',
    text: 'A hook stores one when a session ends: short and scrubbed, never the tool output.',
    aside: true,
  },
]

const READERS = [
  {
    name: 'Every run',
    text: 'One selector picks what the run needs. A new session starts from a short digest and its last checkpoint.',
  },
  {
    name: 'Reviews',
    text: 'Hermione and Moody get the facts about the files a change touches, numbered and marked as data.',
    who: ['Hermione', 'Moody'],
    guarded: true,
  },
  {
    name: 'Designs',
    text: 'Whoever writes a design, and both reviewers, get the same facts for the repos it touches.',
    guarded: true,
  },
]

const KEEPERS = [
  {
    who: "Dumbledore's portrait",
    when: 'Each weeknight',
    text: 'Reviews the day for anything a desk had to look up twice. His additions apply on their own. His edits and removals wait for me.',
  },
  {
    who: 'The house-elves',
    when: 'Every night',
    text: 'Clear out what no desk uses anymore. Everything they remove goes to a bin first.',
  },
]

const NOTES = {
  private:
    'On a private repo, a review or a design gets the facts for what it touches, and checks each against the code before leaning on it.',
  public: 'On a public repo, reviews and designs never get these facts.',
}

// Three lines that meet at the bowl. Stretched to the gap, so the ends sit at
// the middle of each card whatever the height.
const Flow = ({ side, off }) => (
  <span className="hp-flow" data-side={side} aria-hidden="true">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      {[16.667, 50, 83.333].map((y, index) => (
        <path
          key={y}
          d={
            side === 'in'
              ? `M0,${y} C55,${y} 45,50 100,50`
              : `M0,50 C55,50 45,${y} 100,${y}`
          }
          data-off={(off && off.includes(index)) || undefined}
        />
      ))}
    </svg>
  </span>
)

const Pensieve = ({ avatars }) => {
  const ref = useRef(null)
  const { state } = useInkReveal(ref, 0.2)
  const [repo, setRepo] = useState('private')
  const sealed = repo === 'public'

  return (
    <figure
      ref={ref}
      className="fm hp-pensieve"
      data-state={state}
      data-repo={repo}
      onPointerMove={wandLight}
    >
      <span className="fm-glow" aria-hidden="true" />
      <figcaption className="fm-head">
        <span className="fm-title">
          <span>
            <strong>The Pensieve</strong>
            <em>What goes in, and who gets to look</em>
          </span>
        </span>
        <span className="fm-controls hp-live-only">
          <span
            className="fm-toggle"
            role="group"
            aria-label="The kind of repo being worked on"
          >
            <button
              type="button"
              aria-pressed={!sealed}
              onClick={() => setRepo('private')}
            >
              Private repo
            </button>
            <button
              type="button"
              aria-pressed={sealed}
              onClick={() => setRepo('public')}
            >
              Public repo
            </button>
          </span>
        </span>
      </figcaption>

      <div className="hp-pool">
        <ul className="hp-col" aria-label="What goes in">
          {FEEDS.map((feed, index) => (
            <li key={feed.name} className="hp-slot">
              <span
                className="hp-card hp-ink"
                data-aside={feed.aside || undefined}
                style={{ '--i': index }}
              >
                <span className="fm-name">{feed.name}</span>
                <span className="fm-detail">{feed.text}</span>
              </span>
            </li>
          ))}
        </ul>

        <Flow side="in" />

        <div className="hp-basin hp-ink" style={{ '--i': 3 }}>
          <span className="hp-basin-label" data-at="top">
            One current fact per subject
          </span>
          <span className="hp-bowl" aria-hidden="true">
            <span className="hp-liquid">
              <span className="hp-swirl" />
              <span className="hp-swirl" />
              <svg className="hp-wisps" viewBox="0 0 100 100">
                <path d="M50 50 C58 42 70 46 70 58 C70 74 48 80 36 68 C22 54 30 28 52 24" />
                <path d="M50 50 C44 56 34 52 35 42 C36 30 54 26 64 36" />
                <path d="M50 50 C52 60 64 64 72 54" />
              </svg>
            </span>
          </span>
          <span className="hp-basin-label" data-at="bottom">
            Old ones stay in the bowl, with their dates
          </span>
        </div>

        <Flow side="out" off={sealed ? [1, 2] : null} />

        <ul className="hp-col" aria-label="Who gets to look">
          {READERS.map((reader, index) => (
            <li key={reader.name} className="hp-slot">
              <span
                className="hp-card hp-ink"
                data-sealed={(reader.guarded && sealed) || undefined}
                style={{ '--i': 4 + index }}
              >
                {reader.who && (
                  <span className="fm-who" aria-hidden="true">
                    {reader.who.map((name, n) => (
                      <span key={name} style={{ '--i': n }}>
                        <img
                          src={avatars[name]}
                          alt=""
                          width="60"
                          height="60"
                        />
                      </span>
                    ))}
                  </span>
                )}
                <span className="fm-name">{reader.name}</span>
                <span className="fm-detail">{reader.text}</span>
                {reader.guarded && (
                  <span className="hp-seal-mark" aria-hidden="true">
                    Sealed
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p
        className="hp-pensieve-note hp-ink hp-live-only"
        style={{ '--i': 7 }}
        aria-live="polite"
      >
        <span key={repo}>{NOTES[repo]}</span>
      </p>

      <div className="fm-aside">
        <span className="fm-aside-title">Tending the pool</span>
        <ul className="hp-keepers">
          {KEEPERS.map((keeper, index) => (
            <li
              key={keeper.who}
              className="hp-keeper hp-ink"
              style={{ '--i': 8 + index }}
            >
              <img
                src={avatars[keeper.who]}
                alt=""
                width="60"
                height="60"
                loading="lazy"
              />
              <span>
                <span className="fm-place">{keeper.when}</span>
                <span className="fm-name">{keeper.who}</span>
                <span className="fm-detail">{keeper.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  )
}

export default Pensieve
