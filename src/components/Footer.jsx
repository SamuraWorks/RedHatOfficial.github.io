import '@rhds/elements/rh-footer/rh-footer-universal.js'
import '@rhds/elements/rh-footer/rh-footer-copyright.js'
import '@rhds/elements/rh-footer/rh-footer-lightdom.css'

function Footer() {
  return (
    <rh-footer-universal data-collapse="both">
      <span slot="heading">Compassion in Action Advocacy Initiative</span>
      <a slot="logo" href={import.meta.env.BASE_URL} aria-label="CAAI Constitution home">
        <svg role="img" aria-label="CAAI" viewBox="0 0 192 145" xmlns="http://www.w3.org/2000/svg">
          <text x="96" y="90" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="58" fontWeight="700" className="osaipo-logo-hat">CAAI</text>
        </svg>
      </a>
      <ul slot="links-primary" data-analytics-region="page-footer-bottom-primary">
        <li><a href={`${import.meta.env.BASE_URL}#preamble-title`}>Preamble</a></li>
        <li><a href={`${import.meta.env.BASE_URL}#contents-title`}>Table of contents</a></li>
        <li><a href={`${import.meta.env.BASE_URL}#article-12`}>Safeguarding</a></li>
        <li><a href={`${import.meta.env.BASE_URL}#signatures-title`}>Signatures</a></li>
      </ul>
      <rh-footer-copyright slot="links-secondary">© 2026 Compassion in Action Advocacy Initiative</rh-footer-copyright>
      <ul slot="links-secondary" data-analytics-region="page-footer-bottom-secondary">
        <li><a href={`${import.meta.env.BASE_URL}#article-10`}>Finance and property</a></li>
        <li><a href={`${import.meta.env.BASE_URL}#article-14`}>Complaints procedure</a></li>
        <li><a href={`${import.meta.env.BASE_URL}#article-17`}>Dissolution</a></li>
      </ul>
    </rh-footer-universal>
  )
}

export default Footer
