import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '../../utils/cn'
import { ProjectVisual } from './ProjectVisual'
import {
  getCategoryLabel,
  getProjectVariant,
  isBlueprintProject,
} from './projectPresentation'
import {
  EDITORIAL_EASE,
  MOTION_DURATION,
  VIEWPORT_ONCE,
} from '../../utils/motion'

export function ProjectCard({
  project,
  index,
  onOpenProject,
  className,
}) {
  const variant = getProjectVariant(project)
  const isBlueprint = isBlueprintProject(project)
  const categoryLabel = getCategoryLabel(project.category)
  const indexLabel = String(index + 1).padStart(2, '0')

  if (isBlueprint) {
    return (
      <motion.article
        layout
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: MOTION_DURATION.card, ease: EDITORIAL_EASE }}
        className={cn(
          'group flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-line-dark border-t-2 border-t-iris bg-charcoal text-paper transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#454558]',
          className
        )}
      >
        <button
          type="button"
          onClick={() => onOpenProject(project.id)}
          aria-label={`View capability details for ${project.title}`}
          className="relative block w-full cursor-pointer p-4 pb-0 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-iris sm:p-5 sm:pb-0"
        >
          <ProjectVisual
            project={project}
            mode="landscape"
            interactive={false}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-7 bottom-3 inline-flex translate-y-1 items-center gap-1 rounded-[var(--radius-xs)] border border-line-dark bg-obsidian/90 px-2 py-1 font-mono-meta text-[10px] text-iris-soft opacity-0 backdrop-blur-sm transition-all duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 sm:right-8"
          >
            Overview
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </button>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-meta text-[11px] text-iris-soft">
              {indexLabel} / {categoryLabel.toUpperCase()}
            </span>
            <span className="font-mono-meta rounded-[var(--radius-xs)] border border-line-dark bg-graphite px-2 py-0.5 text-[10px] text-muted-dark uppercase">
              Capability Entry
            </span>
          </div>

          <h3 className="type-card mt-3 text-paper">{project.title}</h3>
          <p className="mt-1 text-sm font-medium text-muted-dark">
            {project.subtitle}
          </p>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-subtle-dark">
            {project.description}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-line-dark pt-4">
            <button
              type="button"
              onClick={() => onOpenProject(project.id)}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-iris-soft transition-colors hover:text-paper"
            >
              <span>Inspect Overview</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: MOTION_DURATION.card, ease: EDITORIAL_EASE }}
      className={cn(
        'group flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-line-light bg-chalk text-ink transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#B5AE9E] hover:bg-white',
        className
      )}
    >
      <button
        type="button"
        onClick={() => onOpenProject(project.id)}
        aria-label={`View project details for ${project.title}`}
        className="relative block w-full cursor-pointer p-3 pb-0 text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-iris sm:p-4 sm:pb-0"
      >
        <ProjectVisual project={project} mode={variant} />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-6 bottom-3 inline-flex translate-y-1 items-center gap-1 rounded-[var(--radius-xs)] bg-obsidian/88 px-2.5 py-1 font-mono-meta text-[10px] text-paper opacity-0 backdrop-blur-sm transition-all duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 sm:right-7"
        >
          View
          <ArrowUpRight className="h-3 w-3 text-iris-soft" />
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-meta text-[11px] font-medium text-iris-deep">
            {indexLabel} / {categoryLabel.toUpperCase()}
          </span>
          {project.liveUrl && (
            <span className="font-mono-meta inline-flex items-center gap-1 rounded-[var(--radius-xs)] bg-stone px-2 py-0.5 text-[10px] text-ink/80 uppercase">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-status-live"
              />
              Live
            </span>
          )}
        </div>

        <h3 className="type-card mt-3 text-ink">{project.title}</h3>
        <p className="mt-1 text-sm font-medium text-muted-light">
          {project.subtitle}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-subtle-light">
          {project.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line-light pt-4">
          <button
            type="button"
            onClick={() => onOpenProject(project.id)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-iris-deep"
          >
            <span>View Project</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open live website for ${project.title}`}
              className="inline-flex items-center gap-1 font-mono-meta text-[11px] text-subtle-light transition-colors hover:text-iris-deep"
            >
              <span>Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
