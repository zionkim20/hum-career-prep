import { LoadingSpinner } from '@/components/LoadingSpinner'

export default function CertificationsLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoadingSpinner size="lg" label="Loading certifications..." />
    </div>
  )
}
