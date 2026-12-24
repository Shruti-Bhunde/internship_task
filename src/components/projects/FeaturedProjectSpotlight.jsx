import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { Button } from '../Button'
import { ProjectVisual } from './ProjectVisual'
import { getCategoryLabel } from './projectPresentation'
import {
  EDITORIAL_EASE,
  MOTION_DURATION,
  VIEWPORT_ONCE,
} from '../../utils/motion'

export function FeaturedProjectSpotlight({ project, onOpenProject }) {
  if (!project) return null

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: MOTION_DURATION.card, ease: EDITORIAL_EASE }}
      className="group overflow-hidden rounded-[var(--radius-lg)] border border-line-dark bg-charcoal transition-colors duration-200 hover:border-[#3E3E4F]"
    >
      <div className="grid lg:grid-cols-12">
        <div className="p-4 sm:p-6 lg:col-span-7 lg:p-7">
          <button
            type="button"
            onClick={() => onOpenProject(project.id)}
            aria-label={`Inspect featured case study: ${project.title}`}
            className="relative block w-full cursor-pointer rounded-[var(--radius-md)] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-iris"
          >
            <ProjectVisual
              project={project}
              mode="spotlight"
              className="border border-line-dark"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 bottom-3 inline-flex translate-y-1 items-center gap-1.5 rounded-[var(--radius-xs)] border border-line-dark/90 bg-obsidian/85 px-2.5 py-1.5 font-mono-meta text-[11px] text-paper opacity-0 backdrop-blur-sm transition-all duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100"
            >
              Inspect Case Study
              <ArrowUpRight className="h-3.5 w-3.5 text-iris-soft" />
            </span>
          </button>
        </div>

        <div className="flex flex-col justify-between border-t border-line-dark p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:p-10">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-meta inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] border border-iris/35 bg-iris-shade px-2.5 py-1 text-[11px] font-medium text-iris-soft uppercase">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Featured Case Study
              </span>
              <span className="font-mono-meta text-[11px] text-subtle-dark">
                {getCategoryLabel(project.category)}
              </span>
            </div>

            <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-paper sm:text-[2.125rem] sm:leading-tight">
              {project.title}
            </h2>
            <p className="mt-2 text-sm font-medium text-iris-soft">
              {project.subtitle}
            </p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-dark">
              {project.description}
            </p>

            {project.techStack && project.techStack.length > 0 && (
              <ul
                aria-label={`${project.title} technologies`}
                className="mt-6 flex flex-wrap gap-1.5"
              >
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono-meta rounded-[var(--radius-xs)] border border-line-dark bg-graphite px-2.5 py-1 text-[11px] text-paper/85"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-line-dark pt-6">
            <Button
              type="button"
              variant="primary"
              tone="dark"
              size="md"
              onClick={() => onOpenProject(project.id)}
            >
              <span>Inspect Case Study</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>

            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                external
                variant="ghost"
                tone="dark"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}
