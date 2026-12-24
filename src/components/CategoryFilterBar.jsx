import { useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../utils/cn'
import { EDITORIAL_EASE, MOTION_DURATION } from '../utils/motion'

export function CategoryFilterBar({
  categories,
  activeId,
  onSelect,
  layoutId = 'category-tab-indicator',
  tone = 'light',
  ariaLabel = 'Filter categories',
  className,
}) {
  const tabRefs = useRef([])
  const isDark = tone === 'dark'

  const handleKeyDown = (event, index) => {
    const lastIndex = categories.length - 1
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
      const nextCategory = categories[nextIndex]
      onSelect(nextCategory.id)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <div
      className={cn(
        'overflow-x-auto border-b [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        isDark ? 'border-line-dark' : 'border-line-light',
        className
      )}
    >
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="flex min-w-max items-center gap-1 sm:gap-2"
      >
        {categories.map((category, index) => {
          const isActive = category.id === activeId
          const formattedCount =
            typeof category.count === 'number'
              ? String(category.count).padStart(2, '0')
              : null

          return (
            <button
              key={category.id}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onSelect(category.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                'relative inline-flex min-h-[46px] cursor-pointer items-center gap-2 px-3 py-3 text-sm font-medium transition-colors sm:px-4',
                isActive
                  ? isDark
                    ? 'text-paper'
                    : 'text-ink'
                  : isDark
                    ? 'text-muted-dark hover:text-paper'
                    : 'text-muted-light hover:text-ink'
              )}
            >
              <span>{category.label}</span>
              {formattedCount !== null && (
                <span
                  className={cn(
                    'font-mono-meta rounded-[var(--radius-xs)] px-1.5 py-0.5 text-[11px] leading-none transition-colors',
                    isActive
                      ? isDark
                        ? 'bg-iris-shade text-iris-soft'
                        : 'bg-iris-mist text-iris-deep'
                      : isDark
                        ? 'bg-graphite text-subtle-dark'
                        : 'bg-stone text-subtle-light'
                  )}
                >
                  {formattedCount}
                </span>
              )}

              {isActive && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ duration: MOTION_DURATION.base, ease: EDITORIAL_EASE }}
                  className={cn(
                    'absolute right-0 bottom-0 left-0 h-[2px]',
                    isDark ? 'bg-iris' : 'bg-iris-deep'
                  )}
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
