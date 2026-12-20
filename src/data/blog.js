/**
 * Blog index. Single source of truth for the home page preview grid and the
 * ArticleLayout prev/next navigation (ordered as displayed).
 *
 * Two older posts are unlisted on purpose: ai-agents-productivity and
 * claude-skills-institutional-knowledge. Their pages still build and their old
 * links still work, but nothing on the site lists or links to them, so they are
 * left out of this list.
 */
const blogPosts = [
  {
    id: 0,
    title: 'Harry Potter and the Order of the Agents',
    excerpt:
      'Software factories are all the rage these days. I was curious how one would change my workflow and the impact of my work, so I built my own, modelled on the magical world of Harry Potter.',
    date: 'December 20, 2026',
    readTime: '8 min read',
    category: 'AI & Productivity',
    link: '/blog/software-factory',
  },
  {
    id: 1,
    title: 'Measuring the Impact of Engineering Work',
    excerpt:
      'Every change we ship has a purpose. As AI writes more of our code, backing that purpose with numbers matters more than ever. A practical guide, with results from latency work at Rokt.',
    date: 'November 17, 2026',
    readTime: '6 min read',
    category: 'Experimentation',
    link: '/blog/measuring-engineering-impact',
  },
  {
    id: 2,
    title:
      'Compression, Preloading, and Tree-Shaking: Cutting Load Times by 75% at Lorikeet',
    excerpt:
      'How a performance audit uncovered three independent optimizations that cut cold load transfer by 75%, reduced widget load time to 681ms, and trimmed 630KB from our bundles, and how they amplified each other.',
    date: 'February 15, 2026',
    readTime: '10 min read',
    category: 'Performance',
    link: '/blog/cutting-load-times-at-lorikeet',
  },
  {
    id: 3,
    title: 'AI-Assisted Coding Workflows: Delegating vs Leveraging',
    excerpt:
      'The mental model I use for AI coding assistants: delegate well-specified tasks and walk away, or leverage AI as a pair for diagnosis and design. Plus the migration that taught me when to switch.',
    date: 'March 17, 2026',
    readTime: '8 min read',
    category: 'AI & Productivity',
    link: '/blog/ai-coding-workflows',
  },
  {
    id: 4,
    title:
      'From SDK to SSR: Performance Optimization Lessons Across Frameworks',
    excerpt:
      "The instrument-measure-identify-optimize loop I learned building Rokt's SDK, applied to a slow Remix app at Lorikeet: parallel queries, defer, and skeleton UI cut observed page load from 2.2s to ~700ms.",
    date: 'December 29, 2025',
    readTime: '9 min read',
    category: 'Performance',
    link: '/blog/sdk-to-ssr-performance-optimization',
  },
]

export default blogPosts
