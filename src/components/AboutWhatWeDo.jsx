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
          drug use. These are contextual figures cited by the plan, not CALL Academy outcomes.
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
