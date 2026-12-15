import React from 'react'
import { Link } from 'gatsby'
import ArticleLayout from '../../components/ArticleLayout'
import FleetMap from '../../components/FleetMap'
import HallCompare from '../../components/factory/HallCompare'
import Evals from '../../components/factory/Evals'
import Pensieve from '../../components/factory/Pensieve'
import PrioriTrace from '../../components/factory/PrioriTrace'
import Roster from '../../components/factory/Roster'
import ThreeLayers from '../../components/factory/ThreeLayers'
import WeeklyJump from '../../components/factory/WeeklyJump'

const title = 'Harry Potter and the Order of the Agents'
const description =
  'Software factories are all the rage, so I decided to join the bandwagon and model mine on the magical world of Harry Potter.'

const desks = [
  [
    'McGonagall',
    'Chief of Staff',
    'Turns what I ask for into work the factory can do. A small ask she just answers, a clear change becomes one task, and a big one becomes a project with a design and milestones. Tickets from my teammates go through her too. She hands each task to Harry, decides what happens next after every review, and brings me only what needs me.',
  ],
  [
    'Voldemort',
    'Systems Architect',
    "Designs the biggest projects, on the most capable model I have. Hermione and Moody review his designs, and I approve them. He's the most powerful wizard in the castle, so he designs and never touches the code.",
  ],
  [
    'Harry',
    'Senior Engineer',
    "Builds the code, a few tasks at a time. He fixes what the reviewers find, opens the PR, and looks after it until it merges: failing checks, conflicts, and my teammates' comments all come back to him.",
  ],
  [
    'Hermione',
    'Staff Engineer',
    'Reviews what Harry builds, with a different model family than the one that wrote it. She starts fresh every time, runs the tests herself, and nothing goes out without her pass. She also fact-checks what the review bots say.',
  ],
  [
    'Moody',
    'Security Reviewer',
    "Reviews code written by Claude, my own sessions included, security first. Nothing gets pushed without a pass from the other model family. He brings constant vigilance and trusts nothing he hasn't checked himself. My teammates can ask him for a review too.",
  ],
  [
    'Ron',
    'Release Engineer',
    'Watches CI, deploys, and releases, and sorts every change into routine or needs-me. When a build breaks he calls it real, flaky, or infra, and he keeps an eye on each merge for a day after it lands. He writes the morning PR lineup and the weekly scoreboard. He kept goal at school, which fits watching everything coming at the hoops.',
  ],
  [
    "The Marauder's Map",
    'Patrol',
    'Watches every PR and check, wakes Ron when something changes, and declares mischief managed once a merged task has landed.',
  ],
  [
    'Snape',
    'Data Analyst',
    "Answers questions with data, and shows the query behind every number. When an alert pages the team he's on it first with what broke and why, he remembers how each alert has behaved before, and he brings back a fix when someone on call asks for one. His potions book is full of corrections to the official recipe, the attitude I want from whoever reads my data.",
  ],
  [
    "Dumbledore's portrait",
    'Knowledge Manager',
    "Reviews the day each weeknight and keeps the factory's memory up to date: what every desk knows, and why each rule exists.",
  ],
  [
    'Ollivander',
    'Model Keeper',
    'Fits each desk with the right model the way he fits wands, and moves a desk to another one when its model is down. Costlier moves wait for me.',
  ],
  [
    'The house-elves',
    'Cleanup',
    "Every night they clear out what's gone stale, so the factory doesn't fill up with old messages, logs, and drafts. Like the real ones, they work while the castle sleeps.",
  ],
]

// Each desk's badge, drawn from the books' descriptions in one chibi style.
const avatars = {
  McGonagall: require('../../assets/images/avatars/mcgonagall.png').default,
  Voldemort: require('../../assets/images/avatars/voldemort.png').default,
  Harry: require('../../assets/images/avatars/harry.png').default,
  Hermione: require('../../assets/images/avatars/hermione.png').default,
  Moody: require('../../assets/images/avatars/moody.png').default,
  Ron: require('../../assets/images/avatars/ron.png').default,
  "The Marauder's Map": require('../../assets/images/avatars/map.png').default,
  Snape: require('../../assets/images/avatars/snape.png').default,
  "Dumbledore's portrait": require('../../assets/images/avatars/portrait.png')
    .default,
  Ollivander: require('../../assets/images/avatars/ollivander.png').default,
  'The house-elves': require('../../assets/images/avatars/elves.png').default,
}

// The circles the roster's chips light up, and shorter names for its wall.
const circles = [
  { id: 'all', label: 'Everyone' },
  { id: 'plans', label: 'Plans', names: ['McGonagall', 'Voldemort'] },
  { id: 'builds', label: 'Builds', names: ['Harry', 'Hermione', 'Moody'] },
  {
    id: 'watches',
    label: 'Watches',
    names: ['Ron', "The Marauder's Map", 'Snape'],
  },
  {
    id: 'house',
    label: 'Keeps house',
    names: ["Dumbledore's portrait", 'Ollivander', 'The house-elves'],
  },
]

const shortNames = {
  "The Marauder's Map": 'The Map',
  "Dumbledore's portrait": 'The portrait',
  'The house-elves': 'The elves',
}

const SoftwareFactoryPage = () => (
  <ArticleLayout
    title={title}
    description={description}
    date="October 5, 2026"
    readTime="8 min read"
    category="AI & Productivity"
    slug="/blog/software-factory"
    tags={['AI & Productivity', 'AI Agents', 'Developer Workflow']}
  >
    <p className="text-lg italic mb-8">
      Software factories are all the rage, so I decided to join the bandwagon
      and model mine on the magical world of Harry Potter.
    </p>
    <p>
      McGonagall drafts the tasks. Harry builds them. Hermione and Moody review
      the code from the other model family. Ron keeps goal on CI, and Snape is
      first on any alert. Voldemort designs the big projects, and the
      house-elves clean up overnight. I'm the Headmaster, which mostly means
      making the calls they bring back to my office.
    </p>
    <p>
      Over the summer I averaged about 90 GitHub contributions a week. Since the
      factory went live in October, it's been about 380.
    </p>
    <WeeklyJump
      before={{ label: 'Over the summer', value: 90 }}
      after={{ label: 'Since the factory went live in October', value: 380 }}
      graphLight={{
        src: require('../../assets/images/github-contributions-light.png')
          .default,
        alt: 'GitHub contribution graph for the past year. Squares are light through the summer and turn much darker from the first week of October.',
      }}
      graphDark={{
        src: require('../../assets/images/github-contributions-dark.png')
          .default,
        alt: 'GitHub contribution graph for the past year. Squares are faint through the summer and turn much brighter from the first week of October.',
      }}
      caption="My public GitHub contribution graph on 22 November 2026. The jump starts the week the factory went live."
    />

    <h2>What I mean by a software factory</h2>
    <p>
      For me, a software factory is the whole path from an ask to a reviewed PR,
      run by agents. I set the outcome and make the calls. The agents do the
      work, and nothing moves on until it's been checked.
    </p>
    <p>It's built in three layers.</p>
    <ThreeLayers />
    <p>
      Scripts handle messages, worktrees, checks, and watching for changes.
      Models handle the parts that need judgment. Each task starts fresh with
      only the context it needs, and no agent reviews its own work.
    </p>
    <p>
      People have started calling the code around the models the harness: the
      gates, the checks, and the room each task works in. In my factory that's
      the castle itself. The teachers use judgment and the castle doesn't. The
      Fat Lady wants the password however good your argument is. So a rule that
      has to hold every time gets built into the castle as a door, and a desk's
      instructions only carry the parts that need judgment.
    </p>
    <p>
      Work comes in through whichever door is nearest: my own words, a label on
      an issue or a PR, or a message in our team chat. New tickets get sorted
      into build it, split it, ask me, or leave it for later. When an agent hits
      a real question, it writes down the options and the one it would pick,
      parks that one task, and everything else keeps moving.
    </p>
    <p>
      In a factory, code stops being something I write by hand and becomes what
      the factory produces: the intent goes in as a written spec, agents turn it
      into changes, and checks decide whether each change is good enough to move
      on.
    </p>

    <h2 id="map">The Marauder's Map</h2>
    <p>
      This is how work moves through the castle, footprints and all. The trail
      follows an ask from my words to a watched merge. A small task takes the
      short way to Harry, and a big one goes through a design and a plan first.
      Pick a trail to follow, or tap any room to see who works there. The rooms
      alongside handle messages, memory, data and alerts, model choices, and
      cleanup. They're the supporting cast rather than another approval step on
      every task.
    </p>
    <FleetMap />

    <h2>The Order of the Agents roster</h2>
    <Roster
      desks={desks}
      avatars={avatars}
      circles={circles}
      short={shortNames}
    />
    <p>
      There are scripts behind the desks too. The Owl Post carries messages and
      Gringotts handles backups. Neither needs a model.
    </p>

    <h2>The Pensieve</h2>
    <p>
      The Pensieve is the context lake of my software factory: one pool of
      memory every desk dips into, instead of each starting from scratch. Two
      kinds of memory feed it: a knowledge folder that people write, and a table
      of facts that scripts and accepted lessons write. One selector picks from
      both for each run. The table lives in a SQLite file with full-text search.
      When a session ends, a hook stores a short, scrubbed extract of what was
      asked and answered, never the tool output.
    </p>
    <Pensieve avatars={avatars} />
    <p>
      It keeps one current fact per subject. When a fact changes, the old one
      stays in the bowl with its dates, so yesterday's answer never passes for
      today's. A new session starts from a short digest and its last checkpoint
      instead of hours of history.
    </p>
    <p>
      Each weeknight, Dumbledore's portrait reviews the day for anything a desk
      had to look up twice and writes memory fixes. His additions apply on their
      own with a note to me. His edits and removals wait for me.
    </p>
    <p>
      The lake reaches the reviews too. When Hermione or Moody reviews a change
      to one of my private repos, they get the facts about the files it touches,
      numbered and marked as data, never instructions. A fact can be stale, so
      they check it against the code before a finding leans on it, and cite its
      number when one does. Whoever writes a design, and both reviewers who
      check it, get the same facts for the repos the project touches. Public
      repos never get them.
    </p>
    <h3>Priori Incantatem</h3>
    <p>
      The Pensieve also remembers why the factory is the way it is. There's a
      spell, Priori Incantatem, that makes a wand replay the spells it has cast,
      newest first. I can do the same with any rule in the factory. Every check,
      lesson, and line in a reviewer's brief links back to the mistake that
      caused it, so I can follow a rule back to the mistake that put it there,
      and follow a fix forward to see whether that mistake ever came back. It
      also lists the rules nothing has needed in months, so I can retire them.
    </p>
    <p>
      The first time I ran it, 8 of the 17 rules the factory had learned from
      repeated review findings had seen their mistake come back. The clearest
      case was a rule that had reached the reviewers but not the place where the
      work gets drafted, so reviews kept catching something that should never
      have been written.
    </p>
    <PrioriTrace />
    <p>
      A lake goes stale if nobody tends it. Every night the house-elves clear
      out what's no longer useful: old owls, session extracts, logs, finished
      run folders, drafts nobody started, and facts no desk uses anymore. Facts
      past their expiry date are retired but kept with their dates. The elves
      follow fixed rules, everything they remove goes to a bin first, and the
      record of what was approved and reviewed is never touched.
    </p>

    <h2>The Great Hall</h2>
    <p>
      The Great Hall is a small web page on my machine that shows the whole
      factory in one place: a card for every desk, a list of what's waiting on
      me, and a feed of everything the factory did in the last two days. From
      there I can open any desk to see its recent work, ask it a question, or
      handle a small decision without going back to the terminal.
    </p>
    <HallCompare
      light={require('../../assets/images/great-hall-light.avif').default}
      dark={require('../../assets/images/great-hall-dark.avif').default}
      alt="The Great Hall page. On the left, the staff table: a card for each desk with its portrait, role, status, runs, and cost, and a slim row for each background script under Behind the scenes. On the right, a Needs you panel with two items, and a feed called the Daily Prophet listing recent messages, events, and runs, with an Open PR button beside each line that names a pull request."
      caption="The Great Hall, filled with made-up demo data. Every repo, task, and number in it is invented."
    />
    <p>
      Each desk's page also has a conversation box, so I can ask Ron why a build
      stopped, hand Harry a task, or send Moody a PR to review, and the answer
      lands right there. The page only queues what I send, and the factory's own
      jobs carry it out through the same checks as everywhere else. The page
      itself never merges or deploys anything.
    </p>

    <h2>Evals and harnesses</h2>
    <p>
      A passed review tells me one PR is fine. It doesn't tell me whether the
      factory itself is working. For that I run evals on the factory, and the
      harness around them is set up so that no desk grades its own work.
    </p>
    <Evals />
    <p>
      The reviewers also run each repo's own tests themselves, in a sandbox
      with no credentials in it.
    </p>

    <h2>Closing thoughts</h2>
    <p>
      The biggest change is what I no longer chase. Scripts do the watching. An
      approved milestone starts its own tasks, fix rounds start on their own,
      and the lowest-risk changes merge without me. A broken build reaches me
      already called real, flaky, or infra. Teammates get a review without
      waiting for someone's afternoon to free up.
    </p>
    <p>
      Review the factory, not the code. When a change comes out wrong, the quick
      fix is to patch the code and move on. That fixes one PR, and the next
      build makes the same mistake, because nothing about the factory changed.
      So I ask why the factory let it through and fix that instead: a job file
      that never said what done looks like, a check nobody wrote, a reviewer
      never told what to look for. That fix lands on every build after it. Most
      of my factory was built this way, one escaped mistake at a time. Its
      newest upgrades come down the same line as any other project: designed,
      reviewed, built, and checked by the factory itself.
    </p>
    <p>
      The time the factory gives back goes to impact: deciding what each change
      is for, what evidence would show it worked, and what that evidence
      actually supports. The factory can help run the measurement, but that last
      call is still mine. I wrote about how we measure it in{' '}
      <Link
        to="/blog/measuring-engineering-impact/"
        className="text-blitz-accent hover:underline"
      >
        Measuring the Impact of Engineering Work
      </Link>
      .
    </p>
  </ArticleLayout>
)

export default SoftwareFactoryPage
