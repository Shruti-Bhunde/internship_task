import { motion } from 'framer-motion'
import { cn } from '../utils/cn'
import {
  EDITORIAL_EASE,
  MOTION_DURATION,
  VIEWPORT_ONCE,
} from '../utils/motion'

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  tone = 'light',
  layout = 'stack',
  headingId,
  className,
}) {
  const isDark = tone === 'dark'

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: MOTION_DURATION.card, ease: EDITORIAL_EASE }}
      className={cn(
        layout === 'split'
          ? 'grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10'
          : 'max-w-2xl',
        className
      )}
    >
      <div className={layout === 'split' ? 'lg:col-span-7' : undefined}>
        {eyebrow && (
          <div className="mb-3 flex items-center gap-3">
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: MOTION_DURATION.panel, ease: EDITORIAL_EASE }}
              className="inline-block h-px w-5 shrink-0 origin-left bg-iris"
            />
            <span
              className={cn(
                'type-eyebrow',
                isDark ? 'text-iris-soft' : 'text-iris-deep'
              )}
            >
              {eyebrow}
            </span>
          </div>
        )}
        <h2
          id={headingId}
          className={cn(
            'type-section',
            isDark ? 'text-paper' : 'text-ink'
          )}
        >
          {title}
        </h2>
      </div>

      {subtitle && (
        <p
          className={cn(
            'max-w-[60ch] text-[0.96875rem] leading-relaxed',
            layout === 'split' ? 'lg:col-span-5 lg:pb-1' : 'mt-4',
            isDark ? 'text-muted-dark' : 'text-muted-light'
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
