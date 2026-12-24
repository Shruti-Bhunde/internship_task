import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Container } from '../Container'
import { Button } from '../Button'
import { AmbientBackdrop } from '../AmbientBackdrop'
import { AnimatedHeadline } from '../AnimatedHeadline'
import { useEnquiry } from '../../context/EnquiryContext'
import { servicesHero, servicesList, deliveryProcess } from '../../data/servicesData'
import { siteInfo } from '../../data/siteInfo'
import { EDITORIAL_EASE, MOTION_DURATION } from '../../utils/motion'

const studioSnapshot = [
  {
    value: String(servicesList.length).padStart(2, '0'),
    label: 'Core Services',
    detail: 'Design, dev, AI & SEO',
  },
  {
    value: String(deliveryProcess.steps.length).padStart(2, '0'),
    label: 'Delivery Steps',
    detail: 'Discovery to handover',
  },
  {
    value: '100%',
    label: 'IP Ownership',
    detail: 'Code & Figma source',
  },
  {
    value: 'Direct',
    label: 'Engineer Access',
    detail: 'Zero middlemen',
  },
]

export function ServicesHero() {
  const { openEnquiry } = useEnquiry()

  const handleScrollToServices = () => {
    const target = document.getElementById('services-explorer')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="bg-hero-ambient relative overflow-hidden border-b border-line-dark pt-16 pb-20 text-paper sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
      <AmbientBackdrop variant="hero" />
      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.base, ease: EDITORIAL_EASE }}
              className="mb-5 flex items-center gap-3"
            >
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: MOTION_DURATION.panel, ease: EDITORIAL_EASE }}
                className="inline-block h-px w-6 origin-left bg-iris"
              />
              <span className="type-eyebrow text-iris-soft">
                Services • {siteInfo.name}
              </span>
            </motion.div>

            <AnimatedHeadline
              text={servicesHero.headline}
              highlightWords={['Launch']}
              delay={0.08}
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION.card,
                delay: 0.32,
                ease: EDITORIAL_EASE,
              }}
              className="mt-6 max-w-[52ch] text-[length:var(--text-lead)] leading-relaxed text-muted-dark"
            >
              {servicesHero.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION.card,
                delay: 0.42,
                ease: EDITORIAL_EASE,
              }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button
                type="button"
                onClick={() => openEnquiry('General Project Enquiry')}
                variant="primary"
                tone="dark"
                size="lg"
              >
                {servicesHero.primaryCta.label}
              </Button>

              <Button
                type="button"
                onClick={handleScrollToServices}
                variant="secondary"
                tone="dark"
                size="lg"
              >
                <span>Explore Services</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </Button>
            </motion.div>
          </div>

          <motion.aside
            aria-label="Studio delivery snapshot"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.hero,
              delay: 0.24,
              ease: EDITORIAL_EASE,
            }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-line-dark bg-charcoal">
              <div className="blueprint-grid flex items-center justify-between border-b border-line-dark px-6 py-4">
                <span className="type-eyebrow text-subtle-dark">Studio Snapshot</span>
                <span className="inline-flex items-center gap-2 font-mono-meta text-[11px] text-status-live-dark">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-status-live"
                  />
                  4-Week Sprints
                </span>
              </div>

              <dl className="grid grid-cols-2 divide-x divide-y divide-line-dark">
                {studioSnapshot.map((item) => (
                  <div key={item.label} className="p-5 sm:p-6">
                    <dt className="sr-only">{item.label}</dt>
                    <dd>
                      <p className="font-display text-2xl font-bold tracking-tight text-paper sm:text-3xl">
                        {item.value}
                      </p>
                      <p className="mt-1 text-sm font-medium text-paper/90">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs text-subtle-dark">{item.detail}</p>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex items-center justify-between border-t border-line-dark bg-graphite/50 px-6 py-3.5 text-xs text-muted-dark">
                <span>{siteInfo.contact.location}</span>
                <span className="font-mono-meta text-subtle-dark">
                  {siteInfo.contact.timezone}
                </span>
              </div>
            </div>
          </motion.aside>
        </div>
      </Container>
    </section>
  )
}
