import { motion } from 'framer-motion'
import { Container } from '../Container'
import { valuePillars } from '../../data/servicesData'
import {
  EDITORIAL_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  VIEWPORT_ONCE,
} from '../../utils/motion'

export function ValuePillarsLedger() {
  return (
    <section
      aria-label="Core studio pillars"
      className="border-b border-line-light bg-bone"
    >
      <Container>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4">
          {valuePillars.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: MOTION_DURATION.card,
                delay: index * MOTION_STAGGER.pillars,
                ease: EDITORIAL_EASE,
              }}
              className="border-b border-line-light py-7 last:border-b-0 sm:nth-[3]:border-b-0 sm:even:border-l sm:even:pl-6 sm:odd:pr-6 lg:border-b-0 lg:border-l lg:px-6 lg:py-9 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="font-mono-meta text-[11px] font-medium text-iris-deep">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h2 className="font-display mt-2 text-base font-semibold text-ink">
                {pillar.title}
              </h2>
              <p className="mt-1 text-sm text-muted-light">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
