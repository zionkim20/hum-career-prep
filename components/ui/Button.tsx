'use client'

import { forwardRef, type ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'ghost' | 'secondary'
type ButtonSize = 'default' | 'sm' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-terra-clay hover:bg-terra-hover',
    'text-hum-white font-semibold',
    'shadow-hum-md hover:shadow-hum-lg',
  ].join(' '),
  secondary: [
    'bg-hum-charcoal hover:bg-hum-charcoal/90',
    'text-hum-white font-semibold',
    'shadow-hum-md hover:shadow-hum-lg',
  ].join(' '),
  ghost: [
    'bg-transparent',
    'text-hum-gray hover:text-hum-charcoal',
    'border border-hum-sand',
    'font-medium',
  ].join(' '),
}

const sizeStyles: Record<ButtonSize, string> = {
  default: 'text-sm px-8 py-3',
  sm: 'text-xs px-3 py-1.5',
  lg: 'text-base px-10 py-4',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'default', className = '', disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={[
          'inline-flex items-center justify-center rounded-full',
          'transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
          variantStyles[variant],
          sizeStyles[size],
          disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : '',
          className,
        ].filter(Boolean).join(' ')}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
export type { ButtonProps, ButtonVariant, ButtonSize }
