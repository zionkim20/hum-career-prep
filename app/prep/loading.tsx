import { LoadingSpinner } from '@/components/LoadingSpinner'

export default function PrepLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <LoadingSpinner size="lg" label="Loading your career prep..." />
      </div>
    </div>
  )
}
