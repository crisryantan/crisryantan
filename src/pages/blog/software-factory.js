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
    'Turns what I ask for into tasks the factory can build, each with a clear scope and a definition of done. A big ask becomes a project with a design and milestones. She runs on a strong model, because every task after hers is only as good as its brief.',
  ],
  [
    'Voldemort',
    'Systems Architect',
    'Designs the biggest projects before any code is written. He runs on the most capable model I have, because a design mistake is the most expensive kind to make. The reviewers check his designs, I approve them, and he never writes code.',
  ],
  [
    'Harry',
    'Senior Engineer',
    "Builds the code and looks after each PR until it merges. He runs on a cheaper, everyday model. By the time a task reaches him, McGonagall has already written down the scope and what done looks like, so the building doesn't need the most expensive one.",
  ],
  [
    'Hermione',
    'Staff Engineer',
    "Reviews what Harry builds. She runs on a strong model from a different family than the one that wrote the code, so the two don't share blind spots. She starts fresh each time and runs the tests herself.",
  ],
  [
    'Moody',
    'Security Reviewer',
    "The security reviewer. He runs on a strong model from a different family than the code's author, my own sessions included, because security is where a missed detail costs the most. He trusts nothing he hasn't checked himself, and my teammates can ask him for a review too.",
  ],
  [
    'Ron',
    'Release Engineer',
    "Watches CI, deploys, and releases, and tells me whether a broken build is real, flaky, or infra. That's a lot of small, quick calls, so he runs on a fast, cheap model.",
  ],
  [
    "The Marauder's Map",
    'Patrol',
    'Watches every PR and check, wakes Ron when something changes, and marks a merged task as landed.',
  ],
  [
    'Snape',
    'Data Analyst',
    "Answers questions with data and shows the query behind every number. When an alert pages the team, he's first on it with what broke and why. He runs on an everyday model too, which writes accurate queries at a moderate cost.",
  ],
  [
    "Dumbledore's portrait",
    'Knowledge Manager',
    "Keeps the shared memory up to date. Each weeknight he reviews the day and fixes what the agents know and why each rule exists. It's one run a night, so it can afford a strong model.",
  ],
  [
    'Ollivander',
    'Model Keeper',
    'Matches each agent to a model by what its job needs: judgment, volume, or cost. When a model is down he moves the agent to another one, and any move that costs more waits for me.',
  ],
  [
    'The house-elves',
    'Cleanup',
    "The factory's garbage collection. Scripts run every night and clear out what nothing uses anymore: finished runs, old messages and logs, and drafts nobody started. Everything goes to a bin first, so a mistake can be undone.",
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
    date="December 20, 2026"
    readTime="8 min read"
    category="AI & Productivity"
    slug="/blog/software-factory"
    tags={['AI & Productivity', 'AI Agents', 'Developer Workflow']}
  >
    <p className="text-lg italic mb-8">
      Software factories are all the rage, so I decided to join the bandwagon
      and model mine on the magical world of Harry Potter.
    </p>
    <h2>What I mean by a software factory</h2>
    <p>
      For me, a software factory is the whole path from an ask to a reviewed PR,
      run by agents. I set the outcome and make the calls. The agents do the
      work, and nothing moves on until it's been checked.
    </p>
    <p>It's built in three layers.</p>
    <ThreeLayers />
    <p>
      Scripts handle messages, checks, and watching for changes. Models handle
      the parts that need judgment. Each task starts fresh with only the context
      it needs, and no agent reviews its own work.
    </p>
    <p>
      The code around the models is called the harness: the gates, the checks,
      and the sandbox each task works in. A model can be talked into something,
      and a check in code can't. So a rule that has to hold every time is built
      into the harness as a check, and a desk's instructions carry only what
      needs judgment.
    </p>
    <p>
      Work comes in three ways: my own words, a label on an issue or a PR, or a
      message in our team chat. New tickets get sorted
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
    <p>
      Over the summer I averaged about 90 GitHub contributions a week. Since the
      factory went live in October, it's hit about 1,030.
    </p>
    <WeeklyJump
      before={{ label: 'Over the summer', value: 90 }}
      after={{ label: 'Since the factory went live in October', value: 1030 }}
      graphLight={{
        src: require('../../assets/images/github-contributions-light.png')
          .default,
        alt: 'GitHub contribution graph for the past year. Squares are light through the summer, turn much darker from the first week of October and are darkest in December.',
      }}
      graphDark={{
        src: require('../../assets/images/github-contributions-dark.png')
          .default,
        alt: 'GitHub contribution graph for the past year. Squares are faint through the summer, turn much brighter from the first week of October and are brightest in December.',
      }}
      caption="My public GitHub contribution graph on 20 December 2026. The jump starts the week the factory went live."
    />

    <h2 id="map">The Marauder's Map</h2>
    <p>
      This map shows how work moves through the factory, from my ask to a merge
      that's still being watched. A small task goes straight to Harry, and a big
      one goes through a design and a plan first. Pick a trail to follow, or tap
      any room to see who works there. The rooms on the side handle messages,
      memory, data and alerts, model choices, and cleanup. They support the work
      and add no approval step.
    </p>
    <FleetMap />

    <h2>The Order of the Agents roster</h2>
    <Roster
      desks={desks}
      avatars={avatars}
      circles={circles}
      short={shortNames}
    />

    <h2>The Pensieve, my context lake</h2>
    <p>
      The Pensieve is the context all the agents share. What one learns, the
      rest start with: a lesson from a review reaches the next build, and a fact
      about a repo reaches whoever works on it next. Three things go in: notes
      that people write, facts that scripts and accepted lessons record, and a
      short, scrubbed summary of each session.
    </p>
    <Pensieve avatars={avatars} />
    <p>
      It keeps one current fact per subject. When a fact changes, the old one
      stays on record with its dates, so yesterday's answer never passes for
      today's. Each task gets only the facts it needs.
    </p>
    <p>
      Reviews and designs use it too. On my private repos, a reviewer gets the
      facts about the files a change touches, marked as data and never as
      instructions, and checks each one against the code before relying on it.
      Public repos never get them.
    </p>
    <p>
      Memory goes stale if nobody looks after it. Each weeknight the day is
      reviewed for anything an agent had to look up twice, and the fixes are
      written up. Additions apply on their own, and edits and removals wait for
      me. A nightly cleanup removes what nothing uses anymore. Whatever it
      removes goes to a bin first, and the record of what was approved is never
      touched.
    </p>
    <h3>Why each rule exists</h3>
    <p>
      The same memory records why the factory works the way it does. Every
      check, lesson, and reviewer instruction links back to the mistake that
      caused it. I can trace a rule back to that mistake, trace a fix forward to
      see if the mistake came back, and retire rules nothing has needed in
      months.
    </p>
    <p>
      The first time I ran it, the mistake had come back for 8 of the 17 rules
      learned from repeated review findings. In the clearest case, a rule had
      reached the reviewers but not the step where work is drafted, so reviews
      kept catching something that should never have been written.
    </p>
    <PrioriTrace />

    <h2>The Great Hall</h2>
    <p>
      The Great Hall is a small web page on my machine that shows the whole
      factory in one place. Every agent has a card with the model it runs on
      and its recent runs, and most show what those runs cost. Beside the cards
      are the list of
      what's waiting on me and a feed of everything the factory did in the last
      two days. From there I can open any agent to see its work, ask it a
      question, or handle a small decision without going back to the terminal.
      Other tabs show who is working on what right now, each big project step
      by step, and the review settings.
    </p>
    <HallCompare
      light={require('../../assets/images/great-hall-light.avif').default}
      dark={require('../../assets/images/great-hall-dark.avif').default}
      alt="The Great Hall tab of the office page, with tabs for the Marauder's Map, Lines and Settings beside it. On the left, the staff table: a card for each agent with its portrait, role, the model it runs on, its status, and its runs for the day, most with their cost. Two reviewers' cards also show the month's tokens and cost. Under them, a slim row for each background script under Behind the scenes. On the right, a Needs you panel with two items, and a feed called the Daily Prophet listing recent runs, reviews, messages and events, with an Open PR button beside each line that names a pull request."
      caption="The Great Hall, filled with made-up demo data. Every repo, task, and number in it is invented."
    />
    <p>
      Each desk's page also has a conversation box, so I can ask why a build
      stopped, hand over a task, or send a PR for review, and the answer lands
      right there. The page only queues what I send. The factory's own jobs
      carry it out through the same checks as everything else, and the page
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
