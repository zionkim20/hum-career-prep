import { LoadingSpinner } from '@/components/LoadingSpinner'

export default function UnderstandRoleLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoadingSpinner size="lg" label="Loading role guide..." />
    </div>
  )
}
