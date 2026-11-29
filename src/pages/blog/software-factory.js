import React from 'react'
import { Link } from 'gatsby'
import ArticleLayout from '../../components/ArticleLayout'
import FleetMap from '../../components/FleetMap'
import Footsteps from '../../components/factory/Footsteps'
import HallCompare from '../../components/factory/HallCompare'
import Pensieve from '../../components/factory/Pensieve'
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
    'Sizes the work to the ask. Small asks she just answers, and a clear change becomes one task with what done looks like written as checks. Tickets my teammates file get the same sizing, and wait for my go. When I want a feature designed first, she writes the system design, and Hermione and Moody both review it before I do. A big project gets milestones on top, each made of tasks in the order they can land, and a definition of done for the whole thing. She delegates every task to Harry once I start it or approve its milestone, picks the next step after every review, tells me what each merge unblocked, and brings me only what needs me.',
  ],
  [
    'Voldemort',
    'Systems Architect',
    "Researches and writes the system design for the biggest projects, on the most capable model I have. Hermione and Moody review his designs like anyone else's work, and I approve them. He's the most powerful wizard in the castle, so he designs and never touches the code.",
  ],
  [
    'Harry',
    'Senior Engineer',
    "Builds with Codex, up to three tasks at once, each in its own checkout of the repo. Scripts commit his work and run the acceptance checks. He fixes review findings until a pass lets a script open a draft PR, and then he stays with that PR: a failing check, a merge conflict, or a comment from a teammate or a review bot comes back to him until it merges. When a task depends on one that's reviewed but not merged yet, he builds it ahead, and its PR opens once the first one lands. He can pick up a PR he didn't open, and he steps back from any PR the moment a teammate tells him to stop.",
  ],
  [
    'Hermione',
    'Staff Engineer',
    "Reviews Codex-written code using Claude, Harry's included. Each review starts fresh with the task, the diff, the evidence, and the repo rules, and a pass covers only the commit she read. She runs the repo's tests herself in a sandbox with no credentials, and proves a suspected bug with a throwaway test before she reports it. A change to what a user sees gets opened in a browser, with before and after screenshots. After three rounds without a pass, I step in. She also checks Harry's replies to my teammates and fact-checks bot comments.",
  ],
  [
    'Moody',
    'Security Reviewer',
    "Reviews Claude-written code, such as changes from my own Claude sessions, using Codex, security first, under the same rules. A hook blocks any push without a pass from the other model family, mine included. He brings constant vigilance and trusts nothing he hasn't checked himself. My teammates can ask him for a review in our team chat, or with a label on the PR.",
  ],
  [
    'Ron',
    'Release Engineer',
    'Wakes only when a PR or CI changes, and sorts each change into routine or needs-me. He also watches the deploy and release pipelines. When a build fails or gets stuck, he reads the logs and calls it real, flaky, or infra, and I decide whether to retry or roll back. After a merge, he watches it for 24 hours, and a red check pauses the project and opens a draft revert. He writes the morning PR lineup and the weekly scoreboard too: how often each landed task needed me, how long work sat waiting on me, and what slipped past review. He kept goal at school, which fits watching everything coming at the hoops.',
  ],
  [
    "The Marauder's Map",
    'Patrol',
    "A script, not a model. It watches PRs and CI, wakes Ron when something changes, and passes teammates' comments to Harry as data, not orders. Once it can prove a merged task landed, it declares mischief managed and closes it.",
  ],
  [
    'Snape',
    'Data Analyst',
    "Investigates data read-only, with a query attached to every number. When an alert pages the team he's on it first, posting what broke and the evidence in the alert's thread, and he remembers how each monitor has behaved before. If someone on call asks for a fix, the factory builds one and he brings back the PR. His potions book is full of corrections to the official recipe, the attitude I want from whoever reads my data.",
  ],
  [
    "Dumbledore's portrait",
    'Knowledge Manager',
    "Reviews the day each weeknight and keeps the factory's memory up to date: what every desk knows, and why each rule exists.",
  ],
  [
    'Ollivander',
    'Model Keeper',
    'A script, not a model. He fits each desk with a model from its family the way he fits wands, moves desks along the family when a model is down, and rechecks the sandbox before the Codex desks resume after an update. Costlier moves wait for me.',
  ],
  [
    'The house-elves',
    'Cleanup',
    "Mostly scripts. Every night they clear out what's gone stale: old owls, logs, run folders, drafts nobody started, and facts no desk uses anymore. Like the real ones, they work while the castle sleeps.",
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

// With no JavaScript, the pieces that need it step aside and the roster lists
// every desk.
const withoutScript =
  '.hp-live-only{display:none!important}' +
  '.hp-roster .hp-desk{display:grid!important}' +
  '.hp-roster .hp-desk~.hp-desk{margin-top:1.1rem;padding-top:1.1rem;' +
  'border-top:1px dashed rgb(var(--blitz-primary)/.35)}'

const SoftwareFactoryPage = () => (
  <ArticleLayout
    title={title}
    description={description}
    date="October 5, 2026"
    readTime="6 min read"
    category="AI & Productivity"
    slug="/blog/software-factory"
    tags={['AI & Productivity', 'AI Agents', 'Developer Workflow']}
    theme="hogwarts"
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
    <noscript>
      <style dangerouslySetInnerHTML={{ __html: withoutScript }} />
    </noscript>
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

    <Footsteps />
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

    <Footsteps />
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

    <Footsteps />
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

    <Footsteps />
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
    <p>
      The Pensieve also remembers why the factory is the way it is. Every check,
      lesson, and line in a reviewer's brief links back to the mistake that
      caused it. I can ask why a rule exists, whether the mistake it was meant
      to stop ever came back, and which rules nothing has needed in months.
    </p>
    <p>
      A lake goes stale if nobody tends it. Every night the house-elves clear
      out what's no longer useful: old owls, session extracts, logs, finished
      run folders, drafts nobody started, and facts no desk uses anymore. Facts
      past their expiry date are retired but kept with their dates. The elves
      follow fixed rules, everything they remove goes to a bin first, and the
      record of what was approved and reviewed is never touched.
    </p>

    <Footsteps />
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

    <Footsteps />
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
