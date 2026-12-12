import '@rhds/elements/rh-icon/rh-icon.js'

const disciplines = [
  {
    title: 'Courage',
    icon: 'flag',
    description:
      'Choose what is right even when it is costly. Speak truth, resist peer pressure, own mistakes and make things right. Joshua 1:9; Daniel 6.',
  },
  {
    title: 'Action',
    icon: 'settings',
    description:
      'Turn conviction into steady deeds: arrive on time, keep promises, finish what you start and serve without being asked. James 1:22; Colossians 3:23.',
  },
  {
    title: 'Learning',
    icon: 'analyze',
    description:
      'Stay teachable before God and people. Ask questions, accept correction, read and practise a skill each week. Proverbs 1:5; Proverbs 12:1.',
  },
  {
    title: 'Leadership',
    icon: 'users',
    description:
      'Use influence to serve others with integrity. Keep your word, put others first and encourage those around you. Mark 10:43–45; 1 Timothy 4:12.',
  },
]

function AboutWhatWeDo() {
  return (
    <section className="about-what-we-do" aria-labelledby="h-about-what-we-do">
      <div className="container about-section-intro">
        <h1 id="h-about-what-we-do">The four pillars of CALL</h1>
        <p>
          The working plan identifies gaps in mentoring and safe guidance. It cites 27% male
          upper-secondary completion (UNESCO IICBA), a 27% youth not-in-employment, education or
          training rate in Freetown in 2021 (Government of Sierra Leone, citing the World Bank),
          and family and substance-use pressures, including a 2024 national emergency over rising
          drug use. The plan also cites a 2025 survey in which 61% of adults who had heard of kush
          knew a neighbour who used it and 49% knew a relative (Afrobarometer); a 2026 study of 400
          Freetown users where over 60% named peer pressure as their main reason for starting and
          about one in six began before age 18 (IGC); and 28% of children under 18 not living with
          a biological parent nationally (Statistics Sierra Leone and ICF, 2020). These are
          contextual figures, not CALL Academy outcomes.
        </p>
      </div>

      <div className="about-cards-grid" id="call-pillars">
        {disciplines.map((discipline) => (
          <div className="about-card" key={discipline.title}>
            <span className="about-icon-badge" aria-hidden="true">
              <rh-icon set="ui" icon={discipline.icon}></rh-icon>
            </span>
            <h3>{discipline.title}</h3>
            <p>{discipline.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AboutWhatWeDo
