import { LoadingSpinner } from '@/components/LoadingSpinner'

export default function MarketLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoadingSpinner size="lg" label="Fetching market data..." />
    </div>
  )
}
