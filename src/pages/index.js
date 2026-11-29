import React from 'react'
import { graphql } from 'gatsby'
import Layout from '../components/Layout'
import Seo from '../components/SEO'
import Hero from '../components/Hero'
import StatsStrip from '../components/sections/StatsStrip'
import About from '../components/sections/About'
import Experience from '../components/sections/Experience'
import BlogPreview from '../components/sections/BlogPreview'
import Contact from '../components/sections/Contact'
import Footsteps from '../components/ink/Footsteps'

const HomePage = () => (
  <Layout>
    <Seo title="Home" />
    <Hero />
    <StatsStrip />
    <About />
    <Footsteps className="hp-steps-page bg-gradient-subtle" />
    <Experience />
    <Footsteps className="hp-steps-page bg-gradient-subtle" />
    <BlogPreview />
    <Footsteps className="hp-steps-page bg-gradient-subtle" />
    <Contact />
  </Layout>
)

export default HomePage

export const query = graphql`
  query {
    site {
      siteMetadata {
        title
      }
    }
  }
`
