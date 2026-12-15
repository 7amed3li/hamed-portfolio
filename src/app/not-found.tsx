import type { Metadata } from 'next'
import Link from 'next/link'
import { tactileButtonClasses } from '@/components/ui/TactilePrimitives'

export const metadata: Metadata = {
  title: '404 | Hamed Mohamed',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 font-mono accent-text">404</h1>
      <p className="text-xl text-muted-foreground mb-8 uppercase tracking-widest font-mono">Page Not Found</p>
      <Link href="/en" className={tactileButtonClasses("outline", "px-8 py-4 text-sm tracking-widest")}>
        Return Home
      </Link>
    </div>
  )
}
