import React from 'react'
import Panel from './Panel'

/**
 * A table as a page of a ledger: wrap an ordinary <table> in it. The rows ink
 * in one after another, and a wide table scrolls inside the panel on a phone.
 */
const Ledger = ({ title, subtitle, children }) => (
  <Panel title={title} subtitle={subtitle} className="hp-ledger" amount={0.25}>
    <div className="hp-ledger-scroll">{children}</div>
  </Panel>
)

export default Ledger
