import './constitution.css'

const focusAreas = [
  {
    title: 'Education support',
    text: 'Help vulnerable, school-going girls stay engaged in education through learning materials and needs-based assistance.',
  },
  {
    title: 'Mentorship and empowerment',
    text: 'Create space for girls and young people to build confidence, leadership, life skills and a stronger sense of possibility.',
  },
  {
    title: 'Advocacy and awareness',
    text: 'Support informed community conversations about child protection, gender equality, menstrual health and the rights of girls.',
  },
  {
    title: 'Community care',
    text: 'Work with communities and partners to respond to vulnerability with dignity, compassion and practical support.',
  },
]

const values = [
  ['Dignity', 'Respect the rights, voices and potential of every person.'],
  ['Safeguarding', 'Put the safety and best interests of children and vulnerable people first.'],
  ['Accountability', 'Use resources responsibly and act with integrity and transparency.'],
  ['Inclusion', 'Promote equal opportunity, participation and fair treatment.'],
]

function CAAIHome() {
  return (
    <main className="constitution-page">
      <section className="constitution-hero" aria-labelledby="caai-title">
        <div className="constitution-hero-copy">
          <p className="constitution-eyebrow">Compassion in Action Advocacy Initiative</p>
          <h1 id="caai-title">Compassion that creates opportunity.</h1>
          <p className="constitution-deck">
            CAAI works to advance the rights and well-being of vulnerable people in Sierra Leone, with a particular focus on helping girls learn, grow and thrive.
          </p>
          <p className="constitution-motto">Education. Dignity. Possibility.</p>
          <a className="btn-cta btn-cta-primary" href="#our-work">Discover our work</a>
        </div>
        <div className="constitution-hero-mark" aria-hidden="true">CAAI</div>
      </section>

      <section className="constitution-intro" id="about-caai" aria-labelledby="about-title">
        <div className="constitution-intro-copy">
          <p className="constitution-eyebrow">Who we are</p>
          <h2 id="about-title">A community-led initiative for a more hopeful future.</h2>
          <p>
            Compassion in Action Advocacy Initiative (CAAI) is a voluntary, non-profit and non-partisan initiative. We bring people together around a simple belief: every girl deserves the chance to learn, feel safe and reach her full potential.
          </p>
          <p>
            Through advocacy, education support, mentorship, empowerment and community engagement, we aim to turn compassion into practical action. Our work is grounded in respect, fairness and care for the people and communities we serve.
          </p>
          <dl className="constitution-facts">
            <div><dt>Our focus</dt><dd>The rights, education and well-being of girls and other vulnerable people</dd></div>
            <div><dt>Where we work</dt><dd>Sierra Leone, alongside communities and local partners</dd></div>
          </dl>
        </div>
      </section>

      <section className="constitution-toc" id="our-work" aria-labelledby="work-title">
        <div className="constitution-section-heading">
          <p className="constitution-eyebrow">How we put compassion into action</p>
          <h2 id="work-title">Our areas of work</h2>
        </div>
        <ol>
          {focusAreas.map((area) => (
            <li key={area.title}>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="constitution-articles" id="values" aria-labelledby="values-title">
        <div className="constitution-article">
          <div className="constitution-article-index" aria-hidden="true">CAAI</div>
          <div className="constitution-article-content">
            <p className="constitution-eyebrow">What guides us</p>
            <h2 id="values-title">Care with integrity. Action with purpose.</h2>
            {values.map(([title, text]) => (
              <section className="constitution-clause" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="constitution-signatures" id="safeguarding" aria-labelledby="safeguarding-title">
        <p className="constitution-eyebrow">Our promise</p>
        <h2 id="safeguarding-title">Safety and dignity come first.</h2>
        <p>
          CAAI is committed to protecting children and vulnerable people from abuse, exploitation, harassment and discrimination. We believe support must always be offered fairly, and no one should have to give money, personal favours or inappropriate images in exchange for help.
        </p>
        <p>
          We handle personal stories and information with care, seek appropriate consent before sharing images, and expect everyone representing CAAI to act responsibly and respectfully.
        </p>
      </section>
    </main>
  )
}

export default CAAIHome
