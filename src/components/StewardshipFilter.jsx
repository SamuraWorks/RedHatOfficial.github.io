import { useMemo, useState } from 'react'
import '@rhds/elements/rh-icon/rh-icon.js'
import stewardships from '../data/stewardships.json'

function StewardshipFilter() {
  const [search, setSearch] = useState('')

  const filteredGuidelines = useMemo(() => {
    const query = search.trim().toLowerCase()
    return stewardships.filter((guideline) => {
      const searchableContent = `${guideline.name} ${guideline.description}`.toLowerCase()
      return !query || searchableContent.includes(query)
    })
  }, [search])

  return (
    <div className="all-projects-filter-container">
      <div className="all-projects-toolbar">
        <div className="all-projects-search">
          <rh-icon set="ui" icon="search" aria-hidden="true"></rh-icon>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search participant guidelines"
            aria-label="Search participant guidelines"
          />
        </div>
      </div>

      {filteredGuidelines.length === 0 ? (
        <p className="all-projects-empty">No guidelines match your search.</p>
      ) : (
        <div className="all-projects-grid">
          {filteredGuidelines.map((guideline) => (
            <article
              className="project-tile"
              key={guideline.name}
              tabIndex={0}
              aria-label={`${guideline.name}. ${guideline.description}`}
            >
              <span className="project-tile-name">{guideline.name}</span>
              <span className={`project-tile-description${guideline.description.length > 110 ? ' project-tile-description-scroll' : ''}`}>
                {guideline.description}
              </span>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default StewardshipFilter
