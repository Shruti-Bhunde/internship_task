import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { siteInfo } from '../data/siteInfo'
import { useEnquiry } from '../context/EnquiryContext'
import { Container } from './Container'
import { Button } from './Button'
import { cn } from '../utils/cn'
import { EDITORIAL_EASE, MOTION_DURATION } from '../utils/motion'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const { openEnquiry } = useEnquiry()
  const toggleButtonRef = useRef(null)

  const closeMenu = () => setIsMenuOpen(false)

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu()
        toggleButtonRef.current?.focus()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  const handleOpenContact = () => {
    closeMenu()
    openEnquiry('General Project Enquiry')
  }

  return (
    <header className="sticky top-0 z-50 h-[var(--spacing-header)] border-b border-line-dark bg-obsidian/90 backdrop-blur-md">
      <Container className="flex h-full items-center justify-between">
        <Link
          to="/services"
          onClick={closeMenu}
          className="font-display inline-flex items-center gap-2 text-sm font-bold tracking-[0.12em] text-paper uppercase transition-colors hover:text-white"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rotate-45 rounded-[1px] bg-iris"
          />
          <span>{siteInfo.wordmark}</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <div className="flex items-center gap-6">
            {siteInfo.navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'relative inline-flex items-center py-1 text-sm font-medium transition-colors',
                    isActive
                      ? 'text-paper'
                      : 'text-muted-dark hover:text-paper'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        transition={{
                          duration: MOTION_DURATION.base,
                          ease: EDITORIAL_EASE,
                        }}
                        aria-hidden="true"
                        className="absolute right-0 -bottom-1 left-0 h-[2px] bg-iris"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <Button
            type="button"
            onClick={handleOpenContact}
            variant="primary"
            tone="dark"
            size="sm"
          >
            Contact Us
          </Button>
        </nav>

        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-line-dark text-paper transition-colors hover:bg-graphite md:hidden"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: MOTION_DURATION.fast }}
              onClick={closeMenu}
              className="fixed inset-0 top-[var(--spacing-header)] z-40 bg-black/70 backdrop-blur-[2px] md:hidden"
            />
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: MOTION_DURATION.base, ease: EDITORIAL_EASE }}
              className="fixed top-[var(--spacing-header)] right-0 bottom-0 z-50 flex w-full max-w-xs flex-col border-l border-line-dark bg-charcoal p-6 shadow-[var(--shadow-overlay)] md:hidden"
            >
              <p className="type-eyebrow mb-4 text-subtle-dark">Navigation</p>
              <div className="flex flex-col divide-y divide-line-dark border-y border-line-dark">
                {siteInfo.navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      cn(
                        'font-display flex items-center justify-between py-4 text-lg font-semibold transition-colors',
                        isActive ? 'text-iris-soft' : 'text-paper hover:text-iris-soft'
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full bg-iris"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>

              <div className="mt-8 space-y-3">
                <Button
                  type="button"
                  onClick={handleOpenContact}
                  variant="primary"
                  tone="dark"
                  size="lg"
                  className="w-full"
                >
                  Contact Us
                </Button>
                <Button
                  href={siteInfo.contact.whatsappHref}
                  external
                  variant="secondary"
                  tone="dark"
                  size="md"
                  onClick={closeMenu}
                  className="w-full"
                >
                  WhatsApp Direct
                </Button>
              </div>

              <div className="mt-auto border-t border-line-dark pt-5 text-xs text-subtle-dark">
                <p>{siteInfo.contact.location}</p>
                <p className="mt-1">{siteInfo.contact.email}</p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
