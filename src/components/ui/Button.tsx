import { type ButtonHTMLAttributes, type AnchorHTMLAttributes, forwardRef } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type ButtonVariant = 'primary' | 'inverse' | 'ghost' | 'text'
type ButtonSize    = 'sm' | 'md' | 'lg'

const variantClass: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  inverse: 'btn-inverse',
  ghost:   'btn-ghost',
  text:    'btn-text',
}

const sizeClass: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-label-sm',
  md: 'px-5 py-2.5 sm:px-7 sm:py-3.5 text-[13px] sm:text-label-md',
  lg: 'px-5 py-3 sm:px-8 sm:py-4 text-[13.5px] sm:text-body-sm',
}

function getButtonClasses(variant: ButtonVariant, size: ButtonSize, className: string) {
  return [
    variantClass[variant],
    variant === 'text' ? '' : sizeClass[size],
    className,
  ].filter(Boolean).join(' ')
}

// ─── Button — rendered as <button> ───────────────────────────────────────────

interface ButtonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
}

// ─── ButtonLink — rendered as React Router <Link> ────────────────────────────

interface ButtonLinkProps extends Omit<LinkProps, 'className'> {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

// ─── ButtonAnchor — rendered as <a> for external or in-page anchor links ─────

interface ButtonAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export const Button = forwardRef<HTMLButtonElement, ButtonButtonProps>(
  function Button(
    { variant = 'primary', size = 'md', loading = false, children, className = '', disabled, ...props },
    ref
  ) {
    return (
      <button
        ref={ref}
        className={getButtonClasses(variant, size, className)}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin w-4 h-4 flex-shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    )
  }
)

export function ButtonLink({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonLinkProps) {
  return (
    <Link className={getButtonClasses(variant, size, className)} {...props}>
      {children}
    </Link>
  )
}

export function ButtonAnchor({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonAnchorProps) {
  return (
    <a className={getButtonClasses(variant, size, className)} {...props}>
      {children}
    </a>
  )
}

export default Button
