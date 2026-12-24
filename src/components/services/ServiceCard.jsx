import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  Clock,
  Code2,
  Database,
  Layers,
  Palette,
  ShoppingBag,
  Smartphone,
  TrendingUp,
} from 'lucide-react'
import { useEnquiry } from '../../context/EnquiryContext'
import { cn } from '../../utils/cn'
import {
  EDITORIAL_EASE,
  MOTION_DURATION,
  VIEWPORT_ONCE,
} from '../../utils/motion'

const serviceIconMap = {
  'ui-ux-design': Palette,
  'frontend-development': Code2,
  'backend-database-systems': Database,
  'mobile-app-development': Smartphone,
  'full-stack-cloud-deployment': Layers,
  'ecommerce-payment-engines': ShoppingBag,
  'ai-agents-smart-chatbots': Bot,
  'seo-organic-growth': TrendingUp,
}

const flagshipServiceIds = new Set([
  'frontend-development',
  'full-stack-cloud-deployment',
])

export function ServiceCard({
  service,
  index,
  isExpanded,
  onToggleExpand,
}) {
  const Icon = serviceIconMap[service.id] || Layers
  const isFlagship = flagshipServiceIds.has(service.id)
  const panelId = `workflow-panel-${service.id}`
  const { openEnquiry } = useEnquiry()

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: MOTION_DURATION.card, ease: EDITORIAL_EASE }}
      className={cn(
        'group flex flex-col rounded-[var(--radius-lg)] border border-line-light bg-chalk transition-all duration-200 ease-out hover:-translate-y-1 hover:border-iris-deep/35 hover:bg-white',
        isFlagship && 'border-t-2 border-t-iris-deep'
      )}
    >
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-iris-deep/15 bg-iris-mist text-iris-deep transition-all duration-200 ease-out group-hover:scale-105 group-hover:rotate-3 group-hover:border-iris-deep/35">
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </div>
            <div>
              <span className="font-mono-meta block text-[11px] font-medium text-subtle-light">
                {String(index + 1).padStart(2, '0')} / {service.category.toUpperCase()}
              </span>
              <span className="text-xs font-medium text-iris-deep">
                {service.badge}
              </span>
            </div>
          </div>

          <span className="font-mono-meta inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] border border-line-light bg-bone px-2.5 py-1 text-[11px] text-muted-light">
            <Clock className="h-3 w-3 text-subtle-light" aria-hidden="true" />
            {service.turnaround}
          </span>
        </div>

        <h3 className="type-card mt-6 text-ink">{service.title}</h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-light">
          {service.description}
        </p>

        <ul
          aria-label={`${service.title} technologies`}
          className="mt-5 flex flex-wrap gap-1.5"
        >
          {service.techStack.map((tech) => (
            <li
              key={tech}
              className="font-mono-meta rounded-[var(--radius-xs)] bg-stone px-2 py-1 text-[11px] text-ink/85"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-line-light pt-5">
          <p className="type-eyebrow mb-3 text-subtle-light">Key Highlights</p>
          <ul className="space-y-2">
            {service.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm leading-snug text-ink/90"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-iris-deep"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 rounded-[var(--radius-md)] border border-line-light/80 bg-bone px-4 py-3">
          <p className="font-mono-meta text-[10px] font-medium tracking-[0.1em] text-subtle-light uppercase">
            Package Output
          </p>
          <p className="mt-1 text-sm font-medium text-ink">
            {service.packageOutput}
          </p>
        </div>

        <div className="mt-6 border-t border-line-light pt-4">
          <button
            type="button"
            onClick={onToggleExpand}
            aria-expanded={isExpanded}
            aria-controls={panelId}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-between py-2 text-left text-sm font-medium text-ink transition-colors hover:text-iris-deep"
          >
            <span>
              Sprint Workflow{' '}
              <span className="font-mono-meta text-xs text-subtle-light">
                ({service.workflow.length} steps)
              </span>
            </span>
            <ChevronDown
              className={cn(
                'h-4 w-4 shrink-0 text-subtle-light transition-transform duration-200',
                isExpanded && 'rotate-180 text-iris-deep'
              )}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                id={panelId}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: MOTION_DURATION.base, ease: EDITORIAL_EASE }}
                className="overflow-hidden"
              >
                <ol className="mt-3 space-y-2.5 border-l border-iris-deep/30 pl-4 pb-1">
                  {service.workflow.map((stepText, stepIdx) => (
                    <li
                      key={stepText}
                      className="flex items-baseline gap-2.5 text-sm text-muted-light"
                    >
                      <span className="font-mono-meta shrink-0 text-[11px] font-medium text-iris-deep">
                        {String(stepIdx + 1).padStart(2, '0')}
                      </span>
                      <span>{stepText}</span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line-light px-6 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => openEnquiry(service.title)}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-iris-deep transition-colors hover:text-ink"
        >
          <span>{service.ctaLabel}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
        <span className="font-mono-meta text-[11px] text-subtle-light">
          {service.turnaround}
        </span>
      </div>
    </motion.article>
  )
}
