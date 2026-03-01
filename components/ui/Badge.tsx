import type { HTMLAttributes } from 'react'

type BadgeVariant = 'success' | 'warning' | 'neutral' | 'terra' | 'pending'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'text-success bg-success/10',
  warning: 'text-warning bg-warning/10',
  neutral: 'text-hum-charcoal bg-hum-cream',
  terra: 'text-terra-clay bg-terra-light',
  pending: 'text-hum-gray bg-hum-cream',
}

function Badge({ variant = 'neutral', className = '', children, ...props }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center text-xs font-medium rounded-full px-2.5 py-1',
        variantStyles[variant],
        className,
      ].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </span>
  )
}

export { Badge }
export type { BadgeProps, BadgeVariant }
