'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=DM+Serif+Display&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ background: '#FAF8F5', color: '#454545', fontFamily: 'DM Sans, sans-serif' }}>
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div style={{ textAlign: 'center', maxWidth: '28rem' }}>
            <div style={{
              margin: '0 auto 1.5rem',
              width: '4rem',
              height: '4rem',
              borderRadius: '50%',
              background: 'rgba(166, 124, 100, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              color: '#A67C64',
            }}>
              !
            </div>
            <h2 style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '1.5rem', color: '#1A3635', marginBottom: '0.5rem' }}>
              Something went wrong
            </h2>
            <p style={{ color: '#5A5A5A', marginBottom: '1.5rem' }}>
              We hit an unexpected error. Please try refreshing the page.
            </p>
            <button
              onClick={reset}
              style={{
                padding: '0.625rem 1.25rem',
                borderRadius: '0.75rem',
                background: '#A67C64',
                color: 'white',
                border: 'none',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
