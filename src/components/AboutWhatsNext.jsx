const principles = [
  {
    title: 'A mentored cohort',
    lead: 'Twelve meetings over six months',
    description:
      'Suggested mentor ratio: 1:6. Session (2.5h): prayer/worship 15m, Scripture 30m, skills 40m, mentoring 40m, challenge/partners 15m and closing/refreshments 10m.',
  },
  {
    title: 'Growth you can practise',
    lead: 'Learning carries into daily life',
    description:
      'Challenges are reviewed next meeting. Self-assess at sessions 1 and 12; mentor check-ins follow every fourth session. Serve in the final months and present a personal growth plan at session 12.',
  },
  {
    title: 'A shared commitment',
    lead: 'Respect, honesty and service',
    description:
      'Commit to attendance, respect, confidentiality, mentor meetings, challenges and service. Under-18s need guardian consent and their own assent; adults consent for themselves. Forms cover photos, transport, medical and emergency details.'
  },
]

function AboutWhatsNext() {
  return (
    <section className="about-whats-next" aria-labelledby="h-about-whats-next">
      <span className="about-whats-next-big-bubble"></span>
      <div className="container about-section-intro">
        <h1 id="h-about-whats-next">A steady rhythm. A lasting change.</h1>
        <p>
          Each meeting joins biblical teaching with practical skills, honest conversation and
          service. Sports day with mentors follows session 4, an outing and picnic follow session 8,
          and a graduation celebration with families follows session 12.
        </p>
      </div>

      <div className="about-principles-grid">
        {principles.map((principle) => (
          <div className="about-principle" key={principle.title} tabIndex={0}>
            <div className="about-principle-face">
              <h3>{principle.title}</h3>
              <p className="about-principle-lead">{principle.lead}</p>
            </div>
            <p className="about-principle-description">{principle.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AboutWhatsNext
