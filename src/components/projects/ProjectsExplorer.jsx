import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, SearchX, X } from 'lucide-react'
import { Container } from '../Container'
import { SectionHeader } from '../SectionHeader'
import { CategoryFilterBar } from '../CategoryFilterBar'
import { Button } from '../Button'
import { FeaturedProjectSpotlight } from './FeaturedProjectSpotlight'
import { ProjectCard } from './ProjectCard'
import { ProjectDetailDrawer } from './ProjectDetailDrawer'
import {
  ALL_VIEW_ORDER,
  ALL_VIEW_SPAN_MAP,
  FEATURED_PROJECT_ID,
  getCategoryLabel,
} from './projectPresentation'
import { projectCategories, projectsList } from '../../data/projectsData'

const PROJECT_CATEGORIES_WITH_COUNTS = [
  { id: 'all', label: 'All Projects', count: projectsList.length },
  ...projectCategories.map((category) => ({
    ...category,
    count: projectsList.filter((item) => item.category === category.id).length,
  })),
]

function matchesProjectSearch(project, normalizedQuery) {
  if (!normalizedQuery) return true
  const haystack = [
    project.title,
    project.subtitle,
    project.description,
    getCategoryLabel(project.category),
    ...(project.techStack || []),
    ...(project.features || []),
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(normalizedQuery)
}

export function ProjectsExplorer() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProjectId, setSelectedProjectId] = useState(null)

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const isSearching = normalizedQuery.length > 0

  const featuredProject =
    projectsList.find((item) => item.id === FEATURED_PROJECT_ID) || null

  const showSpotlight =
    !isSearching &&
    Boolean(featuredProject) &&
    (activeCategory === 'all' || activeCategory === featuredProject.category)

  const orderedGridProjects = useMemo(() => {
    const byCategory =
      activeCategory === 'all'
        ? [...projectsList]
        : projectsList.filter((item) => item.category === activeCategory)

    const matching = byCategory.filter((project) =>
      matchesProjectSearch(project, normalizedQuery)
    )

    const withoutSpotlight = showSpotlight
      ? matching.filter((item) => item.id !== FEATURED_PROJECT_ID)
      : matching

    if (activeCategory === 'all' && !isSearching) {
      return withoutSpotlight.sort((a, b) => {
        const indexA = ALL_VIEW_ORDER.indexOf(a.id)
        const indexB = ALL_VIEW_ORDER.indexOf(b.id)
        return (indexA === -1 ? 99 : indexA) - (indexB === -1 ? 99 : indexB)
      })
    }

    return withoutSpotlight
  }, [activeCategory, showSpotlight, normalizedQuery, isSearching])

  const navigableProjects = useMemo(() => {
    if (showSpotlight && featuredProject) {
      return [featuredProject, ...orderedGridProjects]
    }
    return orderedGridProjects
  }, [showSpotlight, featuredProject, orderedGridProjects])

  const selectedIndex = useMemo(
    () => navigableProjects.findIndex((item) => item.id === selectedProjectId),
    [navigableProjects, selectedProjectId]
  )

  const selectedProject =
    selectedIndex >= 0 ? navigableProjects[selectedIndex] : null

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId)
    setSelectedProjectId(null)
  }

  const handlePrevProject = () => {
    if (navigableProjects.length === 0 || selectedIndex < 0) return
    const nextIdx =
      selectedIndex === 0 ? navigableProjects.length - 1 : selectedIndex - 1
    setSelectedProjectId(navigableProjects[nextIdx].id)
  }

  const handleNextProject = () => {
    if (navigableProjects.length === 0 || selectedIndex < 0) return
    const nextIdx =
      selectedIndex === navigableProjects.length - 1 ? 0 : selectedIndex + 1
    setSelectedProjectId(navigableProjects[nextIdx].id)
  }

  const gridHeadingTitle = isSearching
    ? `Search Results for "${searchQuery.trim()}"`
    : activeCategory === 'all'
      ? 'Selected Digital Products & Systems'
      : getCategoryLabel(activeCategory)

  const gridHeadingSubtitle = isSearching
    ? `Found ${navigableProjects.length} ${
        navigableProjects.length === 1 ? 'project' : 'projects'
      } ${
        activeCategory === 'all'
          ? 'across all disciplines.'
          : `in ${getCategoryLabel(activeCategory)}.`
      }`
    : activeCategory === 'all'
      ? 'Web platforms, interface design systems, mobile experiences, and backend architecture capabilities delivered across four disciplines.'
      : `Viewing ${navigableProjects.length} ${
          navigableProjects.length === 1 ? 'project' : 'projects'
        } in ${getCategoryLabel(activeCategory)}.`

  const handleResetAll = () => {
    setActiveCategory('all')
    setSearchQuery('')
    setSelectedProjectId(null)
  }

  return (
    <div id="projects-explorer" className="scroll-mt-[var(--spacing-header)]">
      <div className="sticky top-[var(--spacing-header)] z-30 border-b border-line-dark bg-obsidian/95 backdrop-blur-md">
        <Container className="flex flex-col gap-3 py-2 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:py-0">
          <CategoryFilterBar
            categories={PROJECT_CATEGORIES_WITH_COUNTS}
            activeId={activeCategory}
            onSelect={handleSelectCategory}
            layoutId="projects-tab-indicator"
            tone="dark"
            ariaLabel="Filter projects by category"
            className="border-b-0 lg:flex-1"
          />

          <div className="relative w-full pb-2 lg:w-64 lg:shrink-0 lg:pb-0">
            <label htmlFor="project-search-input" className="sr-only">
              Search projects
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-subtle-dark lg:top-1/2"
              aria-hidden="true"
            />
            <input
              id="project-search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value)
                setSelectedProjectId(null)
              }}
              placeholder="Search projects..."
              className="h-9 w-full rounded-[var(--radius-sm)] border border-line-dark bg-charcoal pr-8 pl-9 text-sm text-paper transition-colors placeholder:text-subtle-dark focus:border-iris focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute top-1/2 right-2 inline-flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-dark transition-colors hover:bg-graphite hover:text-paper"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </Container>
      </div>

      <AnimatePresence mode="wait">
        {showSpotlight && (
          <section
            key={`spotlight-${activeCategory}`}
            aria-label="Featured project"
            className="bg-obsidian pt-12 pb-16 text-paper sm:pt-14 sm:pb-20"
          >
            <Container>
              <FeaturedProjectSpotlight
                project={featuredProject}
                onOpenProject={setSelectedProjectId}
              />
            </Container>
          </section>
        )}
      </AnimatePresence>

      <section
        aria-labelledby="projects-grid-heading"
        className="bg-bone py-[var(--spacing-section)] text-ink"
      >
        <Container>
          <SectionHeader
            eyebrow="Portfolio Index"
            title={gridHeadingTitle}
            subtitle={gridHeadingSubtitle}
            tone="light"
            layout="split"
            headingId="projects-grid-heading"
          />

          <div
            role="tabpanel"
            aria-live="polite"
            className="mt-10 sm:mt-12"
          >
            {orderedGridProjects.length > 0 ? (
              <motion.div
                layout
                className={
                  activeCategory === 'all' && !isSearching
                    ? 'grid gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-7'
                    : 'grid gap-6 md:grid-cols-2 lg:gap-7'
                }
              >
                <AnimatePresence mode="popLayout">
                  {orderedGridProjects.map((project, idx) => {
                    const globalIndex = showSpotlight ? idx + 1 : idx
                    const spanClass =
                      activeCategory === 'all' && !isSearching
                        ? ALL_VIEW_SPAN_MAP[project.id] || 'lg:col-span-6'
                        : ''

                    return (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        index={globalIndex}
                        onOpenProject={setSelectedProjectId}
                        className={spanClass}
                      />
                    )
                  })}
                </AnimatePresence>
              </motion.div>
            ) : !showSpotlight ? (
              <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-line-light bg-chalk px-6 py-16 text-center">
                <SearchX
                  className="h-8 w-8 text-subtle-light"
                  aria-hidden="true"
                />
                <h3 className="font-display mt-4 text-lg font-semibold text-ink">
                  {isSearching
                    ? `No projects match "${searchQuery.trim()}"`
                    : 'No projects found in this category'}
                </h3>
                <p className="mt-2 max-w-md text-sm text-muted-light">
                  {isSearching
                    ? 'Try a different keyword, switch to another discipline, or reset your filters to view all projects.'
                    : 'Try choosing a different discipline or reset to view the full portfolio archive.'}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {isSearching && (
                    <Button
                      type="button"
                      variant="primary"
                      tone="light"
                      size="sm"
                      onClick={() => setSearchQuery('')}
                    >
                      Clear search
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="secondary"
                    tone="light"
                    size="sm"
                    onClick={handleResetAll}
                  >
                    Show all projects
                  </Button>
                </div>
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      <ProjectDetailDrawer
        project={selectedProject}
        projectIndex={selectedIndex}
        totalCount={navigableProjects.length}
        onClose={() => setSelectedProjectId(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
      />
    </div>
  )
}
