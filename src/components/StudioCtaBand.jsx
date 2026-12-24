import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, MessageSquare } from 'lucide-react'
import { Container } from './Container'
import { Button } from './Button'
import { AmbientBackdrop } from './AmbientBackdrop'
import {
  EDITORIAL_EASE,
  MOTION_DURATION,
  VIEWPORT_ONCE,
} from '../utils/motion'

export function StudioCtaBand({
  eyebrow,
  headline,
  description,
  primaryAction,
  secondaryAction,
}) {
  return (
    <section className="bg-obsidian py-[var(--spacing-section)] text-paper">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: MOTION_DURATION.card, ease: EDITORIAL_EASE }}
          className="bg-cta-surface relative overflow-hidden rounded-[var(--radius-lg)] border border-line-dark p-8 sm:p-12 lg:p-16"
        >
          <AmbientBackdrop variant="cta" />
          <div className="accent-rule absolute inset-x-0 top-0" aria-hidden="true" />

          <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              {eyebrow && (
                <div className="mb-4 flex items-center gap-3">
                  <span className="inline-block h-px w-5 bg-iris" aria-hidden="true" />
                  <span className="type-eyebrow text-iris-soft">{eyebrow}</span>
                </div>
              )}
              <h2 className="type-section text-paper">{headline}</h2>
              <p className="mt-4 max-w-[54ch] text-[0.96875rem] leading-relaxed text-muted-dark">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-stretch xl:flex-row xl:items-center xl:justify-end">
              {primaryAction && (
                <Button
                  href={primaryAction.href}
                  to={primaryAction.to}
                  external={primaryAction.external}
                  onClick={primaryAction.onClick}
                  variant="primary"
                  tone="dark"
                  size="lg"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>{primaryAction.label}</span>
                </Button>
              )}

              {secondaryAction && (
                <Button
                  href={secondaryAction.href}
                  to={secondaryAction.to}
                  external={secondaryAction.external}
                  onClick={secondaryAction.onClick}
                  variant="secondary"
                  tone="dark"
                  size="lg"
                >
                  <span>{secondaryAction.label}</span>
                  {secondaryAction.external ? (
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  )}
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
