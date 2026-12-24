import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Container } from '../Container'
import { Button } from '../Button'
import { AmbientBackdrop } from '../AmbientBackdrop'
import { AnimatedHeadline } from '../AnimatedHeadline'
import { useEnquiry } from '../../context/EnquiryContext'
import {
  projectCategories,
  projectsHero,
  projectsList,
} from '../../data/projectsData'
import { siteInfo } from '../../data/siteInfo'
import { EDITORIAL_EASE, MOTION_DURATION } from '../../utils/motion'

export function ProjectsHero() {
  const { openEnquiry } = useEnquiry()

  const handleScrollToProjects = () => {
    const target = document.getElementById('projects-explorer')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="bg-hero-ambient relative overflow-hidden border-b border-line-dark pt-16 pb-16 text-paper sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
      <AmbientBackdrop variant="hero" />
      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-8">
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
                Selected Work • {siteInfo.name}
              </span>
            </motion.div>

            <AnimatedHeadline
              text={projectsHero.headline}
              highlightWords={['Life']}
              className="max-w-[14ch]"
              delay={0.08}
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION.card,
                delay: 0.3,
                ease: EDITORIAL_EASE,
              }}
              className="mt-6 max-w-[54ch] text-[length:var(--text-lead)] leading-relaxed text-muted-dark"
            >
              {projectsHero.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION.card,
                delay: 0.4,
                ease: EDITORIAL_EASE,
              }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button
                type="button"
                onClick={handleScrollToProjects}
                variant="primary"
                tone="dark"
                size="lg"
              >
                <span>Explore Projects</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </Button>

              <Button
                type="button"
                onClick={() => openEnquiry('General Project Enquiry')}
                variant="secondary"
                tone="dark"
                size="lg"
              >
                {projectsHero.primaryCta.label}
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.hero,
              delay: 0.24,
              ease: EDITORIAL_EASE,
            }}
            className="lg:col-span-4"
          >
            <dl className="grid grid-cols-2 divide-x divide-line-dark border-y border-line-dark py-6">
              <div className="pr-6">
                <dt className="type-eyebrow text-subtle-dark">Archive</dt>
                <dd className="font-display mt-2 text-4xl font-bold tracking-tight text-paper sm:text-5xl">
                  {String(projectsList.length).padStart(2, '0')}
                </dd>
                <dd className="mt-1 text-xs text-muted-dark">
                  Projects cataloged
                </dd>
              </div>
              <div className="pl-6">
                <dt className="type-eyebrow text-subtle-dark">Disciplines</dt>
                <dd className="font-display mt-2 text-4xl font-bold tracking-tight text-paper sm:text-5xl">
                  {String(projectCategories.length).padStart(2, '0')}
                </dd>
                <dd className="mt-1 text-xs text-muted-dark">
                  Web, design, app & backend
                </dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
