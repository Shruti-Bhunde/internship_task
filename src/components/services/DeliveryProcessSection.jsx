import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CalendarClock } from 'lucide-react'
import { Container } from '../Container'
import { SectionHeader } from '../SectionHeader'
import { AmbientBackdrop } from '../AmbientBackdrop'
import { deliveryProcess } from '../../data/servicesData'
import { cn } from '../../utils/cn'
import { EDITORIAL_EASE, MOTION_DURATION } from '../../utils/motion'

export function DeliveryProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef([])
  const steps = deliveryProcess.steps
  const activeStep = steps[activeIndex]

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? steps.length - 1 : prev - 1))
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev === steps.length - 1 ? 0 : prev + 1))
  }

  const handleTabKeyDown = (event, index) => {
    const lastIndex = steps.length - 1
    let nextIndex = null

    if (event.key === 'ArrowRight') {
      nextIndex = index === lastIndex ? 0 : index + 1
    } else if (event.key === 'ArrowLeft') {
      nextIndex = index === 0 ? lastIndex : index - 1
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = lastIndex
    }

    if (nextIndex !== null) {
      event.preventDefault()
      setActiveIndex(nextIndex)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <section
      aria-labelledby="delivery-process-heading"
      className="relative overflow-hidden border-y border-line-dark bg-obsidian py-[var(--spacing-section)] text-paper"
    >
      <AmbientBackdrop variant="section" />
      <Container className="relative z-10">
        <SectionHeader
          eyebrow={`02 / ${deliveryProcess.eyebrow}`}
          title={deliveryProcess.headline}
          subtitle={deliveryProcess.subtitle}
          tone="dark"
          layout="split"
          headingId="delivery-process-heading"
        />

        <div className="mt-8 flex flex-col gap-3 rounded-[var(--radius-md)] border border-line-dark bg-charcoal px-5 py-4 text-sm text-muted-dark sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 sm:items-center">
            <CalendarClock
              className="mt-0.5 h-4 w-4 shrink-0 text-iris-soft sm:mt-0"
              aria-hidden="true"
            />
            <span>
              <strong className="font-medium text-paper">Focused deliverables:</strong>{' '}
              3–14 days per service package &nbsp;•&nbsp;{' '}
              <strong className="font-medium text-paper">Full-product builds:</strong>{' '}
              structured 4-week delivery sprints
            </span>
          </div>
          <span className="font-mono-meta shrink-0 text-[11px] text-subtle-dark">
            STEP {activeStep.step} / {String(steps.length).padStart(2, '0')}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Delivery process steps"
          className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:border-b lg:border-line-dark"
        >
          {steps.map((step, index) => {
            const isActive = index === activeIndex

            return (
              <button
                key={step.step}
                ref={(el) => {
                  tabRefs.current[index] = el
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  'relative flex cursor-pointer items-center gap-3 rounded-[var(--radius-sm)] border px-4 py-4 text-left transition-colors lg:flex-col lg:items-start lg:gap-2 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-4 lg:py-5 lg:first:pl-0',
                  isActive
                    ? 'border-iris bg-charcoal text-paper lg:bg-transparent'
                    : 'border-line-dark bg-charcoal/40 text-muted-dark hover:bg-charcoal hover:text-paper lg:bg-transparent lg:hover:bg-transparent'
                )}
              >
                <span
                  className={cn(
                    'font-mono-meta text-xs font-medium',
                    isActive ? 'text-iris-soft' : 'text-subtle-dark'
                  )}
                >
                  {step.step}
                </span>
                <span className="font-display text-sm font-semibold leading-snug lg:text-[0.9375rem]">
                  {step.title}
                </span>

                {isActive && (
                  <motion.span
                    layoutId="process-step-underline"
                    transition={{ duration: MOTION_DURATION.base, ease: EDITORIAL_EASE }}
                    aria-hidden="true"
                    className="hidden h-[2px] bg-iris lg:absolute lg:right-0 lg:bottom-[-1px] lg:left-0 lg:block"
                  />
                )}
              </button>
            )
          })}
        </div>

        <div className="mt-6 rounded-[var(--radius-lg)] border border-line-dark bg-charcoal p-6 sm:p-9 lg:mt-8 lg:p-11">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: MOTION_DURATION.fast, ease: EDITORIAL_EASE }}
              className="grid gap-6 lg:grid-cols-12 lg:items-end"
            >
              <div className="lg:col-span-9">
                <span className="font-mono-meta text-xs font-medium text-iris-soft">
                  PHASE {activeStep.step}
                </span>
                <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                  {activeStep.title}
                </h3>
                <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted-dark">
                  {activeStep.description}
                </p>
              </div>

              <div className="flex items-center gap-2 lg:col-span-3 lg:justify-end">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous step"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line-dark bg-graphite text-paper transition-colors hover:border-[#4C4C5C] hover:bg-obsidian"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next step"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line-dark bg-graphite text-paper transition-colors hover:border-[#4C4C5C] hover:bg-obsidian"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          <div
            aria-hidden="true"
            className="mt-8 h-[2px] w-full overflow-hidden rounded-full bg-line-dark"
          >
            <motion.div
              className="h-full bg-iris"
              animate={{
                width: `${((activeIndex + 1) / steps.length) * 100}%`,
              }}
              transition={{ duration: MOTION_DURATION.base, ease: EDITORIAL_EASE }}
            />
          </div>
        </div>
      </Container>
    </section>
  )
}
