import { motion } from 'framer-motion'
import { cn } from '../utils/cn'
import {
  EDITORIAL_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
} from '../utils/motion'

export function AnimatedHeadline({
  text,
  highlightWords = [],
  className,
  delay = 0.08,
}) {
  const words = text.split(' ')
  const highlightSet = new Set(highlightWords.map((word) => word.toLowerCase()))

  return (
    <h1 className={cn('type-hero text-paper', className)}>
      {words.map((word, index) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9-]/g, '').toLowerCase()
        const isHighlighted = highlightSet.has(cleanWord)

        return (
          <span
            key={`${word}-${index}`}
            className="mr-[0.26em] -mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-bottom last:mr-0"
          >
            <motion.span
              initial={{ opacity: 0, y: '105%' }}
              animate={{ opacity: 1, y: '0%' }}
              transition={{
                duration: MOTION_DURATION.hero,
                delay: delay + index * MOTION_STAGGER.words,
                ease: EDITORIAL_EASE,
              }}
              className={cn(
                'inline-block will-change-transform',
                isHighlighted && 'text-gradient-iris'
              )}
            >
              {word}
            </motion.span>
          </span>
        )
      })}
    </h1>
  )
}
