function Stats() {
  return (
    <section className="stats-container" aria-labelledby="h-stats-scale">
      <span className="stats-stewardships-big-bubble"></span>
      <ul className="stat-cluster">
        <li className="stat-circle stat-years">
          <strong>6</strong>
          <span>months</span>
        </li>
        <li className="stat-circle stat-projects">
          <strong>2</strong>
          <span>tracks</span>
        </li>
        <li className="stat-circle stat-contributors">
          <strong>12</strong>
          <span>sessions</span>
        </li>
      </ul>

      <div className="stats-scale-copy">
        <h1 id="h-stats-scale">Growth with a guide</h1>
        <p>Each participant is paired with a mentor and grows in a small, supportive group.</p>
        <p>
          Each track meets for 12 sessions across six months. Participants check in with mentors,
          complete practical challenges, take part in service and finish with a personal growth plan.
        </p>
      </div>
    </section>
  )
}

export default Stats
