import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { SearchX } from 'lucide-react'
import { Container } from '../Container'
import { SectionHeader } from '../SectionHeader'
import { CategoryFilterBar } from '../CategoryFilterBar'
import { Button } from '../Button'
import { ServiceCard } from './ServiceCard'
import {
  serviceCategories,
  servicesCatalogHeader,
  servicesList,
} from '../../data/servicesData'

const VALID_CATEGORY_IDS = new Set(serviceCategories.map((c) => c.id))

const SERVICE_CATEGORIES_WITH_COUNTS = serviceCategories.map((category) => ({
  ...category,
  count:
    category.id === 'all'
      ? servicesList.length
      : servicesList.filter((item) => item.category === category.id).length,
}))

export function ServicesExplorer() {
  const [searchParams, setSearchParams] = useSearchParams()
  const urlCategory = searchParams.get('category')
  const initialCategory =
    urlCategory && VALID_CATEGORY_IDS.has(urlCategory) ? urlCategory : 'all'

  const [activeCategory, setActiveCategory] = useState(initialCategory)
  const [expandedServiceId, setExpandedServiceId] = useState(null)

  useEffect(() => {
    const paramCategory = searchParams.get('category')
    if (paramCategory && VALID_CATEGORY_IDS.has(paramCategory)) {
      setActiveCategory(paramCategory)
      setExpandedServiceId(null)
    }
  }, [searchParams])

  const filteredServices = useMemo(() => {
    if (activeCategory === 'all') return servicesList
    return servicesList.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId)
    setExpandedServiceId(null)
    if (categoryId === 'all') {
      searchParams.delete('category')
      setSearchParams(searchParams, { replace: true })
    } else {
      setSearchParams({ category: categoryId }, { replace: true })
    }
  }

  const handleToggleExpand = (serviceId) => {
    setExpandedServiceId((current) => (current === serviceId ? null : serviceId))
  }

  return (
    <section
      id="services-explorer"
      aria-labelledby="services-catalog-heading"
      className="scroll-mt-[var(--spacing-header)] bg-bone py-[var(--spacing-section)]"
    >
      <Container>
        <SectionHeader
          eyebrow={`01 / ${servicesCatalogHeader.eyebrow}`}
          title={servicesCatalogHeader.headline}
          subtitle={servicesCatalogHeader.subtitle}
          tone="light"
          layout="split"
          headingId="services-catalog-heading"
        />

        <div className="mt-10 sm:mt-12">
          <CategoryFilterBar
            categories={SERVICE_CATEGORIES_WITH_COUNTS}
            activeId={activeCategory}
            onSelect={handleSelectCategory}
            layoutId="services-tab-indicator"
            tone="light"
            ariaLabel="Filter services by category"
          />
        </div>

        <div
          role="tabpanel"
          aria-live="polite"
          className="mt-8 sm:mt-10"
        >
          {filteredServices.length > 0 ? (
            <motion.div
              layout
              className="grid gap-6 md:grid-cols-2 lg:gap-7"
            >
              <AnimatePresence mode="popLayout">
                {filteredServices.map((service) => {
                  const globalIndex = servicesList.findIndex(
                    (entry) => entry.id === service.id
                  )

                  return (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      index={globalIndex}
                      isExpanded={expandedServiceId === service.id}
                      onToggleExpand={() => handleToggleExpand(service.id)}
                    />
                  )
                })}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-line-light bg-chalk px-6 py-16 text-center">
              <SearchX
                className="h-8 w-8 text-subtle-light"
                aria-hidden="true"
              />
              <h3 className="font-display mt-4 text-lg font-semibold text-ink">
                No services found in this category
              </h3>
              <p className="mt-2 max-w-md text-sm text-muted-light">
                Try selecting another category filter or view the full list of
                available services.
              </p>
              <Button
                type="button"
                variant="secondary"
                tone="light"
                size="sm"
                onClick={() => handleSelectCategory('all')}
                className="mt-6"
              >
                Show all services
              </Button>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
