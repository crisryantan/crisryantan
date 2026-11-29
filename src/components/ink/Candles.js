import React from 'react'

// Where each candle hangs, as a share of the hero, and how it drifts.
const CANDLES = [
  { left: '7%', top: '16%', size: 1, delay: '-1s' },
  { left: '17%', top: '44%', size: 0.75, delay: '-3.2s' },
  { left: '29%', top: '12%', size: 0.85, delay: '-2.1s' },
  { left: '71%', top: '10%', size: 0.9, delay: '-4.4s' },
  { left: '83%', top: '38%', size: 0.75, delay: '-0.6s' },
  { left: '93%', top: '18%', size: 1, delay: '-2.8s' },
  { left: '62%', top: '58%', size: 0.65, delay: '-5s' },
  { left: '38%', top: '64%', size: 0.65, delay: '-3.7s' },
]

/**
 * Floating candles for the night theme: they hang over the hero the way they
 * hang under the Great Hall's ceiling. Decoration only, shown in dark mode,
 * and stilled under "reduce motion". Needs a `relative` parent.
 */
const Candles = () => (
  <div className="hp-candles" aria-hidden="true">
    {CANDLES.map((candle) => (
      <span
        key={`${candle.left}-${candle.top}`}
        className="hp-candle"
        style={{
          left: candle.left,
          top: candle.top,
          '--size': candle.size,
          animationDelay: candle.delay,
        }}
      >
        <i />
      </span>
    ))}
  </div>
)

export default Candles
