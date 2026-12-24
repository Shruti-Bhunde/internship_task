import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from 'lucide-react'
import { siteInfo } from '../data/siteInfo'
import { Container } from './Container'

const SOLUTION_CATEGORY_MAP = {
  'Web App Development': 'development',
  'UI/UX & Design Systems': 'design',
  'Mobile Apps (iOS & Android)': 'development',
  'Backend & Database Systems': 'development',
  'Cloud & DevOps Deployment': 'development',
  'AI Chatbots & Automation': 'ai',
}

export function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-line-dark bg-obsidian text-muted-dark">
      <Container className="py-14 lg:py-16">
        <div className="flex flex-col gap-4 border-b border-line-dark pb-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex w-fit items-center gap-2.5 rounded-[var(--radius-xs)] border border-[#22C55E]/25 bg-[#22C55E]/10 px-3 py-1.5 text-xs font-medium text-status-live-dark">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-status-live"
            />
            <span>{siteInfo.availabilityStatus}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteInfo.contact.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-line-dark bg-charcoal px-3.5 py-2 text-xs font-medium text-paper transition-colors hover:border-[#3A3A47] hover:bg-graphite"
            >
              <MessageSquare className="h-3.5 w-3.5 text-iris-soft" aria-hidden="true" />
              <span>WhatsApp Direct</span>
            </a>
            <a
              href={`mailto:${siteInfo.contact.email}`}
              className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-line-dark bg-charcoal px-3.5 py-2 text-xs font-medium text-paper transition-colors hover:border-[#3A3A47] hover:bg-graphite"
            >
              <Mail className="h-3.5 w-3.5 text-iris-soft" aria-hidden="true" />
              <span>{siteInfo.contact.email}</span>
            </a>
          </div>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Link
              to="/services"
              className="font-display inline-flex items-center gap-2 text-sm font-bold tracking-[0.12em] text-paper uppercase"
            >
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rotate-45 rounded-[1px] bg-iris"
              />
              <span>{siteInfo.wordmark}</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-dark">
              {siteInfo.tagline}
            </p>
            <p className="font-mono-meta inline-flex items-center rounded-[var(--radius-xs)] border border-line-dark bg-charcoal px-2.5 py-1 text-[11px] text-iris-soft">
              {siteInfo.badge}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="type-eyebrow text-subtle-dark">Solutions</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteInfo.footerSolutions.map((solution) => {
                const category = SOLUTION_CATEGORY_MAP[solution]
                const to = category
                  ? `/services?category=${category}#services-explorer`
                  : '/services#services-explorer'
                return (
                  <li key={solution}>
                    <Link
                      to={to}
                      className="text-muted-dark transition-colors hover:text-paper"
                    >
                      {solution}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="type-eyebrow text-subtle-dark">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteInfo.footerCompanyLinks.map((item) => (
                <li key={item.label}>
                  {item.internal ? (
                    <Link
                      to={item.to}
                      className="text-muted-dark transition-colors hover:text-paper"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-muted-dark transition-colors hover:text-paper"
                    >
                      <span>{item.label.replace(' (Original Site)', '')}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 lg:col-span-3">
            <div>
              <h2 className="type-eyebrow text-subtle-dark">Studio Standards</h2>
              <ul className="mt-4 space-y-3">
                {siteInfo.studioStandards.map((standard) => (
                  <li key={standard.title}>
                    <p className="text-sm font-medium text-paper">{standard.title}</p>
                    <p className="mt-0.5 text-xs text-subtle-dark">
                      {standard.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line-dark pt-4">
              <ul className="space-y-2.5 text-sm text-muted-dark">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-iris-soft"
                    aria-hidden="true"
                  />
                  <span>{siteInfo.contact.location}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-iris-soft"
                    aria-hidden="true"
                  />
                  <a
                    href={siteInfo.contact.phoneHref}
                    className="transition-colors hover:text-paper"
                  >
                    {siteInfo.contact.phoneDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line-dark pt-6 text-xs text-subtle-dark sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{siteInfo.copyright}</span>
            <span aria-hidden="true">•</span>
            <span>
              {siteInfo.originNote} • {siteInfo.contact.timezone}
            </span>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-dark bg-charcoal px-3.5 py-2 text-xs font-medium text-paper transition-colors hover:border-[#3A3A47] hover:bg-graphite"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </footer>
  )
}
