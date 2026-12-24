import { useState } from 'react'
import {
  Activity,
  Cloud,
  Database,
  Layers,
  RefreshCw,
  Server,
  ShieldCheck,
} from 'lucide-react'
import { cn } from '../../utils/cn'
import {
  getCategoryLabel,
  isBlueprintProject,
  PROJECT_MAT_CLASS,
} from './projectPresentation'

function ArchitectureSchematic({ projectId }) {
  const isDatabase = projectId === 'database-management'

  const nodes = isDatabase
    ? [
        { icon: Database, label: 'Data Layer' },
        { icon: RefreshCw, label: 'Real-Time Sync' },
        { icon: ShieldCheck, label: 'Backup Strategy' },
      ]
    : [
        { icon: Cloud, label: 'Cloud Infra' },
        { icon: Layers, label: 'Load Balancing' },
        { icon: Activity, label: 'Auto-Scale & Monitor' },
      ]

  return (
    <div className="blueprint-grid relative flex h-full min-h-[230px] w-full flex-col justify-between overflow-hidden p-4 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-meta rounded-[var(--radius-xs)] border border-line-dark bg-obsidian/80 px-2 py-1 text-[10px] tracking-[0.08em] text-iris-soft uppercase">
          System Schematic
        </span>
        <span className="font-mono-meta text-[10px] text-subtle-dark">
          {isDatabase ? 'DB / ARCH' : 'CLOUD / OPS'}
        </span>
      </div>

      <div className="my-5 grid grid-cols-3 items-stretch gap-2 sm:my-6 sm:gap-3">
        {nodes.map((node, index) => {
          const Icon = node.icon
          return (
            <div
              key={node.label}
              className="relative flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[var(--radius-md)] border border-line-dark bg-obsidian/90 px-1.5 py-3 text-center sm:gap-2 sm:px-2 sm:py-4"
            >
              <Icon
                className="h-4 w-4 shrink-0 text-iris-soft sm:h-6 sm:w-6"
                aria-hidden="true"
              />
              <span className="font-mono-meta text-[9px] leading-tight text-muted-dark sm:text-[11px]">
                {node.label}
              </span>
              {index < nodes.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-2 h-px w-2 bg-iris/50 sm:-right-3 sm:w-3"
                />
              )}
            </div>
          )
        })}
      </div>

      <div className="flex items-center border-t border-line-dark/80 pt-3 font-mono-meta text-[10px] leading-snug text-subtle-dark">
        <span className="inline-flex items-center gap-1.5">
          <Server className="h-3 w-3 shrink-0 text-iris-soft" aria-hidden="true" />
          <span>Conceptual illustration (no client screenshot published)</span>
        </span>
      </div>
    </div>
  )
}

export function ProjectVisual({
  project,
  mode = 'landscape',
  interactive = true,
  className,
}) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)

  const categoryLabel = getCategoryLabel(project.category)
  const matClass = PROJECT_MAT_CLASS[project.id] || 'bg-stone'

  if (isBlueprintProject(project) || hasError || !project.originalImageUrl) {
    return (
      <div
        className={cn(
          'relative overflow-hidden rounded-[var(--radius-md)] border border-line-dark bg-charcoal',
          mode === 'spotlight'
            ? 'min-h-[230px] sm:aspect-[16/10]'
            : mode === 'portrait'
              ? 'aspect-[4/5]'
              : 'min-h-[230px] sm:aspect-[16/10]',
          className
        )}
      >
        <ArchitectureSchematic projectId={project.id} />
      </div>
    )
  }

  if (mode === 'portrait') {
    return (
      <div
        className={cn(
          'relative flex items-center justify-center overflow-hidden rounded-[var(--radius-md)] px-6 py-7 sm:px-8 sm:py-8',
          matClass,
          className
        )}
      >
        <div className="relative aspect-[9/16] w-full max-w-[190px] overflow-hidden rounded-[22px] border-[5px] border-obsidian bg-obsidian shadow-[var(--shadow-soft)]">
          {!isLoaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-pulse bg-graphite"
            />
          )}
          <img
            src={project.originalImageUrl}
            alt={`${project.title} — ${categoryLabel} mobile interface preview`}
            loading="lazy"
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={cn(
              'h-full w-full object-cover object-top transition-all duration-500 ease-out',
              isLoaded ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0',
              interactive && 'group-hover:scale-[1.04]'
            )}
          />
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[var(--radius-md)]',
        mode === 'spotlight'
          ? 'aspect-[16/10]'
          : mode === 'wide'
            ? 'aspect-[16/10]'
            : mode === 'drawer'
              ? 'aspect-[16/10]'
              : 'aspect-[4/3]',
        matClass,
        className
      )}
    >
      {!isLoaded && (
        <div
          aria-hidden="true"
          className={cn(
            'absolute inset-0 animate-pulse',
            mode === 'spotlight' ? 'bg-graphite' : 'bg-stone'
          )}
        />
      )}
      <img
        src={project.originalImageUrl}
        alt={`${project.title} — ${categoryLabel} project preview`}
        loading={mode === 'spotlight' || mode === 'drawer' ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={mode === 'spotlight' ? 'high' : undefined}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={cn(
          'h-full w-full object-cover object-top transition-all duration-500 ease-out',
          isLoaded ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0',
          interactive && 'group-hover:scale-[1.035]'
        )}
      />
    </div>
  )
}
