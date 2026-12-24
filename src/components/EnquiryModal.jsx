import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MessageSquare,
  Send,
  X,
} from 'lucide-react'
import { Button } from './Button'
import { useEnquiry } from '../context/EnquiryContext'
import { servicesList } from '../data/servicesData'
import { siteInfo } from '../data/siteInfo'
import { cn } from '../utils/cn'
import { EDITORIAL_EASE, MOTION_DURATION } from '../utils/motion'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_NAME_LENGTH = 2
const MIN_MESSAGE_LENGTH = 15

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: 'General Project Enquiry',
  message: '',
}

function validateForm(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < MIN_NAME_LENGTH) {
    errors.name = `Name must be at least ${MIN_NAME_LENGTH} characters.`
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please select a project type or subject.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please tell us a little about your project.'
  } else if (values.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = `Please enter at least ${MIN_MESSAGE_LENGTH} characters.`
  }

  return errors
}

export function EnquiryModal() {
  const { isOpen, defaultSubject, closeEnquiry } = useEnquiry()
  const [values, setValues] = useState(INITIAL_VALUES)
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'unconfigured'
  const [copied, setCopied] = useState(false)

  const nameInputRef = useRef(null)
  const emailInputRef = useRef(null)
  const messageInputRef = useRef(null)
  const previousFocusRef = useRef(null)

  const subjectOptions = useMemo(() => {
    const serviceTitles = servicesList.map((service) => service.title)
    const baseOptions = ['General Project Enquiry', ...serviceTitles]
    if (defaultSubject && !baseOptions.includes(defaultSubject)) {
      return [defaultSubject, ...baseOptions]
    }
    return baseOptions
  }, [defaultSubject])

  useEffect(() => {
    if (!isOpen) return undefined

    setValues((prev) => ({
      ...prev,
      subject: defaultSubject || 'General Project Enquiry',
    }))
    setStatus('idle')
    setCopied(false)

    previousFocusRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus()
    }, 60)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeEnquiry()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus()
      }
    }
  }, [isOpen, defaultSubject, closeEnquiry])

  const handleChange = (field) => (event) => {
    const nextValues = { ...values, [field]: event.target.value }
    setValues(nextValues)
    if (status === 'unconfigured') setStatus('idle')
    if (touched[field]) {
      setErrors(validateForm(nextValues))
    }
  }

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors(validateForm(values))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateForm(values)
    setTouched({ name: true, email: true, subject: true, message: true })
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) nameInputRef.current?.focus()
      else if (validationErrors.email) emailInputRef.current?.focus()
      else if (validationErrors.message) messageInputRef.current?.focus()
      return
    }

    setStatus('submitting')

    // Future integration point: replace this timeout with a real form endpoint
    // (e.g., fetch('/api/enquiry', { method: 'POST', body: JSON.stringify(values) })).
    // This frontend-only build intentionally does not claim messages were sent.
    window.setTimeout(() => {
      setStatus('unconfigured')
    }, 450)
  }

  const formattedMessage = useMemo(() => {
    return [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Subject: ${values.subject.trim()}`,
      '',
      values.message.trim(),
    ].join('\n')
  }, [values])

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`[Website Enquiry] ${values.subject.trim()}`)
    const body = encodeURIComponent(formattedMessage)
    return `mailto:${siteInfo.contact.email}?subject=${subject}&body=${body}`
  }, [values.subject, formattedMessage])

  const whatsappHref = useMemo(() => {
    const text = encodeURIComponent(
      `Hi Fluxurious Tech,\n\n${formattedMessage}`
    )
    return `https://wa.me/918591903004?text=${text}`
  }, [formattedMessage])

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          aria-describedby="enquiry-modal-description"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION_DURATION.fast }}
            onClick={closeEnquiry}
            className="fixed inset-0 bg-obsidian/75 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: MOTION_DURATION.base, ease: EDITORIAL_EASE }}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-[var(--radius-xl)] border border-line-light bg-chalk text-ink shadow-[var(--shadow-overlay)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line-light bg-bone px-6 py-5 sm:px-7">
              <div>
                <p className="type-eyebrow text-iris-deep">Project Enquiry</p>
                <h2
                  id="enquiry-modal-title"
                  className="font-display mt-1 text-2xl font-bold tracking-tight text-ink"
                >
                  Start a Conversation
                </h2>
                <p
                  id="enquiry-modal-description"
                  className="mt-1 text-sm text-muted-light"
                >
                  Prepare your enquiry below or reach Fluxurious Tech directly via
                  WhatsApp, email, or the official contact page.
                </p>
              </div>
              <button
                type="button"
                onClick={closeEnquiry}
                aria-label="Close enquiry form"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-light bg-chalk text-ink transition-colors hover:bg-stone"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex-1 overflow-y-auto px-6 py-6 sm:px-7"
            >
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      Name <span className="text-iris-deep">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={handleChange('name')}
                      onBlur={handleBlur('name')}
                      aria-invalid={Boolean(touched.name && errors.name)}
                      aria-describedby={
                        touched.name && errors.name ? 'enquiry-name-error' : undefined
                      }
                      placeholder="Your full name"
                      className={cn(
                        'h-11 w-full rounded-[var(--radius-sm)] border bg-white px-3.5 text-sm text-ink transition-colors placeholder:text-subtle-light/80 focus:border-iris-deep focus:outline-none',
                        touched.name && errors.name
                          ? 'border-status-notice'
                          : 'border-line-light hover:border-[#B5AE9E]'
                      )}
                    />
                    {touched.name && errors.name && (
                      <p
                        id="enquiry-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-status-notice"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="mb-1.5 block text-sm font-medium text-ink"
                    >
                      Email <span className="text-iris-deep">*</span>
                    </label>
                    <input
                      ref={emailInputRef}
                      id="enquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange('email')}
                      onBlur={handleBlur('email')}
                      aria-invalid={Boolean(touched.email && errors.email)}
                      aria-describedby={
                        touched.email && errors.email ? 'enquiry-email-error' : undefined
                      }
                      placeholder="you@company.com"
                      className={cn(
                        'h-11 w-full rounded-[var(--radius-sm)] border bg-white px-3.5 text-sm text-ink transition-colors placeholder:text-subtle-light/80 focus:border-iris-deep focus:outline-none',
                        touched.email && errors.email
                          ? 'border-status-notice'
                          : 'border-line-light hover:border-[#B5AE9E]'
                      )}
                    />
                    {touched.email && errors.email && (
                      <p
                        id="enquiry-email-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-status-notice"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-subject"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Project Type / Subject <span className="text-iris-deep">*</span>
                  </label>
                  <select
                    id="enquiry-subject"
                    name="subject"
                    value={values.subject}
                    onChange={handleChange('subject')}
                    onBlur={handleBlur('subject')}
                    className="h-11 w-full rounded-[var(--radius-sm)] border border-line-light bg-white px-3.5 text-sm text-ink transition-colors hover:border-[#B5AE9E] focus:border-iris-deep focus:outline-none"
                  >
                    {subjectOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="mb-1.5 flex items-baseline justify-between gap-2">
                    <label
                      htmlFor="enquiry-message"
                      className="text-sm font-medium text-ink"
                    >
                      Message <span className="text-iris-deep">*</span>
                    </label>
                    <span className="font-mono-meta text-[11px] text-subtle-light">
                      {values.message.trim().length} chars
                    </span>
                  </div>
                  <textarea
                    ref={messageInputRef}
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={handleChange('message')}
                    onBlur={handleBlur('message')}
                    aria-invalid={Boolean(touched.message && errors.message)}
                    aria-describedby={
                      touched.message && errors.message
                        ? 'enquiry-message-error'
                        : undefined
                    }
                    placeholder="Share your goals, scope, or timeline..."
                    className={cn(
                      'w-full resize-y rounded-[var(--radius-sm)] border bg-white px-3.5 py-3 text-sm leading-relaxed text-ink transition-colors placeholder:text-subtle-light/80 focus:border-iris-deep focus:outline-none',
                      touched.message && errors.message
                        ? 'border-status-notice'
                        : 'border-line-light hover:border-[#B5AE9E]'
                    )}
                  />
                  {touched.message && errors.message && (
                    <p
                      id="enquiry-message-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-status-notice"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <AnimatePresence>
                {status === 'unconfigured' && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: MOTION_DURATION.fast, ease: EDITORIAL_EASE }}
                    className="mt-5 rounded-[var(--radius-md)] border border-status-notice/40 bg-[#FFF8EB] p-4 text-sm text-ink"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle
                        className="mt-0.5 h-4 w-4 shrink-0 text-status-notice"
                        aria-hidden="true"
                      />
                      <div className="space-y-2">
                        <p className="font-semibold text-ink">
                          Your details are valid, but online delivery is not configured
                        </p>
                        <p className="text-xs leading-relaxed text-muted-light">
                          This frontend-only redesign has no backend or mail service
                          connected, so your message has <strong>not</strong> been
                          sent. Use any direct channel below to send your prepared
                          enquiry:
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-ink px-3 py-1.5 text-xs font-medium text-bone transition-colors hover:bg-[#2A2A33]"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Open Email Client</span>
                          </a>
                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[#C8C3B6] bg-white px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-stone"
                          >
                            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Send via WhatsApp</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyMessage}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border border-[#C8C3B6] bg-white px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-stone"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-status-live-light" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Copy Message</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-6 flex flex-col gap-3 border-t border-line-light pt-5 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  type="submit"
                  variant="primary"
                  tone="light"
                  size="md"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Validating...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare Enquiry</span>
                    </>
                  )}
                </Button>

                <a
                  href="https://www.fluxurioustech.com/contact"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1 text-xs font-medium text-iris-deep hover:text-ink hover:underline hover:underline-offset-4"
                >
                  <span>Official Contact Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
