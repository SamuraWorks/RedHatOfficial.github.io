function shuffle(list) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const academyThemes = [
  "Courage",
  "Action",
  "Learning",
  "Leadership",
  "Mentorship",
  "Scripture",
  "Practical skills",
  "Honest conversation",
  "Service",
  "Integrity",
  "Family",
  "Community",
];
const rowDirections = ["left", "right", "left", "right", "left"];

function ThemeRow({ direction, labels }) {
  const rowTiles = [...labels, ...labels];
  return (
    <div className={`logo-row logo-row-${direction}`}>
      <div className="logo-row-track">
        {rowTiles.map((label, index) => (
          <span className="logo-tile" key={`${label}-${direction}-${index}`}>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function Stewardship() {
  const rows = rowDirections.map((direction) => ({
    direction,
    labels: shuffle(academyThemes),
  }));

  return (
    <section className="stewardship-container" aria-labelledby="h-stewardship">
      <div className="container stewardship-copy">
        <h1 id="h-stewardship">Mentorship and service</h1>
        <p>
          In small, mentored groups, young men practise what they learn, support one another and
          serve their families and community with integrity.
        </p>
        <a
          className="btn-cta btn-cta-primary"
          href={`${import.meta.env.BASE_URL}about.html`}
        >
          How the programme works
        </a>
      </div>
      <div className="transparent-logo-veil">
        <div className="logo-wall" aria-hidden="true">
          {rows.map((row, index) => (
            <ThemeRow key={index} direction={row.direction} labels={row.labels} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stewardship;
