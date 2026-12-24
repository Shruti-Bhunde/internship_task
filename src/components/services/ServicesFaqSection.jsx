import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { Container } from '../Container'
import { SectionHeader } from '../SectionHeader'
import { CategoryFilterBar } from '../CategoryFilterBar'
import { faqCategories, faqs } from '../../data/servicesData'
import { cn } from '../../utils/cn'
import { EDITORIAL_EASE, MOTION_DURATION } from '../../utils/motion'

const FAQ_CATEGORIES_WITH_COUNTS = faqCategories.map((label) => ({
  id: label,
  label,
  count:
    label === 'All'
      ? faqs.length
      : faqs.filter((faq) => faq.category === label).length,
}))

export function ServicesFaqSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [openFaqId, setOpenFaqId] = useState(faqs[0]?.id ?? null)

  const filteredFaqs = useMemo(() => {
    if (activeCategory === 'All') return faqs
    return faqs.filter((faq) => faq.category === activeCategory)
  }, [activeCategory])

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId)
    const nextList =
      categoryId === 'All'
        ? faqs
        : faqs.filter((faq) => faq.category === categoryId)
    setOpenFaqId(nextList[0]?.id ?? null)
  }

  const handleToggleFaq = (faqId) => {
    setOpenFaqId((current) => (current === faqId ? null : faqId))
  }

  return (
    <section
      aria-labelledby="faq-section-heading"
      className="bg-bone py-[var(--spacing-section)] text-ink"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--spacing-header)+2rem)]">
              <SectionHeader
                eyebrow="03 / Clear Answers & Transparency"
                title="Frequently Asked Questions"
                subtitle="Everything you need to know about our 4-week delivery sprints, engineering standards, deliverables, and guarantees."
                tone="light"
                headingId="faq-section-heading"
              />

              <div className="mt-8 rounded-[var(--radius-md)] border border-line-light bg-chalk p-5">
                <p className="type-eyebrow text-subtle-light">Sprint Pricing Reference</p>
                <dl className="mt-3 space-y-2.5 text-sm">
                  <div className="flex items-baseline justify-between gap-4 border-b border-line-light pb-2">
                    <dt className="text-muted-light">Starter Sprint (Web MVP)</dt>
                    <dd className="font-mono-meta font-medium text-ink">$2,499</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-line-light pb-2">
                    <dt className="text-muted-light">Pro Full-Stack Platform</dt>
                    <dd className="font-mono-meta font-medium text-ink">$4,999</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-muted-light">Post-Launch Warranty</dt>
                    <dd className="font-mono-meta font-medium text-iris-deep">30 Days</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <CategoryFilterBar
              categories={FAQ_CATEGORIES_WITH_COUNTS}
              activeId={activeCategory}
              onSelect={handleSelectCategory}
              layoutId="faq-tab-indicator"
              tone="light"
              ariaLabel="Filter frequently asked questions"
            />

            <div className="mt-2 divide-y divide-line-light border-b border-line-light">
              {filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id
                const answerId = `faq-answer-${faq.id}`

                return (
                  <div key={faq.id} className="py-5 sm:py-6">
                    <button
                      type="button"
                      onClick={() => handleToggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      className="flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                    >
                      <div>
                        <span className="font-mono-meta mb-1.5 block text-[11px] font-medium text-iris-deep">
                          {faq.category}
                        </span>
                        <h3 className="font-display text-lg font-semibold leading-snug text-ink sm:text-[1.1875rem]">
                          {faq.question}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className={cn(
                          'mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors',
                          isOpen
                            ? 'border-iris-deep bg-iris-mist text-iris-deep'
                            : 'border-line-light bg-chalk text-muted-light'
                        )}
                      >
                        <Plus
                          className={cn(
                            'h-4 w-4 transition-transform duration-200',
                            isOpen && 'rotate-45'
                          )}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={answerId}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: MOTION_DURATION.base,
                            ease: EDITORIAL_EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <p className="mt-4 max-w-[65ch] text-[0.95rem] leading-relaxed text-muted-light">
                            {faq.answer}
                          </p>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {faq.pills.map((pill) => (
                              <li
                                key={pill}
                                className="font-mono-meta rounded-[var(--radius-xs)] border border-line-light bg-stone/70 px-2.5 py-1 text-[11px] text-ink/85"
                              >
                                {pill}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
