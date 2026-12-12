import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Nav from './components/Nav.jsx'
import AboutHero from './components/AboutHero.jsx'
import AboutWhatWeDo from './components/AboutWhatWeDo.jsx'
import AboutWhatsNext from './components/AboutWhatsNext.jsx'
import AboutWhereWeBuild from './components/AboutWhereWeBuild.jsx'
import Timeline from './components/Timeline.jsx'
import Footer from './components/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="page-content">
      <Nav />
      <AboutHero />
      <AboutWhatWeDo />
      <AboutWhatsNext />
      <AboutWhereWeBuild />
      <section id="about-history" aria-labelledby="h-about-history">
        <div className="container about-history-intro">
          <h1 id="h-about-history">The six-month meeting calendar</h1>
          <p>
            The working plan assigns Track 1 to the first and third Saturdays and Track 2 to the
            second and fourth Saturdays, from November 2026 through April 2027. The source also
            notes an earlier Thursday/Saturday inconsistency. Dates shown are illustrative only: the
            assumed 7 November 2026 start has passed. Confirm the meeting day, new start date, dates,
            venue and times, mentor team, safeguarding contact and church partner before recruitment.
            The source also flags 26 December (Boxing Day), 2 January (after New Year) and 27 March
            (Easter Saturday) for holiday review.
          </p>
        </div>
        <Timeline />
      </section>
      <Footer />
    </div>
  </StrictMode>,
)
