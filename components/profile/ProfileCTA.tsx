import Link from 'next/link'

interface ProfileCTAProps {
  candidateFirstName: string
}

export default function ProfileCTA({ candidateFirstName }: ProfileCTAProps) {
  return (
    <div className="mt-6">
      <div className="bg-forest rounded-2xl px-6 sm:px-8 py-7 text-center">
        <p className="text-xs font-semibold text-terra-clay uppercase tracking-wider mb-1">
          Looking to hire?
        </p>
        <h2 className="font-display text-hum-white text-xl">
          Interested in {candidateFirstName}?
        </h2>
        <p className="text-sm text-hum-white/60 mt-2 max-w-md mx-auto">
          {candidateFirstName}&apos;s profile is managed through HUM. If you&apos;d like to learn
          more or schedule an introduction, we&apos;ll connect you directly.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-5">
          <Link
            href="https://hum.house"
            className="w-full sm:w-auto bg-terra-clay hover:bg-terra-hover text-white font-semibold text-sm px-8 py-3 rounded-full transition-colors inline-block text-center"
          >
            Request an Introduction
          </Link>
          <Link
            href="/get-link"
            className="w-full sm:w-auto bg-hum-white/10 hover:bg-hum-white/20 text-white font-medium text-sm px-8 py-3 rounded-full transition-colors border border-hum-white/20 inline-block text-center"
          >
            Create Your Own Profile
          </Link>
        </div>
      </div>
    </div>
  )
}
