'use client'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  label?: string
  className?: string
}

const sizeMap = {
  sm: 'h-5 w-5 border-2',
  md: 'h-8 w-8 border-[3px]',
  lg: 'h-12 w-12 border-4',
}

export function LoadingSpinner({
  size = 'md',
  label,
  className = '',
}: LoadingSpinnerProps) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 ${className}`} role="status">
      <div
        className={`${sizeMap[size]} rounded-full border-terra-clay/20 border-t-terra-clay animate-spin`}
      />
      {label && (
        <p className="text-sm text-hum-gray animate-pulse">{label}</p>
      )}
      <span className="sr-only">{label || 'Loading...'}</span>
    </div>
  )
}
