const principles = [
  {
    title: 'A mentored cohort',
    lead: 'Twelve meetings over six months',
    description:
      'Each track meets in a small group with a suggested ratio of one mentor to six or fewer participants. A typical meeting lasts about 2.5 hours and includes prayer and worship, Scripture teaching, a practical activity, mentor discussion, a take-home challenge and closing prayer.',
  },
  {
    title: 'Growth you can practise',
    lead: 'Learning carries into daily life',
    description:
      'Participants complete a take-home challenge after every session, reviewed at the next meeting. They self-assess at sessions 1 and 12, check in with a mentor after every fourth session, take part in service and present a personal growth plan at session 12.',
  },
  {
    title: 'A shared commitment',
    lead: 'Respect, honesty and service',
    description:
      'Participants commit to attendance, participation, respectful conversation, mentor meetings, take-home challenges and service. Before session 1, Track 1 participants under 18 need parent or guardian consent and their own assent; Track 2 participants consent for themselves. Forms cover photo permission, transport arrangements, medical information and emergency contacts.'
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
          service. Fun group activities are planned after sessions 4, 8 and 12.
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
