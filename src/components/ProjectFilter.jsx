import { useEffect, useMemo, useRef, useState } from 'react'
import '@rhds/elements/rh-icon/rh-icon.js'
import projects from '../data/projects.json'

const categories = [...new Set(projects.map((project) => project.category))]
const categoryColors = {
  'Track 1 (ages 15–17)': 'hsl(0deg 70% 55%)',
  'Track 2 (ages 18–25)': 'hsl(40deg 70% 55%)',
}

function ProjectFilter() {
  const [search, setSearch] = useState('')
  const [selectedCategories, setSelectedCategories] = useState(() => new Set())
  const [filterOpen, setFilterOpen] = useState(false)
  const filterRef = useRef(null)

  useEffect(() => {
    if (!filterOpen) return

    const handlePointerDown = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setFilterOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setFilterOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [filterOpen])

  const toggleCategory = (category) => {
    setSelectedCategories((previous) => {
      const next = new Set(previous)
      if (next.has(category)) {
        next.delete(category)
      } else {
        next.add(category)
      }
      return next
    })
  }

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase()
    return projects.filter((project) => {
      const searchableContent = `${project.name} ${project.category} ${project.description}`.toLowerCase()
      const matchesSearch = !query || searchableContent.includes(query)
      const matchesCategory =
        selectedCategories.size === 0 || selectedCategories.has(project.category)
      return matchesSearch && matchesCategory
    })
  }, [search, selectedCategories])

  return (
    <div className="all-projects-filter-container">
      <div className="all-projects-toolbar">
        <div className="all-projects-search">
          <rh-icon set="ui" icon="search" aria-hidden="true"></rh-icon>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search curriculum sessions"
            aria-label="Search curriculum sessions"
          />
        </div>

        <div className="all-projects-filter" ref={filterRef}>
          <button
            type="button"
            className="all-projects-filter-toggle"
            aria-expanded={filterOpen}
            onClick={() => setFilterOpen((open) => !open)}
          >
            <rh-icon set="ui" icon="filter" aria-hidden="true"></rh-icon>
            Filter by track
          </button>

          {filterOpen && (
            <div className="all-projects-filter-popover" role="group" aria-label="Filter by track">
              {categories.map((category) => (
                <label className="all-projects-filter-option" key={category}>
                  <input
                    type="checkbox"
                    checked={selectedCategories.has(category)}
                    onChange={() => toggleCategory(category)}
                  />
                  <span
                    className="all-projects-category-dot"
                    style={{ backgroundColor: categoryColors[category] }}
                    aria-hidden="true"
                  ></span>
                  {category}
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <p className="all-projects-empty">No sessions match your search.</p>
      ) : (
        <div className="all-projects-grid">
          {filteredProjects.map((project) => (
            <article
              className="project-tile"
              key={project.name}
              tabIndex={0}
              aria-label={`${project.name}. ${project.category}. ${project.description}`}
            >
              <span className="project-tile-name">{project.name}</span>
              <span className={`project-tile-description${project.description.length > 110 ? ' project-tile-description-scroll' : ''}`}>
                {project.description}
              </span>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProjectFilter
