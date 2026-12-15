import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '404 | Hamed Mohamed',
  robots: { index: false, follow: true },
}

// Unmatched routes render this file without the [lang] root layout, so no
// global CSS reaches it. Inline styles keep it branded on its own.
export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '24px',
        background: '#0a0a0f',
        color: '#f5f5f7',
        fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
      }}
    >
      <h1 style={{ fontSize: '72px', fontWeight: 700, margin: '0 0 16px', letterSpacing: '2px' }}>404</h1>
      <p style={{ fontSize: '18px', margin: '0 0 32px', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '3px' }}>
        Page Not Found
      </p>
      <Link
        href="/en"
        style={{
          padding: '14px 32px',
          border: '1px solid #f5f5f7',
          borderRadius: '999px',
          color: '#f5f5f7',
          textDecoration: 'none',
          fontSize: '14px',
          letterSpacing: '2px',
          textTransform: 'uppercase',
        }}
      >
        Return Home
      </Link>
    </main>
  )
}
