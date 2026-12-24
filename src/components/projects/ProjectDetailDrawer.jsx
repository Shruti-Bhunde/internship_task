import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Info,
  PlayCircle,
  X,
} from 'lucide-react'
import { Button } from '../Button'
import { useEnquiry } from '../../context/EnquiryContext'
import { ProjectVisual } from './ProjectVisual'
import {
  getCategoryLabel,
  isBlueprintProject,
  isMobileProject,
} from './projectPresentation'
import { EDITORIAL_EASE, MOTION_DURATION } from '../../utils/motion'

export function ProjectDetailDrawer({
  project,
  projectIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}) {
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)
  const { openEnquiry } = useEnquiry()
  const isOpen = Boolean(project)

  useEffect(() => {
    if (!isOpen) return undefined

    previousFocusRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 60)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus()
      }
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.altKey || event.ctrlKey || event.metaKey) return

      const tagName = event.target?.tagName
      if (tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT') {
        return
      }

      if (totalCount > 1 && event.key === 'ArrowLeft') {
        onPrev()
      } else if (totalCount > 1 && event.key === 'ArrowRight') {
        onNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose, onPrev, onNext, totalCount])

  const visualMode = project
    ? isMobileProject(project)
      ? 'portrait'
      : 'drawer'
    : 'drawer'

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION_DURATION.fast }}
            onClick={onClose}
            className="fixed inset-0 bg-obsidian/75 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: MOTION_DURATION.panel, ease: EDITORIAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-line-light bg-chalk text-ink shadow-[var(--shadow-overlay)]"
          >
            <div className="flex items-center justify-between border-b border-line-light px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono-meta text-[11px] font-medium text-iris-deep">
                  {String(projectIndex + 1).padStart(2, '0')} /{' '}
                  {String(totalCount).padStart(2, '0')}
                </span>
                <span className="h-3.5 w-px bg-line-light" aria-hidden="true" />
                <span className="font-mono-meta text-[11px] text-subtle-light uppercase">
                  {getCategoryLabel(project.category)}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line-light bg-bone text-ink transition-colors hover:bg-stone"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: MOTION_DURATION.base, ease: EDITORIAL_EASE }}
              >
                <div>
                  <h2
                    id="project-drawer-title"
                    className="font-display text-3xl font-bold tracking-tight text-ink sm:text-[2.25rem] sm:leading-tight"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-2 text-base font-medium text-iris-deep">
                    {project.subtitle}
                  </p>
                </div>

                <div className="mt-6">
                  <ProjectVisual
                    project={project}
                    mode={visualMode}
                    interactive={false}
                    className={
                      isBlueprintProject(project)
                        ? 'border border-line-dark'
                        : 'border border-line-light'
                    }
                  />
                </div>

                <div className="mt-7">
                  <p className="type-eyebrow mb-2.5 text-subtle-light">Overview</p>
                  <p className="max-w-[62ch] text-[0.96875rem] leading-relaxed text-muted-light">
                    {project.description}
                  </p>
                </div>

                {project.techStack && project.techStack.length > 0 && (
                  <div className="mt-7 border-t border-line-light pt-6">
                    <p className="type-eyebrow mb-3 text-subtle-light">
                      Technologies Used
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="font-mono-meta rounded-[var(--radius-xs)] border border-line-light bg-stone/70 px-2.5 py-1 text-xs text-ink"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.features && project.features.length > 0 && (
                  <div className="mt-7 border-t border-line-light pt-6">
                    <p className="type-eyebrow mb-3 text-subtle-light">
                      Documented Platform Features
                    </p>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-line-light bg-bone px-3.5 py-3 text-sm text-ink"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-iris-deep"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {isBlueprintProject(project) && (
                  <div className="mt-7 flex items-start gap-3 rounded-[var(--radius-md)] border border-line-light bg-bone px-4 py-3.5 text-sm text-muted-light">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-iris-deep"
                      aria-hidden="true"
                    />
                    <p>
                      The original Fluxurious Tech website does not publish a live
                      link, technology list, or standalone case study page for this
                      capability entry.
                    </p>
                  </div>
                )}

                <div className="mt-8 flex flex-wrap gap-3 border-t border-line-light pt-6">
                  {project.liveUrl && (
                    <Button
                      href={project.liveUrl}
                      external
                      variant="primary"
                      tone="light"
                      size="md"
                    >
                      <span>Visit Live Website</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  )}

                  {project.videoEmbedUrl && (
                    <Button
                      href={project.videoEmbedUrl}
                      external
                      variant="secondary"
                      tone="light"
                      size="md"
                    >
                      <PlayCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Watch Walkthrough</span>
                    </Button>
                  )}

                  {project.originalDetailUrl && (
                    <Button
                      href={project.originalDetailUrl}
                      external
                      variant={project.liveUrl ? 'secondary' : 'primary'}
                      tone="light"
                      size="md"
                    >
                      <span>Original Case Study</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  )}

                  <Button
                    type="button"
                    onClick={() => {
                      const subject = `Similar to ${project.title}`
                      onClose()
                      window.setTimeout(() => openEnquiry(subject), 80)
                    }}
                    variant={
                      project.liveUrl || project.originalDetailUrl
                        ? 'ghost'
                        : 'primary'
                    }
                    tone="light"
                    size="md"
                  >
                    <span>Discuss a Similar Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </motion.div>
            </div>

            {totalCount > 1 && (
              <div className="flex items-center justify-between border-t border-line-light bg-bone px-6 py-4 sm:px-8">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-iris-deep"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <span className="font-mono-meta text-[11px] text-subtle-light">
                  {String(projectIndex + 1).padStart(2, '0')} of{' '}
                  {String(totalCount).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-iris-deep"
                >
                  <span>Next</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
