import { LoadingSpinner } from '@/components/LoadingSpinner'

export default function GetLinkLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoadingSpinner size="md" label="Loading..." />
    </div>
  )
}
