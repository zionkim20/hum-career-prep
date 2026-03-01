import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'default' | 'none'
}

function Card({ padding = 'default', className = '', children, ...props }: CardProps) {
  return (
    <div
      className={[
        'bg-hum-white border border-hum-sand/80 rounded-2xl shadow-hum-md',
        padding === 'default' ? 'px-6 sm:px-8 py-6' : '',
        className,
      ].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </div>
  )
}

export { Card }
export type { CardProps }
