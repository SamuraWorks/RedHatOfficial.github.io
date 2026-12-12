import '@rhds/elements/rh-footer/rh-footer-universal.js'
import '@rhds/elements/rh-footer/rh-footer-copyright.js'
import '@rhds/elements/rh-footer/rh-footer-lightdom.css'

function Footer() {
  return (
    <rh-footer-universal data-collapse="both">
      <span slot="heading">CALL Academy footer</span>
      <a slot="logo" href={import.meta.env.BASE_URL} aria-label="CALL Academy home">
        <svg role="img" aria-label="CALL Academy" viewBox="0 0 192 145" xmlns="http://www.w3.org/2000/svg">
          <text x="96" y="72" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="48" fontWeight="700" className="osaipo-logo-hat">CALL</text>
          <text x="96" y="124" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="42" fontWeight="700" className="osaipo-logo-wordmark">ACADEMY</text>
        </svg>
      </a>
      <ul slot="links-primary" data-analytics-region="page-footer-bottom-primary">
        <li><a href={import.meta.env.BASE_URL}>Home</a></li>
        <li><a href={`${import.meta.env.BASE_URL}about.html`}>Programme</a></li>
        <li><a href={`${import.meta.env.BASE_URL}projects.html`}>Curriculum</a></li>
        <li><a href={`${import.meta.env.BASE_URL}stewardships.html`}>Participant guidelines</a></li>
      </ul>
      <rh-footer-copyright slot="links-secondary">© 2026 CALL Academy</rh-footer-copyright>
      <ul slot="links-secondary" data-analytics-region="page-footer-bottom-secondary">
        <li><a href={`${import.meta.env.BASE_URL}about.html#about-history`}>Illustrative schedule</a></li>
        <li><a href={`${import.meta.env.BASE_URL}stewardships.html`}>Safeguarding and consent</a></li>
        <li><a href={`${import.meta.env.BASE_URL}projects.html`}>Curriculum tracks</a></li>
      </ul>
    </rh-footer-universal>
  )
}

export default Footer
