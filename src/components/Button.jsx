import { Link } from 'react-router-dom'
import { cn } from '../utils/cn'

const sizeClasses = {
  sm: 'h-9 px-3.5 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-[50px] px-6 text-[0.9375rem] gap-2',
}

const variantClasses = {
  dark: {
    primary:
      'bg-iris text-white hover:bg-iris-hover hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]',
    secondary:
      'border border-[#3A3A47] bg-transparent text-paper hover:bg-graphite hover:border-[#4C4C5C] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]',
    ghost:
      'h-auto px-0 text-iris-soft hover:text-paper underline-offset-4 hover:underline active:opacity-80',
  },
  light: {
    primary:
      'bg-ink text-bone hover:bg-[#2A2A33] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]',
    secondary:
      'border border-[#C8C3B6] bg-transparent text-ink hover:bg-stone hover:border-[#B5AE9E] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]',
    ghost:
      'h-auto px-0 text-iris-deep hover:text-ink underline-offset-4 hover:underline active:opacity-80',
  },
}

export function Button({
  variant = 'primary',
  tone = 'dark',
  size = 'md',
  to,
  href,
  external = false,
  className,
  children,
  ...props
}) {
  const classes = cn(
    'group inline-flex items-center justify-center rounded-[var(--radius-sm)] font-medium transition-all duration-150 ease-out whitespace-nowrap',
    'disabled:pointer-events-none disabled:opacity-50',
    variant !== 'ghost' && sizeClasses[size],
    variant === 'ghost' && 'gap-1.5 text-sm font-medium',
    variantClasses[tone][variant],
    className
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        className={classes}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
