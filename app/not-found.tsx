import { ErrorDisplay } from '@/components/ErrorDisplay'

export default function NotFound() {
  return (
    <ErrorDisplay
      title="Page not found"
      message="We couldn't find the page you're looking for. Please check the URL or go back to the homepage."
    />
  )
}
