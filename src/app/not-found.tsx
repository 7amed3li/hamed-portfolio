import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '404 | Hamed Mohamed',
  robots: { index: false, follow: true },
}

// Unmatched routes render this file without the [lang] root layout, so no
// global CSS reaches it. Inline styles keep it branded on its own.
const linkStyle = {
  padding: '14px 32px',
  border: '1px solid #f5f5f7',
  borderRadius: '999px',
  color: '#f5f5f7',
  textDecoration: 'none',
  fontSize: '14px',
  letterSpacing: '2px',
  textTransform: 'uppercase',
} as const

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
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
        <Link href="/en" style={linkStyle}>Return Home</Link>
        <Link href="/tr/web-tasarim-fiyatlari" style={linkStyle}>Fiyatları Gör</Link>
        <a
          href="https://wa.me/905060453906?text=Merhaba%20Hamed%20Bey%2C%20i%C5%9Fletmem%20i%C3%A7in%20web%20sitesi%20yapt%C4%B1rmak%20istiyorum.%20Kapsam%20ve%20fiyat%20bilgisi%20alabilir%20miyim%3F"
          style={linkStyle}
        >
          WhatsApp&apos;tan Yaz
        </a>
      </div>
    </main>
  )
}
