function OsaipoLogo(props) {
  return (
    <svg
      role="img"
      aria-label="Compassion in Action Advocacy Initiative"
      viewBox="0 0 1000.997 252.618"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <text
        className="osaipo-logo-hat"
        x="18"
        y="188"
        fontFamily="Arial, sans-serif"
        fontSize="194"
        fontWeight="700"
      >
        C
      </text>
      <path
        className="osaipo-logo-wordmark"
        d="M255.468,240.769c-1.243,0-2.25-1.008-2.25-2.25V4.251c0-1.242,1.007-2.25,2.25-2.25s2.25,1.008,2.25,2.25v234.269c0,1.242-1.007,2.25-2.25,2.25Z"
      />
      <g className="osaipo-logo-wordmark" fontFamily="Arial, sans-serif" fontWeight="700">
        <text x="310" y="103" fontSize="90">CAAI</text>
        <text x="310" y="205" fontSize="55">ADVOCACY INITIATIVE</text>
      </g>
    </svg>
  )
}

export default OsaipoLogo
